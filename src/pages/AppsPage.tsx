import { Theme } from '@astryxdesign/core/theme';
import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, ExternalLink, Gamepad2, Lock } from 'lucide-react';
import { themes, defaultThemeSlug } from '../astryx-themes';
import { StudioShell } from '../components/StudioShell';
import { MEOWOIRS_PLAY_URL, VITACASE_PLAY_URL } from '../data/studioData';

export function AppsPage() {
  return (
    <StudioShell activeNav="/apps">
      <section className="studio-section" aria-label="Studio applications">
        <div className="studio-container hero-enter">
          <VStack gap={6}>
            <VStack gap={3} hAlign="start">
              <Breadcrumbs>
                <BreadcrumbItem href="/">Home</BreadcrumbItem>
                <BreadcrumbItem isCurrent>Apps</BreadcrumbItem>
              </Breadcrumbs>

              <h1 className="page-display">Offline-first applications</h1>
              <p className="lead-copy">
                Two dedicated Android apps currently live on Google Play, with iOS planned. Both
                keep your records locally on your device with no mandatory account.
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
                          width={48}
                          height={48}
                          style={{ borderRadius: 12, display: 'block' }}
                        />
                        <VStack gap={0}>
                          <Heading level={2}>VitaCase</Heading>
                          <Text type="supporting" color="secondary">
                            Personal medical vault · Android
                          </Text>
                        </VStack>
                      </HStack>
                      <Badge variant="success" label="Available now" icon={<Lock size={12} />} />
                    </HStack>

                    <Text type="body" as="p" color="secondary" style={{ margin: 0 }}>
                      Store blood test PDFs and clinical reports in an encrypted local vault,
                      schedule daily medication reminders, and keep your saved doctors organized on
                      one dedicated page — without OCR or cloud uploads.
                    </Text>

                    <HStack gap={2} wrap="wrap">
                      <Badge variant="neutral" label="PDF vault" />
                      <Badge variant="neutral" label="Medication reminders" />
                      <Badge variant="neutral" label="Saved doctors" />
                      <Badge variant="info" label="AES-256-GCM" />
                    </HStack>
                  </VStack>

                  <HStack gap={3} wrap="wrap">
                    <Button
                      label="View showcase"
                      variant="primary"
                      href="/apps/vitacase"
                      endContent={<ArrowRight size={16} />}
                    />
                    <Button
                      label="Google Play"
                      variant="secondary"
                      href={VITACASE_PLAY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      endContent={<ExternalLink size={15} />}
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
                          width={48}
                          height={48}
                          style={{ borderRadius: 12, display: 'block' }}
                        />
                        <VStack gap={0}>
                          <Heading level={2}>Meowoirs</Heading>
                          <Text type="supporting" color="secondary">
                            Cat relationship diary · Android
                          </Text>
                        </VStack>
                      </HStack>
                      <Badge variant="info" label="New release" />
                    </HStack>

                    <Text type="body" as="p" color="secondary" style={{ margin: 0 }}>
                      A quiet memory journal designed exclusively for cats and the people who care
                      for them. Organize home and street cat profiles, photo milestones, and dual
                      mood logs privately in local on-device storage.
                    </Text>

                    <HStack gap={2} wrap="wrap">
                      <Badge variant="neutral" label="Home & street profiles" />
                      <Badge variant="neutral" label="Dual moods" />
                      <Badge variant="info" label="Offline on-device" />
                    </HStack>
                  </VStack>

                  <HStack gap={3} wrap="wrap">
                    <Button
                      label="View showcase"
                      variant="primary"
                      href="/apps/meowoirs"
                      endContent={<ArrowRight size={16} />}
                    />
                    <Button
                      label="Google Play"
                      variant="secondary"
                      href={MEOWOIRS_PLAY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      endContent={<ExternalLink size={15} />}
                    />
                  </HStack>
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>

      <Theme theme={themes[defaultThemeSlug]} mode="dark">
        <section className="studio-section studio-section--darkband" aria-label="Games in development">
          <div className="studio-container">
            <Card padding={6} elevation="none">
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
                <VStack gap={2}>
                  <HStack gap={2} vAlign="center">
                    <Gamepad2 size={18} aria-hidden="true" />
                    <Heading level={2}>Block Dimension</Heading>
                    <Badge variant="info" label="In development" />
                  </HStack>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Explore our upcoming spatial 3D puzzle game and native 60 fps engineering goals.
                  </Text>
                </VStack>
                <Button
                  label="View games preview"
                  variant="primary"
                  href="/games"
                  endContent={<ArrowRight size={16} />}
                />
              </HStack>
            </Card>
          </div>
        </section>
      </Theme>
    </StudioShell>
  );
}
