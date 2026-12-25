import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://pablomaximo.github.io',
  devToolbar: { enabled: false },
  server: { port: 3000, host: '0.0.0.0' },
});
