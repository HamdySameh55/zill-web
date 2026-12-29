import { localizedDate, localizedTime } from '../i18n/format';
import { activityName } from '../i18n/translations';
import { useI18n } from '../i18n/LanguageContext';
import { ALERT_ROWS, SUPPORTED_ACTIVITIES, type ActivityRecord, type AlertRecord } from '../data/mockData';
import { Icon } from './Icon';
import { Button, IconTile, LinkText } from './ui';

export type DashboardState = 'live' | 'fall' | 'offline';

export function CurrentActivityDesktop({ state }: { state: DashboardState }) {
  const { t } = useI18n();
  const offline = state === 'offline';
  return (
    <section className="card current-activity">
      <div className="current-activity__main">
        <div>
          <h2 className="current-activity__value">
            {offline ? t('noLiveData') : t('walking')}
          </h2>
          <p className="current-activity__updated">
            {offline ? t('waitingReconnect') : t('recognizedBySensor')}
          </p>
        </div>
        <IconTile icon="pulse" tone={offline ? 'neutral' : 'accent'} size="lg" />
      </div>
      {offline ? (
        <p className="current-activity__supported">
          {t('supportedActivities', {
            list: SUPPORTED_ACTIVITIES.map((a) => activityName(a, t)).join('  ·  '),
          })}
        </p>
      ) : (
        <div className="activity-chips">
          {SUPPORTED_ACTIVITIES.map((label) => (
            <span
              key={label}
              className={`activity-chip ${label === 'Walking' ? 'activity-chip--active' : ''}`.trim()}
            >
              {activityName(label, t)}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

export function SystemStatusDesktop({ state }: { state: DashboardState }) {
  const { t } = useI18n();
  const offline = state === 'offline';
  return (
    <section className={`card system-status ${offline ? 'system-status--offline' : ''}`.trim()}>
      <div className="system-status__head">
        <h2 className="system-status__value">{offline ? t('offline') : t('online')}</h2>
        <p className="system-status__check">{t('connectionStatus')}</p>
      </div>
      <div className="divider" />
      <div className="status-line">
        <Icon name="signal" size={17} />
        <span>{t('wifiCsiSensor')}</span>
        <strong className={offline ? 'text-muted' : 'text-secondary'}>
          {offline ? t('noSignal') : t('active')}
        </strong>
      </div>
      <div className="status-line">
        <Icon name="shieldCheck" size={17} className="text-accent-ink" />
        <span>{t('privacyMode')}</span>
        <strong className="text-accent-ink">{t('noCamerasOrVideo')}</strong>
      </div>
    </section>
  );
}

export function RecentActivityDesktop({
  rows,
  onViewAll,
}: {
  rows: ActivityRecord[];
  onViewAll: () => void;
}) {
  const { t, lang } = useI18n();
  return (
    <section className="card recent-activity">
      <div className="card__head">
        <div>
          <h2 className="card__title">{t('recentActivity')}</h2>
          <p className="card__subtitle">{t('recentActivitySub')}</p>
        </div>
        <LinkText label={t('viewAll')} onClick={onViewAll} />
      </div>
      <div className="divider" />
      <div className="table-head table-head--recent">
        <span>{t('activity')}</span>
        <span>{t('date')}</span>
        <span>{t('time')}</span>
      </div>
      <div className="table-body">
        {rows.map((row, i) => (
          <div className="table-row table-row--recent" key={`${row.date}-${row.time}-${i}`}>
            <div className="table-row__primary">
              <span className="letter-tile">{activityName(row.activity, t).charAt(0)}</span>
              <span>{activityName(row.activity, t)}</span>
            </div>
            <span className="text-secondary">{localizedDate(row.date, lang)}</span>
            <span className="text-secondary">{localizedTime(row.time, lang)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AlertMiniRow({
  row,
  onClick,
}: {
  row: AlertRecord;
  onClick: () => void;
}) {
  const { t, lang } = useI18n();
  return (
    <button type="button" className="alert-mini-row" onClick={onClick}>
      <Icon name="alert" size={16} className="text-danger" />
      <div className="alert-mini-row__text">
        <span>{t('fallDetectedShort')}</span>
        <small>
          {localizedDate(row.date, lang)} · {localizedTime(row.time, lang)}
        </small>
      </div>
      <Icon name="chevronRight" size={14} className="text-muted" />
    </button>
  );
}

export function SafetyAlertsCardDesktop({
  state,
  onViewAll,
  onOpenAlert,
}: {
  state: DashboardState;
  onViewAll: () => void;
  onOpenAlert: (id: string) => void;
}) {
  const { t } = useI18n();
  const fall = state === 'fall';
  const offline = state === 'offline';

  return (
    <section className={`card safety-summary ${fall ? 'safety-summary--fall' : ''}`.trim()}>
      <div className="card__head">
        <div>
          <h2 className={`card__title ${fall ? 'text-danger' : ''}`.trim()}>{t('safetyAlerts')}</h2>
          <p className="card__subtitle">{t('safetyAlertsSub')}</p>
        </div>
        <LinkText label={t('viewAll')} onClick={onViewAll} tone={fall ? 'primary' : 'accent'} />
      </div>

      {fall ? (
        <>
          <div className="fall-highlight">
            <IconTile icon="alert" tone="solidDanger" size="md" />
            <div>
              <h3 className="text-danger">{t('fallDetected')}</h3>
              <p className="text-secondary">{t('fallDetectedToday')}</p>
            </div>
          </div>
          <p className="safety-summary__desc">{t('fallDetectedBySensor')}</p>
          <Button variant="danger" fullWidth onClick={() => onOpenAlert(ALERT_ROWS[0].id)}>
            {t('viewAlertDetails')}
          </Button>
          <div className="notification-sent">
            <Icon name="checkCircle" size={16} />
            <span>{t('browserNotificationSent')}</span>
          </div>
          <div className="divider" />
          <div className="alert-mini-list">
            {ALERT_ROWS.slice(1, 3).map((row) => (
              <AlertMiniRow key={row.id} row={row} onClick={() => onOpenAlert(row.id)} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="clear-state">
            <IconTile
              icon={offline ? 'alert' : 'shieldCheck'}
              tone={offline ? 'offline' : 'online'}
              size="lg"
            />
            <h3>{offline ? t('alertsPaused') : t('noActiveAlerts')}</h3>
            <p>{offline ? t('alertsPausedSub') : t('noActiveAlertsSub')}</p>
          </div>
          <div className="divider" />
          <div className="alert-mini-list">
            {ALERT_ROWS.slice(1, 3).map((row) => (
              <AlertMiniRow key={row.id} row={row} onClick={() => onOpenAlert(row.id)} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
