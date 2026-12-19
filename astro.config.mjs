// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // SITE_URL is only set for a local mockup, so share pictures and canonical links point at the copy being looked at.
  site: process.env.SITE_URL || 'https://will-ward.com',
  compressHTML: true,
  // One request per page: the stylesheet is small enough to ride along in the HTML.
  build: { inlineStylesheets: 'always' },
});
