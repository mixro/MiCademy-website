import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { seoPlugin } from './scripts/seo.mjs';
import { offlinePlugin } from './scripts/offline.mjs';

// Pages use clean URLs (/m/ed/notes/…), so assets need an absolute base. It is "/" on Netlify
// (micademy.micepdev.com); the GitHub Pages workflow sets BASE_PATH=/<repo>/.
export default defineConfig({
  plugins: [react(), seoPlugin(), offlinePlugin()],
  base: process.env.BASE_PATH || '/',
  build: { chunkSizeWarningLimit: 800 },
});
