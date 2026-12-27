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
import { PLAY_TRADEMARK_NOTICE, PRIVACY_EMAIL, STUDIO_EMAIL } from '../data/studioData';

export function LegalNoticePage() {
  return (
    <StudioShell activeNav="/privacy">
      <section className="studio-section" aria-label="Legal notice and imprint">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/privacy">Legal</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Legal notice / Künye</BreadcrumbItem>
            </Breadcrumbs>

            <VStack gap={3} hAlign="start">
              <h1 className="page-display">Legal Notice &amp; Künye (Imprint)</h1>
              <p className="lead-copy">
                Statutory publisher identity and contact disclosures for{' '}
                <strong>limanexstudio.com</strong> pursuant to applicable Turkish internet and
                e-commerce transparency principles (Law No. 5651 &amp; Law No. 6563).
              </p>
              <HStack gap={2} wrap="wrap">
                <Badge variant="neutral" label="EN / TR" />
                <Badge variant="neutral" label="Last updated: December 28, 2026" />
              </HStack>
            </VStack>

            <div className="two-col-grid">
              <Card padding={6} elevation="none">
                <VStack gap={3}>
                  <Heading level={2}>Publisher Identity (English)</Heading>
                  <VStack gap={1.5}>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Publisher / Controller:</strong> Hakkı Burak Özkan
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Legal Status:</strong> Independent Individual Developer (no registered
                      company or corporate legal entity at this time)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Brand / Studio Name:</strong> LIMANEX (Limanex Studio)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Country:</strong> Republic of Türkiye
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Written Notification Address:</strong> Shared upon verified request
                      (independent individual developer status; formal mailing requirements under
                      legal review)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Tax No / MERSİS / KEP:</strong> Not currently published (no registered
                      company or corporate KEP address at this time)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>General Contact:</strong>{' '}
                      <Link href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</Link>
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Privacy &amp; Legal Inquiries:</strong>{' '}
                      <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link>
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Security Disclosures:</strong>{' '}
                      <Link href="/.well-known/security.txt">/.well-known/security.txt</Link>
                    </Text>
                  </VStack>
                </VStack>
              </Card>

              <Card padding={6} elevation="none">
                <VStack gap={3}>
                  <Heading level={2}>Yasal Künye (Türkçe)</Heading>
                  <VStack gap={1.5}>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Yayıncı / Veri Sorumlusu:</strong> Hakkı Burak Özkan
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Hukuki Statü:</strong> Bireysel Geliştirici (kayıtlı şirket veya tüzel
                      kişilik bulunmamaktadır)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Marka / Stüdyo Adı:</strong> LIMANEX (Limanex Studio)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Ülke:</strong> Türkiye Cumhuriyeti
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Resmî Yazılı Tebligat Adresi:</strong> Doğrulanmış talep üzerine
                      paylaşılır (bireysel geliştirici statüsü; resmî başvuru usulü hukuki
                      değerlendirme kapsamındadır)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Vergi No / MERSİS / KEP:</strong> Kayıtlı şirket veya kurumsal KEP
                      adresi şu aşamada bulunmamaktadır (bireysel geliştirici statüsü)
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Elektronik İletişim:</strong>{' '}
                      <Link href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</Link>
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>Barındırma Sağlayıcı (Hosting):</strong> Vercel Inc.
                    </Text>
                    <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                      <strong>İlgili Metinler:</strong>{' '}
                      <Link href="/website-privacy#tr-kvkk">Web Sitesi KVKK Aydınlatma</Link> ·{' '}
                      <Link href="/terms">Kullanım Koşulları</Link>
                    </Text>
                  </VStack>
                </VStack>
              </Card>
            </div>

            <Divider />

            <Card padding={5} elevation="none">
              <VStack gap={2}>
                <Heading level={2}>Trademark &amp; Non-Endorsement Notice</Heading>
                <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
                  {PLAY_TRADEMARK_NOTICE} References to third-party platforms, SDKs, or services do
                  not imply endorsement or partnership unless explicitly stated.
                </Text>
              </VStack>
            </Card>
          </VStack>
        </div>
      </section>
    </StudioShell>
  );
}
