import { useState } from 'react';
import { DesktopShell } from '../components/DesktopShell';
import { Icon } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { Card, FilterChip, Pagination } from '../components/ui';
import { localizedDate, localizedTime } from '../i18n/format';
import { useI18n } from '../i18n/LanguageContext';
import { activityName } from '../i18n/translations';
import { ACTIVITY_ROWS } from '../data/mockData';

export function ActivityHistoryPage({ mobile }: { mobile: boolean }) {
  const [page, setPage] = useState(1);
  const { t, lang } = useI18n();

  if (mobile) {
    return (
      <MobileShell activeTab="activity">
        <div className="mobile-page">
          <h1 className="mobile-page__title">{t('navActivity')}</h1>
          <p className="mobile-page__subtitle">{t('activityHistorySubtitle')}</p>
          <Card className="mobile-list-card">
            <div className="mobile-list-card__head">
              <strong>{t('todayDate')}</strong>
            </div>
            <div className="divider" />
            <div className="mobile-history-rows">
              {ACTIVITY_ROWS.slice(0, 7).map((row, i) => (
                <div className="mobile-history-row" key={`${row.time}-${i}`}>
                  <span className="letter-tile letter-tile--sm">
                    {activityName(row.activity, t).charAt(0)}
                  </span>
                  <div className="mobile-history-row__meta">
                    <strong>{activityName(row.activity, t)}</strong>
                    <span className="text-muted">{localizedDate(row.date, lang)}</span>
                  </div>
                  <span className="text-secondary">{localizedTime(row.time, lang)}</span>
                </div>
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
      title={t('navActivity')}
      subtitle={t('activityHistorySubtitle')}
      activeNav="activity"
    >
      <Card
        title={t('navActivity')}
        subtitle={t('activityCardSub')}
        action={<FilterChip label={t('last7Days')} />}
        className="full-card"
      >
        <div className="divider" />
        <div className="table-head table-head--history">
          <span>{t('activity')}</span>
          <span>{t('date')}</span>
          <span>{t('time')}</span>
          <span>{t('source')}</span>
        </div>
        <div className="table-body">
          {ACTIVITY_ROWS.slice(0, 8).map((row, i) => (
            <div className="table-row table-row--history" key={`${row.time}-${i}`}>
              <div className="table-row__primary">
                <span className="letter-tile">{activityName(row.activity, t).charAt(0)}</span>
                <span>{activityName(row.activity, t)}</span>
              </div>
              <span className="text-secondary">{localizedDate(row.date, lang)}</span>
              <span className="text-secondary">{localizedTime(row.time, lang)}</span>
              <span className="table-row__source">
                <Icon name="signal" size={15} className="text-accent-ink" />
                {t('wifiCsi')}
              </span>
            </div>
          ))}
        </div>
        <div className="divider" />
        <div className="card__footer">
          <span>{t('recordedEntries')}</span>
          <Pagination pages={[1, 2, 3]} active={page} onChange={setPage} />
        </div>
      </Card>
    </DesktopShell>
  );
}
