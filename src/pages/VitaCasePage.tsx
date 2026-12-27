import { useState } from 'react';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Lock,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Tablet,
} from 'lucide-react';
import { StudioShell } from '../components/StudioShell';
import { VitaCaseArtifact, type VitaCaseTab } from '../components/VitaCaseArtifact';
import { VITACASE_PLAY_URL } from '../data/studioData';

const MODULE_DESCRIPTIONS: Record<VitaCaseTab, { title: string; copy: string }> = {
  vault: {
    title: 'Store blood test PDFs and clinic files as-is',
    copy: 'Import blood work PDFs, ultrasound reports, or prescriptions from your phone and keep them sorted by date and category. Documents stay in their original format with no OCR scanning or automated reading.',
  },
  reminders: {
    title: 'Track daily doses and remaining stock',
    copy: 'Log doses as taken and keep track of remaining pills or capsules on your device. Local notifications alert you on schedule without needing internet access.',
  },
  doctors: {
    title: 'All your doctors and clinic contacts on one page',
    copy: 'Save each doctor’s full name, medical specialty, hospital or clinic location, direct phone number, and follow-up appointment notes in one dedicated directory.',
  },
  security: {
    title: 'Protected by PIN, biometrics, and local encryption',
    copy: 'Vault keys are generated and stored on-device via Android Keystore. Keep optional 6-digit PIN or biometric lock active alongside your blood type and emergency contact details.',
  },
};

