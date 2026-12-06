// Page titles and descriptions for every route. Shared by the app (to update the tab title
// while you browse) and by the build (scripts/seo.mjs writes them into each page's HTML).
// Pure: no browser or Vite APIs, so Node can import it too.

export const SITE_NAME = 'MiCademy';
export const HOME_TITLE = 'MiCademy · Electrical Engineering notes, quizzes and flashcards';
export const HOME_DESC = 'Free study notes, quizzes, flashcards and formula sheets for Electrical Engineering: real-time systems, digital control, electric drives, power electronics and project management.';

export const TAB_LABELS = {
  notes: 'Notes',
  quiz: 'Quizzes',
  flashcards: 'Flashcards',
  formulas: 'Formula sheet',
  tutorials: 'Tutorials',
  papers: 'Past papers',
};

const clip = (s, n = 158) => {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim();
  return t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…`;
};
const t = (s) => `${s} · ${SITE_NAME}`;

// Returns { title, description, noindex, canonical } for a path such as "/m/ed/notes/01-introduction".
// canonical is a path ("/m/ed"), or null when the page should not be indexed.
export function pageMeta(modules, pathname) {
  const path = `/${String(pathname || '/').replace(/^\/+|\/+$/g, '')}`;
  const p = path.split('/').filter(Boolean);
  const home = { title: HOME_TITLE, description: HOME_DESC, noindex: false, canonical: '/' };
  const notFound = { title: t('Page not found'), description: HOME_DESC, noindex: true, canonical: null };
  if (!p.length) return home;

  if (p.length === 1) {
    if (p[0] === 'modules') return { title: t('All Electrical Engineering modules'), description: clip(`Browse every MiCademy module: ${modules.map((m) => `${m.title} (${m.code})`).join(', ')}. Free notes, quizzes, flashcards and formula sheets.`), noindex: false, canonical: '/modules' };
    if (p[0] === 'search') return { title: t('Search'), description: 'Search every chapter of every MiCademy module.', noindex: true, canonical: null };
    if (p[0] === 'progress') return { title: t('Your progress'), description: 'Your chapters done and quiz scores, saved in this browser.', noindex: true, canonical: null };
    return notFound;
  }

  if (p[0] !== 'm') return notFound;
  const m = modules.find((x) => x.id === p[1]);
  if (!m) return notFound;
  const mod = `${m.title} (${m.code})`;

  if (p.length === 2 || (p.length === 3 && p[2] === 'notes')) {
    return { title: t(`${m.title} ${m.code} notes`), description: clip(`${m.title} (${m.code}) study notes: ${m.summary}`), noindex: false, canonical: `/m/${m.id}` };
  }
  if (p.length === 3) {
    const tab = p[2];
    if (!TAB_LABELS[tab] || tab === 'notes') return notFound;
    const desc = {
      quiz: `Practice quiz and timed exam for ${mod}, with explanations for every answer.`,
      flashcards: `Flashcards for ${mod}: key terms and ideas to revise.`,
      formulas: `Formula sheet for ${mod}: every key equation on one printable page.`,
      tutorials: `Tutorials, test papers and worked solutions for ${mod}.`,
      papers: `Past papers and exam scans for ${mod}.`,
    }[tab];
    return { title: t(`${m.title} ${TAB_LABELS[tab].toLowerCase()}`), description: clip(desc), noindex: false, canonical: `/m/${m.id}/${tab}` };
  }
  if (p.length === 4 && p[2] === 'notes') {
    const c = m.chapters.find((x) => x.id === p[3]);
    if (!c) return notFound;
    return { title: t(`${c.title} · ${m.title}`), description: clip(`${c.title}: ${c.summary}. Chapter notes for ${mod}, with worked examples.`), noindex: false, canonical: `/m/${m.id}/notes/${c.id}` };
  }
  if (p.length === 4 && p[2] === 'tutorials') {
    const x = (m.tutorials || []).find((y) => y.id === p[3]);
    if (!x) return notFound;
    return { title: t(`${x.title} · ${m.title}`), description: clip(`${x.title} for ${mod} with worked answers: ${x.summary || ''}`), noindex: false, canonical: `/m/${m.id}/tutorials/${x.id}` };
  }
  if (p.length === 4 && p[2] === 'quiz' && ['practice', 'exam'].includes(p[3])) {
    return { title: t(`${m.title} ${p[3] === 'exam' ? 'timed exam' : 'practice quiz'}`), description: clip(`${p[3] === 'exam' ? 'Timed exam' : 'Practice quiz'} for ${mod}.`), noindex: true, canonical: null };
  }
  return notFound;
}
