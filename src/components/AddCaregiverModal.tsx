import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/LanguageContext';
import { useApp } from '../context/AuthContext';
import { NEW_CAREGIVER } from '../data/mockData';
import { Icon } from './Icon';
import { Button, Field } from './ui';

export function AddCaregiverModal() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { addCaregiver } = useApp();
  const [name, setName] = useState(NEW_CAREGIVER.name);
  const [email, setEmail] = useState(NEW_CAREGIVER.email);
  const [password, setPassword] = useState('Zill@2026');

  const close = () => navigate('/admin/caregivers');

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
    <div className="modal-scrim" onClick={close}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-caregiver-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <div>
            <h2 id="add-caregiver-title">{t('addCaregiverTitle')}</h2>
            <p className="text-secondary">{t('addCaregiverSub')}</p>
          </div>
          <button type="button" className="icon-button modal__close" aria-label={t('cancel')} onClick={close}>
            <Icon name="x" size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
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
            helper={t('passwordHelper')}
          />

          <div className="role-row">
            <Icon name="users" size={16} className="text-accent-ink" />
            <span>{t('roleCaregiver')}</span>
            <small>{t('assignedAutomatically')}</small>
          </div>

          <div className="divider" />
          <div className="modal__actions">
            <Button variant="secondary" onClick={close}>
              {t('cancel')}
            </Button>
            <Button type="submit" variant="primary">
              {t('createAccount')}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
