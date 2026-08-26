// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.sebastianmarschall.com',
  build: {
    // Single page, tiny stylesheet — inline it so the page works from any
    // base path (github.io preview URL and the custom domain).
    inlineStylesheets: 'always',
  },
});
