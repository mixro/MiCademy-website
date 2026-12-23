// Offline support for the page side: registers the service worker (src/sw.js), keeps the
// app up to date, and saves the past papers in the installed app.
import { useSyncExternalStore } from 'react';

const supported = import.meta.env.PROD && 'serviceWorker' in navigator;
const standalone = matchMedia('(display-mode: standalone)');
export const isInstalled = () => standalone.matches || window.navigator.standalone === true;

let state = { supported, ready: false, papers: null, saving: false, failed: false };
const listeners = new Set();
const set = (patch) => { state = { ...state, ...patch }; listeners.forEach((fn) => fn()); };
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const useOffline = () => useSyncExternalStore(subscribe, () => state);

let updateReady = false;
// Called on every page change. A new version takes over there, so it never interrupts
// someone who is reading or in the middle of a quiz.
export function applyUpdate() {
  if (!updateReady) return;
  updateReady = false;
  window.location.reload();
}

async function ask(type) {
  const reg = await navigator.serviceWorker.ready;
  return new Promise((done, fail) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = ({ data }) => (data.error ? fail(new Error(type)) : done(data));
    reg.active.postMessage({ type }, [port2]);
  });
}

export async function savePapers() {
  if (!supported || state.saving) return;
  set({ saving: true, failed: false });
  try {
    let papers = await ask('papers-status');
    set({ papers });
    while (papers.saved < papers.total) {
      papers = await ask('papers-save-next');
      set({ papers });
    }
  } catch {
    set({ failed: true }); // offline or a dropped connection: carries on when back online
  }
  set({ saving: false });
}

const autoSave = () => {
  if (!isInstalled()) return;
  navigator.storage?.persist?.().catch(() => {}); // ask the browser not to clear the saved copy
  if (!navigator.connection?.saveData) savePapers();
};

export function startOffline() {
  if (!supported) return;
  const sw = navigator.serviceWorker;
  let controlled = !!sw.controller;
  sw.addEventListener('controllerchange', () => {
    if (controlled) updateReady = true;
    controlled = true;
    if (state.ready) refresh(); // the new version may bring new papers
  });

  const refresh = async () => {
    try { set({ papers: await ask('papers-status') }); } catch { /* try again next time */ }
    autoSave();
  };

  let lastCheck = 0;
  const check = async () => {
    if (!navigator.onLine || Date.now() - lastCheck < 60e3) return;
    lastCheck = Date.now();
    try {
      const reg = await sw.register(`${import.meta.env.BASE_URL}sw.js`, { updateViaCache: 'none' });
      await reg.update();
    } catch { lastCheck = 0; /* no connection: try again when it returns */ }
  };

  if (document.readyState === 'complete') check(); else window.addEventListener('load', check);
  window.addEventListener('online', () => { check(); if (state.ready) autoSave(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  setInterval(check, 3600e3);
  window.addEventListener('appinstalled', () => { if (!navigator.connection?.saveData) savePapers(); });
  sw.ready.then(() => { set({ ready: true }); refresh(); });
}
