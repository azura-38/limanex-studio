import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const distDir = path.join(root, 'dist');

if (!fs.existsSync(distDir)) {
  throw new Error('dist/ directory missing. Run vite build first.');
}

function copyDirRecursive(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 1. Copy self-hosted media assets (incl. self-hosted fonts & official logos) into dist/assets/
copyDirRecursive(path.join(root, 'assets'), path.join(distDir, 'assets'));

// 2. Copy the 11 verbatim legal HTML pages untouched
const verbatimLegalFiles = [
  'legal/vitacase.html',
  'privacy/vitacase.html',
  'privacy/meowoirs.html',
  'terms/vitacase.html',
  'terms/meowoirs.html',
  'disclaimer/vitacase.html',
  'disclaimer/meowoirs.html',
  'kvkk/vitacase.html',
  'kvkk/meowoirs.html',
  'gdpr/vitacase.html',
  'gdpr/meowoirs.html',
];

for (const rel of verbatimLegalFiles) {
  const src = path.join(root, ...rel.split('/'));
  const dest = path.join(distDir, ...rel.split('/'));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

// 3. Emit synchronized legal stylesheet & script at /styles.css and /main.js
fs.copyFileSync(
  path.join(root, 'src', 'legal', 'legal-styles.css'),
  path.join(distDir, 'styles.css'),
);
fs.copyFileSync(
  path.join(root, 'src', 'legal', 'legal-main.js'),
  path.join(distDir, 'main.js'),
);

// Ensure public/.well-known files are copied into dist/.well-known (Vite may skip dotfiles/dotdirs)
const wellKnownSrc = path.join(root, 'public', '.well-known');
if (fs.existsSync(wellKnownSrc)) {
  copyDirRecursive(wellKnownSrc, path.join(distDir, '.well-known'));
}

// 4. Verify all required production files exist
const legalPdfs = [
  'legal-pdfs/VitaCase-Privacy-Policy-EN-v1.2.1.pdf',
  'legal-pdfs/VitaCase-Terms-of-Service-EN-v1.2.1.pdf',
  'legal-pdfs/VitaCase-Medical-Legal-Disclaimer-EN-v1.2.1.pdf',
  'legal-pdfs/VitaCase-GDPR-Privacy-Notice-EN-v1.2.1.pdf',
  'legal-pdfs/VitaCase-KVKK-Aydinlatma-Metni-TR-v1.2.1.pdf',
  'legal-pdfs/Meowoirs-Privacy-Policy-EN-v1.2.pdf',
  'legal-pdfs/Meowoirs-Terms-of-Service-EN-v1.2.pdf',
  'legal-pdfs/Meowoirs-Veterinary-Disclaimer-EN-v1.2.pdf',
  'legal-pdfs/Meowoirs-GDPR-Privacy-Notice-EN-v1.2.pdf',
  'legal-pdfs/Meowoirs-KVKK-Aydinlatma-Metni-TR-v1.2.pdf',
];

const requiredOutputs = [
  'index.html',
  '404.html',
  'apps.html',
  'games.html',
  'ai.html',
  'about.html',
  'contact.html',
  'website-privacy.html',
  'terms.html',
  'legal-notice.html',
  'support.html',
  'press.html',
  'cookies.html',
  'delete-account.html',
  'apps/vitacase.html',
  'apps/meowoirs.html',
  'privacy/index.html',
  ...verbatimLegalFiles,
  ...legalPdfs,
  'styles.css',
  'main.js',
  'app-ads.txt',
  'ads.txt',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  '.well-known/security.txt',
  'assets/fonts/fonts.css',
  'assets/meowoirs-main-video.mp4',
  'assets/vitacase-icon.webp',
  'assets/meowoirs-icon.webp',
  'assets/logo-x-mark.png',
  'assets/logo-wordmark-light.png',
  'assets/logo-wordmark-dark.png',
  'assets/logo-wordmark-light-nav.webp',
  'assets/logo-wordmark-dark-nav.webp',
  'og-image.png',
  'favicon.ico',
  'favicon.svg',
  'apple-touch-icon.png',
  'manifest.webmanifest',
];

const missing = requiredOutputs.filter(
  (rel) => !fs.existsSync(path.join(distDir, ...rel.split('/'))),
);

if (missing.length > 0) {
  throw new Error(`Postbuild verification failed. Missing in dist/: ${missing.join(', ')}`);
}

// Verify all PDFs start with %PDF-
for (const rel of legalPdfs) {
  const bytes = fs.readFileSync(path.join(distDir, ...rel.split('/')));
  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw new Error(`Invalid PDF header in dist/${rel}`);
  }
}

// Verify self-hosted fonts are valid wOF2 and ZERO Google Fonts CDN refs exist in dist/
const distFontsDir = path.join(distDir, 'assets', 'fonts');
const woff2Files = fs.readdirSync(distFontsDir).filter((f) => f.endsWith('.woff2'));
if (woff2Files.length < 10) {
  throw new Error(`Expected self-hosted .woff2 files in dist/assets/fonts/, found ${woff2Files.length}`);
}
for (const fn of woff2Files) {
  const header = fs.readFileSync(path.join(distFontsDir, fn)).subarray(0, 4).toString('ascii');
  if (header !== 'wOF2') {
    throw new Error(`Invalid WOFF2 file in dist/assets/fonts/${fn}`);
  }
}

function scanForGoogleFonts(dir) {
  const hits = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      hits.push(...scanForGoogleFonts(fp));
    } else if (/\.(html|css|js|mjs)$/i.test(entry.name)) {
      const content = fs.readFileSync(fp, 'utf8');
      if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(content)) {
        hits.push(path.relative(distDir, fp));
      }
    }
  }
  return hits;
}
const gfontHits = scanForGoogleFonts(distDir);
if (gfontHits.length > 0) {
  throw new Error(`External Google Fonts CDN reference found in dist/: ${gfontHits.join(', ')}`);
}

