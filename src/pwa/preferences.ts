/**
 * Local frontend notification preferences.
 * Persisted in localStorage; to be synced with the backend later,
 * replace these getters/setters with API calls (see TODO notes).
 */

export interface NotificationPreferences {
  browserEnabled: boolean;
  emergencyFallAlerts: boolean;
  fallVerificationReminders: boolean;
  systemNotifications: boolean;
  deviceConnectionAlerts: boolean;
}

export const DEFAULT_PREFERENCES: NotificationPreferences = {
  browserEnabled: false,
  emergencyFallAlerts: true,
  fallVerificationReminders: true,
  systemNotifications: true,
  deviceConnectionAlerts: true,
};

const STORAGE_KEY = 'zill-notification-prefs';

export function loadPreferences(): NotificationPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFERENCES, ...parsed };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export function savePreferences(prefs: NotificationPreferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    /* storage unavailable */
  }
}

// TODO(backend): persist preferences per authenticated user / device
export function setPreference(key: keyof NotificationPreferences, value: boolean): NotificationPreferences {
  const prefs = loadPreferences();
  prefs[key] = value;
  savePreferences(prefs);
  return prefs;
}
