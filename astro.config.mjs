import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import robotsTxt from '@itsmatteomanf/astro-robots-txt';
import llmsTxt from '@alexcarol/astro-llms-txt';
import { copyFile } from 'node:fs/promises';

export default defineConfig({
  site: 'https://www.autolauko.cz',
  output: 'static',
  integrations: [
    sitemap(),
    robotsTxt({ sitemapBaseFileName: 'sitemap' }),
    llmsTxt({ name: 'AUTO LAUKÓ', excludedPaths: ['404'] }),
    {
      name: 'sitemap-compatible-url',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
  server: { host: '127.0.0.1', port: 8080 },
});
