import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';

const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://example.co.jp', // ドメイン決定後に差し替え
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        'site-fonts.css': fileURLToPath(new URL(preview ? './src/styles/fonts-preview.css' : './src/styles/fonts-local.css', import.meta.url)),
      },
    },
  },
});
