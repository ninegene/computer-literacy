import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'never' },
  // Dev and preview port, unique per repo so dev servers from different repos can run
  // together (workspace port registry: ninegene/.github AGENTS-base.md, "Local dev ports").
  server: { host: '127.0.0.1', port: 4430 },
  // The CSP forbids inline scripts, so never inline bundled assets.
  vite: { server: { strictPort: true }, build: { assetsInlineLimit: 0 } },
});
