import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Assets are referenced with an absolute base so the same bundle works from
// both `/` and `/de` (relative URLs would resolve to `/de/assets/...`).
// If you host under a sub-path (e.g. /portfolio/), change base accordingly.
//
// After the build, emit:
//   dist/de/index.html – German entry point (lang + title + description set
//                        for crawlers; the app also derives the language from
//                        the URL at runtime, so this is purely a bonus)
//   dist/404.html      – SPA fallback for static hosts such as GitHub Pages
//                        that have no rewrite rules
function localizedEntryPages() {
  let outDir = 'dist';
  return {
    name: 'localized-entry-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const deTitle = 'Farhan Abid Ivan · Applied-AI- &amp; Softwareentwickler';
      const deDescription =
        'Farhan Abid Ivan – Applied-AI- &amp; Softwareentwickler. Python, LangGraph, RAG, C#/.NET, SQL. Wohnhaft bei München.';
      const de = html
        .replace('<html lang="en">', '<html lang="de">')
        .replace(/<title>.*?<\/title>/, `<title>${deTitle}</title>`)
        .replace(/(<meta name="description" content=")[^"]*(")/, `$1${deDescription}$2`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, '$1https://faivan95.github.io/de/$2')
        .replace(/(<meta property="og:url" content=")[^"]*(")/, '$1https://faivan95.github.io/de/$2')
        .replace(/(<meta property="og:locale" content=")[^"]*(")/, '$1de_DE$2')
        .replace(/(<meta property="og:locale:alternate" content=")[^"]*(")/, '$1en_US$2')
        .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${deTitle}$2`)
        .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${deDescription}$2`)
        .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${deTitle}$2`)
        .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${deDescription}$2`);
      mkdirSync(resolve(outDir, 'de'), { recursive: true });
      writeFileSync(resolve(outDir, 'de', 'index.html'), de);
      writeFileSync(resolve(outDir, '404.html'), html);
    },
  };
}

export default defineConfig({
  plugins: [react(), localizedEntryPages()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
