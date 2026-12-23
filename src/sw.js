// MiCademy service worker: keeps the whole app on the device so it opens without internet.
// The build (scripts/offline.mjs) fills in the file lists and writes this file to dist/sw.js.
// Every file is listed with a hash of its contents, so an update downloads only what changed.

/* global __CORE__, __PAPERS__ */
const CORE = __CORE__; // [[path, hash], …] the app, all notes, fonts, figures and icons
const PAPERS = __PAPERS__; // [[path, hash], …] past-paper PDFs, saved separately because they are large

const CACHE = 'micademy-files';
const BASE = new URL('./', self.location).pathname;
const keyFor = ([path, hash]) => `${BASE}${path}?v=${hash}`;
const FILES = new Map([...CORE, ...PAPERS].map((f) => [BASE + f[0], f]));
const isPaper = (path) => path.startsWith(`${BASE}papers/`);

// Store a plain copy: no redirect flag, and no Accept-Ranges header that a stored PDF can't honour.
async function store(cache, file, response) {
  const type = response.headers.get('Content-Type') || 'application/octet-stream';
  await cache.put(keyFor(file), new Response(await response.blob(), { headers: { 'Content-Type': type } }));
}

async function save(cache, file) {
  if (await cache.match(keyFor(file))) return;
  const response = await fetch(BASE + file[0], { cache: 'no-cache' });
  if (response.status !== 200) throw new Error(`${file[0]}: ${response.status}`);
  await store(cache, file, response);
}

// Files saved before a dropped connection stay saved, so the next attempt carries on from there.
async function saveCore() {
  const cache = await caches.open(CACHE);
  const queue = [...CORE];
  const worker = async () => { while (queue.length) await save(cache, queue.shift()); };
  await Promise.all(Array.from({ length: 5 }, worker));
}

self.addEventListener('install', (event) => {
  event.waitUntil(saveCore().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const keep = new Set([...FILES.values()].map(keyFor));
    for (const req of await cache.keys()) {
      const url = new URL(req.url);
      if (!keep.has(url.pathname + url.search)) await cache.delete(req);
    }
    await self.clients.claim();
  })());
});

const notSaved = () => new Response(
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not saved yet · MiCademy</title>'
  + '<body style="font:17px/1.5 system-ui,sans-serif;max-width:32rem;margin:20vh auto;padding:0 24px;color-scheme:light dark"><h1 style="font-size:24px">This paper isn\'t saved yet</h1>'
  + '<p>Connect to the internet once and it will be saved on this device for next time.</p></body></html>',
  { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
);

async function respond(event, path, file) {
  const { request } = event;
  const cache = await caches.open(CACHE);
  const hit = await cache.match(keyFor(file));
  if (hit) return hit;
  try {
    const response = await fetch(request);
    // A paper that is opened once is kept.
    if (isPaper(path) && response.status === 200) event.waitUntil(store(cache, file, response.clone()).catch(() => {}));
    return response;
  } catch (err) {
    if (isPaper(path) && request.mode === 'navigate') return notSaved();
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  // Every page of the app is the same shell; React shows the page that matches the address.
  // Addresses with a file extension (PDFs, sitemap.xml, …) are real files.
  const isPage = request.mode === 'navigate' && !url.pathname.split('/').pop().includes('.');
  const path = isPage ? BASE : url.pathname;
  const file = FILES.get(path);
  if (file) event.respondWith(respond(event, path, file));
});

// The page asks for past papers one at a time, so each download is a short job the browser won't cut off.
async function papers(saveNext) {
  const cache = await caches.open(CACHE);
  const missing = [];
  for (const f of PAPERS) if (!(await cache.match(keyFor(f)))) missing.push(f);
  if (saveNext && missing.length) await save(cache, missing.shift());
  return { total: PAPERS.length, saved: PAPERS.length - missing.length };
}

self.addEventListener('message', (event) => {
  const { type } = event.data || {};
  if (type !== 'papers-status' && type !== 'papers-save-next') return;
  const [port] = event.ports;
  event.waitUntil(papers(type === 'papers-save-next').then(
    (status) => port.postMessage(status),
    () => port.postMessage({ error: true }),
  ));
});
