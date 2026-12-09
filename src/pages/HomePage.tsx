import { useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, ExternalLink, Gamepad2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { themes, defaultThemeSlug } from '../astryx-themes';
import { BlockDimensionStage } from '../components/BlockDimensionStage';
import { MeowoirsVideo } from '../components/MeowoirsVideo';
import { StudioShell } from '../components/StudioShell';
import { VitaCaseArtifact } from '../components/VitaCaseArtifact';
import { MEOWOIRS_PLAY_URL, VITACASE_PLAY_URL } from '../data/studioData';

type HeroFocus = 'vitacase' | 'meowoirs' | 'block';

export function HomePage() {
  const [heroFocus, setHeroFocus] = useState<HeroFocus>('vitacase');

  return (
    <StudioShell activeNav="/">
      {/* Viewport 1: Hero Thesis + Live Interactive Product Switcher */}
      <section className="studio-section" aria-label="Studio overview">
        <div className="studio-container hero-enter">
          <div className="hero-grid">
            <VStack gap={5} hAlign="start">
              <h1 className="hero-display">
                Private mobile apps and spatial games built to stay on your device
              </h1>

              <p className="lead-copy">
                Limanex Studio builds offline-first tools for personal medical documents (VitaCase)
                and cat memories (Meowoirs), alongside native 3D spatial games (Block Dimension).
              </p>

              <HStack gap={3} wrap="wrap">
                <Button
                  label="Explore VitaCase"
                  variant="primary"
                  size="lg"
                  href="/apps/vitacase"
                  endContent={<ArrowRight size={17} strokeWidth={1.75} />}
                />
                <Button
                  label="Browse all apps"
                  variant="secondary"
                  size="lg"
                  href="/apps"
                />
              </HStack>

              <HStack gap={2} wrap="wrap" vAlign="center">
                <Badge variant="success" label="Android on Google Play" icon={<ShieldCheck size={12} />} />
                <Badge variant="neutral" label="iOS planned" />
                <Badge variant="info" label="Zero cloud accounts" icon={<Lock size={12} />} />
              </HStack>
            </VStack>

            <VStack gap={3}>
              <SegmentedControl
                value={heroFocus}
                onChange={(val) => setHeroFocus(val as HeroFocus)}
                label="Featured studio product preview"
                layout="fill"
                size="sm"
              >
                <SegmentedControlItem value="vitacase" label="VitaCase" />
                <SegmentedControlItem value="meowoirs" label="Meowoirs" />
                <SegmentedControlItem value="block" label="Block Dimension" />
              </SegmentedControl>

              {heroFocus === 'vitacase' && <VitaCaseArtifact compact />}

              {heroFocus === 'meowoirs' && (
                <div className="artifact-shell" aria-label="Meowoirs entry preview">
                  <VStack gap={3}>
                    <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                      <HStack gap={2} vAlign="center">
                        <img
                          src="/assets/meowoirs-icon.webp"
                          alt="Meowoirs icon"
                          width={28}
                          height={28}
                          style={{ borderRadius: 7, display: 'block' }}
                        />
                        <Text type="label" weight="semibold">
                          Milo · Home profile
                        </Text>
                      </HStack>
                      <Badge variant="info" label="Offline on-device" />
                    </HStack>

                    <div className="photo-frame photo-frame--zoomable" style={{ aspectRatio: '16 / 9' }}>
                      <img
                        src="/assets/meowoirs-poster.webp"
                        alt="Tabby cat Milo curled up asleep on a cream knit blanket"
                        width={894}
                        height={503}
                      />
                    </div>

                    <Text type="body" as="p" style={{ margin: 0 }}>
                      Curled up on the wool throw right as the late afternoon sun hit the sofa.
                    </Text>

                    <HStack gap={2} wrap="wrap">
                      <Badge variant="blue" label="Milo: Sleepy" />
                      <Badge variant="neutral" label="You: Calm" />
                      <Badge variant="neutral" label="142 local entries" />
                    </HStack>
                  </VStack>
                </div>
              )}

              {heroFocus === 'block' && <BlockDimensionStage />}
            </VStack>
          </div>
        </div>
      </section>

      {/* Section 2: VitaCase — Encrypted Medical Vault */}
      <section className="studio-section studio-section--muted" aria-label="VitaCase showcase">
        <div className="studio-container">
          <div className="split-grid split-grid--wide-right">
            <VStack gap={4} hAlign="start">
              <h2 className="section-display">
                Keep blood test PDFs, reminders, and doctors in one encrypted vault
              </h2>

              <p className="lead-copy">
                VitaCase stores clinical PDFs and prescriptions directly inside hardware-backed
                Android Keystore AES-256-GCM encryption. Files stay in their original format with
                no OCR scanning, no diagnosis, and no remote cloud account.
              </p>

              <ul className="spec-list" style={{ width: '100%' }}>
                <li className="spec-list-item">
                  <VStack gap={0.5}>
                    <Text type="label" weight="semibold">Original PDF custody</Text>
                    <Text type="supporting" color="secondary">
                      Store lab reports and imaging as-is without OCR parsing
                    </Text>
                  </VStack>
                </li>
                <li className="spec-list-item">
                  <VStack gap={0.5}>
                    <Text type="label" weight="semibold">Daily dose & stock alerts</Text>
                    <Text type="supporting" color="secondary">
                      Track remaining capsules with offline local notifications
                    </Text>
                  </VStack>
                </li>
                <li className="spec-list-item">
                  <VStack gap={0.5}>
                    <Text type="label" weight="semibold">Dedicated doctors page</Text>
                    <Text type="supporting" color="secondary">
                      Keep clinic rooms, specialties, and numbers on one page
                    </Text>
                  </VStack>
                </li>
                <li className="spec-list-item">
                  <VStack gap={0.5}>
                    <Text type="label" weight="semibold">PIN & biometric lock</Text>
                    <Text type="supporting" color="secondary">
                      Optional 6-digit PIN and OS biometric protection
                    </Text>
                  </VStack>
                </li>
              </ul>

              <HStack gap={3} wrap="wrap">
                <Button
                  label="Explore VitaCase"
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

            <VitaCaseArtifact initialTab="reminders" />
          </div>
        </div>
      </section>

      {/* Section 3: Meowoirs — Film & Editorial Cat Memories */}
      <section className="studio-section studio-section--surface" aria-label="Meowoirs showcase">
        <div className="studio-container">
          <VStack gap={6}>
            <div className="split-grid">
              <VStack gap={3} hAlign="start">
                <h2 className="section-display">Every cat has a story</h2>
                <p className="lead-copy">
                  Meowoirs is a quiet relationship diary built for indoor companions and
                  neighborhood street cats. Capture daily photos through Android Photo Picker and
                  log dual mood reflections privately in local on-device storage.
                </p>
              </VStack>

              <HStack gap={3} wrap="wrap" hAlign="end">
                <Button
                  label="Explore Meowoirs"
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
            </div>

            <div className="split-grid split-grid--wide-left">
              <MeowoirsVideo />

              <div className="meowoirs-masonry">
                <div className="photo-frame photo-frame--zoomable" style={{ aspectRatio: '3 / 4' }}>
                  <img
                    src="/assets/meowoirs_1.webp"
                    alt="Tabby cat resting on sunny stone steps beside terracotta planters"
                    width={896}
                    height={1200}
                    loading="lazy"
                  />
                </div>
                <div className="meowoirs-masonry-stack">
                  <div className="photo-frame photo-frame--zoomable" style={{ aspectRatio: '4 / 3' }}>
                    <img
                      src="/assets/meowoirs_2.webp"
                      alt="Meowoirs dual mood reflections and daily cat story"
                      width={1200}
                      height={900}
                      loading="lazy"
                    />
                  </div>
                  <div className="photo-frame photo-frame--zoomable" style={{ aspectRatio: '3 / 4' }}>
                    <img
                      src="/assets/meowoirs_3.webp"
                      alt="Quiet cat portrait preserved in offline journal archive"
                      width={896}
                      height={1200}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </VStack>
        </div>
      </section>

      {/* Section 4: Block Dimension — Nested Dark Astryx Theme Contrast Band */}
      <Theme theme={themes[defaultThemeSlug]} mode="dark">
        <section className="studio-section studio-section--darkband" aria-label="Games in development">
          <div className="studio-container">
            <div className="split-grid">
              <BlockDimensionStage />

              <VStack gap={4} hAlign="start">
                <h2 className="section-display">
                  Block Dimension: tactile spatial geometry
                </h2>
                <p className="lead-copy">
                  Our first original 3D puzzle title pairs architectural block mechanics with
                  predictable physics and direct touchscreen controls on a lean native engine.
                </p>
                <Badge
                  variant="info"
                  label="In development · 60 fps target"
                  icon={<Gamepad2 size={13} />}
                />

                <ol className="principles-list" style={{ width: '100%' }}>
                  <li className="principle-item">
                    <Text type="code" color="accent" weight="semibold">01</Text>
                    <VStack gap={0.5}>
                      <Heading level={3}>Spatial mechanics</Heading>
                      <Text type="supporting" color="secondary">
                        Physics-driven puzzles calibrated specifically for direct touch input.
                      </Text>
                    </VStack>
                  </li>
                  <li className="principle-item">
                    <Text type="code" color="accent" weight="semibold">02</Text>
                    <VStack gap={0.5}>
                      <Heading level={3}>Steady 60 fps native engine</Heading>
                      <Text type="supporting" color="secondary">
                        Tuned frame pacing and lean battery footprint across mobile hardware.
                      </Text>
                    </VStack>
                  </li>
                  <li className="principle-item">
                    <Text type="code" color="accent" weight="semibold">03</Text>
                    <VStack gap={0.5}>
                      <Heading level={3}>Calibrated tactile response</Heading>
                      <Text type="supporting" color="secondary">
                        Immediate input response and subtle haptics for every block placement.
                      </Text>
                    </VStack>
                  </li>
                </ol>

                <Button
                  label="View Block Dimension"
                  variant="primary"
                  href="/games"
                  endContent={<ArrowRight size={16} />}
                />
              </VStack>
            </div>
          </div>
        </section>
      </Theme>

      {/* Section 5: On-device AI Research & Studio Contact */}
      <section className="studio-section" aria-label="On-device AI initiative">
        <div className="studio-container">
          <div className="split-grid">
            <VStack gap={4} hAlign="start">
              <h2 className="section-display">Private intelligence, built on-device</h2>
              <p className="lead-copy">
                We are researching local, context-aware helpers that run directly on mobile silicon
                without uploading personal records to remote clouds. Current releases (VitaCase and
                Meowoirs) remain fully manual, local, and free of background AI processing.
              </p>
              <Badge
                variant="neutral"
                label="Research initiative · Phase 1"
                icon={<Sparkles size={13} />}
              />
              <HStack gap={3} wrap="wrap">
                <Button
                  label="Explore AI vision"
                  variant="primary"
                  href="/ai"
                  endContent={<ArrowRight size={16} />}
                />
                <Button
                  label="Partner with our studio"
                  variant="secondary"
                  href="/contact"
                />
              </HStack>
            </VStack>

            <ol className="principles-list" aria-label="Architectural principles">
              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">01</Text>
                <VStack gap={0.5}>
                  <Heading level={3}>Private by architecture</Heading>
                  <Text type="supporting" color="secondary">
                    Strict sandbox isolation ensures personal files and journals never leave your phone.
                  </Text>
                </VStack>
              </li>
              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">02</Text>
                <VStack gap={0.5}>
                  <Heading level={3}>Context-aware workflows</Heading>
                  <Text type="supporting" color="secondary">
                    Assists only on explicit user actions instead of running background analysis.
                  </Text>
                </VStack>
              </li>
              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">03</Text>
                <VStack gap={0.5}>
                  <Heading level={3}>Measured Phase 1 rollout</Heading>
                  <Text type="supporting" color="secondary">
                    Shipped only when on-device latency and battery thresholds are verified.
                  </Text>
                </VStack>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
