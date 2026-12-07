import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'never' },
  // The CSP forbids inline scripts, so never inline bundled assets.
  vite: { build: { assetsInlineLimit: 0 } },
});
