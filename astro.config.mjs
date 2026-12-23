import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://itb-stikom-bali-website-homepage-re.vercel.app',
  // sejarah.html, bukan sejarah/index.html: tautan lama tetap berlaku lewat cleanUrls Vercel
  build: { format: 'file' },
  trailingSlash: 'never',
});
