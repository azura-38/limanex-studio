import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'public', 'legal-pdfs');
const tmpDir = path.join(os.tmpdir(), 'limanex-legal-pdfs-build');

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];
const browserPath = chromeCandidates.find((p) => fs.existsSync(p));
if (!browserPath) {
  throw new Error('No headless Chromium/Chrome/Edge binary found for PDF generation.');
}

const docs = [
  {
    src: 'privacy/vitacase.html',
    pdf: 'VitaCase-Privacy-Policy-EN-v1.2.1.pdf',
    app: 'VitaCase (com.limanex.vitacase)',
    lang: 'en',
  },
  {
    src: 'terms/vitacase.html',
    pdf: 'VitaCase-Terms-of-Service-EN-v1.2.1.pdf',
    app: 'VitaCase (com.limanex.vitacase)',
    lang: 'en',
  },
  {
    src: 'disclaimer/vitacase.html',
    pdf: 'VitaCase-Medical-Legal-Disclaimer-EN-v1.2.1.pdf',
    app: 'VitaCase (com.limanex.vitacase)',
    lang: 'en',
  },
  {
    src: 'gdpr/vitacase.html',
    pdf: 'VitaCase-GDPR-Privacy-Notice-EN-v1.2.1.pdf',
    app: 'VitaCase (com.limanex.vitacase)',
    lang: 'en',
  },
  {
    src: 'kvkk/vitacase.html',
    pdf: 'VitaCase-KVKK-Aydinlatma-Metni-TR-v1.2.1.pdf',
    app: 'VitaCase (com.limanex.vitacase)',
    lang: 'tr',
  },
  {
    src: 'privacy/meowoirs.html',
    pdf: 'Meowoirs-Privacy-Policy-EN-v1.2.pdf',
    app: 'Meowoirs (com.limanex.meowoirs)',
    lang: 'en',
  },
  {
    src: 'terms/meowoirs.html',
    pdf: 'Meowoirs-Terms-of-Service-EN-v1.2.pdf',
    app: 'Meowoirs (com.limanex.meowoirs)',
    lang: 'en',
  },
  {
    src: 'disclaimer/meowoirs.html',
    pdf: 'Meowoirs-Veterinary-Disclaimer-EN-v1.2.pdf',
    app: 'Meowoirs (com.limanex.meowoirs)',
    lang: 'en',
  },
  {
    src: 'gdpr/meowoirs.html',
    pdf: 'Meowoirs-GDPR-Privacy-Notice-EN-v1.2.pdf',
    app: 'Meowoirs (com.limanex.meowoirs)',
    lang: 'en',
  },
  {
    src: 'kvkk/meowoirs.html',
    pdf: 'Meowoirs-KVKK-Aydinlatma-Metni-TR-v1.2.pdf',
    app: 'Meowoirs (com.limanex.meowoirs)',
    lang: 'tr',
  },
];

// Read local wordmark light PNG as data URI so PDF header shows the official new logo offline
const wordmarkLightPath = path.join(root, 'assets', 'logo-wordmark-light.png');
const wordmarkDataUri = `data:image/png;base64,${fs.readFileSync(wordmarkLightPath).toString('base64')}`;

const profileDir = path.join(tmpDir, 'chrome-profile');
fs.mkdirSync(profileDir, { recursive: true });

