import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CurrentActivityDesktop,
  RecentActivityDesktop,
  SafetyAlertsCardDesktop,
  SystemStatusDesktop,
  type DashboardState,
} from '../components/blocks';
import { DesktopShell } from '../components/DesktopShell';
import { Icon } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { Button, IconTile, LinkText } from '../components/ui';
import { useApp } from '../context/AuthContext';
import { localizedTime } from '../i18n/format';
import { useI18n } from '../i18n/LanguageContext';
import { activityName } from '../i18n/translations';
import { ACTIVITY_ROWS, SUPPORTED_ACTIVITIES } from '../data/mockData';

const VALID_STATES: DashboardState[] = ['live', 'fall', 'offline'];

export function DashboardPage({ mobile }: { mobile: boolean }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const { t } = useI18n();
  const {
    dashboardState,
    setDashboardState,
    notificationsPromptDismissed,
    dismissNotificationsPrompt,
    systemOnline,
    setSystemOnline,
  } = useApp();

  const paramState = params.get('state');
  useEffect(() => {
    if (paramState && VALID_STATES.includes(paramState as DashboardState)) {
      setDashboardState(paramState as DashboardState);
    }
  }, [paramState, setDashboardState]);

  const openAlert = (id: string) => navigate(`/alerts/${id}`);
  const setState = (next: DashboardState) => {
    setDashboardState(next);
    setParams(next === 'live' ? {} : { state: next }, { replace: true });
  };

  if (mobile) {
    return (
      <MobileShell activeTab="dashboard">
        <div className="mobile-page">
          <h1 className="mobile-page__title">{t('helloSara')}</h1>
          <p className="mobile-page__subtitle">{t('dashboardSubtitle')}</p>

          {dashboardState === 'fall' ? (
            <>
              <section className="card mobile-fall-card">
                <div className="mobile-fall-card__head">
                  <IconTile icon="alert" tone="solidDanger" size="md" />
                  <div>
                    <h2 className="text-danger">{t('fallDetected')}</h2>
                    <p className="text-secondary">{t('fallDetectedToday')}</p>
                  </div>
                </div>
                <p className="text-secondary">{t('fallDetectedBySensor')}</p>
                <Button variant="danger" fullWidth onClick={() => openAlert('ALT-2026-0042')}>
                  {t('viewAlertDetails')}
                </Button>
              </section>
              <MobileCurrentActivity state={dashboardState} />
              <MobileSystemRow state={dashboardState} onToggle={() => setState('offline')} />
              <MobileRecentCard count={2} onViewAll={() => navigate('/activity')} />
            </>
          ) : (
            <>
              {dashboardState === 'offline' ? (
                <section className="mobile-offline-banner">
                  <Icon name="alert" size={18} />
                  <div>
                    <strong>{t('systemOffline')}</strong>
                    <p>{t('offlineBannerSub')}</p>
                  </div>
                </section>
              ) : (
                !notificationsPromptDismissed && (
                  <section className="mobile-prompt-card">
                    <IconTile icon="bell" tone="solidCyan" size="sm" />
                    <div className="mobile-prompt-card__text">
                      <strong>{t('turnOnNotificationsMobile')}</strong>
                      <p>{t('turnOnNotificationsMobileSub')}</p>
                    </div>
                    <Button variant="smallPrimary" onClick={() => setState('fall')}>
                      {t('enable')}
                    </Button>
                  </section>
                )
              )}
              <MobileCurrentActivity state={dashboardState} />
              <MobileSystemRow
                state={dashboardState}
                onToggle={() => setSystemOnline(!systemOnline)}
              />
              <MobileRecentCard
                count={dashboardState === 'offline' ? 2 : 4}
                onViewAll={() => navigate('/activity')}
              />
            </>
          )}
        </div>
      </MobileShell>
    );
  }

  return (
    <DesktopShell title={t('navDashboard')} subtitle={t('dashboardSubtitle')} activeNav="dashboard">
      {dashboardState === 'live' && !notificationsPromptDismissed && (
        <section className="notification-banner">
          <div className="notification-banner__left">
            <IconTile icon="bell" tone="solidCyan" size="sm" />
            <div>
              <h3>{t('turnOnNotifications')}</h3>
              <p>{t('turnOnNotificationsSub')}</p>
            </div>
          </div>
          <div className="notification-banner__actions">
            <Button variant="smallSecondary" onClick={dismissNotificationsPrompt}>
              {t('notNow')}
            </Button>
            <Button variant="smallPrimary" onClick={() => setState('fall')}>
              {t('enableNotifications')}
            </Button>
          </div>
        </section>
      )}

      {dashboardState === 'offline' && (
        <section className="offline-banner">
          <IconTile icon="alert" tone="solidWarning" size="sm" />
          <div>
            <h3>{t('systemOffline')}</h3>
            <p>{t('offlineBannerSub')}</p>
          </div>
        </section>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-grid__top">
          <CurrentActivityDesktop state={dashboardState} />
          <div onClick={() => setSystemOnline(!systemOnline)} title={t('connectionStatus')}>
            <SystemStatusDesktop state={dashboardState} />
          </div>
        </div>
        <div className="dashboard-grid__bottom">
          <RecentActivityDesktop
            rows={ACTIVITY_ROWS.slice(0, dashboardState === 'fall' ? 7 : 5)}
            onViewAll={() => navigate('/activity')}
          />
          <SafetyAlertsCardDesktop
            state={dashboardState}
            onViewAll={() => navigate('/alerts')}
            onOpenAlert={openAlert}
          />
        </div>
      </div>
    </DesktopShell>
  );
}

function MobileCurrentActivity({ state }: { state: DashboardState }) {
  const { t } = useI18n();
  return (
    <section className="card mobile-activity-card">
      <h2 className="mobile-activity-card__value">{t('walking')}</h2>
      <p className="text-secondary">{t('recognizedBySensor')}</p>
      <IconTile icon="pulse" tone="accent" size="lg" />
      <p className="mobile-activity-card__supported">
        {t('supportedMobile', {
          list: SUPPORTED_ACTIVITIES.map((a) => activityName(a, t)).join(' · '),
        })}
      </p>
      {state === 'offline' && <span className="visually-hidden">{t('noLiveData')}</span>}
    </section>
  );
}

function MobileSystemRow({
  state,
  onToggle,
}: {
  state: DashboardState;
  onToggle: () => void;
}) {
  const { t } = useI18n();
  const offline = state === 'offline';
  return (
    <button type="button" className="card mobile-system-row" onClick={onToggle}>
      <div>
        <strong>{offline ? t('systemOfflineMobile') : t('systemOnlineMobile')}</strong>
        <p>{offline ? t('sensorWaitingMobile') : t('sensorActiveMobile')}</p>
      </div>
      <Icon name="signal" size={18} className="text-accent-ink" />
    </button>
  );
}

function MobileRecentCard({ count, onViewAll }: { count: number; onViewAll: () => void }) {
  const { t, lang } = useI18n();
  return (
    <section className="card mobile-recent-card">
      <div className="card__head">
        <h2 className="card__title">{t('recentActivity')}</h2>
        <LinkText label={t('viewAll')} onClick={onViewAll} />
      </div>
      <div className="divider" />
      <div className="mobile-recent-card__rows">
        {ACTIVITY_ROWS.slice(0, count).map((row, i) => (
          <div className="mobile-recent-row" key={`${row.time}-${i}`}>
            <span className="letter-tile letter-tile--sm">
              {activityName(row.activity, t).charAt(0)}
            </span>
            <span className="mobile-recent-row__name">{activityName(row.activity, t)}</span>
            <span className="text-secondary">{localizedTime(row.time, lang)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
