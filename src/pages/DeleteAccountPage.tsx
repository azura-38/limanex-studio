import { BreadcrumbItem, Breadcrumbs } from '@astryxdesign/core/Breadcrumbs';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { StudioShell } from '../components/StudioShell';
import { STUDIO_EMAIL } from '../data/studioData';

export function DeleteAccountPage() {
  return (
    <StudioShell activeNav="/privacy">
      <section className="studio-section" aria-label="Data deletion instructions">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/privacy">Legal</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Data deletion</BreadcrumbItem>
            </Breadcrumbs>

            <div className="legal-shell-grid">
              <aside className="legal-nav-sticky" aria-label="Document navigation">
                <VStack gap={2}>
                  <Text type="label" weight="semibold">On this page</Text>
                  <VStack gap={1.5}>
                    <Link href="#local-storage" color="secondary" type="supporting">
                      Local storage architecture
                    </Link>
                    <Link href="#deletion-methods" color="secondary" type="supporting">
                      How to delete your data
                    </Link>
                    <Link href="#telemetry" color="secondary" type="supporting">
                      Diagnostic telemetry
                    </Link>
                  </VStack>
                </VStack>

                <Divider />

                <VStack gap={2}>
                  <Text type="label" weight="semibold">Related documents</Text>
                  <VStack gap={1.5}>
                    <Link href="/privacy/vitacase" color="secondary" type="supporting">
                      VitaCase Terms and Privacy
                    </Link>
                    <Link href="/privacy/vitacase#section-deletion" color="secondary" type="supporting">
                      Section 5 (Retention policy)
                    </Link>
                    <Link href="/privacy" color="secondary" type="supporting">
                      Back to Legal Center
                    </Link>
                    <Link href="/contact" color="secondary" type="supporting">
                      Contact support
                    </Link>
                  </VStack>
                </VStack>
              </aside>

              <article>
                <VStack gap={6}>
                  <VStack gap={3}>
                    <h1 className="page-display">Data deletion instructions</h1>
                    <p className="lead-copy">
                      All health documents, medication schedules, and saved doctor records in
                      VitaCase live directly on your Android device — never on remote Limanex
                      servers.
                    </p>
                    <Text type="supporting" color="secondary">
                      VitaCase Personal Health Organizer · Published by LIMANEX
                    </Text>
                  </VStack>

                  <Divider />

                  <section id="local-storage">
                    <VStack gap={2}>
                      <Heading level={2}>Local storage: no remote cloud accounts</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        VitaCase operates without user accounts, usernames, or Limanex-hosted cloud
                        databases. PDFs, blood test reports, medication schedules, and saved doctor
                        entries are stored in your device’s encrypted local vault using AES-256-GCM
                        and hardware-backed key storage.
                      </Text>
                    </VStack>
                  </section>

                  <section id="deletion-methods">
                    <VStack gap={4}>
                      <Heading level={2}>How to delete your data</Heading>

                      <Card padding={5} elevation="none">
                        <VStack gap={1.5}>
                          <Text type="code" color="accent" weight="semibold">01</Text>
                          <Heading level={3}>
                            In-app complete data wipe (&quot;Clear All Data&quot; / &quot;Tüm Verileri Temizle&quot;)
                          </Heading>
                          <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                            Open VitaCase and navigate to <strong>Settings</strong> →{' '}
                            <strong>Data &amp; Security</strong> (&quot;Veri ve Güvenlik&quot;) → tap{' '}
                            <strong>&quot;Clear All Data&quot;</strong>. This immediately deletes the
                            local database, encrypted vault files, FlutterSecureStorage encryption
                            key, saved doctors, and scheduled local reminders.
                          </Text>
                        </VStack>
                      </Card>

                      <Card padding={5} elevation="none">
                        <VStack gap={1.5}>
                          <Text type="code" color="accent" weight="semibold">02</Text>
                          <Heading level={3}>Application uninstallation</Heading>
                          <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                            Uninstalling VitaCase removes the isolated application sandbox and all
                            stored local files on your device. If your device has Google Drive /
                            Android Auto Backup enabled at the OS level, manage OS backups through
                            your Google Account device backup settings.
                          </Text>
                        </VStack>
                      </Card>

                      <Card padding={5} elevation="none">
                        <VStack gap={1.5}>
                          <Text type="code" color="accent" weight="semibold">03</Text>
                          <Heading level={3}>Selective manual deletion</Heading>
                          <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                            Open or swipe any individual PDF document, medication entry, doctor
                            record, or appointment inside the app and tap{' '}
                            <strong>&quot;Delete&quot;</strong> to remove only that item permanently.
                          </Text>
                        </VStack>
                      </Card>
                    </VStack>
                  </section>

                  <section id="telemetry">
                    <VStack gap={3}>
                      <Heading level={2}>Diagnostic telemetry and privacy inquiries</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        While your vault documents never leave your device, VitaCase uses
                        third-party SDKs (Firebase Analytics, Firebase Crashlytics, and Sentry) for
                        anonymized crash diagnostics and app stability metrics.
                      </Text>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        To submit a formal GDPR or KVKK deletion inquiry regarding anonymized
                        diagnostic telemetry, email{' '}
                        <Link
                          href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                            'Data Deletion Request — VitaCase',
                          )}`}
                        >
                          {STUDIO_EMAIL}
                        </Link>{' '}
                        with the subject line <strong>Data Deletion Request — VitaCase</strong>.
                      </Text>
                      <Link href="/privacy/vitacase#section-deletion">
                        Read Section 5 (Data Retention and Deletion Policy) in VitaCase Terms and Privacy
                      </Link>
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
