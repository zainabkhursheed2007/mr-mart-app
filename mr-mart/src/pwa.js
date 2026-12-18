// Installable-app support: registers the service worker and keeps the
// browser's "install" prompt so the Account page can offer an Install button.
import { useEffect, useState } from 'react';

let deferredPrompt = null;
const listeners = new Set();
const emit = () => listeners.forEach(fn => fn());

export const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function setupPWA() {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; emit(); });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; emit(); });
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
}

export function useInstallPrompt() {
  const [, force] = useState(0);
  useEffect(() => { const fn = () => force(n => n + 1); listeners.add(fn); return () => listeners.delete(fn); }, []);
  return {
    canInstall: !!deferredPrompt,
    installed: isStandalone(),
    ios: isIOS(),
    async install() {
      if (!deferredPrompt) return false;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null; emit();
      return outcome === 'accepted';
    },
  };
}
