import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://07starmarketing.com',

  // Sharp powers astro:assets, so <Image> emits WebP at build time.
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },

  devToolbar: { enabled: false },

  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
