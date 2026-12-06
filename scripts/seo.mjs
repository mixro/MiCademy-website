// Build-time SEO/GEO helpers. Everything is generated from src/content, so the structured data,
// sitemap, llms.txt and the per-page HTML stay in step with the content.
//
// The app is a single-page React app with clean URLs (/m/ed/notes/01-introduction). After the
// build, this plugin writes one static HTML file per route (for example dist/m/ed/notes/01-introduction.html)
// with that page's own title, description, canonical URL and readable content. Search engines
// get a real page for every chapter and tutorial, hosts need no rewrite rules, and the React app
// takes over as soon as it loads.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { md } from '../src/lib/markdown.js';
import { pageMeta, TAB_LABELS, HOME_DESC } from '../src/lib/meta.js';

export const SITE = 'https://micademy.micepdev.com/';
const NAME = 'MiCademy';
const DESC = HOME_DESC;
const CONTENT = new URL('../src/content/', import.meta.url);

const load = () => {
  const raw = JSON.parse(readFileSync(new URL('modules.json', CONTENT), 'utf8'));
  return raw.modules || raw;
};
const read = (m, file) => {
  try { return readFileSync(new URL(`${m.id}/${file}`, CONTENT), 'utf8'); } catch { return ''; }
};
const readJson = (m, file) => {
  const s = file ? read(m, file) : '';
  try { return s ? JSON.parse(s) : null; } catch { return null; }
};
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (path) => SITE + path.replace(/^\//, '');
const modUrl = (m) => abs(`/m/${m.id}`);

// Every route the app has. `index` routes go in the sitemap.
export function routes(mods = load()) {
  const list = ['/', '/modules', '/search', '/progress'];
  for (const m of mods) {
    list.push(`/m/${m.id}`);
    for (const tab of Object.keys(TAB_LABELS)) list.push(`/m/${m.id}/${tab}`);
    for (const c of m.chapters) list.push(`/m/${m.id}/notes/${c.id}`);
    for (const x of m.tutorials || []) list.push(`/m/${m.id}/tutorials/${x.id}`);
    if (m.quiz) list.push(`/m/${m.id}/quiz/practice`, `/m/${m.id}/quiz/exam`);
  }
  return list;
}

function jsonLd(mods) {
  const org = { '@type': 'EducationalOrganization', '@id': `${SITE}#org`, name: NAME, url: SITE, logo: `${SITE}icon-512.png` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite', '@id': `${SITE}#website`, name: NAME, url: SITE, description: DESC, inLanguage: 'en',
        publisher: { '@id': `${SITE}#org` },
      },
      {
        '@type': 'WebApplication', name: NAME, url: SITE, applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any (web browser)', isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        featureList: ['Chapter notes with equations', 'Practice and timed exam quizzes', 'Flashcards', 'Printable formula sheets', 'Progress tracking', 'Light and dark mode'],
      },
      {
        '@type': 'ItemList', name: `${NAME} modules`,
        itemListElement: mods.map((m, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'Course', name: m.title, courseCode: m.code, url: modUrl(m), description: m.summary,
            educationalLevel: 'Undergraduate', inLanguage: 'en', isAccessibleForFree: true,
            numberOfCredits: m.credits, about: 'Electrical Engineering',
            provider: { '@id': `${SITE}#org` },
            hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: `${m.chapters.length} chapters` },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', category: 'Free' },
          },
        })),
      },
    ],
  };
}

// Breadcrumbs for module, chapter and tutorial pages.
function breadcrumbLd(mods, path) {
  const p = path.split('/').filter(Boolean);
  if (p[0] !== 'm') return null;
  const m = mods.find((x) => x.id === p[1]);
  if (!m) return null;
  const items = [['Modules', abs('/modules')], [m.title, modUrl(m)]];
  if (p[2] === 'notes' && p[3]) {
    const c = m.chapters.find((x) => x.id === p[3]);
    if (c) items.push([c.title, abs(path)]);
  } else if (p[2] === 'tutorials' && p[3]) {
    const x = (m.tutorials || []).find((y) => y.id === p[3]);
    if (x) items.push([x.title, abs(path)]);
  } else if (p[2] && p[2] !== 'notes' && TAB_LABELS[p[2]]) {
    items.push([TAB_LABELS[p[2]], abs(path)]);
  }
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
}

