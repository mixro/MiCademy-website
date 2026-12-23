// Writes dist/sw.js: src/sw.js with the list of built files and their content hashes filled in.
// Any change to the site changes that list, which is what tells installed copies to update.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

// Not needed offline: files for search engines and link previews, and older font formats
// (every browser with service workers uses the woff2 fonts).
const SKIP = [/\.html$/, /\.(ttf|woff)$/, /\.map$/, /^(robots|llms)\.txt$/, /^sitemap\.xml$/, /^og-image\.jpg$/, /^icon-512\.png$/, /^sw\.js$/, /(^|\/)\./];

export function offlinePlugin() {
  let outDir = 'dist';
  let root = '.';
  return {
    name: 'micademy-offline',
    apply: 'build',
    configResolved(cfg) { root = cfg.root; outDir = resolve(cfg.root, cfg.build.outDir); },
    closeBundle: {
      order: 'post', // after scripts/seo.mjs has rewritten index.html
      sequential: true,
      handler() {
        const hash = (file) => createHash('sha256').update(readFileSync(join(outDir, file))).digest('hex').slice(0, 12);
        const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
          .filter((d) => d.isFile())
          .map((d) => relative(outDir, join(d.parentPath ?? d.path, d.name)).split(sep).join('/'))
          .filter((f) => !SKIP.some((re) => re.test(f)))
          .sort();
        const entry = (f) => [f.split('/').map(encodeURIComponent).join('/'), hash(f)];
        // The empty path is the app's start page, index.html.
        const core = [['', hash('index.html')], ...files.filter((f) => !f.startsWith('papers/')).map(entry)];
        const papers = files.filter((f) => f.startsWith('papers/')).map(entry);
        const sw = readFileSync(join(root, 'src/sw.js'), 'utf8')
          .replace('= __CORE__;', () => `= ${JSON.stringify(core)};`)
          .replace('= __PAPERS__;', () => `= ${JSON.stringify(papers)};`);
        writeFileSync(join(outDir, 'sw.js'), sw);
      },
    },
  };
}
