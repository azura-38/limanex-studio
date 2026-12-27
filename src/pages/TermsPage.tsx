import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Divider } from '@astryxdesign/core/Divider';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { StudioShell } from '../components/StudioShell';
import { STUDIO_EMAIL } from '../data/studioData';

export function TermsPage() {
  return (
    <StudioShell activeNav="/privacy">
      <section className="studio-section" aria-label="Website terms of use">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/privacy">Legal</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Website terms</BreadcrumbItem>
            </Breadcrumbs>

            <div className="legal-shell-grid">
              <aside className="legal-nav-sticky" aria-label="Terms navigation">
                <VStack gap={2}>
                  <Text type="label" weight="semibold">On this page</Text>
                  <VStack gap={1.5}>
                    <Link href="#scope" color="secondary" type="supporting">1. Scope</Link>
                    <Link href="#ip" color="secondary" type="supporting">2. Intellectual property</Link>
                    <Link href="#content" color="secondary" type="supporting">3. Content &amp; external links</Link>
                    <Link href="#logs" color="secondary" type="supporting">4. Availability &amp; logs</Link>
                    <Link href="#liability" color="secondary" type="supporting">5. Liability &amp; consumer rights</Link>
                    <Link href="#governing-law" color="secondary" type="supporting">6. Governing law &amp; contact</Link>
                  </VStack>
                </VStack>

                <Divider />

                <VStack gap={2}>
                  <Text type="label" weight="semibold">Mobile app terms</Text>
                  <VStack gap={1.5}>
                    <Link href="/terms/vitacase" color="secondary" type="supporting">
                      VitaCase Terms of Service
                    </Link>
                    <Link href="/terms/meowoirs" color="secondary" type="supporting">
                      Meowoirs Terms of Service
                    </Link>
                    <Link href="/legal-notice" color="secondary" type="supporting">
                      Legal notice / Künye
                    </Link>
                  </VStack>
                </VStack>
              </aside>

              <article>
                <VStack gap={6}>
                  <VStack gap={3} hAlign="start">
                    <h1 className="page-display">Website Terms of Use</h1>
                    <p className="lead-copy">
                      These terms govern your access to and use of <strong>limanexstudio.com</strong>{' '}
                      only. Separate product terms govern our mobile applications:{' '}
                      <Link href="/terms/vitacase">VitaCase Terms</Link> and{' '}
                      <Link href="/terms/meowoirs">Meowoirs Terms</Link>.
                    </p>
                    <HStack gap={2} wrap="wrap">
                      <Badge variant="neutral" label="Website only" />
                      <Badge variant="neutral" label="Last updated: December 28, 2026" />
                    </HStack>
                  </VStack>

                  <Divider />

                  <section id="scope">
                    <VStack gap={2}>
                      <Heading level={2}>1. Scope &amp; Acceptable Use</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        By browsing <strong>limanexstudio.com</strong>, published by{' '}
                        <strong>Hakkı Burak Özkan</strong> (Independent Individual Developer;{' '}
                        <strong>LIMANEX</strong> brand/studio), you agree to use this website solely
                        for lawful informational purposes and not to disrupt its availability, probe
                        endpoints unlawfully, submit automated spam via the contact form, or bypass
                        security controls.
                      </Text>
                    </VStack>
                  </section>

                  <section id="ip">
                    <VStack gap={2}>
                      <Heading level={2}>2. Intellectual Property &amp; Copyright (Law No. 5846)</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        All original text, design layouts, interactive previews, video media, brand
                        marks (including the LIMANEX wordmark and interwoven X emblem), and source
                        assets on this website are protected under Turkish Intellectual and Artistic
                        Works Law No. 5846 (<em>FSEK</em>) and applicable international copyright
                        laws. Reproduction or commercial redistribution without written permission is
                        prohibited, except for permitted editorial/press use of assets published on{' '}
                        <Link href="/press">/press</Link> and statutory fair-use exceptions.
                      </Text>
                    </VStack>
                  </section>

                  <section id="content">
                    <VStack gap={2}>
                      <Heading level={2}>3. Website Content &amp; External Links</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        Product descriptions, previews, and planned features (such as our Phase 1 AI
                        research page or in-development games) are provided for general information
                        and may evolve. Links to external sites (including Google Play, provider
                        privacy policies, or third-party documentation) are offered for convenience;
                        those destinations operate under their own terms and privacy policies outside
                        our direct operational control.
                      </Text>
                    </VStack>
                  </section>

                  <section id="logs">
                    <VStack gap={2}>
                      <Heading level={2}>4. Availability, Server Access Logs &amp; Law No. 5651</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        This website is hosted on Vercel infrastructure. We do not guarantee
                        uninterrupted availability during maintenance or upstream hosting incidents.
                        Short-lived technical HTTP access logs may be recorded by the hosting
                        provider for DDoS protection, delivery reliability, and obligations under
                        applicable Turkish internet regulation (including Law No. 5651 where
                        applicable). See <Link href="/website-privacy">Website Privacy &amp; KVKK</Link>.
                      </Text>
                    </VStack>
                  </section>

                  <section id="liability">
                    <VStack gap={2}>
                      <Heading level={2}>5. Limitation of Responsibility &amp; Mandatory Consumer Rights</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        To the extent permitted by applicable law, this informational website is
                        provided “as is” without warranties regarding uninterrupted availability or
                        external site content. Nothing in these terms excludes or restricts liability
                        for intentional misconduct, gross negligence, fraud, or any mandatory
                        statutory consumer protections that cannot legally be waived under Turkish
                        law (including Law No. 6502 on Consumer Protection and Law No. 6098 Article
                        115) or applicable EU/EEA/UK consumer laws.
                      </Text>
                    </VStack>
                  </section>

                  <section id="governing-law">
                    <VStack gap={2}>
                      <Heading level={2}>6. Governing Law, Legal Notices &amp; Contact</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        These Website Terms are governed by the laws of the Republic of Türkiye,
                        without displacing mandatory local consumer protections or dispute-resolution
                        forums. For statutory imprint details, see our{' '}
                        <Link href="/legal-notice">Legal Notice / Künye</Link>. Contact:{' '}
                        <Link href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</Link>.
                      </Text>
                    </VStack>
                  </section>
                </VStack>
              </article>
            </div>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
