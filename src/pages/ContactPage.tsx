import { useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Banner } from '@astryxdesign/core/Banner';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { Check, Copy, Mail, ShieldAlert } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';
import { PRIVACY_EMAIL, STUDIO_EMAIL } from '../data/studioData';

const INQUIRY_TOPICS = [
  {
    label: 'App Support (VitaCase / Meowoirs)',
    subject: 'App Support — Limanex Studio',
  },
  {
    label: 'Privacy, KVKK & GDPR Request',
    subject: 'Privacy / KVKK Request — Limanex Studio',
  },
  {
    label: 'Partnerships, Press & General',
    subject: 'Studio Inquiry — Limanex Studio',
  },
];

export function ContactPage() {
  const [copied, setCopied] = useState(false);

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

  return (
    <StudioShell>
      <section className="studio-section" aria-label="Contact Limanex Studio">
        <div className="studio-container hero-enter">
          <VStack gap={6}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Contact</BreadcrumbItem>
            </Breadcrumbs>

            <div className="split-grid">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">Get in touch by email</h1>
                <p className="lead-copy">
                  Limanex Studio does not operate a web contact form. To protect your privacy and
                  avoid storing messages on website servers, please contact us directly by email.
                </p>

                <Card padding={5} elevation="low" width="100%">
                  <VStack gap={3}>
                    <Text type="label" weight="semibold" color="secondary">
                      Official email address
                    </Text>
                    <Link href={`mailto:${STUDIO_EMAIL}`} color="primary" weight="semibold">
                      <HStack gap={2} vAlign="center" as="span">
                        <Mail size={18} aria-hidden="true" />
                        <span style={{ fontSize: '1.05rem', wordBreak: 'break-word' }}>
                          {STUDIO_EMAIL}
                        </span>
                      </HStack>
                    </Link>
                    <HStack gap={2} wrap="wrap">
                      <Button
                        label="Open email app"
                        variant="primary"
                        size="md"
                        href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent('Limanex Studio Inquiry')}`}
                        icon={<Mail size={15} />}
                      />
                      <Button
                        label={copied ? 'Copied' : 'Copy email'}
                        variant="secondary"
                        size="md"
                        icon={copied ? <Check size={15} /> : <Copy size={15} />}
                        onClick={() => void handleCopyEmail()}
                      />
                    </HStack>
                    <HStack gap={2} wrap="wrap">
                      <Badge variant="info" label="Response target: 24–48 hours" />
                      <Badge variant="success" label="No web form" />
                    </HStack>
                  </VStack>
                </Card>

                <Card padding={4} elevation="none" width="100%">
                  <VStack gap={2}>
                    <Text type="label" weight="semibold" color="secondary">
                      Suggested email subjects
                    </Text>
                    <VStack gap={1.5}>
                      {INQUIRY_TOPICS.map((topic) => (
                        <Link
                          key={topic.label}
                          href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(topic.subject)}`}
                          color="primary"
                          type="supporting"
                        >
                          {topic.label}
                        </Link>
                      ))}
                    </VStack>
                  </VStack>
                </Card>
              </VStack>

              <Card padding={6} elevation="none">
                <VStack gap={4}>
                  <VStack gap={1}>
                    <Heading level={2}>Before you send an email</Heading>
                    <Text type="supporting" color="secondary">
                      Legal notices &amp; warnings · E-posta göndermeden önce yasal bilgilendirme
                      ve uyarılar
                    </Text>
                  </VStack>

                  <Banner
                    status="warning"
                    title="Do not attach sensitive, medical, or financial records"
                    description="Never send blood tests, medical PDFs, prescriptions, T.C. Kimlik / government ID copies, or payment card numbers by email. (Tahlil, reçete, sağlık belgesi, kimlik fotokopisi veya kart bilgisi göndermeyiniz.)"
                    collapsible={false}
                  />

                  <VStack gap={2}>
                    <Heading level={3}>1. Privacy &amp; KVKK Article 10 Disclosure</Heading>
                    <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                      Emailing us is strictly voluntary. Your email address and message content are
                      processed solely to evaluate and reply to your inquiry (KVKK Art. 5/2-c &amp;
                      5/2-f; GDPR Art. 6(1)(b)/(f)), kept only while needed to resolve the request
                      or fulfill legal obligations, and never used for marketing or ad targeting.
                    </Text>
                    <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                      E-posta gönderimi tamamen gönüllüdür; adresiniz ve mesajınız yalnızca talebinizi
                      yanıtlamak amacıyla işlenir, pazarlama için kullanılmaz.
                    </Text>
                  </VStack>

                  <Divider />

                  <VStack gap={2}>
                    <Heading level={3}>2. Not for Medical, Veterinary, or Emergency Use</Heading>
                    <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                      This inbox is not monitored for emergencies and never replaces a licensed
                      physician or veterinarian. In an emergency, call <strong>112</strong>{' '}
                      (Türkiye / EU), <strong>911</strong> (US / Canada), or <strong>999</strong>{' '}
                      (UK) immediately. (Acil durumlarda 112’yi arayınız.)
                    </Text>
                  </VStack>

                  <Divider />

                  <VStack gap={2}>
                    <Heading level={3}>3. Data Subject Rights &amp; Formal Applications</Heading>
                    <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                      For KVKK Art. 11 or applicable GDPR requests (including deleting a support
                      email you sent), email{' '}
                      <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link>. Electronic
                      requests are answered free of charge within 30 days. Formal written and KEP
                      requirements under Turkish <em>Veri Sorumlusuna Başvuru Usul ve Esasları
                      Hakkında Tebliğ</em> apply separately.
                    </Text>
                    <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                      Security vulnerabilities:{' '}
                      <Link href="/.well-known/security.txt">/.well-known/security.txt</Link>
                    </Text>
                  </VStack>

                  <Divider />

                  <HStack gap={3} wrap="wrap" vAlign="center">
                    <ShieldAlert size={15} aria-hidden="true" />
                    <Link href="/website-privacy#tr-kvkk" type="supporting" weight="medium">
                      KVKK Aydınlatma (TR)
                    </Link>
                    <Link href="/website-privacy#en-privacy" type="supporting" weight="medium">
                      Website Privacy (EN)
                    </Link>
                    <Link href="/legal-notice" type="supporting" weight="medium">
                      Legal Notice / Künye
                    </Link>
                    <Link href="/terms" type="supporting" weight="medium">
                      Website Terms
                    </Link>
                  </HStack>
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
