import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://au-iptv.net',
  trailingSlash: 'always',
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile'
  }),
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/admin') &&
        !page.includes('/landing-v2') &&
        !page.includes('/landing-v3'),
      serialize(item) {
        const url = item.url;
        const legalPaths = ['/privacy/', '/terms/', '/refund/', '/dmca/', '/disclaimer/'];
        const moneyPaths = [
          '/iptv-australia/',
          '/iptv-services/',
          '/iptv-subscription/',
          '/best-iptv/',
          '/iptv-sports/',
          '/cable-alternative/'
        ];

        if (url === 'https://au-iptv.net/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (moneyPaths.some((p) => url.endsWith(p))) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (url.includes('/guides/') || url.includes('/locations/') || url.includes('/compare/')) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (legalPaths.some((p) => url.endsWith(p))) {
          item.priority = 0.3;
          item.changefreq = 'yearly';
        } else {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        }

        item.lastmod = new Date().toISOString();
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    inlineStylesheets: 'auto'
  }
});
