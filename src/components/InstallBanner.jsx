import { useEffect, useState } from 'react';
import { Share, SquarePlus, X } from 'lucide-react';
import { Logo } from './Layout';

// "Keep MiCademy on your screen" banner. Phones and tablets only, never desktop.
// Hidden when the site already runs as the installed app, after the app is installed,
// and for 30 days after the reader dismisses it.

const DISMISS_KEY = 'micademy-install-dismissed';
const INSTALLED_KEY = 'micademy-installed';
const DISMISS_DAYS = 30;

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

const isStandalone = () =>
  matchMedia('(display-mode: standalone)').matches ||
  matchMedia('(display-mode: fullscreen)').matches ||
  matchMedia('(display-mode: minimal-ui)').matches ||
  window.navigator.standalone === true;

const ua = navigator.userAgent;
// iPadOS reports itself as a Mac, so a Mac with a touch screen is an iPad.
const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const isMobileOrTablet = () =>
  isIOS || /Android|Mobi|Tablet|Silk|Kindle/i.test(ua) || matchMedia('(hover: none) and (pointer: coarse)').matches;

const recentlyDismissed = () => {
  const t = Number(store.get(DISMISS_KEY));
  return t > 0 && Date.now() - t < DISMISS_DAYS * 864e5;
};

// The browser fires beforeinstallprompt once, possibly before React mounts, so catch it early.
let deferredPrompt = null;
const listeners = new Set();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    listeners.forEach((fn) => fn());
  });
  window.addEventListener('appinstalled', () => {
    store.set(INSTALLED_KEY, '1');
    deferredPrompt = null;
    listeners.forEach((fn) => fn());
  });
}

const eligible = () =>
  isMobileOrTablet() && !isStandalone() && !store.get(INSTALLED_KEY) && !recentlyDismissed();

export default function InstallBanner() {
  const [, rerender] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [help, setHelp] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const on = () => rerender((n) => n + 1);
    listeners.add(on);
    // Browsers without an install prompt (Firefox, for example) get menu instructions instead.
    // Chromium browsers that never fire the prompt already have the app installed, so they stay quiet.
    const t = !('BeforeInstallPromptEvent' in window) ? setTimeout(() => setFallback(true), 1500) : null;
    const mq = matchMedia('(display-mode: standalone)');
    mq.addEventListener?.('change', on);
    return () => { listeners.delete(on); clearTimeout(t); mq.removeEventListener?.('change', on); };
  }, []);

  if (hidden || !eligible()) return null;
  if (!isIOS && !deferredPrompt && !fallback) return null;

  const dismiss = () => { store.set(DISMISS_KEY, String(Date.now())); setHidden(true); };

  const install = async () => {
    if (deferredPrompt) {
      const p = deferredPrompt;
      deferredPrompt = null;
      p.prompt();
      const { outcome } = await p.userChoice.catch(() => ({}));
      if (outcome === 'accepted') { store.set(INSTALLED_KEY, '1'); setHidden(true); }
      else rerender((n) => n + 1);
      return;
    }
    setHelp((h) => !h);
  };

  return (
    <aside className="install-banner" aria-label="Install the MiCademy app">
      <div className="install-row">
        <Logo size={34} />
        <div className="install-copy">
          <strong>Keep MiCademy on your screen</strong>
          <span>Open your notes in one tap, like an app.</span>
        </div>
        <button className="btn small install-btn" onClick={install} aria-expanded={deferredPrompt ? undefined : help}>
          Install app
        </button>
        <button className="icon-btn install-x" aria-label="Dismiss" onClick={dismiss}><X size={18} strokeWidth={2} /></button>
      </div>
      {help && (
        <p className="install-help">
          {isIOS ? (
            <>Tap <Share size={16} strokeWidth={2} aria-label="Share" /> <b>Share</b> in the browser bar, then <SquarePlus size={16} strokeWidth={2} aria-hidden="true" /> <b>Add to Home Screen</b>.</>
          ) : (
            <>Open the browser menu <b>⋮</b>, then tap <b>Install</b> or <b>Add to Home screen</b>.</>
          )}
        </p>
      )}
    </aside>
  );
}
