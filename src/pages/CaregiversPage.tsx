import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AddCaregiverModal } from '../components/AddCaregiverModal';
import { DesktopShell } from '../components/DesktopShell';
import { Icon } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { Avatar, Button, Card } from '../components/ui';
import { localizedDate } from '../i18n/format';
import { useI18n } from '../i18n/LanguageContext';
import { useApp } from '../context/AuthContext';
import { initialsOf } from '../data/mockData';

export function CaregiversPage({
  mobile,
  showModal = false,
}: {
  mobile: boolean;
  showModal?: boolean;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, lang } = useI18n();
  const { caregivers } = useApp();
  const [toastVisible, setToastVisible] = useState(
    Boolean((location.state as { created?: boolean } | null)?.created) ||
      new URLSearchParams(location.search).get('created') === '1',
  );

  if (mobile) {
    return (
      <MobileShell activeTab="caregivers">
        <div className="mobile-page">
          <h1 className="mobile-page__title">{t('navCaregivers')}</h1>
          <p className="mobile-page__subtitle">{t('caregiverAccountsLabel')}</p>
          <Button variant="primary" fullWidth onClick={() => navigate('/admin/caregivers/new')}>
            {t('addCaregiver')}
          </Button>
          <Card className="mobile-list-card mobile-caregivers-card">
            <div className="mobile-caregiver-rows">
              {caregivers.map((person) => (
                <div className="mobile-caregiver-row" key={person.email}>
                  <Avatar initials={initialsOf(person.name)} size={38} />
                  <div>
                    <strong>{person.name}</strong>
                    <span className="text-secondary">{person.email}</span>
                    <small className="text-muted">{t('addedOn', { date: localizedDate(person.created, lang) })}</small>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </MobileShell>
    );
  }

  return (
    <>
      <DesktopShell
        title={t('navCaregivers')}
        subtitle={t('caregiverAccessSubtitle')}
        activeNav="caregivers"
      >
        <Card
          title={t('navCaregivers')}
          subtitle={t('allCaregiversSub')}
          action={
            <Button variant="primary" onClick={() => navigate('/admin/caregivers/new')}>
              {t('addCaregiver')}
            </Button>
          }
          className="full-card caregivers-card"
        >
          <div className="divider" />
          <div className="table-head table-head--caregivers">
            <span>{t('caregiver')}</span>
            <span>{t('created')}</span>
            <span>{t('status')}</span>
          </div>
          <div className="table-body">
            {caregivers.map((person) => (
              <div className="table-row table-row--caregivers" key={person.email}>
                <div className="table-row__person">
                  <Avatar initials={initialsOf(person.name)} size={40} />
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
            <span className="text-muted">{t('onlyAdminsNote')}</span>
          </div>
        </Card>
      </DesktopShell>

      {toastVisible && (
        <div className="toast" role="status">
          <div className="toast__icon">
            <Icon name="checkCircle" size={18} />
          </div>
          <div className="toast__text">
            <strong>{t('accountCreated')}</strong>
            <p>{t('accountCreatedSub')}</p>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label={t('cancel')}
            onClick={() => setToastVisible(false)}
          >
            <Icon name="x" size={14} />
          </button>
        </div>
      )}

      {showModal && <AddCaregiverModal />}
    </>
  );
}
