import { useNavigate } from 'react-router-dom';
import { DesktopShell } from '../components/DesktopShell';
import { Icon, type IconName } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { Avatar, Button, Card, IconTile, LinkText } from '../components/ui';
import { localizedDate } from '../i18n/format';
import { useI18n } from '../i18n/LanguageContext';
import type { Key } from '../i18n/translations';
import { initialsOf } from '../data/mockData';
import { useApp } from '../context/AuthContext';

const SYS_ROWS: { icon: IconName; label: Key; value: Key; tone: string }[] = [
  { icon: 'signal', label: 'wifiCsiSensor', value: 'active', tone: 'text-secondary' },
  { icon: 'pulse', label: 'edgeAiModel', value: 'running', tone: 'text-secondary' },
  { icon: 'shieldCheck', label: 'privacyMode', value: 'cameraFree', tone: 'text-accent-ink' },
];

export function AdminOverviewPage({ mobile }: { mobile: boolean }) {
  const navigate = useNavigate();
  const { t, lang } = useI18n();
  const { caregivers } = useApp();

  if (mobile) {
    return (
      <MobileShell activeTab="overview">
        <div className="mobile-page">
          <h1 className="mobile-page__title">{t('navOverview')}</h1>
          <p className="mobile-page__subtitle">{t('adminOverviewSubtitleMobile')}</p>

          <div className="mobile-stat-grid">
            <Card className="mobile-stat-card">
              <strong className="mobile-stat-card__value">{t('active')}</strong>
              <p className="text-secondary">{t('caregiverAccountsLabel')}</p>
              <Icon name="users" size={18} className="text-accent-ink mobile-stat-card__icon" />
            </Card>
            <Card className="mobile-stat-card">
              <strong className="mobile-stat-card__value text-secondary">{t('online')}</strong>
              <p className="text-secondary">{t('connectionStatus')}</p>
              <Icon name="signal" size={18} className="text-secondary mobile-stat-card__icon" />
            </Card>
          </div>

          <Card
            title={t('navCaregivers')}
            action={<LinkText label={t('viewAll')} onClick={() => navigate('/admin/caregivers')} />}
            className="mobile-accounts-card"
          >
            <div className="divider" />
            <div className="mobile-account-rows">
              {caregivers.slice(0, 4).map((person) => (
                <div className="mobile-account-row" key={person.email}>
                  <Avatar initials={initialsOf(person.name)} size={32} />
                  <div className="mobile-account-row__meta">
                    <strong>{person.name}</strong>
                    <span className="text-secondary">{person.email}</span>
                  </div>
                  <span className="text-secondary mobile-account-row__status">{t('active')}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="mobile-action-stack">
            <Button variant="primary" fullWidth onClick={() => navigate('/admin/caregivers/new')}>
              {t('addCaregiver')}
            </Button>
            <Button variant="secondary" fullWidth onClick={() => navigate('/admin/caregivers')}>
              {t('viewCaregiverAccounts')}
            </Button>
          </div>

          <div className="mobile-note-card">
            <Icon name="lock" size={16} className="text-accent-ink" />
            <span>{t('privacyNoteMobile')}</span>
          </div>
        </div>
      </MobileShell>
    );
  }

  return (
    <DesktopShell
      title={t('navOverview')}
      subtitle={t('adminOverviewSubtitle')}
      activeNav="overview"
    >
      <div className="admin-stats">
        <Card className="stat-card">
          <div className="stat-card__head">
            <div>
              <strong className="stat-card__value">{t('active')}</strong>
              <p className="text-secondary">{t('caregiverAccountsLabel')}</p>
            </div>
            <IconTile icon="users" tone="accent" size="md" />
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__head">
            <div>
              <strong className="stat-card__value text-secondary">{t('online')}</strong>
              <p className="text-secondary">{t('connectionStatus')}</p>
            </div>
            <IconTile icon="signal" tone="online" size="md" />
          </div>
        </Card>
        <Card className="stat-card">
          <div className="stat-card__head">
            <div>
              <strong className="stat-card__value">{t('fallAlertsToday')}</strong>
              <p className="text-secondary">{t('fallDetectionStatus')}</p>
            </div>
            <IconTile icon="alert" tone="danger" size="md" />
          </div>
        </Card>
      </div>

      <div className="admin-grid">
        <Card
          title={t('navCaregivers')}
          subtitle={t('newestCaregivers')}
          action={<LinkText label={t('manageAccounts')} onClick={() => navigate('/admin/caregivers')} />}
          className="admin-accounts-card"
        >
          <div className="divider" />
          <div className="table-head table-head--accounts">
            <span>{t('caregiver')}</span>
            <span>{t('created')}</span>
            <span>{t('status')}</span>
          </div>
          <div className="table-body">
            {caregivers.slice(0, 5).map((person) => (
              <div className="table-row table-row--accounts" key={person.email}>
                <div className="table-row__person">
                  <Avatar initials={initialsOf(person.name)} size={38} />
                  <div>
                    <strong>{person.name}</strong>
                    <span className="text-secondary">{person.email}</span>
                  </div>
                </div>
                <span className="text-secondary">{localizedDate(person.created, lang)}</span>
                <span className="text-secondary">{t('active')}</span>
              </div>
            ))}
          </div>
          <div className="divider" />
          <div className="card__footer">
            <span>{t('recordedEntries')}</span>
          </div>
        </Card>

        <Card title={t('systemStatus')} subtitle={t('liveMonitoringHealth')} className="admin-system-card">
          <div className="divider" />
          <h3 className="admin-system-card__status">{t('online')}</h3>
          <p className="text-secondary admin-system-card__check">{t('connectionStatus')}</p>
          <div className="divider" />
          <div className="admin-system-rows">
            {SYS_ROWS.map((row) => (
              <div className="status-line" key={row.label}>
                <Icon name={row.icon} size={17} className="text-muted" />
                <span>{t(row.label)}</span>
                <strong className={row.tone}>{t(row.value)}</strong>
              </div>
            ))}
          </div>
          <div className="divider" />
          <div className="admin-quick-actions">
            <Button variant="primary" fullWidth onClick={() => navigate('/admin/caregivers/new')}>
              {t('addCaregiver')}
            </Button>
            <Button variant="secondary" fullWidth onClick={() => navigate('/admin/caregivers')}>
              {t('viewCaregiverAccounts')}
            </Button>
          </div>
          <div className="stored-note">
            <Icon name="lock" size={18} className="text-accent-ink" />
            <div>
              <strong>{t('individualAccounts')}</strong>
              <p>{t('individualAccountsBody')}</p>
            </div>
          </div>
        </Card>
      </div>
    </DesktopShell>
  );
}
