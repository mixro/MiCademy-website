import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { seoPlugin } from './scripts/seo.mjs';

// base './' keeps asset paths relative, so the build works on GitHub Pages
// (https://<user>.github.io/<repo>/) and on any other static host.
export default defineConfig({
  plugins: [react(), seoPlugin()],
  base: './',
  build: { chunkSizeWarningLimit: 800 },
});
