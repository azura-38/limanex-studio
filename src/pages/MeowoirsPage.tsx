import { useState } from 'react';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Database,
  Download,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Lock,
  ShieldCheck,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { MeowoirsVideo } from '../components/MeowoirsVideo';
import { StudioShell } from '../components/StudioShell';
import { MEOWOIRS_GALLERY, MEOWOIRS_PLAY_URL } from '../data/studioData';

export function MeowoirsPage() {
  const [selectedFrame, setSelectedFrame] = useState(MEOWOIRS_GALLERY[0].id);
  const activeFrame =
    MEOWOIRS_GALLERY.find((item) => item.id === selectedFrame) ?? MEOWOIRS_GALLERY[0];

  return (
    <StudioShell activeNav="/apps">
      <section className="studio-section" aria-label="Meowoirs overview">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/apps">Apps</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Meowoirs</BreadcrumbItem>
            </Breadcrumbs>

            <div className="hero-grid">
              <VStack gap={4} hAlign="start">
                <HStack gap={3} vAlign="center">
                  <img
                    src="/assets/meowoirs-icon.webp"
                    alt="Meowoirs app icon"
                    width={52}
                    height={52}
                    style={{ borderRadius: 12, display: 'block' }}
                  />
                  <VStack gap={0.5}>
                    <Text type="label" weight="semibold">Meowoirs</Text>
                    <Text type="supporting" color="secondary">
                      Every cat has a story · Android
                    </Text>
                  </VStack>
                </HStack>

                <h1 className="page-display">
                  A dedicated cat memory journal and relationship diary
                </h1>

                <p className="lead-copy">
                  A quiet, personal memory journal designed exclusively for cats and the people who
                  love them.
                </p>

                <HStack gap={3} wrap="wrap">
                  <Button
                    label="Get it on Google Play"
                    variant="primary"
                    size="lg"
                    href={MEOWOIRS_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    endContent={<ExternalLink size={16} />}
                  />
                  <Button
                    label="View gallery"
                    variant="secondary"
                    size="lg"
                    href="#gallery"
                    endContent={<ArrowRight size={16} />}
                  />
                </HStack>

                <Text type="supporting" color="secondary">
                  Free to use · No sign-up required · 100% offline on-device storage
                </Text>
              </VStack>

              <div className="photo-frame photo-frame--zoomable" style={{ aspectRatio: '4 / 5', maxHeight: 540 }}>
                <img
                  src="/assets/meowoirs_1.webp"
                  alt="Tabby cat resting on sunny stone steps beside terracotta planters"
                  width={896}
                  height={1200}
                />
              </div>
            </div>
          </VStack>
        </div>
      </section>

      <div className="trust-bar">
        <div className="studio-container">
          <ul className="trust-bar-list">
            <li className="trust-bar-item">
              <ShieldCheck size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>100% offline-first on-device storage</span>
            </li>
            <li className="trust-bar-item">
              <Lock size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>No account or remote photo sync</span>
            </li>
            <li className="trust-bar-item">
              <ImageIcon size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Android Photo Picker privacy</span>
            </li>
          </ul>
        </div>
      </div>

      <section className="studio-section studio-section--surface" aria-label="Meowoirs features">
        <div className="studio-container">
          <VStack gap={5}>
            <VStack gap={2}>
              <h2 className="section-display">Everything you need, nothing extra</h2>
              <p className="lead-copy">
                Simple tools for keeping every photo, quirk, and mood reflection organized by cat.
              </p>
            </VStack>

            <ul className="spec-list">
              <li className="spec-list-item">
                <Heart size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>Dedicated cat profiles (home and street)</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Organize profiles for indoor companions and neighborhood street cats. Keep
                    photos, notes, and individual memory timelines distinct for each cat.
                  </Text>
                </VStack>
              </li>

              <li className="spec-list-item">
                <ImageIcon size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>Daily photo and note journaling</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Save photos alongside your daily notes. Record quiet naps in sunlit spots,
                    sudden bursts of playfulness, and familiar routines.
                  </Text>
                </VStack>
              </li>

              <li className="spec-list-item">
                <BookOpen size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>Dual mood reflections</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Capture feelings on both sides of every memory: record how your cat seemed
                    alongside your own reflection to remember how the day felt.
                  </Text>
                </VStack>
              </li>

              <li className="spec-list-item">
                <Database size={20} strokeWidth={1.75} style={{ flexShrink: 0, color: 'var(--color-text-accent)' }} aria-hidden="true" />
                <VStack gap={1}>
                  <Heading level={3}>100% offline-first and private</Heading>
                  <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                    Your memories belong to you alone. No account is required and no remote servers
                    collect your photos — everything stays privately in local on-device storage.
                  </Text>
                </VStack>
              </li>
            </ul>
          </VStack>
        </div>
      </section>

      <section id="gallery" className="studio-section studio-section--muted" aria-label="Meowoirs gallery">
        <div className="studio-container">
          <VStack gap={5}>
            <TabList value={selectedFrame} onChange={setSelectedFrame} hasDivider>
              {MEOWOIRS_GALLERY.map((item) => (
                <Tab key={item.id} value={item.id} label={item.tabLabel} />
              ))}
            </TabList>

            <div className="split-grid">
              <VStack gap={3} hAlign="start">
                <h2 className="section-display">{activeFrame.title}</h2>
                <p className="lead-copy">{activeFrame.description}</p>
              </VStack>

              <div className="photo-frame photo-frame--zoomable" style={{ maxHeight: 500 }}>
                <img
                  src={activeFrame.src}
                  alt={activeFrame.alt}
                  width={activeFrame.width}
                  height={activeFrame.height}
                />
              </div>
            </div>
          </VStack>
        </div>
      </section>

      <section className="studio-section studio-section--surface" aria-label="Meowoirs film">
        <div className="studio-container">
          <VStack gap={4}>
            <div className="split-grid">
              <h2 className="section-display">Every cat has a story to tell</h2>
              <p className="lead-copy">
                Watch how Meowoirs creates a quiet sanctuary for your feline memories, moods, and
                notes.
              </p>
            </div>
            <MeowoirsVideo />
          </VStack>
        </div>
      </section>

      <section className="studio-section" aria-label="Requirements and legal">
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
                    <Database size={18} strokeWidth={1.75} aria-hidden="true" />
                    <Text type="body">100% offline-first on-device storage</Text>
                  </HStack>
                </VStack>
              </VStack>
            </Card>

            <Card padding={6} elevation="none">
              <VStack gap={4}>
                <Heading level={2}>Legal and privacy</Heading>
                <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                  Review policies governing Meowoirs local on-device storage, photo privacy, terms of
                  service, regional privacy notices, and veterinary disclaimer.
                </Text>
                <VStack gap={2}>
                  <a href="/privacy/meowoirs" className="legal-doc-link-row">
                    <span>Meowoirs Privacy Policy</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/gdpr/meowoirs" className="legal-doc-link-row">
                    <span>GDPR Privacy Notice (EU / EEA / UK)</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/kvkk/meowoirs" className="legal-doc-link-row">
                    <span>KVKK Aydınlatma Metni (Türkiye · Türkçe)</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/terms/meowoirs" className="legal-doc-link-row">
                    <span>Terms of Service</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/disclaimer/meowoirs" className="legal-doc-link-row">
                    <span>Veterinary Disclaimer</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                  <a href="/legal-pdfs/Meowoirs-Privacy-Policy-EN-v1.2.pdf" download className="legal-doc-link-row">
                    <span>Download Privacy Policy (PDF)</span>
                    <Download size={16} aria-hidden="true" />
                  </a>
                  <a href="/legal-pdfs/Meowoirs-KVKK-Aydinlatma-Metni-TR-v1.2.pdf" download className="legal-doc-link-row">
                    <span>Download KVKK Notice (TR PDF)</span>
                    <Download size={16} aria-hidden="true" />
                  </a>
                </VStack>
              </VStack>
            </Card>
          </div>
        </div>
      </section>

      <section className="studio-section studio-section--surface" aria-label="Download Meowoirs">
        <div className="studio-container">
          <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
            <VStack gap={2}>
              <h2 className="section-display">Preserve every paw print and memory</h2>
              <Text type="body" color="secondary">
                Start journaling with dedicated profiles, photo notes, and dual mood reflections.
              </Text>
            </VStack>
            <Button
              label="Get it on Google Play"
              variant="primary"
              size="lg"
              href={MEOWOIRS_PLAY_URL}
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
