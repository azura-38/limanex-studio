import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, Sparkles } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';

export function AiPage() {
  return (
    <StudioShell activeNav="/ai">
      <section className="studio-section" aria-label="Limanex AI overview">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem isCurrent>AI initiative</BreadcrumbItem>
            </Breadcrumbs>

            <div className="split-grid">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">Private intelligence, built on-device</h1>
                <p className="lead-copy">
                  We are researching local, context-aware assistance for future Limanex apps.
                  Useful helpers stay inside your phone without uploading personal files to remote
                  clouds.
                </p>
                <Badge
                  variant="info"
                  label="Research initiative · Phase 1"
                  icon={<Sparkles size={12} />}
                />

                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Partner with our studio"
                    variant="primary"
                    size="lg"
                    href="/contact"
                    endContent={<ArrowRight size={16} />}
                  />
                  <Button
                    label="Explore current apps"
                    variant="secondary"
                    size="lg"
                    href="/apps"
                  />
                </HStack>
              </VStack>

              <Card padding={6} elevation="low">
                <VStack gap={3}>
                  <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                    <Heading level={2}>Measured rollout, privacy first</Heading>
                    <Badge variant="neutral" label="Phase 1" />
                  </HStack>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    We ship features only when they meet strict thresholds for on-device latency,
                    battery footprint, and strict data isolation. Current releases (VitaCase and
                    Meowoirs) remain fully manual, local, and free of background AI processing.
                  </Text>
                  <HStack gap={2} wrap="wrap">
                    <Badge variant="success" label="Local execution" />
                    <Badge variant="neutral" label="No cloud inference" />
                  </HStack>
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>

      <section className="studio-section studio-section--muted" aria-label="Architectural principles">
        <div className="studio-container">
          <VStack gap={5}>
            <VStack gap={2}>
              <h2 className="section-display">Architectural principles</h2>
              <p className="lead-copy">
                How Limanex Studio designs future assistive features without compromising offline
                custody.
              </p>
            </VStack>

            <ol className="principles-list">
              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">01</Text>
                <VStack gap={1}>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Heading level={3}>Local execution</Heading>
                    <Badge variant="neutral" label="On-device" />
                  </HStack>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Built directly for mobile silicon so inference completes locally without waiting
                    on network round trips.
                  </Text>
                </VStack>
              </li>

              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">02</Text>
                <VStack gap={1}>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Heading level={3}>Context-aware workflows</Heading>
                    <Badge variant="neutral" label="Opt-in" />
                  </HStack>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Assists only with explicit user workflows instead of running unsolicited
                    background analysis.
                  </Text>
                </VStack>
              </li>

              <li className="principle-item">
                <Text type="code" color="accent" weight="semibold">03</Text>
                <VStack gap={1}>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Heading level={3}>Private by architecture</Heading>
                    <Badge variant="success" label="100% isolated" />
                  </HStack>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Strict sandbox isolation ensures personal files and journal entries stay
                    exclusively on your own device.
                  </Text>
                </VStack>
              </li>
            </ol>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
