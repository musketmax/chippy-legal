// @ts-check
import { defineConfig } from 'astro/config';

// Static-only site. Markdown in src/pages/*.md becomes routes:
//   privacy.md -> /privacy, terms.md -> /terms, index.md -> /
export default defineConfig({
  site: 'https://chippy.mediokr.uk',
});
