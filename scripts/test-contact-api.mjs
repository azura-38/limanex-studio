import assert from 'node:assert/strict';
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';

// Transpile api/contact.ts in-memory with TypeScript (zero extra deps)
const root = path.resolve(import.meta.dirname, '..');
const sourcePath = path.join(root, 'api', 'contact.ts');
const source = fs.readFileSync(sourcePath, 'utf8');
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;

const dataUrl = `data:text/javascript;base64,${Buffer.from(transpiled, 'utf8').toString('base64')}`;
const mod = await import(dataUrl);
const handler = mod.default;
const { resetRateLimiterForTests } = mod;

function createMockRes() {
  const headers = {};
  let statusCode = 200;
  let body = null;
  return {
    status(code) {
      statusCode = code;
      return this;
    },
    setHeader(name, value) {
      headers[name.toLowerCase()] = value;
    },
    json(payload) {
      body = payload;
    },
    end() {},
    get result() {
      return { statusCode, headers, body };
    },
  };
}

// Clean provider env vars so unconfigured test is honest
delete process.env.RESEND_API_KEY;
delete process.env.CONTACT_FROM_EMAIL;
delete process.env.CONTACT_WEBHOOK_URL;

// 1. Method not allowed (GET -> 405)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler({ method: 'GET', headers: { origin: 'https://limanexstudio.com' } }, res);
  assert.equal(res.result.statusCode, 405);
  assert.equal(res.result.body.code, 'METHOD_NOT_ALLOWED');
  console.log('PASS: GET returns 405');
}

// 2. Forbidden origin (403)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler({ method: 'POST', headers: { origin: 'https://evil.example' }, body: {} }, res);
  assert.equal(res.result.statusCode, 403);
  assert.equal(res.result.body.code, 'FORBIDDEN_ORIGIN');
  console.log('PASS: Cross-origin POST returns 403');
}

// 3. Oversized payload (413)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { origin: 'https://limanexstudio.com' },
      body: { name: 'Alice', email: 'alice@example.com', message: 'x'.repeat(20000) },
    },
    res,
  );
  assert.equal(res.result.statusCode, 413);
  console.log('PASS: Oversized payload returns 413');
}

// 4. Invalid email (400)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { origin: 'https://limanexstudio.com' },
      body: { name: 'Alice', email: 'not-an-email', message: 'Hello there, valid length!' },
    },
    res,
  );
  assert.equal(res.result.statusCode, 400);
  assert.equal(res.result.body.code, 'INVALID_EMAIL');
  console.log('PASS: Invalid email returns 400');
}

// 5. Short message (400)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { origin: 'https://limanexstudio.com' },
      body: { name: 'Alice', email: 'alice@example.com', message: 'Hi' },
    },
    res,
  );
  assert.equal(res.result.statusCode, 400);
  assert.equal(res.result.body.code, 'INVALID_MESSAGE');
  console.log('PASS: Short message returns 400');
}

// 6. Honeypot trigger (400)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { origin: 'https://limanexstudio.com' },
      body: {
        name: 'Bot',
        email: 'bot@example.com',
        message: 'Spam message long enough to pass length check.',
        companyWebsite: 'https://spam.example',
      },
    },
    res,
  );
  assert.equal(res.result.statusCode, 400);
  assert.equal(res.result.body.code, 'BOT_DETECTED');
  console.log('PASS: Honeypot triggers 400');
}

// 7. Unconfigured provider returns honest 503 (never fakes success)
{
  resetRateLimiterForTests();
  const res = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { origin: 'https://limanexstudio.com' },
      body: {
        name: 'Alice Example',
        email: 'alice@example.com',
        message: 'Hello Limanex Studio, testing contact validation.',
        formStartedAt: Date.now() - 5000,
      },
    },
    res,
  );
  assert.equal(res.result.statusCode, 503);
  assert.equal(res.result.body.code, 'PROVIDER_NOT_CONFIGURED');
  console.log('PASS: Unconfigured provider returns honest 503');
}

// 8. Rate limiter triggers 429 on 6th rapid request
{
  resetRateLimiterForTests();
  let lastStatus = 0;
  for (let i = 0; i < 6; i++) {
    const res = createMockRes();
    await handler(
      {
        method: 'POST',
        headers: { origin: 'https://limanexstudio.com', 'x-forwarded-for': '203.0.113.10' },
        body: { name: 'A', email: 'bad', message: 'short' },
      },
      res,
    );
    lastStatus = res.result.statusCode;
  }
  assert.equal(lastStatus, 429);
  console.log('PASS: Rate limiter triggers 429 on 6th request');
}

console.log('All 8 /api/contact unit tests passed!');
