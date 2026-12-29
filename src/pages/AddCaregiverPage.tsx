import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MobileShell } from '../components/MobileShell';
import { Button, Field } from '../components/ui';
import { useApp } from '../context/AuthContext';
import { useI18n } from '../i18n/LanguageContext';
import { NEW_CAREGIVER } from '../data/mockData';
import { CaregiversPage } from './CaregiversPage';

export function AddCaregiverPage({ mobile }: { mobile: boolean }) {
  if (!mobile) return <CaregiversPage mobile={false} showModal />;
  return <AddCaregiverMobile />;
}

function AddCaregiverMobile() {
  const navigate = useNavigate();
  const { addCaregiver } = useApp();
  const { t } = useI18n();
  const [name, setName] = useState(NEW_CAREGIVER.name);
  const [email, setEmail] = useState(NEW_CAREGIVER.email);
  const [password, setPassword] = useState('Zill@2026');
  const back = () => navigate('/admin/caregivers');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addCaregiver({
      name: name.trim() || NEW_CAREGIVER.name,
      email: email.trim(),
      created: NEW_CAREGIVER.created,
    });
    navigate('/admin/caregivers', { state: { created: true } });
  };

  return (
    <MobileShell title={t('addCaregiverTitle')} backTo="/admin/caregivers">
      <div className="mobile-page">
        <p className="mobile-page__subtitle">{t('addCaregiverIntro')}</p>

        <form className="mobile-form" onSubmit={handleSubmit}>
          <Field label={t('fullName')} value={name} onChange={(e) => setName(e.target.value)} />
          <Field
            label={t('emailAddress')}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Field
            label={t('temporaryPassword')}
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            helper={t('passwordHelperMobile')}
          />
          <div className="role-row">
            <Icon name="users" size={16} className="text-accent-ink" />
            <span>{t('roleCaregiver')}</span>
            <small>{t('assignedAutomatically')}</small>
          </div>
          <Button type="submit" variant="primary" fullWidth>
            {t('createAccount')}
          </Button>
          <Button variant="secondary" fullWidth onClick={back}>
            {t('cancel')}
          </Button>
        </form>

        <div className="mobile-note-card mobile-note-card--full">
          <Icon name="lock" size={18} className="text-accent-ink" />
          <div>
            <strong>{t('individualAccount')}</strong>
            <p>{t('individualAccountBody')}</p>
          </div>
        </div>
        <p className="mobile-page__footnote">{t('caregiverCanSignIn')}</p>
      </div>
    </MobileShell>
  );
}