export function llmsTxt(mods = load()) {
  const lines = [
    `# ${NAME}`, '',
    `> ${DESC}`, '',
    `${NAME} is a free web app for undergraduate Electrical Engineering students. Each module has chapter notes with worked examples and rendered equations, a quiz (practice mode with explanations and a timed exam mode), flashcards, a printable formula sheet, worked tutorial solutions and past papers. Progress is saved in the browser; there is no sign-up.`, '',
    `- Site: ${SITE}`,
    `- Cost: free`,
    `- Language: English`,
    `- Every page is a plain HTML page: modules at ${SITE}m/<module-id>, chapters at ${SITE}m/<module-id>/notes/<chapter-id>, tutorials at ${SITE}m/<module-id>/tutorials/<tutorial-id>`, '',
    '## Modules', '',
  ];
  for (const m of mods) {
    lines.push(`### ${m.title} (${m.code}, ${m.credits} credits)`, '', `- URL: ${modUrl(m)}`, `- ${m.summary}`);
    lines.push('- Chapters:');
    for (const c of m.chapters) lines.push(`  - [${c.title}](${abs(`/m/${m.id}/notes/${c.id}`)})`);
    if (m.tutorials?.length) {
      lines.push('- Tutorials and worked solutions:');
      for (const x of m.tutorials) lines.push(`  - [${x.title}](${abs(`/m/${m.id}/tutorials/${x.id}`)})`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function sitemap(mods = load()) {
  const day = new Date().toISOString().slice(0, 10);
  const prio = (path) => (path === '/' ? '1.0' : /^\/m\/[^/]+$/.test(path) ? '0.9' : path.includes('/notes/') || path.includes('/tutorials/') ? '0.8' : '0.6');
  const urls = routes(mods)
    .map((path) => [path, pageMeta(mods, path)])
    .filter(([path, meta]) => !meta.noindex && meta.canonical === path)
    .map(([path]) => `  <url><loc>${abs(path)}</loc><lastmod>${day}</lastmod><changefreq>weekly</changefreq><priority>${prio(path)}</priority></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// ---- Static page content (shown to crawlers and to anyone without JavaScript) ----

function bodyFor(mods, path, base) {
  const href = (to) => esc(base + to.replace(/^\//, ''));
  const a = (to, text) => `<a href="${href(to)}">${esc(text)}</a>`;
  const nav = `<nav>${a('/', NAME)} · ${a('/modules', 'Modules')} · ${a('/search', 'Search')}</nav>`;
  const modList = () => `<ul>${mods.map((m) => `<li><h3>${a(`/m/${m.id}`, m.title)} (${esc(m.code)}, ${m.credits} credits)</h3><p>${esc(m.summary)}</p><ul>${m.chapters.map((c) => `<li>${a(`/m/${m.id}/notes/${c.id}`, c.title)}</li>`).join('')}</ul></li>`).join('')}</ul>`;
  const tabs = (m) => `<p>${Object.entries(TAB_LABELS).map(([k, label]) => a(k === 'notes' ? `/m/${m.id}` : `/m/${m.id}/${k}`, label)).join(' · ')}</p>`;
  const head = (m) => `<p>${a('/modules', 'Modules')} › ${a(`/m/${m.id}`, m.title)}</p>`;

  const p = path.split('/').filter(Boolean);
  if (!p.length || p[0] === 'modules') {
    const h1 = p.length ? 'All modules' : `${NAME}: Electrical Engineering study notes`;
    return `${nav}<main><h1>${esc(h1)}</h1><p>${esc(DESC)}</p><h2>Modules</h2>${modList()}</main>`;
  }
  if (p[0] === 'search') return `${nav}<main><h1>Search</h1><p>Search every chapter of every module.</p>${modList()}</main>`;
  if (p[0] === 'progress') return `${nav}<main><h1>Your progress</h1><p>Chapters done and quiz scores are saved in this browser.</p></main>`;

  const m = p[0] === 'm' && mods.find((x) => x.id === p[1]);
  if (!m) return `${nav}<main><h1>Page not found</h1><p>${a('/modules', 'Go to all modules')}</p></main>`;
  const intro = `<h1>${esc(m.title)}</h1><p>${esc(m.code)} · ${m.credits} credits · ${esc(m.category)}</p><p>${esc(m.summary)}</p>${tabs(m)}`;
  const tab = p[2] || 'notes';

  if (p.length <= 3 && tab === 'notes') {
    const tuts = (m.tutorials || []).length ? `<h2>Tutorials and worked solutions</h2><ul>${m.tutorials.map((x) => `<li>${a(`/m/${m.id}/tutorials/${x.id}`, x.title)}${x.summary ? `: ${esc(x.summary)}` : ''}</li>`).join('')}</ul>` : '';
    return `${nav}<main>${head(m)}${intro}<h2>Chapters</h2><ol>${m.chapters.map((c) => `<li>${a(`/m/${m.id}/notes/${c.id}`, c.title)}: ${esc(c.summary)}</li>`).join('')}</ol>${tuts}</main>`;
  }
  if (p.length === 3) {
    let body = '';
    if (tab === 'formulas') {
      const f = readJson(m, m.formulas) || [];
      body = `<h2>Formula sheet</h2><dl>${f.map((x) => `<dt>${esc(x.title)}</dt><dd>${md(`$$${x.tex}$$`)}${x.note ? md(x.note) : ''}</dd>`).join('')}</dl>`;
    } else if (tab === 'flashcards') {
      const f = readJson(m, m.flashcards) || [];
      body = `<h2>Flashcards</h2><dl>${f.map((x) => `<dt>${md(x.front, true)}</dt><dd>${md(x.back)}</dd>`).join('')}</dl>`;
    } else if (tab === 'quiz') {
      const q = readJson(m, m.quiz);
      const n = q?.questions?.length || 0;
      body = `<h2>Quizzes</h2><p>${n} questions. ${a(`/m/${m.id}/quiz/practice`, 'Practice mode')} shows an explanation after each answer; ${a(`/m/${m.id}/quiz/exam`, 'exam mode')} is timed.</p>`;
    } else if (tab === 'tutorials') {
      body = `<h2>Tutorials</h2><ul>${(m.tutorials || []).map((x) => `<li>${a(`/m/${m.id}/tutorials/${x.id}`, x.title)}${x.summary ? `: ${esc(x.summary)}` : ''}</li>`).join('')}</ul>`;
    } else if (tab === 'papers') {
      body = `<h2>Past papers</h2><ul>${(m.papers || []).map((x) => `<li><a href="${esc(`${base}papers/${m.id}/${x.file}`)}">${esc(x.title)}</a>${x.year ? ` (${esc(x.year)})` : ''}</li>`).join('')}</ul>`;
    }
    return `${nav}<main>${head(m)}${intro}${body}</main>`;
  }
  if (tab === 'notes') {
    const i = m.chapters.findIndex((c) => c.id === p[3]);
    const c = m.chapters[i];
    if (!c) return `${nav}<main><h1>Page not found</h1></main>`;
    const prev = m.chapters[i - 1];
    const next = m.chapters[i + 1];
    const pager = `<p>${prev ? `Previous: ${a(`/m/${m.id}/notes/${prev.id}`, prev.title)}` : ''}${prev && next ? ' · ' : ''}${next ? `Next: ${a(`/m/${m.id}/notes/${next.id}`, next.title)}` : ''}</p>`;
    let text = read(m, c.file) || `# ${c.title}`;
    if (!/^\s*# /.test(text)) text = `# ${c.title}\n\n${text}`;
    return `${nav}<main>${head(m)}<article>${md(text)}</article>${pager}</main>`;
  }
  if (tab === 'tutorials') {
    const x = (m.tutorials || []).find((y) => y.id === p[3]);
    if (!x) return `${nav}<main><h1>Page not found</h1></main>`;
    const text = read(m, x.file);
    const [introText, ...blocks] = text.split(/^## /m);
    const qs = blocks.map((b) => {
      const nl = b.indexOf('\n');
      const label = (nl < 0 ? b : b.slice(0, nl)).trim();
      const rest = nl < 0 ? '' : b.slice(nl + 1);
      const [q, ans = ''] = rest.split(/^::: ?answer\s*$/m);
      const answer = ans.replace(/^:::\s*$/m, '').trim();
      return `<section><h2>${esc(label)}</h2>${md(q.trim())}${answer ? `<h3>Answer</h3>${md(answer)}` : ''}</section>`;
    }).join('');
    const title = /^\s*# /.test(introText) ? '' : `<h1>${esc(x.title)}</h1>`;
    return `${nav}<main>${head(m)}<article>${title}${md(introText.trim())}${qs}</article></main>`;
  }
  if (tab === 'quiz') return `${nav}<main>${head(m)}<h1>${esc(m.title)} ${p[3] === 'exam' ? 'timed exam' : 'practice quiz'}</h1><p>This quiz runs in the app.</p></main>`;
  return `${nav}<main><h1>Page not found</h1></main>`;
}

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function pageHtml(template, mods, path, base) {
  const meta = pageMeta(mods, path);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace('<div id="root"></div>', `<div id="root"><div class="prerender">${bodyFor(mods, path, base).replace(/src="\/images\//g, `src="${base}images/`)}</div></div>`);
  html = setMeta(html, 'name', 'description', meta.description);
  if (path !== '/') {
    html = setMeta(html, 'property', 'og:title', meta.title);
    html = setMeta(html, 'property', 'og:description', meta.description);
    html = setMeta(html, 'name', 'twitter:title', meta.title);
    html = setMeta(html, 'name', 'twitter:description', meta.description);
    // The site-wide JSON-LD belongs to the home page; inner pages get breadcrumbs instead.
    const crumbs = breadcrumbLd(mods, path);
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, crumbs ? `<script type="application/ld+json">${JSON.stringify(crumbs)}</script>` : '');
  }
  if (meta.canonical) {
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${abs(meta.canonical)}$2`);
    html = setMeta(html, 'property', 'og:url', abs(meta.canonical));
  } else {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
    html = setMeta(html, 'name', 'robots', 'noindex, follow');
  }
  return html;
}

// Vite plugin: injects the site-wide JSON-LD, emits llms.txt and sitemap.xml, and after the
// build writes one HTML file per route plus 404.html.
export function seoPlugin() {
  let outDir = 'dist';
  let base = '/';
  return {
    name: 'micademy-seo',
    configResolved(cfg) {
      outDir = resolve(cfg.root, cfg.build.outDir);
      base = cfg.base;
    },
    transformIndexHtml() {
      return [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(jsonLd(load())), injectTo: 'head' }];
    },
    generateBundle() {
      const mods = load();
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(mods) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(mods) });
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const mods = load();
      const all = routes(mods);
      const write = (file, html) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html); };
      for (const path of all) {
        const html = pageHtml(template, mods, path, base);
        if (path === '/') { write(join(outDir, 'index.html'), html); continue; }
        // "/m/ed/notes/01-introduction" -> dist/m/ed/notes/01-introduction.html, which Netlify and
        // GitHub Pages serve at the URL without ".html". Routes that are also folders (/m/ed has
        // /m/ed/notes/... under it) get a folder index.html too, for hosts that add a trailing slash.
        write(join(outDir, `${path.slice(1)}.html`), html);
        if (all.some((x) => x.startsWith(`${path}/`))) write(join(outDir, path.slice(1), 'index.html'), html);
      }
      writeFileSync(join(outDir, '404.html'), pageHtml(template, mods, '/404', base));
    },
  };
}
