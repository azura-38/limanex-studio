import { type FormEvent, useRef, useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';
import { STUDIO_EMAIL } from '../data/studioData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const formStartedAtRef = useRef<number>(Date.now());
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildMailtoUrl = (trimmedName: string, trimmedEmail: string, trimmedMessage: string) => {
    const subject = encodeURIComponent(`Limanex Studio Inquiry — ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = STUDIO_EMAIL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    setSuccessMsg(null);
    setMailtoUrl(null);

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!EMAIL_RE.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg('Please write a message of at least 10 characters.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          companyWebsite,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; code?: string; error?: string; message?: string }
        | null;

      if (response.ok && data?.ok) {
        setSuccessMsg(data.message ?? 'Your message has been sent. Thank you for reaching out.');
        setName('');
        setEmail('');
        setMessage('');
        setCompanyWebsite('');
        formStartedAtRef.current = Date.now();
        return;
      }

      if (response.status === 503 || response.status === 404 || data?.code === 'PROVIDER_NOT_CONFIGURED') {
        setMailtoUrl(buildMailtoUrl(trimmedName, trimmedEmail, trimmedMessage));
        setErrorMsg(
          'Direct server email delivery is not configured yet in this environment. You can send your inquiry directly using your email app below.',
        );
        return;
      }

      setErrorMsg(
        data?.error ??
          `We could not send your message right now. Please try again or email ${STUDIO_EMAIL} directly.`,
      );
      setMailtoUrl(buildMailtoUrl(trimmedName, trimmedEmail, trimmedMessage));
    } catch {
      setErrorMsg(
        `Network error while submitting your message. You can send it directly via your email app to ${STUDIO_EMAIL}.`,
      );
      setMailtoUrl(buildMailtoUrl(trimmedName, trimmedEmail, trimmedMessage));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <StudioShell>
      <section className="studio-section" aria-label="Contact Limanex Studio">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Contact</BreadcrumbItem>
            </Breadcrumbs>

            <div className="split-grid">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">Get in touch</h1>
                <p className="lead-copy">
                  Whether you have a question about VitaCase or Meowoirs, privacy inquiries, or
                  partnership opportunities, send a note anytime.
                </p>

                <Card padding={4} elevation="none" width="100%">
                  <VStack gap={2}>
                    <Text type="label" weight="semibold" color="secondary">
                      Direct email
                    </Text>
                    <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
                      <Link href={`mailto:${STUDIO_EMAIL}`} color="primary" weight="medium">
                        <HStack gap={2} vAlign="center" as="span">
                          <Mail size={16} aria-hidden="true" />
                          <span>{STUDIO_EMAIL}</span>
                        </HStack>
                      </Link>
                      <Button
                        label={copied ? 'Copied' : 'Copy'}
                        variant="secondary"
                        size="sm"
                        icon={copied ? <Check size={14} /> : <Copy size={14} />}
                        onClick={() => void handleCopyEmail()}
                      />
                    </HStack>
                  </VStack>
                </Card>

                <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                  We aim to respond to all developer inquiries, studio collaborations, and support
                  requests within 24–48 hours.
                </Text>
              </VStack>

              <Card padding={6} elevation="low">
                <form onSubmit={(e) => void handleSubmit(e)} noValidate>
                  <VStack gap={4}>
                    <Heading level={2}>Send a message</Heading>

                    {errorMsg && (
                      <Banner
                        status="error"
                        title={mailtoUrl ? 'Use email fallback' : 'Unable to send'}
                        description={errorMsg}
                        collapsible={false}
                        endContent={
                          mailtoUrl ? (
                            <Button
                              label="Open in email app"
                              variant="secondary"
                              size="sm"
                              href={mailtoUrl}
                            />
                          ) : undefined
                        }
                      />
                    )}

                    {successMsg && (
                      <Banner
                        status="success"
                        title="Message sent"
                        description={successMsg}
                        collapsible={false}
                      />
                    )}

                    {/* Honeypot spam protection field — hidden from humans & screen readers */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '-10000px',
                        width: 1,
                        height: 1,
                        overflow: 'hidden',
                      }}
                    >
                      <label htmlFor="company-website">Company website</label>
                      <input
                        id="company-website"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.target.value)}
                      />
                    </div>

                    <TextInput
                      label="Name"
                      value={name}
                      onChange={setName}
                      placeholder="Your full name"
                      isRequired
                    />

                    <TextInput
                      label="Email address"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      placeholder="you@example.com"
                      isRequired
                    />

                    <TextArea
                      label="Message"
                      value={message}
                      onChange={setMessage}
                      placeholder="How can we help?"
                      rows={5}
                      isRequired
                    />

                    <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                      Your contact details are used solely to respond to your inquiry. Read our{' '}
                      <Link href="/website-privacy#en-privacy">Website Privacy Policy</Link> ·{' '}
                      <Link href="/website-privacy#tr-kvkk">
                        KVKK Aydınlatma Metni (TR)
                      </Link>
                      .
                    </Text>

                    <HStack hAlign="start">
                      <Button
                        type="submit"
                        label={isSubmitting ? 'Sending...' : 'Send message'}
                        variant="primary"
                        size="lg"
                        isDisabled={isSubmitting}
                        endContent={<ArrowRight size={16} />}
                      />
                    </HStack>
                  </VStack>
                </form>
              </Card>
            </div>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
