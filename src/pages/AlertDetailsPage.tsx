import { useNavigate } from 'react-router-dom';
import { DesktopShell } from '../components/DesktopShell';
import { Icon } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { BackLink, Card, IconTile } from '../components/ui';
import { useI18n } from '../i18n/LanguageContext';
import { ALERT_INFO } from '../data/mockData';

const PRIVACY_KEYS = ['privacyCheck1', 'privacyCheck2', 'privacyCheck3', 'privacyCheck4'] as const;

const INFO_KEYS = [
  'alertId',
  'timestamp',
  'activityBeforeFall',
  'detectionSource',
  'browserNotification',
  'storedRecord',
] as const;

const INFO_VALUES = [
  'alertInfoId',
  'alertInfoTimestamp',
  'alertInfoActivity',
  'detectionSourceValue',
  'delivered',
  'savedToHistory',
] as const;

export function AlertDetailsPage({ mobile }: { mobile: boolean }) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const back = () => navigate('/alerts');

  const infoRows = ALERT_INFO.map((_, i) => ({
    label: t(INFO_KEYS[i]),
    value: t(INFO_VALUES[i]),
  }));

  if (mobile) {
    return (
      <MobileShell title={t('alertDetailsTitle')} backTo="/alerts">
        <div className="mobile-page">
          <section className="card mobile-alert-details__head">
            <div className="mobile-fall-card__head">
              <IconTile icon="alert" tone="solidDanger" size="md" />
              <div>
                <h2 className="text-danger">{t('fallDetected')}</h2>
                <p className="text-secondary">{t('alertInfoTimestamp')}</p>
              </div>
            </div>
            <p className="text-secondary">{t('alertDescription')}</p>
          </section>

          <Card title={t('alertInformation')} className="mobile-info-card">
            <div className="divider" />
            <div className="mobile-info-rows">
              {infoRows.map((row) => (
                <div className="mobile-info-row" key={row.label}>
                  <span className="text-secondary">{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
          </Card>

          <Card className="mobile-privacy-card">
            <div className="mobile-privacy-card__head">
              <IconTile icon="shieldCheck" tone="accent" size="sm" />
              <h2>{t('privacyAndData')}</h2>
            </div>
            <p className="text-secondary">{t('privacyAlertBodyMobile')}</p>
            <div className="privacy-check-row">
              <Icon name="checkCircle" size={16} />
              <span>{t('privacyChecksMobile')}</span>
            </div>
            <div className="privacy-check-row">
              <Icon name="lock" size={15} className="text-accent-ink" />
              <span>{t('storedNoteMobile')}</span>
            </div>
          </Card>
        </div>
      </MobileShell>
    );
  }

  return (
    <DesktopShell
      title={t('alertDetailsTitle')}
      subtitle={t('alertDetailsSubtitle')}
      activeNav="alerts"
    >
      <BackLink label={t('backToSafetyAlerts')} onClick={back} />
      <div className="alert-details-stack">
        <section className="alert-details-head">
          <div className="alert-details-head__top">
            <IconTile icon="alert" tone="solidDanger" size="lg" />
            <div>
              <h2>{t('fallDetected')}</h2>
              <div className="alert-details-head__time">
                <Icon name="clock" size={17} className="text-secondary" />
                <span>{t('timestampFull')}</span>
              </div>
            </div>
          </div>
          <p className="text-secondary">{t('alertDescription')}</p>
        </section>

        <div className="alert-details-grid">
          <Card title={t('alertInformation')} className="alert-info-card">
            <div className="divider" />
            <div className="alert-info-rows">
              {infoRows.map((row, i) => (
                <div className="alert-info-row" key={row.label}>
                  <span className="text-secondary">{row.label}</span>
                  <div className="alert-info-row__value">
                    {i >= 4 && <Icon name="checkCircle" size={16} />}
                    <strong>{row.value}</strong>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="privacy-card">
            <div className="privacy-card__head">
              <IconTile icon="shieldCheck" tone="accent" size="md" />
              <h2>{t('privacyAndData')}</h2>
            </div>
            <p className="text-secondary">{t('privacyAlertBody')}</p>
            <ul className="privacy-checks">
              {PRIVACY_KEYS.map((key) => (
                <li key={key}>
                  <Icon name="checkCircle" size={17} />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
            <div className="stored-note">
              <Icon name="lock" size={18} className="text-accent-ink" />
              <span>{t('storedNote')}</span>
            </div>
          </Card>
        </div>
      </div>
    </DesktopShell>
  );
}
