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

// 1. Copy self-hosted media assets into dist/assets/
copyDirRecursive(path.join(root, 'assets'), path.join(distDir, 'assets'));

// 2. Copy the 7 verbatim legal HTML pages untouched
const verbatimLegalFiles = [
  'privacy/vitacase.html',
  'privacy/meowoirs.html',
  'terms/vitacase.html',
  'terms/meowoirs.html',
  'disclaimer/vitacase.html',
  'disclaimer/meowoirs.html',
  'kvkk/meowoirs.html',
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
const requiredOutputs = [
  'index.html',
  '404.html',
  'apps.html',
  'games.html',
  'ai.html',
  'contact.html',
  'support.html',
  'press.html',
  'cookies.html',
  'delete-account.html',
  'apps/vitacase.html',
  'apps/meowoirs.html',
  'privacy/index.html',
  ...verbatimLegalFiles,
  'styles.css',
  'main.js',
  'app-ads.txt',
  'ads.txt',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  '.well-known/security.txt',
  'assets/meowoirs-main-video.mp4',
  'assets/vitacase-icon.webp',
  'assets/meowoirs-icon.webp',
  'assets/logo-x-mark.png',
  'og-image.png',
  'favicon.ico',
];

const missing = requiredOutputs.filter(
  (rel) => !fs.existsSync(path.join(distDir, ...rel.split('/'))),
);

if (missing.length > 0) {
  throw new Error(`Postbuild verification failed. Missing in dist/: ${missing.join(', ')}`);
}

console.log(`Postbuild verified ${requiredOutputs.length} required outputs in dist/.`);
