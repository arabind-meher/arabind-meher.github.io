import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Downloaded at build time and served from this site, not from a font service.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-body',
      weights: [400, 600],
      styles: ['normal'],
    },
  ],
});
