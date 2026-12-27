import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight, Gamepad2, Lock, ShieldCheck } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';

export function AboutPage() {
  return (
    <StudioShell>
      <section className="studio-section" aria-label="About Limanex Studio">
        <div className="studio-container hero-enter">
          <VStack gap={6}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem isCurrent>About</BreadcrumbItem>
            </Breadcrumbs>

            <div className="split-grid">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">Independent software built to respect your device</h1>
                <p className="lead-copy">
                  Limanex Studio is an independent software studio based in Türkiye focused on
                  offline-first mobile applications and tactile 3D spatial games.
                </p>
                <HStack gap={2} wrap="wrap">
                  <Badge variant="success" label="Local-first architecture" icon={<Lock size={12} />} />
                  <Badge variant="info" label="Privacy by default" icon={<ShieldCheck size={12} />} />
                  <Badge variant="neutral" label="Native mobile engineering" icon={<Gamepad2 size={12} />} />
                </HStack>
                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Explore our apps"
                    variant="primary"
                    size="lg"
                    href="/apps"
                    endContent={<ArrowRight size={16} />}
                  />
                  <Button label="Get in touch" variant="secondary" size="lg" href="/contact" />
                </HStack>
              </VStack>

              <Card padding={6} elevation="low">
                <VStack gap={4}>
                  <Heading level={2}>Studio philosophy</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Every personal document, medication schedule, and family photo belongs on the
                    device of the person who created it. We design calm, durable tools without
                    forced cloud accounts, dark patterns, or background data harvesting.
                  </Text>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Where external services are used for free-tier sustainability or optional
                    stability diagnostics, they stay isolated from local content and clearly
                    documented inside our public <a href="/privacy">Legal Center</a>.
                  </Text>
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>

      <section className="studio-section studio-section--muted" aria-label="Our products">
        <div className="studio-container">
          <VStack gap={5}>
            <h2 className="section-display">What we build</h2>
            <div className="three-col-grid">
              <Card padding={5} elevation="none">
                <VStack gap={3}>
                  <Heading level={3}>VitaCase</Heading>
                  <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                    Encrypted personal health vault for Android storing original medical documents,
                    medication schedules, doctors, appointments, and local A4 PDF reports.
                  </Text>
                  <Button label="View VitaCase" variant="secondary" size="sm" href="/apps/vitacase" />
                </VStack>
              </Card>
              <Card padding={5} elevation="none">
                <VStack gap={3}>
                  <Heading level={3}>Meowoirs</Heading>
                  <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                    Offline-first cat memory journal and life-story diary for indoor companions and
                    neighborhood street cats with dual mood reflections.
                  </Text>
                  <Button label="View Meowoirs" variant="secondary" size="sm" href="/apps/meowoirs" />
                </VStack>
              </Card>
              <Card padding={5} elevation="none">
                <VStack gap={3}>
                  <Heading level={3}>Block Dimension</Heading>
                  <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                    In-development 3D spatial puzzle game focused on clean architectural geometry,
                    predictable physics, and steady 60 fps mobile performance.
                  </Text>
                  <Button label="View games" variant="secondary" size="sm" href="/games" />
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>

      <section className="studio-section" aria-label="Brand and legal resources">
        <div className="studio-container">
          <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
            <VStack gap={1.5}>
              <Heading level={2}>Brand assets &amp; legal transparency</Heading>
              <Text type="body" color="secondary">
                Download official logos or review publisher identity and privacy disclosures.
              </Text>
            </VStack>
            <HStack gap={3} wrap="wrap">
              <Button label="Press kit" variant="secondary" href="/press" />
              <Button label="Legal notice / Künye" variant="secondary" href="/legal-notice" />
              <Button label="Legal center" variant="primary" href="/privacy" />
            </HStack>
          </HStack>
        </div>
      </section>
    </StudioShell>
  );
}
