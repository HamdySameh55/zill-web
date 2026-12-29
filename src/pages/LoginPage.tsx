import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';
import { LanguageToggle } from '../components/LanguageToggle';
import { Logo } from '../components/Logo';
import { ThemeToggle } from '../components/ThemeToggle';
import { Button, Field, IconTile } from '../components/ui';
import { useApp } from '../context/AuthContext';
import { useI18n } from '../i18n/LanguageContext';
import type { Key } from '../i18n/translations';

const FEATURES: { icon: IconName; title: Key; sub: Key }[] = [
  { icon: 'pulse', title: 'featureActivityTitle', sub: 'featureActivitySub' },
  { icon: 'alert', title: 'featureAlertTitle', sub: 'featureAlertSub' },
  { icon: 'shieldCheck', title: 'featurePrivacyTitle', sub: 'featurePrivacySub' },
];

export function LoginPage({ mobile }: { mobile: boolean }) {
  const navigate = useNavigate();
  const { signIn } = useApp();
  const { t } = useI18n();
  const [email, setEmail] = useState('sara.mansour@zill.care');
  const [password, setPassword] = useState('Zill@2026');
  const [invalid, setInvalid] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (password !== 'Zill@2026' || !email.trim()) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    const isAdmin = /admin|omar/i.test(email);
    signIn(isAdmin ? 'admin' : 'caregiver');
    navigate(isAdmin ? '/admin' : '/dashboard');
  };

  const demo = (role: 'caregiver' | 'admin') => {
    signIn(role);
    navigate(role === 'caregiver' ? '/dashboard' : '/admin');
  };

  if (mobile) {
    return (
      <div className="login-mobile">
        <div className="login-mobile__rings" aria-hidden="true" />
        <div className="login-mobile__theme">
          <ThemeToggle compact />
          <LanguageToggle compact />
        </div>
        <div className="login-mobile__brand">
          <Logo size={60} />
          <h1 className="login-mobile__wordmark">{t('brand')}</h1>
          <p>{t('tagline')}</p>
        </div>

        <div className="login-mobile__form">
          <h2>{t('welcomeBack')}</h2>
          <p className="text-secondary">{t('signInSubtitle')}</p>

          {invalid && (
            <div className="error-banner" role="alert">
              <Icon name="alert" size={18} />
              <span>{t('invalidCredentials')}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Field
              label={t('emailAddress')}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Field
              label={t('password')}
              type="password"
              value={password}
              helper={invalid ? t('incorrectCredentials') : undefined}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" variant="primary" fullWidth>
              {t('signIn')}
            </Button>
          </form>

          <p className="login-hint">{t('loginHintMobile')}</p>
          <div className="demo-row">
            <Button variant="smallSecondary" onClick={() => demo('caregiver')}>
              <Icon name="pulse" size={14} />
              {t('caregiverDemo')}
            </Button>
            <Button variant="smallSecondary" onClick={() => demo('admin')}>
              <Icon name="users" size={14} />
              {t('adminDemo')}
            </Button>
          </div>

          <div className="login-privacy-note">
            <div className="login-privacy-note__head">
              <Icon name="shieldCheck" size={19} />
              <strong>{t('privacyTitle')}</strong>
            </div>
            <p>{t('privacyBody')}</p>
          </div>
          <p className="login-mobile__footer">{t('loginFooter')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-desktop">
      <section className="login-brand">
        <div className="login-brand__rings" aria-hidden="true" />
        <div className="login-brand__theme">
          <ThemeToggle compact />
          <LanguageToggle compact />
        </div>
        <div className="login-brand__head">
          <Logo size={68} />
          <div className="login-brand__wordmark">{t('brand')}</div>
        </div>
        <h1 className="login-brand__headline">{t('loginHeadline')}</h1>
        <p className="login-brand__intro">{t('loginIntro')}</p>
        <div className="login-brand__features">
          {FEATURES.map((f) => (
            <div className="login-feature" key={f.title}>
              <IconTile icon={f.icon} tone="accent" size="sm" />
              <div>
                <h3>{t(f.title)}</h3>
                <p>{t(f.sub)}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="login-brand__footer">{t('tagline')}</p>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <h2>{t('welcomeBack')}</h2>
          <p className="text-secondary">{t('signInSubtitle')}</p>

          {invalid && (
            <div className="error-banner" role="alert">
              <Icon name="alert" size={18} />
              <span>{t('invalidCredentials')}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Field
              label={t('emailAddress')}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Field
              label={t('password')}
              type="password"
              value={password}
              helper={invalid ? t('incorrectCredentials') : undefined}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" variant="primary" fullWidth>
              {t('signIn')}
            </Button>
          </form>

          <div className="divider" />
          <p className="login-card__security">{t('securityNote')}</p>
        </div>

        <p className="login-hint">{t('loginHintDesktop')}</p>
        <div className="demo-row">
          <Button variant="smallSecondary" onClick={() => demo('caregiver')}>
            <Icon name="pulse" size={14} />
            {t('caregiverDemo')}
          </Button>
          <Button variant="smallSecondary" onClick={() => demo('admin')}>
            <Icon name="users" size={14} />
            {t('adminDemo')}
          </Button>
        </div>
      </section>
    </div>
  );
}
