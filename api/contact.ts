declare const process: { env: Record<string, string | undefined> };

export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
  formStartedAt?: unknown;
}

export interface ValidatedContact {
  name: string;
  email: string;
  message: string;
}

export interface MinimalRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

export interface MinimalResponse {
  status(code: number): MinimalResponse;
  setHeader(name: string, value: string): void;
  json(payload: Record<string, unknown>): void;
  end(): void;
}

const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME_LEN = 120;
const MIN_NAME_LEN = 2;
const MAX_EMAIL_LEN = 254;
const MAX_MESSAGE_LEN = 4000;
const MIN_MESSAGE_LEN = 10;
const MIN_FILL_MS = 1200;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipBuckets = new Map<string, number[]>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getHeader(headers: MinimalRequest['headers'], name: string): string {
  const val = headers[name.toLowerCase()] ?? headers[name];
  if (Array.isArray(val)) return val[0] ?? '';
  return typeof val === 'string' ? val : '';
}

function stripControlChars(input: string, preserveNewlines = false): string {
  if (preserveNewlines) {
    return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  }
  return input.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function getAllowedOrigins(): string[] {
  const list = ['https://limanexstudio.com', 'https://www.limanexstudio.com'];
  const extra = process.env.ALLOWED_ORIGIN?.trim();
  if (extra) list.push(extra.replace(/\/+$/, ''));
  return list;
}

function isOriginAllowed(origin: string): boolean {
  if (!origin) return true;
  const normalized = origin.replace(/\/+$/, '');
  if (getAllowedOrigins().includes(normalized)) return true;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(normalized)) return true;
  return false;
}

function getClientIp(req: MinimalRequest): string {
  const forwarded = getHeader(req.headers, 'x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim().slice(0, 64);
  const realIp = getHeader(req.headers, 'x-real-ip');
  if (realIp) return realIp.trim().slice(0, 64);
  return req.socket?.remoteAddress?.slice(0, 64) ?? 'unknown';
}

export function resetRateLimiterForTests(): void {
  ipBuckets.clear();
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSec: number } {
  const existing = (ipBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    ipBuckets.set(ip, existing);
    return { allowed: false, retryAfterSec };
  }
  existing.push(now);
  ipBuckets.set(ip, existing);

  // Best-effort cleanup to bound memory growth
  if (ipBuckets.size > 500) {
    for (const [key, list] of ipBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, fresh);
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

function utf8ByteLength(str: string): number {
  return new TextEncoder().encode(str).length;
}

export function validateContactPayload(
  raw: unknown,
  nowMs: number = Date.now(),
): { ok: true; data: ValidatedContact } | { ok: false; status: number; code: string; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_BODY',
      error: 'Invalid request body. Please send a JSON object.',
    };
  }

  const serializedLen = utf8ByteLength(JSON.stringify(raw));
  if (serializedLen > MAX_BODY_BYTES) {
    return {
      ok: false,
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
      error: 'Request payload exceeds the maximum allowed size.',
    };
  }

  const payload = raw as ContactPayload;

  // Honeypot trap
  if (typeof payload.companyWebsite === 'string' && payload.companyWebsite.trim().length > 0) {
    return {
      ok: false,
      status: 400,
      code: 'BOT_DETECTED',
      error: 'Unable to process this submission.',
    };
  }

  // Optional minimum fill-time bot check
  if (typeof payload.formStartedAt === 'number' && Number.isFinite(payload.formStartedAt)) {
    const elapsed = nowMs - payload.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_FILL_MS) {
      return {
        ok: false,
        status: 400,
        code: 'SUBMITTED_TOO_FAST',
        error: 'Please take a moment to complete the form before submitting.',
      };
    }
  }

  const name = typeof payload.name === 'string' ? stripControlChars(payload.name) : '';
  const email = typeof payload.email === 'string' ? stripControlChars(payload.email) : '';
  const message = typeof payload.message === 'string' ? stripControlChars(payload.message, true) : '';

  if (name.length < MIN_NAME_LEN || name.length > MAX_NAME_LEN) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_NAME',
      error: `Please enter a valid name (${MIN_NAME_LEN}–${MAX_NAME_LEN} characters).`,
    };
  }

  if (email.length === 0 || email.length > MAX_EMAIL_LEN || !EMAIL_RE.test(email)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_EMAIL',
      error: 'Please enter a valid email address.',
    };
  }

  if (message.length < MIN_MESSAGE_LEN || message.length > MAX_MESSAGE_LEN) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_MESSAGE',
      error: `Please enter a message between ${MIN_MESSAGE_LEN} and ${MAX_MESSAGE_LEN} characters.`,
    };
  }

  return { ok: true, data: { name, email, message } };
}

async function deliverViaResend(data: ValidatedContact): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'limanexsoftware@outlook.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !fromEmail) return false;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `Limanex Studio Inquiry — ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`EMAIL_PROVIDER_STATUS_${response.status}`);
  }
  return true;
}

async function deliverViaWebhook(data: ValidatedContact): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    throw new Error('INVALID_WEBHOOK_URL');
  }
  if (parsedUrl.protocol !== 'https:') {
    throw new Error('INSECURE_WEBHOOK_URL');
  }

  const response = await fetch(parsedUrl.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source: 'limanexstudio.com/contact',
      name: data.name,
      email: data.email,
      message: data.message,
      receivedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error(`WEBHOOK_STATUS_${response.status}`);
  }
  return true;
}

export default async function handler(req: MinimalRequest, res: MinimalResponse): Promise<void> {
  const origin = getHeader(req.headers, 'origin');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Origin');

  if (!isOriginAllowed(origin)) {
    res.status(403).json({
      ok: false,
      code: 'FORBIDDEN_ORIGIN',
      error: 'Origin is not permitted to submit to this endpoint.',
    });
    return;
  }

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Only POST requests are accepted.',
    });
    return;
  }

  const contentLengthHeader = getHeader(req.headers, 'content-length');
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      res.status(413).json({
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        error: 'Request payload exceeds the maximum allowed size.',
      });
      return;
    }
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(ip, Date.now());
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many submissions. Please wait a few minutes and try again.',
    });
    return;
  }

  let body: unknown = req.body;
  if (typeof body === 'string') {
    if (utf8ByteLength(body) > MAX_BODY_BYTES) {
      res.status(413).json({
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        error: 'Request payload exceeds the maximum allowed size.',
      });
      return;
    }
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({
        ok: false,
        code: 'INVALID_JSON',
        error: 'Invalid JSON payload.',
      });
      return;
    }
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    res.status(validation.status).json({
      ok: false,
      code: validation.code,
      error: validation.error,
    });
    return;
  }

  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim());
  const hasWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());

  if (!hasResend && !hasWebhook) {
    res.status(503).json({
      ok: false,
      code: 'PROVIDER_NOT_CONFIGURED',
      error:
        'Live email delivery is not configured on this server yet. Please use the email app fallback below.',
    });
    return;
  }

  try {
    if (hasResend) {
      await deliverViaResend(validation.data);
    } else if (hasWebhook) {
      await deliverViaWebhook(validation.data);
    }

    res.status(200).json({
      ok: true,
      message: 'Thank you. Your message has been received.',
    });
  } catch {
    // Do NOT log sensitive form content or credentials
    res.status(502).json({
      ok: false,
      code: 'DELIVERY_FAILED',
      error: 'Unable to send your message right now. Please try again or email us directly.',
    });
  }
}
