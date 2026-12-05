// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.sandford.systems',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
