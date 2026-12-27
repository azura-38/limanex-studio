import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const distDir = path.join(root, 'dist');
const vercelConfig = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));

const rewriteMap = new Map(
  (vercelConfig.rewrites ?? []).map((r) => [r.source, r.destination]),
);

// 1. Ensure /terms does NOT rewrite to /terms/meowoirs.html
if (rewriteMap.get('/terms') === '/terms/meowoirs.html') {
  throw new Error('vercel.json still rewrites /terms to /terms/meowoirs.html!');
}

// 2. Ensure CSP does not include fonts.googleapis.com or fonts.gstatic.com
const cspHeader = (vercelConfig.headers ?? [])
  .flatMap((h) => h.headers ?? [])
  .find((kv) => kv.key.toLowerCase() === 'content-security-policy');
if (!cspHeader) throw new Error('Missing Content-Security-Policy header in vercel.json');
if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(cspHeader.value)) {
  throw new Error(`CSP still references Google Fonts: ${cspHeader.value}`);
}

// 3. Verify all required routes resolve in dist/
const routes = [
  '/',
  '/apps',
  '/apps/vitacase',
  '/apps/meowoirs',
  '/games',
  '/ai',
  '/about',
  '/contact',
  '/website-privacy',
  '/cookies',
  '/support',
  '/press',
  '/privacy',
  '/legal',
  '/legal/vitacase',
  '/privacy/vitacase',
  '/terms',
  '/terms/vitacase',
  '/terms/meowoirs',
  '/disclaimer/vitacase',
  '/disclaimer/meowoirs',
  '/kvkk/vitacase',
  '/kvkk/meowoirs',
  '/gdpr/vitacase',
  '/gdpr/meowoirs',
  '/delete-account',
  '/legal-notice',
];

function resolveRouteToFile(route) {
  const clean = route.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
  if (rewriteMap.has(clean)) {
    const target = rewriteMap.get(clean).replace(/^\//, '');
    return path.join(distDir, ...target.split('/'));
  }
  if (clean === '/') return path.join(distDir, 'index.html');
  const direct = path.join(distDir, ...clean.slice(1).split('/'));
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const htmlFile = `${direct}.html`;
  if (fs.existsSync(htmlFile)) return htmlFile;
  const indexHtml = path.join(direct, 'index.html');
  if (fs.existsSync(indexHtml)) return indexHtml;
  return null;
}

for (const route of routes) {
  const resolved = resolveRouteToFile(route);
  if (!resolved || !fs.existsSync(resolved)) {
    throw new Error(`Route failed to resolve in dist/: ${route}`);
  }
}
console.log(`PASS: All ${routes.length} required routes resolve cleanly in dist/.`);

// 4. Verify sitemap.xml includes all indexable routes and excludes 404
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
if (/\/404/i.test(sitemap)) {
  throw new Error('sitemap.xml must not include 404 page.');
}
for (const route of routes) {
  if (route === '/legal') continue; // alias rewrite
  const loc = `https://limanexstudio.com${route}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) {
    throw new Error(`sitemap.xml missing indexable route: ${loc}`);
  }
}
console.log('PASS: sitemap.xml covers all indexable routes and excludes 404.');

// 5. Verify internal href links, canonical, OG tags across all HTML files in dist/
function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(fp));
    else if (entry.name.endsWith('.html')) out.push(fp);
  }
  return out;
}

const htmlFiles = walkHtml(distDir);
let checkedLinks = 0;
const broken = [];

for (const fp of htmlFiles) {
  const rel = path.relative(distDir, fp);
  const html = fs.readFileSync(fp, 'utf8');

  if (rel !== '404.html') {
    if (!/<link[^>]+rel="canonical"/i.test(html)) {
      throw new Error(`Missing canonical link in dist/${rel}`);
    }
    if (!/property="og:title"/i.test(html) || !/property="og:image"/i.test(html)) {
      throw new Error(`Missing Open Graph tags in dist/${rel}`);
    }
  }

  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = match[1];
    if (href.startsWith('//')) continue;
    checkedLinks++;
    if (!resolveRouteToFile(href)) {
      broken.push(`${rel} -> ${href}`);
    }
  }
}

if (broken.length > 0) {
  throw new Error(`Broken internal links found:\n${broken.join('\n')}`);
}
console.log(`PASS: Verified canonical/OG on ${htmlFiles.length} HTML files and ${checkedLinks} internal href links (0 broken).`);

// 6. Basic secret scan across source files
const secretPatterns = [
  /re_[A-Za-z0-9]{20,}/,
  /sk-[A-Za-z0-9]{24,}/,
  /SUPABASE_SERVICE_ROLE_KEY\s*=\s*['"]?[A-Za-z0-9._-]{20,}/,
  /RESEND_API_KEY\s*=\s*['"]?[A-Za-z0-9._-]{15,}/,
];
const scanDirs = ['src', 'api', 'scripts', 'public'];
for (const d of scanDirs) {
  const full = path.join(root, d);
  if (!fs.existsSync(full)) continue;
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const fp = path.join(dir, e.name);
      if (e.isDirectory()) walk(fp);
      else if (/\.(ts|tsx|js|mjs|json|html|txt|env)$/i.test(e.name)) {
        const text = fs.readFileSync(fp, 'utf8');
        for (const pat of secretPatterns) {
          if (pat.test(text)) {
            throw new Error(`Potential hardcoded secret matched (${pat}) in ${path.relative(root, fp)}`);
          }
        }
      }
    }
  };
  walk(full);
}
console.log('PASS: Zero hardcoded secrets detected in src/, api/, scripts/, public/.');
