import { defineConfig } from 'astro/config';

// Vercel sets this at build time to the production domain, custom domain included,
// so canonical and Open Graph URLs follow the domain without a code change.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domain ? `https://${domain}` : 'http://localhost:4321',
  build: { inlineStylesheets: 'always' },
});
