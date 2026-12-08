// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Keep `site` in sync with SITE.url in src/consts.ts. It only feeds canonical,
// Open Graph and sitemap URLs, so a stale value never breaks a fetch — but it
// does break link previews.
export default defineConfig({
  site: 'https://koma-site.sedna90377.workers.dev',
  integrations: [sitemap()],
  build: {
    // Emit /privacy/index.html so the URL is /privacy/ with no extension.
    format: 'directory',
  },
});
