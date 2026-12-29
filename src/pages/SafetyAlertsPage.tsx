import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DesktopShell } from '../components/DesktopShell';
import { Icon } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { Card, FilterChip, IconTile, Pagination } from '../components/ui';
import { localizedDate, localizedTime } from '../i18n/format';
import { useI18n } from '../i18n/LanguageContext';
import { ALERT_ROWS } from '../data/mockData';

export function SafetyAlertsPage({ mobile }: { mobile: boolean }) {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const { t, lang } = useI18n();
  const open = (id: string) => navigate(`/alerts/${id}`);

  if (mobile) {
    return (
      <MobileShell activeTab="alerts">
        <div className="mobile-page">
          <h1 className="mobile-page__title">{t('navAlerts')}</h1>
          <p className="mobile-page__subtitle">{t('alertsSubtitleMobile')}</p>
          <Card className="mobile-list-card">
            <div className="mobile-alert-rows">
              {ALERT_ROWS.map((row) => (
                <button
                  type="button"
                  className="mobile-alert-row"
                  key={row.id}
                  onClick={() => open(row.id)}
                >
                  <IconTile icon="alert" tone="danger" size="md" />
                  <div className="mobile-alert-row__meta">
                    <strong>{t('fallDetectedShort')}</strong>
                    <span className="text-secondary">
                      {localizedDate(row.date, lang)} · {localizedTime(row.time, lang)}
                    </span>
                  </div>
                  <Icon name="chevronRight" size={16} className="text-muted" />
                </button>
              ))}
            </div>
            <div className="divider" />
            <div className="card__footer">
              <span>{t('recordedEntries')}</span>
              <Pagination pages={[1, 2]} active={page} onChange={setPage} />
            </div>
          </Card>
        </div>
      </MobileShell>
    );
  }

  return (
    <DesktopShell
      title={t('navAlerts')}
      subtitle={t('safetyAlertsSubtitle')}
      activeNav="alerts"
    >
      <Card
        title={t('alertHistoryTitle')}
        subtitle={t('alertHistorySub')}
        action={<FilterChip label={t('allAlerts')} />}
        className="full-card"
      >
        <div className="divider" />
        <div className="alert-list">
          {ALERT_ROWS.map((row) => (
            <button
              type="button"
              className="alert-list__row"
              key={row.id}
              onClick={() => open(row.id)}
            >
              <IconTile icon="alert" tone="danger" size="md" />
              <div className="alert-list__meta">
                <strong>{t('fallDetectedShort')}</strong>
                <span>{t('alertSourceId', { id: row.id })}</span>
              </div>
              <div className="alert-list__time">
                <strong>{localizedTime(row.time, lang)}</strong>
                <span className="text-muted">{localizedDate(row.date, lang)}</span>
              </div>
              <Icon name="chevronRight" size={16} className="text-muted" />
            </button>
          ))}
        </div>
        <div className="divider" />
        <div className="card__footer">
          <span>{t('recordedEntries')}</span>
          <Pagination pages={[1, 2]} active={page} onChange={setPage} />
        </div>
      </Card>
    </DesktopShell>
  );
}
