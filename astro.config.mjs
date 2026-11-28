import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// フォントは src/layouts/Base.astro で読み込む（本番は src/styles/fonts-local.css を自社配信、PREVIEW=1 のときだけ Google Fonts）
export default defineConfig({
  site: 'https://example.co.jp', // ドメイン決定後に差し替え
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
