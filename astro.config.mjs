// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sebastianmarschall.com',
  build: {
    // Single page, tiny stylesheet — inline it so the page works from any
    // host (workers.dev preview URLs and the custom domain).
    inlineStylesheets: 'always',
  },
});
