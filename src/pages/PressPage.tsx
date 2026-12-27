import { useState } from 'react';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { Check, Copy, Download } from 'lucide-react';
import { StudioShell } from '../components/StudioShell';
import { STUDIO_EMAIL } from '../data/studioData';

const BRAND_SWATCHES = [
  { name: 'Daylight Canvas', hex: '#F7F6F2', role: 'Light background' },
  { name: 'Studio Ink', hex: '#14171F', role: 'Primary ink & icon tile' },
  { name: 'Studio Cobalt', hex: '#1F4FD8', role: 'Light primary accent' },
  { name: 'Dark Canvas', hex: '#111317', role: 'Dark background' },
  { name: 'Dark Cobalt', hex: '#6D9BFF', role: 'Dark primary accent' },
];

export function PressPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = hex;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <StudioShell>
      <section className="studio-section" aria-label="Press and brand kit">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Press kit</BreadcrumbItem>
            </Breadcrumbs>

            <div className="split-grid">
              <VStack gap={4} hAlign="start">
                <h1 className="page-display">Brand &amp; press kit</h1>
                <p className="lead-copy">
                  Limanex Studio is an independent software studio building offline-first mobile
                  applications for personal health records (VitaCase) and pet memories (Meowoirs),
                  alongside native 3D spatial games (Block Dimension).
                </p>

                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Press inquiries"
                    variant="primary"
                    href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent('Press Inquiry — Limanex Studio')}`}
                  />
                  <Button label="Contact page" variant="secondary" href="/contact" />
                </HStack>
              </VStack>

              <Card padding={6} elevation="low">
                <VStack gap={4}>
                  <Heading level={2}>Brand mark &amp; icons</Heading>
                  <VStack gap={3}>
                    <div
                      style={{
                        borderRadius: 12,
                        border: '1px solid var(--color-border)',
                        backgroundColor: '#FFFFFF',
                        padding: '18px 20px',
                      }}
                    >
                      <img
                        src="/assets/logo-wordmark-light.png"
                        alt="LIMANEX official wordmark (light background)"
                        style={{ display: 'block', width: '100%', maxWidth: 320, height: 'auto' }}
                      />
                    </div>
                    <div
                      style={{
                        borderRadius: 12,
                        border: '1px solid var(--color-border)',
                        backgroundColor: '#14171F',
                        padding: '18px 20px',
                      }}
                    >
                      <img
                        src="/assets/logo-wordmark-dark.png"
                        alt="LIMANEX official wordmark (dark background)"
                        style={{ display: 'block', width: '100%', maxWidth: 320, height: 'auto' }}
                      />
                    </div>
                  </VStack>

                  <HStack gap={4} vAlign="center" wrap="wrap">
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 16,
                        backgroundColor: '#14171F',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 13,
                      }}
                    >
                      <img
                        src="/assets/logo-x-mark.png"
                        alt="Limanex interwoven blue X emblem"
                        width={46}
                        height={46}
                        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <VStack gap={1}>
                      <Text type="label" weight="semibold">Official Wordmark &amp; Interwoven X Emblem</Text>
                      <Text type="supporting" color="secondary">
                        Transparent PNG wordmarks (light &amp; dark), blue gradient X mark (512×512), and app icon tile.
                      </Text>
                    </VStack>
                  </HStack>

                  <HStack gap={4} wrap="wrap">
                    <Link href="/assets/logo-wordmark-light.png" download="limanex-wordmark-light.png" weight="medium">
                      <HStack gap={1.5} vAlign="center" as="span">
                        <Download size={14} aria-hidden="true" />
                        <span>Wordmark (Light PNG)</span>
                      </HStack>
                    </Link>
                    <Link href="/assets/logo-wordmark-dark.png" download="limanex-wordmark-dark.png" weight="medium">
                      <HStack gap={1.5} vAlign="center" as="span">
                        <Download size={14} aria-hidden="true" />
                        <span>Wordmark (Dark PNG)</span>
                      </HStack>
                    </Link>
                    <Link href="/assets/logo-x-mark.png" download="limanex-x-mark.png" weight="medium">
                      <HStack gap={1.5} vAlign="center" as="span">
                        <Download size={14} aria-hidden="true" />
                        <span>Download X mark (PNG)</span>
                      </HStack>
                    </Link>
                    <Link href="/android-chrome-512x512.png" download="limanex-icon-512.png" weight="medium">
                      <HStack gap={1.5} vAlign="center" as="span">
                        <Download size={14} aria-hidden="true" />
                        <span>App icon (512px)</span>
                      </HStack>
                    </Link>
                    <Link href="/favicon.svg" download="limanex-favicon.svg" weight="medium">
                      <HStack gap={1.5} vAlign="center" as="span">
                        <Download size={14} aria-hidden="true" />
                        <span>Vector favicon (SVG)</span>
                      </HStack>
                    </Link>
                  </HStack>
                </VStack>
              </Card>
            </div>
          </VStack>
        </div>
      </section>

      <section className="studio-section studio-section--muted" aria-label="Color palette">
        <div className="studio-container">
          <VStack gap={5}>
            <VStack gap={2}>
              <h2 className="section-display">Official color tokens</h2>
              <p className="lead-copy">
                Click any color token below to copy its hex value for editorial or store listings.
              </p>
            </VStack>

            <div className="two-col-grid">
              {BRAND_SWATCHES.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    className="artifact-row"
                    onClick={() => void copyHex(swatch.hex)}
                  >
                    <HStack gap={3} vAlign="center">
                      <span
                        aria-hidden="true"
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          backgroundColor: swatch.hex,
                          border: '1px solid var(--color-border-emphasized)',
                          flexShrink: 0,
                        }}
                      />
                      <VStack gap={0}>
                        <Text type="label" weight="semibold">{swatch.name}</Text>
                        <Text type="supporting" color="secondary" size="sm">
                          {swatch.role}
                        </Text>
                      </VStack>
                    </HStack>

                    <HStack gap={1.5} vAlign="center">
                      <Text type="code" size="sm" weight="medium">{swatch.hex}</Text>
                      {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    </HStack>
                  </button>
                );
              })}
            </div>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