// 5. Automated validation of Meowoirs legal pages, sitemap coverage, internal routes, and responsive tables
const meowoirsLegalRoutes = [
  '/privacy/meowoirs',
  '/gdpr/meowoirs',
  '/kvkk/meowoirs',
  '/terms/meowoirs',
  '/disclaimer/meowoirs',
];

const bannedTechnicalPatterns = [
  /\.txt\b/i,
  /SharedPreferences/,
  /FirebaseInitProvider/,
  /diagnostics_consent_enabled/,
  /legal_consent_history/,
  /meowoirs_database/,
  /meowoirs_photos/,
  /data_extraction_rules/,
  /allowBackup/,
  /fullBackupContent/,
  /SanitizedCrashException/,
  /LocalDatabaseException/,
  /key_launch_count/,
  /key_current_threshold/,
  /key_total_launches/,
  /purchases_flutter/,
  /canRequestAds/,
  /setCrashlyticsCollectionEnabled/,
  /deleteUnsentReports/,
  /firebase_data_collection_default_enabled/,
  /firebase_crashlytics_collection_enabled/,
  /FirebaseCrashlyticsCollectionEnabled/,
  /NSUserTrackingUsageDescription/,
  /NSPrivacyTracking/,
  /NSPhotoLibraryUsageDescription/,
  /requestConsentInfoUpdate/,
];

for (const route of meowoirsLegalRoutes) {
  const htmlPath = path.join(distDir, `${route.slice(1)}.html`);
  const html = fs.readFileSync(htmlPath, 'utf8');

  for (const pattern of bannedTechnicalPatterns) {
    if (pattern.test(html)) {
      throw new Error(`Banned technical identifier matched (${pattern}) in dist${route}.html`);
    }
  }

  for (const targetRoute of meowoirsLegalRoutes) {
    if (!html.includes(`href="${targetRoute}"`)) {
      throw new Error(`Missing internal legal link ${targetRoute} inside dist${route}.html`);
    }
    const targetFile = path.join(distDir, `${targetRoute.slice(1)}.html`);
    if (!fs.existsSync(targetFile)) {
      throw new Error(`Resolved target missing for ${targetRoute}: ${targetFile}`);
    }
  }
}

const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
for (const route of meowoirsLegalRoutes) {
  const fullLoc = `<loc>https://limanexstudio.com${route}</loc>`;
  if (!sitemapXml.includes(fullLoc)) {
    throw new Error(`dist/sitemap.xml missing ${fullLoc}`);
  }
}

for (const tablePage of ['kvkk/meowoirs.html', 'gdpr/meowoirs.html', 'kvkk/vitacase.html', 'gdpr/vitacase.html']) {
  const html = fs.readFileSync(path.join(distDir, ...tablePage.split('/')), 'utf8');
  if (!html.includes('class="legal-table"')) {
    throw new Error(`Expected responsive .legal-table in dist/${tablePage}`);
  }
  const tdWithoutLabel = /<td(?![^>]*data-label=)/i;
  if (tdWithoutLabel.test(html)) {
    throw new Error(`Found <td> without mobile data-label in dist/${tablePage}`);
  }
}

console.log(
  `Postbuild verified ${requiredOutputs.length} required outputs, ${woff2Files.length} self-hosted WOFF2 fonts, ${legalPdfs.length} legal PDFs, zero Google Fonts CDN refs, and legal checks in dist/.`,
);