for (const doc of docs) {
  const srcPath = path.join(root, ...doc.src.split('/'));
  const html = fs.readFileSync(srcPath, 'utf8');

  const articleMatch = html.match(/<article class="legal-article">([\s\S]*?)<\/article>/i);
  if (!articleMatch) {
    throw new Error(`Could not find <article class="legal-article"> inside ${doc.src}`);
  }
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);
  const canonicalUrl = canonicalMatch ? canonicalMatch[1] : `https://limanexstudio.com/${doc.src.replace(/\.html$/, '')}`;
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : doc.pdf;

  // Convert internal relative hrefs to canonical absolute URLs so PDF links remain clickable
  const articleHtml = articleMatch[1].replace(/href="\/(?!\/)([^"]*)"/g, 'href="https://limanexstudio.com/$1"');

  const printableHtml = `<!DOCTYPE html>
<html lang="${doc.lang}">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    @page {
      size: A4;
      margin: 12mm 13mm 12mm 13mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 8.8pt;
      line-height: 1.46;
      color: #14171F;
      background: #FFFFFF;
    }
    .pdf-top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5px solid #14171F;
      padding-bottom: 8px;
      margin-bottom: 14px;
    }
    .pdf-top-bar img {
      height: 18px;
      width: auto;
      display: block;
    }
    .pdf-top-meta {
      text-align: right;
      font-size: 7.4pt;
      color: #4B5263;
      line-height: 1.3;
    }
    .legal-header {
      border-bottom: 1px solid #D9D5CC;
      padding-bottom: 10px;
      margin-bottom: 14px;
    }
    .stamp {
      display: inline-flex;
      gap: 8px;
      align-items: center;
      font-size: 7.5pt;
      color: #4B5263;
      margin-bottom: 6px;
    }
    .stamp-num {
      background: #EFECE5;
      color: #14171F;
      font-family: 'Consolas', monospace;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 3px;
    }
    h1.page-title {
      font-size: 17pt;
      line-height: 1.2;
      margin: 0 0 6px;
      color: #14171F;
    }
    .legal-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      font-size: 7.8pt;
      color: #4B5263;
    }
    h2.legal-h2 {
      font-size: 11.4pt;
      margin: 16px 0 6px;
      color: #14171F;
      border-bottom: 1px solid #E8E4DC;
      padding-bottom: 3px;
      break-after: avoid;
    }
    h3.legal-h3 {
      font-size: 9.6pt;
      margin: 11px 0 4px;
      color: #14171F;
      break-after: avoid;
    }
    p.legal-p {
      margin: 0 0 8px;
      color: #2A2E39;
    }
    ul.legal-bullets, ul.legal-no-list {
      margin: 0 0 9px;
      padding-left: 18px;
      color: #2A2E39;
    }
    ul.legal-no-list {
      list-style: disc;
    }
    ul.legal-no-list svg {
      display: none;
    }
    li {
      margin-bottom: 4px;
    }
    .callout {
      background: #F7F6F2;
      border: 1px solid #DDD8CE;
      border-left: 3.5px solid #1F4FD8;
      border-radius: 4px;
      padding: 9px 12px;
      margin: 10px 0 12px;
      break-inside: avoid;
    }
    .callout--warn {
      background: #FEF6E2;
      border-color: #E8C97E;
      border-left-color: #D9A441;
      color: #5A3D06;
    }
    .callout-title {
      font-weight: 700;
      font-size: 8.8pt;
      margin-bottom: 3px;
    }
    .callout-body {
      margin: 0;
      font-size: 8.2pt;
    }
    code {
      font-family: 'Consolas', monospace;
      font-size: 8pt;
      background: #EFECE5;
      padding: 0.5px 3px;
      border-radius: 2px;
    }
    a {
      color: #1642C4;
      text-decoration: underline;
    }
    .legal-table-wrap {
      margin: 8px 0 12px;
    }
    table.legal-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.5pt;
      line-height: 1.35;
    }
    .legal-table th {
      background: #EFECE5;
      color: #14171F;
      text-align: left;
      padding: 5px 6px;
      border: 1px solid #D9D5CC;
      font-weight: 700;
    }
    .legal-table td {
      padding: 5px 6px;
      border: 1px solid #E2DED5;
      vertical-align: top;
      color: #2A2E39;
    }
    .legal-table tr {
      break-inside: avoid;
    }
    .sr-only {
      display: none;
    }
    .pdf-footer {
      margin-top: 12px;
      padding-top: 6px;
      border-top: 1px solid #D9D5CC;
      font-size: 7.2pt;
      color: #4B5263;
      display: flex;
      justify-content: space-between;
      gap: 12px;
      break-inside: avoid;
    }
  </style>
</head>
<body>
  <div class="pdf-top-bar">
    <img src="${wordmarkDataUri}" alt="LIMANEX" />
    <div class="pdf-top-meta">
      <div><strong>${doc.app}</strong></div>
      <div>Canonical: ${canonicalUrl}</div>
    </div>
  </div>
  <main>
    ${articleHtml}
  </main>
  <footer class="pdf-footer">
    <span>Official Verbatim Legal Copy · © 2026 Limanex Studio</span>
    <span>Source: ${canonicalUrl}</span>
  </footer>
</body>
</html>`;

  const tmpHtml = path.join(tmpDir, doc.pdf.replace(/\.pdf$/i, '.html'));
  const tmpPdf = path.join(tmpDir, doc.pdf);
  const finalPdf = path.join(outDir, doc.pdf);

  fs.writeFileSync(tmpHtml, printableHtml, 'utf8');
  if (fs.existsSync(tmpPdf)) fs.unlinkSync(tmpPdf);

  const fileUrl = `file:///${tmpHtml.replace(/\\/g, '/')}`;
  const res = spawnSync(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${tmpPdf}`,
      fileUrl,
    ],
    { encoding: 'utf8' },
  );

  if (!fs.existsSync(tmpPdf)) {
    throw new Error(`PDF generation failed for ${doc.pdf} (exit=${res.status}): ${res.stderr}`);
  }

  const bytes = fs.readFileSync(tmpPdf);
  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw new Error(`Invalid PDF header generated for ${doc.pdf}`);
  }

  fs.copyFileSync(tmpPdf, finalPdf);
  console.log(`Generated ${doc.pdf} (${(bytes.length / 1024).toFixed(1)} KB)`);
}

console.log(`All ${docs.length} official legal PDF packages generated under public/legal-pdfs/.`);
