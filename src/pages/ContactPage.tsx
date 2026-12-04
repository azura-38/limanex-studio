import { type FormEvent, useState } from 'react';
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

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill out your name, email address, and message before sending.');
      setMailtoUrl(null);
      return;
    }

    const subject = encodeURIComponent(`Limanex Studio Inquiry — ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    const nextUrl = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
    setErrorMsg(null);
    setMailtoUrl(nextUrl);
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
                <form onSubmit={handleSubmit} noValidate>
                  <VStack gap={4}>
                    <Heading level={2}>Send a message</Heading>

                    {errorMsg && (
                      <Banner
                        status="error"
                        title="Incomplete message"
                        description={errorMsg}
                        collapsible={false}
                      />
                    )}

                    {mailtoUrl && (
                      <Banner
                        status="success"
                        title="Email draft ready"
                        description={`Open your email app to send this message to ${STUDIO_EMAIL}, or copy our address on the left.`}
                        collapsible={false}
                        endContent={
                          <Button
                            label="Open in email app"
                            variant="secondary"
                            size="sm"
                            href={mailtoUrl}
                          />
                        }
                      />
                    )}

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

                    <HStack hAlign="start">
                      <Button
                        type="submit"
                        label="Send message"
                        variant="primary"
                        size="lg"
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
