import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.autolauko.cz',
  output: 'static',
  server: { host: '127.0.0.1', port: 8080 },
});
