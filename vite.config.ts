import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const rootPublicFiles = ['manifest.webmanifest', 'sw.js', 'kox-icon.svg', 'kox-icon-192.png', 'kox-icon-512.png'];

export default defineConfig({
  // Relative URLs are essential for GitHub Pages project sites such as /Kox-V2/.
  base: './',
  plugins: [react(), tailwindcss(), {
    name: 'copy-root-public-assets',
    apply: 'build',
    closeBundle(error?: Error) {
      if (error) return;
      const distDir = path.resolve(process.cwd(), 'dist');
      for (const name of rootPublicFiles) {
        const source = path.resolve(process.cwd(), name);
        if (fs.existsSync(source)) fs.copyFileSync(source, path.join(distDir, name));
      }
    },
  }],
  resolve: { alias: { '@': path.resolve(process.cwd(), '.') } },
  server: { hmr: process.env.DISABLE_HMR !== 'true', watch: process.env.DISABLE_HMR === 'true' ? null : {} },
});
