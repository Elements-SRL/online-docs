// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  // Public URL (sitemap, SEO etc)
  site: 'https://docs.elements-ic.com',
  integrations: [
    starlight({
      title: 'EMCR User Guide',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' } },
      logo: {
        light: './src/assets/brand/elements-logo.png',
        dark: './src/assets/brand/elements-logo-white.png',
        alt: 'Elements',
      },
      favicon: '/favicon.png',
      customCss: ['./src/styles/elements.css'],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        { label: 'User Guide', items: [{ autogenerate: { directory: 'guide' } }] },
      ],
    }),
  ],
});
