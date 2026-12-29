import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AuthContext';
import { USERS } from '../data/mockData';
import { Icon, type IconName } from './Icon';
import { useI18n } from '../i18n/LanguageContext';
import type { Key } from '../i18n/translations';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { Avatar } from './ui';

interface NavItem {
  id: string;
  label: Key;
  icon: IconName;
  to: string;
}

const NAV_CAREGIVER: NavItem[] = [
  { id: 'dashboard', label: 'navDashboard', icon: 'dashboard', to: '/dashboard' },
  { id: 'activity', label: 'navActivity', icon: 'clock', to: '/activity' },
  { id: 'alerts', label: 'navAlerts', icon: 'alert', to: '/alerts' },
  { id: 'settings', label: 'settings', icon: 'settings', to: '/settings' },
];

const NAV_ADMIN: NavItem[] = [
  { id: 'overview', label: 'navOverview', icon: 'dashboard', to: '/admin' },
  { id: 'caregivers', label: 'navCaregivers', icon: 'users', to: '/admin/caregivers' },
  { id: 'settings', label: 'settings', icon: 'settings', to: '/settings' },
];

export function DesktopShell({
  title,
  subtitle,
  activeNav,
  children,
}: {
  title: string;
  subtitle: string;
  activeNav: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { role, signOut } = useApp();
  const isAdmin = role === 'admin';
  const nav = isAdmin ? NAV_ADMIN : NAV_CAREGIVER;
  const user = USERS[role ?? 'caregiver'];

  return (
    <div className="desktop-shell">
      <aside className="sidebar">
        <div className="sidebar__brand" onClick={() => navigate(isAdmin ? '/admin' : '/dashboard')}>
          <Logo size={40} />
          <div>
            <div className="sidebar__wordmark">ZILL</div>
          </div>
        </div>

        <nav className="sidebar__nav" aria-label="Main navigation">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeNav === item.id ? 'nav-item--active' : ''}`.trim()}
              onClick={() => navigate(item.to)}
            >
              <Icon name={item.icon} size={20} />
              <span>{t(item.label)}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar__bottom">
          <div className="privacy-note">
            <div className="privacy-note__head">
              <Icon name="shieldCheck" size={18} />
              <span>{t('privacyTitle')}</span>
            </div>
            <p>{t('privacyBody')}</p>
          </div>
          <div className="user-card">
            <Avatar initials={user.initials} size={36} />
            <div className="user-card__meta">
              <span className="user-card__name">{user.name}</span>
              <span className="user-card__role">
                {t(isAdmin ? 'administratorRole' : 'caregiverRole')}
              </span>
            </div>
            <button
              type="button"
              className="icon-button user-card__logout"
              aria-label={t('logOut')}
              title={t('logOut')}
              onClick={signOut}
            >
              <Icon name="logout" size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="desktop-main">
        <header className="topbar">
          <div>
            <h1 className="topbar__title">{title}</h1>
            <p className="topbar__subtitle">{subtitle}</p>
          </div>
          <div className="topbar__controls">
            <ThemeToggle compact />
            <LanguageToggle compact />
            <button
              type="button"
              className="icon-button topbar__bell"
              aria-label={t('notifications')}
              title={t('notifications')}
              onClick={() => navigate(isAdmin ? '/admin/caregivers' : '/alerts')}
            >
              <Icon name="bell" size={20} />
            </button>
          </div>
        </header>
        <main className="desktop-content">{children}</main>
      </div>
    </div>
  );
}
