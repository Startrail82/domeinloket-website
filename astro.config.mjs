import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL wordt in de workflow gezet. Tot het definitieve domein vastligt is dit een werkwaarde.
const site = process.env.SITE_URL || 'https://www.domeinloket.be';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: { prefixDefaultLocale: true },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'nl', locales: { nl: 'nl', en: 'en' } },
    }),
  ],
});
