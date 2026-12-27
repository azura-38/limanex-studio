import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');

const vercelRewrites: Record<string, string> = {
  '/legal': '/privacy/index.html',
  '/privacy.html': '/privacy/meowoirs.html',
  '/apps/vitacase/legal': '/legal/vitacase.html',
  '/apps/vitacase/privacy': '/privacy/vitacase.html',
  '/apps/vitacase/terms': '/terms/vitacase.html',
  '/apps/vitacase/disclaimer': '/disclaimer/vitacase.html',
  '/apps/vitacase/gdpr': '/gdpr/vitacase.html',
  '/apps/vitacase/kvkk': '/kvkk/vitacase.html',
  '/apps/vitacase/delete-account': '/delete-account.html',
  '/apps/meowoirs/privacy': '/privacy/meowoirs.html',
  '/apps/meowoirs/terms': '/terms/meowoirs.html',
  '/apps/meowoirs/disclaimer': '/disclaimer/meowoirs.html',
  '/apps/meowoirs/kvkk': '/kvkk/meowoirs.html',
  '/apps/meowoirs/gdpr': '/gdpr/meowoirs.html',
};

function cleanUrlsPreviewPlugin(): Plugin {
  return {
    name: 'limanex-clean-urls-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url) {
          next();
          return;
        }
        const [rawPath, query] = req.url.split('?');
        const normalized = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
        const suffix = query ? `?${query}` : '';

        if (vercelRewrites[normalized]) {
          req.url = `${vercelRewrites[normalized]}${suffix}`;
          next();
          return;
        }

        if (normalized !== '/' && !path.extname(normalized)) {
          const htmlCandidate = path.join(distDir, `${normalized.slice(1)}.html`);
          const indexCandidate = path.join(distDir, normalized.slice(1), 'index.html');
          if (fs.existsSync(htmlCandidate)) {
            req.url = `${normalized}.html${suffix}`;
          } else if (fs.existsSync(indexCandidate)) {
            req.url = `${normalized}/index.html${suffix}`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), cleanUrlsPreviewPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'static',
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/@astryxdesign/core')) {
            return 'vendor-astryx';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
        },
      },
      input: {
        main: path.resolve(rootDir, 'index.html'),
        apps: path.resolve(rootDir, 'apps.html'),
        vitacase: path.resolve(rootDir, 'apps/vitacase.html'),
        meowoirs: path.resolve(rootDir, 'apps/meowoirs.html'),
        games: path.resolve(rootDir, 'games.html'),
        ai: path.resolve(rootDir, 'ai.html'),
        contact: path.resolve(rootDir, 'contact.html'),
        about: path.resolve(rootDir, 'about.html'),
        websitePrivacy: path.resolve(rootDir, 'website-privacy.html'),
        terms: path.resolve(rootDir, 'terms.html'),
        legalNotice: path.resolve(rootDir, 'legal-notice.html'),
        support: path.resolve(rootDir, 'support.html'),
        press: path.resolve(rootDir, 'press.html'),
        cookies: path.resolve(rootDir, 'cookies.html'),
        deleteAccount: path.resolve(rootDir, 'delete-account.html'),
        legalCenter: path.resolve(rootDir, 'privacy/index.html'),
        notFound: path.resolve(rootDir, '404.html'),
      },
    },
  },
});
