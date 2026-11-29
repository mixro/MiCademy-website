// Build-time SEO/GEO helpers. Everything is generated from src/content/modules.json,
// so the structured data, sitemap and llms.txt stay in step with the content.
import { readFileSync } from 'node:fs';

export const SITE = 'https://micademy.micepdev.com/';
const NAME = 'MiCademy';
const DESC = 'Free study notes, quizzes, flashcards and formula sheets for Electrical Engineering modules: real-time systems, digital control, electric drives, power electronics and project management.';

const load = () => {
  const raw = JSON.parse(readFileSync(new URL('../src/content/modules.json', import.meta.url), 'utf8'));
  return raw.modules || raw;
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const modUrl = (m) => `${SITE}#/m/${m.id}`;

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

// Plain HTML summary inside <noscript>, for crawlers and AI agents that do not run JavaScript.
function staticSummary(mods) {
  const items = mods.map((m) => `<li><h3><a href="${modUrl(m)}">${esc(m.title)}</a> (${esc(m.code)}, ${m.credits} credits)</h3><p>${esc(m.summary)}</p><p>Chapters: ${m.chapters.map((c) => esc(c.title)).join('; ')}.</p></li>`).join('');
  return `<noscript><main><h1>${NAME}: Electrical Engineering study notes</h1><p>${esc(DESC)}</p><h2>Modules</h2><ul>${items}</ul></main></noscript>`;
}

export function llmsTxt(mods = load()) {
  const lines = [
    `# ${NAME}`, '',
    `> ${DESC}`, '',
    `${NAME} is a free web app for undergraduate Electrical Engineering students. Each module has chapter notes with worked examples and rendered equations, a quiz (practice mode with explanations and a timed exam mode), flashcards, a printable formula sheet, worked tutorial solutions and past papers. Progress is saved in the browser; there is no sign-up.`, '',
    `- Site: ${SITE}`,
    `- Cost: free`,
    `- Language: English`,
    `- Pages are client-rendered; module pages live at ${SITE}#/m/<module-id>`, '',
    '## Modules', '',
  ];
  for (const m of mods) {
    lines.push(`### ${m.title} (${m.code}, ${m.credits} credits)`, '', `- URL: ${modUrl(m)}`, `- ${m.summary}`, `- Chapters: ${m.chapters.map((c) => c.title).join('; ')}`);
    if (m.tutorials?.length) lines.push(`- Tutorials and worked solutions: ${m.tutorials.map((t) => t.title).join('; ')}`);
    lines.push('');
  }
  return lines.join('\n');
}

export function sitemap(mods = load()) {
  const day = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}</loc><lastmod>${day}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n  <url><loc>${SITE}llms.txt</loc><lastmod>${day}</lastmod><changefreq>weekly</changefreq><priority>0.3</priority></url>\n</urlset>\n`;
}

// Vite plugin: injects JSON-LD and the static summary into index.html, and emits llms.txt and sitemap.xml.
export function seoPlugin() {
  return {
    name: 'micademy-seo',
    transformIndexHtml() {
      const mods = load();
      return [
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(jsonLd(mods)), injectTo: 'head' },
        { tag: 'div', attrs: { id: 'seo-summary' }, children: staticSummary(mods), injectTo: 'body' },
      ];
    },
    generateBundle() {
      const mods = load();
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(mods) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(mods) });
    },
  };
}