export function VitaCasePage() {
  const [galleryTab, setGalleryTab] = useState<VitaCaseTab>('vault');
  const currentModule = MODULE_DESCRIPTIONS[galleryTab];

  return (
    <StudioShell activeNav="/apps">
      <section className="studio-section" aria-label="VitaCase overview">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/apps">Apps</BreadcrumbItem>
              <BreadcrumbItem isCurrent>VitaCase</BreadcrumbItem>
            </Breadcrumbs>

            <div className="hero-grid">
              <VStack gap={4} hAlign="start">
                <HStack gap={3} vAlign="center">
                  <img
                    src="/assets/vitacase-icon.webp"
                    alt="VitaCase app icon"
                    width={52}
                    height={52}
                    style={{ borderRadius: 12, display: 'block' }}
                  />
                  <VStack gap={0.5}>
                    <Text type="label" weight="semibold">VitaCase</Text>
                    <Text type="supporting" color="secondary">
                      Personal medical vault · Android
                    </Text>
                  </VStack>
                </HStack>

                <h1 className="page-display">
                  Keep your medical PDFs, reminders, and doctors in one private vault
                </h1>

                <p className="lead-copy">
                  Store blood test PDFs and clinic reports locally without OCR parsing, manage daily
                  medication reminders, and keep your saved doctors on a dedicated page.
                </p>

                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Get it on Google Play"
                    variant="primary"
                    size="lg"
                    href={VITACASE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    endContent={<ExternalLink size={16} />}
                  />
                  <Button
                    label="Explore modules"
                    variant="secondary"
                    size="lg"
                    href="#modules"
                    endContent={<ArrowRight size={16} />}
                  />
                </HStack>

                <Text type="supporting" color="secondary">
                  Free to use · No sign-up required · On-device AES-256-GCM
                </Text>
              </VStack>

              <VitaCaseArtifact compact />
            </div>
          </VStack>
        </div>
      </section>

      <div className="trust-bar">
        <div className="studio-container">
          <ul className="trust-bar-list">
            <li className="trust-bar-item">
              <Lock size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>AES-256-GCM encrypted on-device</span>
            </li>
            <li className="trust-bar-item">
              <FileText size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Files stored as-is — no OCR or diagnosis</span>
            </li>
            <li className="trust-bar-item">
              <ShieldCheck size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Optional 6-digit PIN and biometric lock</span>
            </li>
          </ul>
        </div>
      </div>

      <section className="studio-section studio-section--surface" aria-label="Core features">
        <div className="studio-container">
          <VStack gap={5}>
            <VStack gap={2}>
              <h2 className="section-display">Everything you need, nothing extra</h2>
              <p className="lead-copy">
                VitaCase stays focused on keeping your medical documents, medication schedule, and
                doctor contacts organized locally.
              </p>
            </VStack>

            <ul className="spec-list">
              <li className="spec-list-item">
                <FileText size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>PDF and blood test document vault</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Save blood test PDFs, lab printouts, imaging reports, and prescriptions directly
                    in an encrypted local folder — stored as original files with no OCR text
                    extraction.
                  </Text>
                </VStack>
              </li>

              <li className="spec-list-item">
                <Clock size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>Medication reminders and stock</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Set clear daily medication and supplement schedules with local alerts and
                    remaining-dose counts so you know when to take a dose or refill a prescription.
                  </Text>
                </VStack>
              </li>

              <li className="spec-list-item">
                <Stethoscope size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>Dedicated saved doctors page</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Keep your doctors organized on their own directory page with specialty, hospital
                    or clinic name, phone number, and personal visit notes for quick lookup.
                  </Text>
                </VStack>
              </li>

              <li className="spec-list-item">
                <Lock size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>Private lock and emergency details</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Files stay inside hardware-backed Android Keystore encryption, protected by an
                    optional 6-digit PIN and biometric unlock alongside blood type and emergency
                    contacts.
                  </Text>
                </VStack>
              </li>
            </ul>
          </VStack>
        </div>
      </section>

      <section id="modules" className="studio-section studio-section--muted" aria-label="Interactive module explorer">
        <div className="studio-container">
          <div className="split-grid split-grid--wide-right">
            <VStack gap={4} hAlign="start">
              <h2 className="section-display">{currentModule.title}</h2>
              <p className="lead-copy">{currentModule.copy}</p>
            </VStack>

            <VitaCaseArtifact activeTab={galleryTab} onTabChange={setGalleryTab} />
          </div>
        </div>
      </section>

      <section className="studio-section" aria-label="Requirements and compliance">
        <div className="studio-container">
          <div className="two-col-grid">
            <Card padding={6} elevation="none">
              <VStack gap={4}>
                <Heading level={2}>Device requirements</Heading>
                <VStack gap={3}>
                  <HStack gap={3} vAlign="center">
                    <Smartphone size={18} strokeWidth={1.75} aria-hidden="true" />
                    <Text type="body">Android 8.0 (Oreo) or later</Text>
                  </HStack>
                  <HStack gap={3} vAlign="center">
                    <Tablet size={18} strokeWidth={1.75} aria-hidden="true" />
                    <Text type="body">Optimized for smartphones and tablets</Text>
                  </HStack>
                  <HStack gap={3} vAlign="center">
                    <Lock size={18} strokeWidth={1.75} aria-hidden="true" />
                    <Text type="body">On-device hardware-backed encryption</Text>
                  </HStack>
                </VStack>
              </VStack>
            </Card>

            <Card padding={6} elevation="none">
              <VStack gap={4}>
                <Heading level={2}>Legal and privacy</Heading>
                <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                  Review the unified legal document covering VitaCase local data custody, medication
                  reminders, KVKK disclosures, and data deletion.
                </Text>
                <VStack gap={2}>
                  <a href="/privacy/vitacase" className="legal-doc-link-row">
                    <span>VitaCase Privacy Policy</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/privacy/vitacase#section-terms" className="legal-doc-link-row">
                    <span>Terms of Use</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/privacy/vitacase#section-disclaimer" className="legal-doc-link-row">
                    <span>Health and Medical Disclaimer</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/delete-account" className="legal-doc-link-row">
                    <span>Data Deletion Instructions</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/legal-pdfs/VitaCase-Privacy-Policy-EN-v1.2.1.pdf" download className="legal-doc-link-row">
                    <span>Download Privacy Policy (PDF)</span>
                    <Download size={16} aria-hidden="true" />
                  </a>
                  <a href="/legal-pdfs/VitaCase-KVKK-Aydinlatma-Metni-TR-v1.2.1.pdf" download className="legal-doc-link-row">
                    <span>Download KVKK Notice (TR PDF)</span>
                    <Download size={16} aria-hidden="true" />
                  </a>
                </VStack>
              </VStack>
            </Card>
          </div>
        </div>
      </section>

      <section className="studio-section studio-section--surface" aria-label="Download VitaCase">
        <div className="studio-container">
          <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
            <VStack gap={2}>
              <h2 className="section-display">Keep every report and doctor close</h2>
              <Text type="body" color="secondary">
                Free on Google Play with no sign-up required.
              </Text>
            </VStack>
            <Button
              label="Get it on Google Play"
              variant="primary"
              size="lg"
              href={VITACASE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              endContent={<ExternalLink size={16} />}
            />
          </HStack>
        </div>
      </section>
    </StudioShell>
  );
}
