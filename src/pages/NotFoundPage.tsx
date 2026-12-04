import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { HStack } from '@astryxdesign/core/HStack';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowRight } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';

export function NotFoundPage() {
  return (
    <StudioShell>
      <section className="studio-section" aria-label="Page not found">
        <div className="studio-container hero-enter">
          <div style={{ maxWidth: 620, marginInline: 'auto' }}>
            <Card padding={8} elevation="low">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">404 — Page not found</h1>
                <p className="lead-copy">
                  The page you requested may have moved or the URL is incomplete. Return to the
                  studio home or browse our applications.
                </p>
                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Back to home"
                    variant="primary"
                    href="/"
                    endContent={<ArrowRight size={16} />}
                  />
                  <Button label="Explore apps" variant="secondary" href="/apps" />
                </HStack>
              </VStack>
            </Card>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
