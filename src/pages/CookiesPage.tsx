import { Badge } from '@astryxdesign/core/Badge';
import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { StudioShell } from '../components/StudioShell';
import { STUDIO_EMAIL } from '../data/studioData';

export function CookiesPage() {
  return (
    <StudioShell activeNav="/privacy">
      <section className="studio-section" aria-label="Website privacy and cookie notice">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/privacy">Legal</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Cookie notice</BreadcrumbItem>
            </Breadcrumbs>

            <div className="legal-shell-grid">
              <aside className="legal-nav-sticky" aria-label="Notice sections">
                <VStack gap={2}>
                  <Text type="label" weight="semibold">On this page</Text>
                  <VStack gap={1.5}>
                    <Link href="#no-tracking" color="secondary" type="supporting">
                      No tracking cookies
                    </Link>
                    <Link href="#local-storage" color="secondary" type="supporting">
                      Functional local storage
                    </Link>
                    <Link href="#third-party" color="secondary" type="supporting">
                      Fonts and hosting
                    </Link>
                    <Link href="#contact-requests" color="secondary" type="supporting">
                      Contact and inquiries
                    </Link>
                  </VStack>
                </VStack>

                <Divider />

                <VStack gap={2}>
                  <Text type="label" weight="semibold">Related pages</Text>
                  <VStack gap={1.5}>
                    <Link href="/privacy" color="secondary" type="supporting">
                      App Legal Center
                    </Link>
                    <Link href="/website-privacy" color="secondary" type="supporting">
                      Website privacy &amp; KVKK
                    </Link>
                    <Link href="/terms" color="secondary" type="supporting">
                      Website terms
                    </Link>
                    <Link href="/legal-notice" color="secondary" type="supporting">
                      Legal notice / Künye
                    </Link>
                    <Link href="/support" color="secondary" type="supporting">
                      Support &amp; FAQ
                    </Link>
                    <Link href="/contact" color="secondary" type="supporting">
                      Contact us
                    </Link>
                  </VStack>
                </VStack>
              </aside>

              <article>
                <VStack gap={6}>
                  <VStack gap={3} hAlign="start">
                    <h1 className="page-display">Website privacy and cookie notice</h1>
                    <p className="lead-copy">
                      How <strong>limanexstudio.com</strong> handles browser storage, network
                      requests, and visitor inquiries — without advertising pixels or analytics
                      cookies.
                    </p>
                    <HStack gap={2} wrap="wrap">
                      <Badge variant="success" label="Zero tracking cookies" />
                      <Badge variant="success" label="Self-hosted fonts" />
                      <Badge variant="neutral" label="Last updated: December 28, 2026" />
                    </HStack>
                  </VStack>

                  <Divider />

                  <section id="no-tracking">
                    <VStack gap={2}>
                      <Heading level={2}>1. No analytics, advertising, or tracking cookies</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        The Limanex Studio website does not set first-party or third-party
                        advertising cookies, behavioral tracking pixels, or cross-site analytics
                        scripts. Because we do not use non-essential cookies on this site, no
                        tracking consent pop-up is required while you browse.
                      </Text>
                    </VStack>
                  </section>

                  <section id="local-storage">
                    <VStack gap={3}>
                      <Heading level={2}>2. Functional browser storage</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        To remember whether you selected Light Mode or Dark Mode across pages, the
                        website stores one strictly functional preference key locally in your
                        browser:
                      </Text>

                      <Card padding={4} elevation="none">
                        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                          <VStack gap={0.5}>
                            <Text type="code" weight="semibold">limanex-theme-mode</Text>
                            <Text type="supporting" color="secondary">
                              Stores &quot;light&quot; or &quot;dark&quot; UI theme preference locally in
                              localStorage; never sent to a server.
                            </Text>
                          </VStack>
                          <Badge variant="info" label="Functional only" />
                        </HStack>
                      </Card>
                    </VStack>
                  </section>

                  <section id="third-party">
                    <VStack gap={2}>
                      <Heading level={2}>3. Typography delivery and infrastructure logs</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        Static pages are served via Vercel edge hosting, which may record standard
                        short-lived HTTP access metadata (such as IP address and user agent) for
                        DDoS protection and delivery reliability. All typography used across this
                        website and its legal documents (<Text type="code">Bricolage Grotesque</Text>,{' '}
                        <Text type="code">Figtree</Text>, <Text type="code">JetBrains Mono</Text>,{' '}
                        <Text type="code">Instrument Sans</Text>, and{' '}
                        <Text type="code">IBM Plex Mono</Text>) is self-hosted locally under{' '}
                        <Text type="code">/assets/fonts/</Text>. No requests are made to external
                        Google Fonts CDN servers.
                      </Text>
                    </VStack>
                  </section>

                  <section id="contact-requests">
                    <VStack gap={2}>
                      <Heading level={2}>4. Contact form and email inquiries</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        Submitting the form on <Link href="/contact">/contact</Link> sends your name,
                        email address, and message to our serverless endpoint (
                        <Text type="code">/api/contact</Text>) solely to respond to your inquiry — we
                        do not store messages in a website database. When no email provider is
                        configured on the hosting environment, the page gracefully falls back to a
                        client-side <Text type="code">mailto:</Text> draft addressed to{' '}
                        <Link href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</Link>.
                      </Text>
                      <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                        Read our full{' '}
                        <Link href="/website-privacy">Website Privacy Policy &amp; KVKK Notice</Link>{' '}
                        or visit the <Link href="/privacy">Legal Center</Link> for our Android
                        applications.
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
