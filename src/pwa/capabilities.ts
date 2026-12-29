/**
 * Browser capability detection for notifications.
 * Frontend-only for now: real Web Push delivery requires a backend contract.
 */

export type NotificationPermissionState =
  | 'granted'
  | 'denied'
  | 'default'
  | 'unsupported';

export type NotificationStatus =
  | 'unsupported'
  | 'not-enabled'
  | 'permission-required'
  | 'enabled'
  | 'blocked';

export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export async function getNotificationPermissionState(): Promise<NotificationPermissionState> {
  if (!isNotificationSupported()) return 'unsupported';
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!isNotificationSupported()) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  try {
    return await Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

export async function getNotificationStatus(): Promise<NotificationStatus> {
  if (!isNotificationSupported()) return 'unsupported';
  const state = await getNotificationPermissionState();
  if (state === 'granted') return 'enabled';
  if (state === 'denied') return 'blocked';
  if (state === 'unsupported') return 'unsupported';
  return 'not-enabled';
}

/** Creates a real local `Notification` (not a push subscription). */
export function showTestNotification(): boolean {
  if (!isNotificationSupported() || Notification.permission !== 'granted') return false;
  try {
    new Notification('ZILL', {
      body: 'This is a local test notification from ZILL. Browser push delivery will arrive here once the backend integration is provided.',
    });
    return true;
  } catch {
    return false;
  }
}

export function closeLocalNotifications(): void {
  if (typeof Notification === 'undefined') return;
  const notifApi = Notification as unknown as {
    getNotifications?: () => Promise<Array<{ close(): void }>>;
  };
  try {
    notifApi
      .getNotifications?.()
      .then((list) => list.forEach((n) => n.close()))
      .catch(() => {});
  } catch {
    /* ignore */
  }
}
