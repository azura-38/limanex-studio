import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, LifeBuoy, Mail } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';
import { STUDIO_EMAIL } from '../data/studioData';

const SUPPORT_FAQS = [
  {
    q: 'Do VitaCase or Meowoirs store my files on Limanex servers?',
    a: 'No. Both applications run on local-first architectures without user accounts or cloud vaults. VitaCase encrypts PDFs and records on your device using Android Keystore AES-256-GCM, and Meowoirs keeps journal photos and notes privately inside local on-device storage.',
  },
  {
    q: 'Does VitaCase scan or read my blood test PDFs with OCR or AI?',
    a: 'No. VitaCase stores PDFs and clinic reports as-is in their original format with zero OCR text extraction, automated diagnosis, or background AI processing.',
  },
  {
    q: 'How do I reach studio support for bug reports or store inquiries?',
    a: `Email ${STUDIO_EMAIL} with your app name, Android device model, and a brief description of the issue. We aim to respond within 24–48 hours.`,
  },
  {
    q: 'Where can I report a security vulnerability?',
    a: `Send security disclosures directly to ${STUDIO_EMAIL} or inspect our RFC 9116 policy at /.well-known/security.txt.`,
  },
];

export function SupportPage() {
  return (
    <StudioShell>
      <section className="studio-section" aria-label="Studio support">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Support</BreadcrumbItem>
            </Breadcrumbs>

            <div className="split-grid">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">Studio support &amp; help</h1>
                <p className="lead-copy">
                  Direct assistance for Limanex Studio applications, store compliance inquiries,
                  bug reports, and security disclosures.
                </p>

                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Contact & legal info"
                    variant="primary"
                    size="lg"
                    href="/contact"
                    endContent={<ArrowRight size={16} />}
                  />
                  <Button
                    label="Email support"
                    variant="secondary"
                    size="lg"
                    href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent('Limanex Studio Support')}`}
                    icon={<Mail size={16} />}
                  />
                </HStack>

                <Badge
                  variant="info"
                  label="Response target: 24–48 hours"
                  icon={<LifeBuoy size={12} />}
                />
              </VStack>

              <Card padding={6} elevation="low">
                <VStack gap={3}>
                  <Heading level={2}>Support channels &amp; resources</Heading>
                  <VStack gap={2}>
                    <Link href={`mailto:${STUDIO_EMAIL}`} weight="medium">
                      {STUDIO_EMAIL}
                    </Link>
                    <Link href="/privacy" color="secondary">
                      Legal Center (Privacy &amp; Terms)
                    </Link>
                    <Link href="/delete-account" color="secondary">
                      VitaCase Data Deletion Instructions
                    </Link>
                    <Link href="/cookies" color="secondary">
                      Website Privacy &amp; Cookie Notice
                    </Link>
                    <Link href="/.well-known/security.txt" color="secondary">
                      Security Disclosure Policy (security.txt)
                    </Link>
                  </VStack>
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>

      <section className="studio-section studio-section--muted" aria-label="Frequently asked questions">
        <div className="studio-container">
          <VStack gap={5}>
            <VStack gap={2}>
              <h2 className="section-display">Frequently asked questions</h2>
              <p className="lead-copy">
                Common questions about local storage, privacy architecture, and direct support.
              </p>
            </VStack>

            <ol className="principles-list">
              {SUPPORT_FAQS.map((item, idx) => (
                <li key={item.q} className="principle-item">
                  <Text type="code" color="accent" weight="semibold">
                    {String(idx + 1).padStart(2, '0')}
                  </Text>
                  <VStack gap={1}>
                    <Heading level={3}>{item.q}</Heading>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      {item.a}
                    </Text>
                  </VStack>
                </li>
              ))}
            </ol>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
