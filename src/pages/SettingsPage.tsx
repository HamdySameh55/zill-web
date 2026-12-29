import { useEffect, useState } from 'react';
import { DesktopShell } from '../components/DesktopShell';
import { MobileShell } from '../components/MobileShell';
import { Button, Card } from '../components/ui';
import { useI18n } from '../i18n/LanguageContext';
import {
  getNotificationStatus,
  isNotificationSupported,
  requestNotificationPermission,
  showTestNotification,
  type NotificationStatus,
} from '../pwa/capabilities';
import {
  clearInstallPromptEvent,
  detectInstallState,
  getInstallPromptEvent,
  isInstallPromptSupported,
  isServiceWorkerSupported,
  registerServiceWorker,
  type InstallAvailability,
} from '../pwa/install';
import {
  loadPreferences,
  setPreference,
  type NotificationPreferences,
} from '../pwa/preferences';
import type { Key } from '../i18n/translations';

type SwState = 'unsupported' | 'registered' | 'error';

const PREF_ROWS = [
  { key: 'emergencyFallAlerts', hint: 'prefEmergency' },
  { key: 'fallVerificationReminders', hint: 'prefVerification' },
  { key: 'systemNotifications', hint: 'prefSystem' },
  { key: 'deviceConnectionAlerts', hint: 'prefDevice' },
] as const;

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`switch ${checked ? 'switch--on' : ''}`.trim()}
      onClick={() => onChange(!checked)}
    >
      <span className="switch__knob" />
    </button>
  );
}

function statusLabel(t: (key: Key) => string, status: NotificationStatus | null): string {
  if (status === null) return t('notEnabled');
  switch (status) {
    case 'unsupported':
      return t('statusUnsupported');
    case 'not-enabled':
      return t('notEnabled');
    case 'permission-required':
      return t('permissionRequired');
    case 'enabled':
      return t('statusEnabled');
    case 'blocked':
      return t('statusBlocked');
  }
}

function SettingsContent() {
  const { t } = useI18n();
  const [status, setStatus] = useState<NotificationStatus | null>(null);
  const [prefs, setPrefs] = useState<NotificationPreferences>(() => loadPreferences());
  const [installState, setInstallState] = useState<InstallAvailability>(() => detectInstallState());
  const [swState, setSwState] = useState<SwState>('unsupported');
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getNotificationStatus().then((next) => {
      if (!cancelled) setStatus(next);
    });
    if (!isServiceWorkerSupported()) {
      if (!cancelled) setSwState('unsupported');
      return () => {
        cancelled = true;
      };
    }
    registerServiceWorker().then((result) => {
      if (cancelled) return;
      if (result.state === 'registered') setSwState('registered');
      else if (result.state === 'error') setSwState('error');
    });
    const onInstalled = () => setInstallState('installed');
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      cancelled = true;
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const refreshStatus = async () => {
    const next = await getNotificationStatus();
    setStatus(next);
  };

  const handleEnable = async () => {
    const result = await requestNotificationPermission();
    if (result === 'granted') {
      setPrefs(setPreference('browserEnabled', true));
    }
    await refreshStatus();
  };

  const handleDisable = () => {
    setPrefs(setPreference('browserEnabled', false));
    setMessage(t('notificationDisabledNote'));
  };

  const handleTest = () => {
    if (status !== 'enabled' || !isNotificationSupported()) {
      setMessage(t('notEnabled'));
      return;
    }
    const sent = showTestNotification();
    setMessage(sent ? t('testSent') : t('testBlocked'));
  };

  const handleInstall = () => {
    const prompt = getInstallPromptEvent();
    if (!prompt) return;
    void prompt.prompt().then(() => clearInstallPromptEvent());
  };

  const updatePref = (key: keyof NotificationPreferences) => (value: boolean) => {
    setPrefs(setPreference(key, value));
  };

  const canEnable = status === null || status === 'not-enabled' || status === 'permission-required';
  const canDisable = status === 'enabled';

  const swText =
    swState === 'registered'
      ? t('swRegistered')
      : swState === 'error'
        ? t('swError')
        : t('swNotSupported');

  return (
    <div className="settings-stack">
      <Card
        title={t('pushNotifications')}
        subtitle={t('notificationEnabledExplanation')}
        action={
          canDisable ? (
            <Button variant="secondary" onClick={handleDisable}>
              {t('disableNotifications')}
            </Button>
          ) : (
            canEnable && <Button onClick={handleEnable}>{t('enableNotifications')}</Button>
          )
        }
      >
        <div className="settings-row">
          <div>
            <strong>{t('pushNotifications')}</strong>
            <p className="text-muted">{t('notificationEnabledExplanation')}</p>
          </div>
          <Switch
            checked={Boolean(prefs.browserEnabled)}
            onChange={updatePref('browserEnabled')}
            label={t('pushNotifications')}
          />
        </div>
        <div className="settings-status-row">
          <span className={`status-pill status-pill--${status ?? 'unknown'}`}>
            {statusLabel(t, status)}
          </span>
          <span className="text-secondary">{swText}</span>
        </div>
        {status === 'unsupported' ? (
          <p className="text-secondary">{t('testNotSupported')}</p>
        ) : status === 'enabled' ? (
          <p className="text-secondary">{t('statusEnabled')}</p>
        ) : (
          <p className="text-secondary">{t('notificationDisabledNote')}</p>
        )}
      </Card>

      <Card title={t('notificationPreferences')} subtitle={t('prefNote')}>
        <div className="settings-rows">
          {PREF_ROWS.map((row) => (
            <div className="settings-row" key={row.key}>
              <div>
                <strong>{t(row.key)}</strong>
                <p className="text-muted">{t(row.hint)}</p>
              </div>
              <Switch
                checked={Boolean(prefs[row.key])}
                onChange={updatePref(row.key)}
                label={t(row.key)}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card title={t('testNotification')}>
        <p className="text-secondary">{t('notificationEnabledExplanation')}</p>
        <Button onClick={handleTest}>{t('sendTest')}</Button>
      </Card>

      <Card title={t('installZill')} subtitle={t('installSectionTitle')}>
        <p className="text-secondary">
          {installState === 'installed'
            ? t('installInstalled')
            : installState === 'available'
              ? t('installAvailable')
              : t('installManual')}
        </p>
        {installState === 'available' && isInstallPromptSupported() && (
          <Button onClick={handleInstall}>{t('enableInstall')}</Button>
        )}
        <div className="settings-install-block">
          <h3 className="settings-subtitle">{t('androidTitle')}</h3>
          <p className="settings-steps">{t('androidSteps')}</p>
        </div>
        <div className="settings-install-block">
          <h3 className="settings-subtitle">{t('iphoneTitle')}</h3>
          <p className="settings-steps">{t('iphoneSteps')}</p>
        </div>
        <p className="text-muted">{t('iosNote')}</p>
      </Card>

      {message && (
        <p className="settings-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

export function SettingsPage({ mobile }: { mobile: boolean }) {
  const { t } = useI18n();
  if (mobile) {
    return (
      <MobileShell title={t('settings')}>
        <div className="mobile-page">
          <SettingsContent />
        </div>
      </MobileShell>
    );
  }
  return (
    <DesktopShell title={t('settings')} subtitle={t('notificationPreferences')} activeNav="settings">
      <SettingsContent />
    </DesktopShell>
  );
}
