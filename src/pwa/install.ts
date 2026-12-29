/**
 * Registers the PWA service worker (`/sw.js`). Safe to call multiple times
 * and tolerant of environments without service worker support.
 */

export interface ServiceWorkerRegistrationResult {
  supported: boolean;
  state: 'registered' | 'unsupported' | 'error';
  error?: string;
}

export function isServiceWorkerSupported(): boolean {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator;
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistrationResult> {
  if (!isServiceWorkerSupported()) return { supported: false, state: 'unsupported' };
  try {
    const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    // Activate this registration as soon as it's ready (the SW calls skipWaiting).
    registration.addEventListener('updatefound', () => {
      const installing = registration.installing;
      installing?.addEventListener('statechange', () => {
        if (installing.state === 'installed' && navigator.serviceWorker.controller) {
          installing.postMessage({ type: 'SKIP_WAITING' });
        }
      });
    });
    return { supported: true, state: 'registered' };
  } catch (error) {
    return {
      supported: true,
      state: 'error',
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function isInstallPromptSupported(): boolean {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'beforeinstallprompt' in window;
}

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function getInstallPromptEvent(): BeforeInstallPromptEvent | null {
  if (typeof window === 'undefined') return null;
  return (window as unknown as { beforeinstallprompt?: BeforeInstallPromptEvent }).beforeinstallprompt ?? null;
}

export function clearInstallPromptEvent(): void {
  try {
    delete (window as unknown as { beforeinstallprompt?: unknown }).beforeinstallprompt;
  } catch {
    /* ignore */
  }
}

export type InstallAvailability =
  | 'available' // can show Install button via beforeinstallprompt
  | 'installed' // already running as standalone
  | 'unavailable';

export function detectInstallState(): InstallAvailability {
  if (isStandalone()) return 'installed';
  if (getInstallPromptEvent()) return 'available';
  return 'unavailable';
}
