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
import { PRIVACY_EMAIL } from '../data/studioData';

export function WebsitePrivacyPage() {
  return (
    <StudioShell activeNav="/privacy">
      <section className="studio-section" aria-label="Website privacy policy and KVKK disclosure">
        <div className="studio-container hero-enter">
          <VStack gap={5}>
            <Breadcrumbs>
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem href="/privacy">Legal</BreadcrumbItem>
              <BreadcrumbItem isCurrent>Website privacy &amp; KVKK</BreadcrumbItem>
            </Breadcrumbs>

            <div className="legal-shell-grid">
              <aside className="legal-nav-sticky" aria-label="Document navigation">
                <VStack gap={2}>
                  <Text type="label" weight="semibold">On this page</Text>
                  <VStack gap={1.5}>
                    <Link href="#tr-kvkk" color="secondary" type="supporting">
                      Türkçe — KVKK m. 10 Aydınlatma
                    </Link>
                    <Link href="#en-privacy" color="secondary" type="supporting">
                      English — Website Privacy Policy
                    </Link>
                  </VStack>
                </VStack>

                <Divider />

                <VStack gap={2}>
                  <Text type="label" weight="semibold">Related pages</Text>
                  <VStack gap={1.5}>
                    <Link href="/cookies" color="secondary" type="supporting">
                      Cookie notice
                    </Link>
                    <Link href="/terms" color="secondary" type="supporting">
                      Website terms of use
                    </Link>
                    <Link href="/legal-notice" color="secondary" type="supporting">
                      Legal notice / Künye
                    </Link>
                    <Link href="/privacy" color="secondary" type="supporting">
                      Mobile app Legal Center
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
                    <h1 className="page-display">Website Privacy Policy &amp; KVKK Aydınlatma Metni</h1>
                    <p className="lead-copy">
                      Scope: strictly <strong>limanexstudio.com</strong> (this website). For privacy
                      notices governing the VitaCase and Meowoirs Android applications, visit the{' '}
                      <Link href="/privacy">Mobile App Legal Center</Link>.
                    </p>
                    <HStack gap={2} wrap="wrap">
                      <Badge variant="success" label="No tracking cookies" />
                      <Badge variant="success" label="100% self-hosted fonts" />
                      <Badge variant="neutral" label="Last updated: December 28, 2026" />
                    </HStack>
                  </VStack>

                  <Divider />

                  {/* TURKISH KVKK ARTICLE 10 */}
                  <section id="tr-kvkk">
                    <VStack gap={4}>
                      <Heading level={2}>Türkçe — Web Sitesi KVKK Madde 10 Aydınlatma Metni</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”)
                        Madde 10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve
                        Esaslar Hakkında Tebliğ uyarınca yalnızca <strong>limanexstudio.com</strong>{' '}
                        web sitesi ziyaretçilerine ve iletişim formu kullanıcılarına yönelik olarak
                        hazırlanmıştır. Bu metin bir açık rıza formu değildir.
                      </Text>

                      <Card padding={4} elevation="none">
                        <VStack gap={1.5}>
                          <Heading level={3}>1. Veri Sorumlusu Kimliği</Heading>
                          <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                            <strong>Veri Sorumlusu:</strong> Hakkı Burak Özkan (Bireysel Geliştirici;{' '}
                            <strong>LIMANEX</strong> yalnızca marka/stüdyo adıdır, kayıtlı şirket veya
                            tüzel kişilik bulunmamaktadır). <strong>Ülke:</strong> Türkiye Cumhuriyeti.{' '}
                            <strong>Elektronik İletişim:</strong>{' '}
                            <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link>.{' '}
                            <strong>Resmî Yazılı Tebligat Adresi:</strong>{' '}
                            Doğrulanmış talep üzerine paylaşılır (bireysel geliştirici statüsü; resmî
                            başvuru usulü hukuki değerlendirme kapsamındadır).
                          </Text>
                        </VStack>
                      </Card>

                      <VStack gap={2}>
                        <Heading level={3}>2. İşlenen Kişisel Veriler, Yöntem ve Amaçlar</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Sunucu Erişim Kayıtları (Barındırma):</strong> Web sitesi Vercel
                          altyapısı üzerinden sunulmaktadır. HTTP istekleri kapsamında IP adresi,
                          tarayıcı türü (User-Agent), tarih/saat ve istenen sayfa yolu gibi teknik
                          erişim kayıtları güvenlik, DDoS koruması ve kesintisiz hizmet sağlanması
                          amacıyla kısa süreli olarak işlenebilir.
                        </Text>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Doğrudan E-posta İletişimi (/contact):</strong> Web sitesinde
                          herhangi bir iletişim formu veya mesaj saklayan sunucu/veritabanı API’si
                          bulunmamaktadır. Kendi isteğinizle{' '}
                          <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link> adresine
                          gönderdiğiniz e-postalar (gönderici adresi ve mesaj içeriği) yalnızca
                          talebinizi değerlendirmek ve yanıtlamak amacıyla işlenir.
                        </Text>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Çerezler, Yerel Depolama ve Yazı Tipleri:</strong> Sitede analitik,
                          reklam veya izleme çerezi kullanılmaz. Yalnızca tema seçiminizi hatırlamak
                          için tarayıcıda <Text type="code">limanex-theme-mode</Text> anahtarı yerel
                          olarak saklanır. Tüm yazı tipleri (<Text type="code">Bricolage Grotesque</Text>,{' '}
                          <Text type="code">Figtree</Text>, <Text type="code">JetBrains Mono</Text>,{' '}
                          <Text type="code">Instrument Sans</Text>, <Text type="code">IBM Plex Mono</Text>)
                          <Text type="code">/assets/fonts/</Text> dizininden yerel (self-hosted) sunulur;
                          Google Fonts CDN isteği yapılmaz.
                        </Text>
                      </VStack>

                      <VStack gap={2}>
                        <Heading level={3}>3. Hukuki Sebepler (KVKK m. 5) ve Yurt Dışı Aktarım (m. 9)</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          İletişim talebinizin yanıtlanması KVKK m. 5/2-c (bir sözleşmenin kurulması
                          veya ifasıyla doğrudan ilgili olması) ve m. 5/2-f (veri sorumlusunun meşru
                          menfaati); sunucu güvenliği ve erişim kayıtları m. 5/2-ç (hukuki yükümlülük)
                          ve m. 5/2-f kapsamında değerlendirilir. Barındırma hizmeti sağlayıcısı Vercel
                          Inc. yurt dışı sunucularda teknik erişim verisi işleyebilir; gönüllü
                          gönderdiğiniz e-postalar ise kullandığınız ve alıcı e-posta hizmet
                          sağlayıcısının altyapısından geçebilir. 7499 sayılı Kanun ile değişik
                          KVKK m. 9 kapsamında Standart Sözleşme tescili ve 5 iş günü Kurul bildirimi
                          durumu bağımsız hukuki incelemeye tabidir; tamamlanmış bir tescil iddiasında
                          bulunulmamaktadır.
                        </Text>
                      </VStack>

                      <VStack gap={2}>
                        <Heading level={3}>4. Saklama Süreleri ve Veri İhlali Bildirimi (m. 12/5)</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          İletişim talepleriniz yalnızca talebin sonuçlandırılması ve gerekli yasal
                          süreler boyunca e-posta kutusunda tutulur. KVKK m. 12/5 uyarınca veri
                          sorumlusunun kontrolündeki kişisel verilerin kanuni olmayan yollarla
                          başkaları tarafından elde edilmesi hâlinde durum <strong>en kısa sürede</strong>{' '}
                          Kişisel Verileri Koruma Kurulu’na ve ilgili kişilere bildirilir.
                        </Text>
                      </VStack>

                      <VStack gap={2}>
                        <Heading level={3}>5. KVKK Madde 11 Kapsamındaki Haklarınız ve Başvuru</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          KVKK m. 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep
                          etme, düzeltilmesini/silinmesini isteme, aktarıldığı üçüncü kişileri bilme
                          ve kanuna aykırı işleme nedeniyle zararın giderilmesini talep etme haklarına
                          sahipsiniz. Taleplerinizi{' '}
                          <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link> adresine
                          iletebilirsiniz (en geç 30 gün içinde ücretsiz yanıtlanır). Resmî Tebliğ
                          kapsamındaki yazılı başvuru ve KEP şekil şartları bağımsız hukuk incelemesine
                          tabidir.
                        </Text>
                      </VStack>
                    </VStack>
                  </section>

                  <Divider />

                  {/* ENGLISH WEBSITE PRIVACY POLICY */}
                  <section id="en-privacy">
                    <VStack gap={4}>
                      <Heading level={2}>English — Website Privacy Policy (limanexstudio.com)</Heading>
                      <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                        This notice explains how <strong>limanexstudio.com</strong> handles personal
                        data from website visitors. It applies solely to this website and not to our
                        mobile apps (VitaCase and Meowoirs).
                      </Text>

                      <VStack gap={2}>
                        <Heading level={3}>1. Data Controller</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Hakkı Burak Özkan</strong> — Independent Individual Developer
                          operating under the <strong>LIMANEX</strong> brand/studio name (no registered
                          company or corporate entity at this time), Republic of Türkiye. Email:{' '}
                          <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link>. Written
                          notification address: Shared upon verified request (independent individual
                          developer status; formal mailing requirements under legal review).
                        </Text>
                      </VStack>

                      <VStack gap={2}>
                        <Heading level={3}>2. Data Processed on This Website</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Hosting &amp; Access Logs:</strong> Pages are served via Vercel edge
                          hosting, which may temporarily process standard HTTP metadata (IP address,
                          user agent, timestamp, requested path) for security, DDoS mitigation, and
                          reliable delivery.
                        </Text>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Direct Email Contact (/contact):</strong> This website does not
                          host a web contact form or form-submission API and stores no visitor
                          messages on a website database. Any email you voluntarily send to{' '}
                          <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link> is used
                          solely to review and reply to your inquiry. Please do not attach medical,
                          ID, or payment documents to emails.
                        </Text>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          <strong>Cookies, Storage &amp; Fonts:</strong> We do not use advertising
                          pixels, cross-site trackers, or analytics cookies. One functional local
                          storage key (<Text type="code">limanex-theme-mode</Text>) stores your light
                          or dark UI preference locally. All webfonts are self-hosted from{' '}
                          <Text type="code">/assets/fonts/</Text> with zero external Google Fonts CDN
                          requests. See our <Link href="/cookies">Cookie Notice</Link>.
                        </Text>
                      </VStack>

                      <VStack gap={2}>
                        <Heading level={3}>3. International Transfers, Retention &amp; Rights</Heading>
                        <Text type="body" color="secondary" as="p" style={{ margin: 0 }}>
                          Vercel Inc. (hosting) and the email service infrastructure used to deliver
                          voluntary emails may process technical metadata outside your country of
                          residence. We retain inquiry emails only as long as needed to respond or
                          meet mandatory legal obligations. Where GDPR or KVKK applies, you may request access,
                          rectification, erasure, restriction, or objection by emailing{' '}
                          <Link href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</Link>, and you
                          retain the right to lodge a complaint with your competent supervisory
                          authority (KVKK Board in Türkiye, EU/EEA DPA, or UK ICO).
                        </Text>
                      </VStack>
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
