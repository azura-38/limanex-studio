import { Theme } from '@astryxdesign/core/theme';
import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { Box, Cpu, Gamepad2 } from 'lucide-react';
import { themes, defaultThemeSlug } from '../astryx-themes';
import { BlockDimensionStage } from '../components/BlockDimensionStage';
import { StudioShell } from '../components/StudioShell';

export function GamesPage() {
  return (
    <StudioShell activeNav="/games">
      <Theme theme={themes[defaultThemeSlug]} mode="dark">
        <section className="studio-section studio-section--darkband" aria-label="Block Dimension overview">
          <div className="studio-container hero-enter">
            <VStack gap={5}>
              <Breadcrumbs>
                <BreadcrumbItem href="/">Home</BreadcrumbItem>
                <BreadcrumbItem isCurrent>Games</BreadcrumbItem>
              </Breadcrumbs>

              <div className="hero-grid">
                <VStack gap={4} hAlign="start">
                  <h1 className="page-display">
                    Block Dimension and spatial games in development
                  </h1>

                  <p className="lead-copy">
                    We are building tactile 3D puzzle mechanics around predictable physics, clear
                    architectural geometry, and steady native frame rates.
                  </p>

                  <HStack gap={2} wrap="wrap">
                    <Badge variant="info" label="In development" icon={<Gamepad2 size={12} />} />
                    <Badge variant="neutral" label="Android" />
                    <Badge variant="neutral" label="iOS planned" />
                    <Badge variant="success" label="60 fps target" />
                    <Badge variant="neutral" label="Spatial 3D" />
                  </HStack>

                  <HStack gap={3} wrap="wrap">
                    <Button label="Return to studio home" variant="primary" href="/" />
                    <Button label="Contact the studio" variant="secondary" href="/contact" />
                  </HStack>
                </VStack>

                <BlockDimensionStage />
              </div>
            </VStack>
          </div>
        </section>
      </Theme>

      <section className="studio-section" aria-label="Game engineering pillars">
        <div className="studio-container">
          <div className="split-grid">
            <VStack gap={3} hAlign="start">
              <h2 className="section-display">How we build games</h2>
              <p className="lead-copy">
                Every frame and touch gesture is calibrated for direct physical feedback without
                unnecessary rendering overhead.
              </p>
            </VStack>

            <ol className="principles-list">
              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">01</Text>
                <VStack gap={0.5}>
                  <HStack gap={2} vAlign="center">
                    <Box size={16} strokeWidth={1.75} style={{ color: 'var(--color-text-accent)' }} aria-hidden="true" />
                    <Heading level={3}>Spatial mechanics</Heading>
                  </HStack>
                  <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                    Physics-driven puzzles and spatial interaction designed specifically for direct
                    touchscreen controls.
                  </Text>
                </VStack>
              </li>

              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">02</Text>
                <VStack gap={0.5}>
                  <HStack gap={2} vAlign="center">
                    <Cpu size={16} strokeWidth={1.75} style={{ color: 'var(--color-text-accent)' }} aria-hidden="true" />
                    <Heading level={3}>Native engine</Heading>
                  </HStack>
                  <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                    Tuned rendering and lean battery usage targeting steady 60 fps playback on
                    mobile hardware.
                  </Text>
                </VStack>
              </li>

              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">03</Text>
                <VStack gap={0.5}>
                  <HStack gap={2} vAlign="center">
                    <Gamepad2 size={16} strokeWidth={1.75} style={{ color: 'var(--color-text-accent)' }} aria-hidden="true" />
                    <Heading level={3}>Tactile response</Heading>
                  </HStack>
                  <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                    Immediate input latency and calibrated haptics so every block placement feels
                    physical.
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
