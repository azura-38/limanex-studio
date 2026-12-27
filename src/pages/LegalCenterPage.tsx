import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, ChevronRight, Download } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';

export function LegalCenterPage() {
  return (
    <StudioShell activeNav="/privacy">
      <section className="studio-section" aria-label="Legal center">
        <div className="studio-container hero-enter">
          <VStack gap={6}>
            <VStack gap={3} hAlign="start">
              <Breadcrumbs>
                <BreadcrumbItem href="/">Home</BreadcrumbItem>
                <BreadcrumbItem isCurrent>Legal</BreadcrumbItem>
              </Breadcrumbs>

              <h1 className="page-display">Legal center</h1>
              <p className="lead-copy">
                Select an application below to view its privacy policy, terms of service,
                disclaimers, and data deletion instructions.
              </p>
            </VStack>

            <div className="two-col-grid">
              <Card padding={6} elevation="low">
                <VStack gap={5} vAlign="between" style={{ height: '100%' }}>
                  <VStack gap={4}>
                    <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                      <HStack gap={3} vAlign="center">
                        <img
                          src="/assets/vitacase-icon.webp"
                          alt="VitaCase icon"
                          width={44}
                          height={44}
                          style={{ borderRadius: 10, display: 'block' }}
                        />
                        <VStack gap={0}>
                          <Heading level={2}>VitaCase</Heading>
                          <Text type="supporting" color="secondary">
                            Personal medical vault
                          </Text>
                        </VStack>
                      </HStack>
                      <Badge variant="neutral" label="v1.2.1-2026-12" />
                    </HStack>

                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      Encrypted medical vault, medication reminders, family profiles, and local A4
                      PDF reports — backed by Privacy-by-Default controls.
                    </Text>

                    <VStack gap={2}>
                      <a href="/legal/vitacase" className="legal-doc-link-row">
                        <span>VitaCase Legal Hub</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/privacy/vitacase" className="legal-doc-link-row">
                        <span>VitaCase Privacy Policy</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/gdpr/vitacase" className="legal-doc-link-row">
                        <span>VitaCase GDPR Privacy Notice (EU / EEA / UK)</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/kvkk/vitacase" className="legal-doc-link-row">
                        <span>VitaCase KVKK Aydınlatma Metni (Türkiye · TR)</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/terms/vitacase" className="legal-doc-link-row">
                        <span>VitaCase Terms of Service</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/disclaimer/vitacase" className="legal-doc-link-row">
                        <span>VitaCase Medical &amp; Legal Disclaimer</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/delete-account" className="legal-doc-link-row">
                        <span>Data Deletion Instructions</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                    </VStack>

                    <VStack gap={1.5}>
                      <Text type="label" weight="semibold" color="secondary">
                        Download official PDFs (verbatim)
                      </Text>
                      <HStack gap={3} wrap="wrap">
                        <a href="/legal-pdfs/VitaCase-Privacy-Policy-EN-v1.2.1.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>Privacy (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/VitaCase-Terms-of-Service-EN-v1.2.1.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>Terms (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/VitaCase-Medical-Legal-Disclaimer-EN-v1.2.1.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>Disclaimer (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/VitaCase-GDPR-Privacy-Notice-EN-v1.2.1.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>GDPR (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/VitaCase-KVKK-Aydinlatma-Metni-TR-v1.2.1.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>KVKK (TR PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                      </HStack>
                    </VStack>
                  </VStack>

                  <HStack hAlign="start">
                    <Button
                      label="Open VitaCase legal hub"
                      variant="primary"
                      href="/legal/vitacase"
                      endContent={<ArrowRight size={16} />}
                    />
                  </HStack>
                </VStack>
              </Card>

              <Card padding={6} elevation="low">
                <VStack gap={5} vAlign="between" style={{ height: '100%' }}>
                  <VStack gap={4}>
                    <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                      <HStack gap={3} vAlign="center">
                        <img
                          src="/assets/meowoirs-icon.webp"
                          alt="Meowoirs icon"
                          width={44}
                          height={44}
                          style={{ borderRadius: 10, display: 'block' }}
                        />
                        <VStack gap={0}>
                          <Heading level={2}>Meowoirs</Heading>
                          <Text type="supporting" color="secondary">
                            Cat memory journal
                          </Text>
                        </VStack>
                      </HStack>
                      <Badge variant="neutral" label="v1.2 · Dec 2026" />
                    </HStack>

                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      Offline-first cat memory journal, photo notes, and dual mood reflections
                      stored locally on your device.
                    </Text>

                    <VStack gap={2}>
                      <a href="/privacy/meowoirs" className="legal-doc-link-row">
                        <span>Meowoirs Privacy Policy</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/gdpr/meowoirs" className="legal-doc-link-row">
                        <span>Meowoirs GDPR Privacy Notice (EU / EEA / UK)</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/kvkk/meowoirs" className="legal-doc-link-row">
                        <span>Meowoirs KVKK Aydınlatma Metni (Türkiye · TR)</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/terms/meowoirs" className="legal-doc-link-row">
                        <span>Meowoirs Terms of Service</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                      <a href="/disclaimer/meowoirs" className="legal-doc-link-row">
                        <span>Meowoirs Veterinary Disclaimer</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                    </VStack>

                    <VStack gap={1.5}>
                      <Text type="label" weight="semibold" color="secondary">
                        Download official PDFs (verbatim)
                      </Text>
                      <HStack gap={3} wrap="wrap">
                        <a href="/legal-pdfs/Meowoirs-Privacy-Policy-EN-v1.2.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>Privacy (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/Meowoirs-Terms-of-Service-EN-v1.2.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>Terms (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/Meowoirs-Veterinary-Disclaimer-EN-v1.2.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>Disclaimer (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/Meowoirs-GDPR-Privacy-Notice-EN-v1.2.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>GDPR (EN PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                        <a href="/legal-pdfs/Meowoirs-KVKK-Aydinlatma-Metni-TR-v1.2.pdf" download className="legal-doc-link-row" style={{ flex: '1 1 180px', padding: '8px 10px', fontSize: '0.8125rem' }}>
                          <span>KVKK (TR PDF)</span>
                          <Download size={14} aria-hidden="true" />
                        </a>
                      </HStack>
                    </VStack>
                  </VStack>

                  <HStack hAlign="start">
                    <Button
                      label="Open Meowoirs documents"
                      variant="primary"
                      href="/privacy/meowoirs"
                      endContent={<ArrowRight size={16} />}
                    />
                  </HStack>
                </VStack>
              </Card>
            </div>

            <Card padding={6} elevation="none">
              <VStack gap={4}>
                <Heading level={2}>Website legal documents (limanexstudio.com)</Heading>
                <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                  Policies governing this website itself — separate from VitaCase and Meowoirs
                  mobile application documents.
                </Text>
                <div className="two-col-grid">
                  <a href="/website-privacy" className="legal-doc-link-row">
                    <span>Website Privacy Policy &amp; KVKK Aydınlatma (EN / TR)</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/terms" className="legal-doc-link-row">
                    <span>Website Terms of Use</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/legal-notice" className="legal-doc-link-row">
                    <span>Legal Notice &amp; Künye (Imprint)</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/cookies" className="legal-doc-link-row">
                    <span>Cookie &amp; Storage Notice</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </VStack>
            </Card>
          </VStack>
        </div>
      </section>

      <section className="studio-section studio-section--muted" aria-label="Privacy philosophy">
        <div className="studio-container">
          <Card padding={6} elevation="none">
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
              <VStack gap={2} style={{ maxWidth: '64ch' }}>
                <Heading level={2}>Our privacy philosophy</Heading>
                <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                  At Limanex Studio, your personal records belong strictly to you. Both VitaCase and
                  Meowoirs run on local-first architectures with zero cloud hosting of your
                  documents, doctor contacts, or journal photos. VitaCase vaults stay encrypted with
                  AES-256-GCM on your device.
                </Text>
              </VStack>

              <Button
                label="Contact legal team"
                variant="secondary"
                href="/contact"
                endContent={<ArrowRight size={16} />}
              />
            </HStack>
          </Card>
        </div>
      </section>
    </StudioShell>
  );
}
