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

interface TabItem {
  id: string;
  label: Key;
  icon: IconName;
  to: string;
}

const TAB_CAREGIVER: TabItem[] = [
  { id: 'dashboard', label: 'tabDashboard', icon: 'dashboard', to: '/dashboard' },
  { id: 'activity', label: 'tabActivity', icon: 'clock', to: '/activity' },
  { id: 'alerts', label: 'tabAlerts', icon: 'alert', to: '/alerts' },
];

const TAB_ADMIN: TabItem[] = [
  { id: 'overview', label: 'tabOverview', icon: 'dashboard', to: '/admin' },
  { id: 'caregivers', label: 'tabCaregivers', icon: 'users', to: '/admin/caregivers' },
];

export function MobileShell({
  title,
  activeTab,
  backTo,
  children,
}: {
  title?: string;
  activeTab?: string;
  backTo?: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { role, signOut } = useApp();
  const isAdmin = role === 'admin';
  const tabs = isAdmin ? TAB_ADMIN : TAB_CAREGIVER;
  const user = USERS[role ?? 'caregiver'];

  return (
    <div className="mobile-shell">
      <header className="app-bar">
        {backTo ? (
          <>
            <button
              type="button"
              className="icon-button app-bar__back"
              aria-label={t('back')}
              onClick={() => navigate(backTo)}
            >
              <Icon name="arrowLeft" size={16} />
            </button>
            <span className="app-bar__title">{title}</span>
            <div className="app-bar__actions">
              <ThemeToggle compact />
              <LanguageToggle compact />
            </div>
          </>
        ) : (
          <>
            <div className="app-bar__brand" onClick={() => navigate(isAdmin ? '/admin' : '/dashboard')}>
              <Logo size={30} />
              <span className="app-bar__wordmark">ZILL</span>
            </div>
            <div className="app-bar__actions">
              <ThemeToggle compact />
              <LanguageToggle compact />
              <button
                type="button"
                className="chrome-btn"
                aria-label={t('settings')}
                onClick={() => navigate('/settings')}
              >
                <Icon name="settings" size={16} strokeWidth={1.5} />
              </button>
              {isAdmin ? (
                <button
                  type="button"
                  className="app-bar__avatar"
                  aria-label={t('logOut')}
                  title={t('logOut')}
                  onClick={signOut}
                >
                  <Avatar initials={user.initials} size={32} />
                </button>
              ) : (
                <button
                  type="button"
                  className="icon-button app-bar__bell"
                  aria-label={t('notifications')}
                  onClick={() => navigate('/alerts')}
                >
                  <Icon name="bell" size={16} />
                </button>
              )}
            </div>
          </>
        )}
      </header>

      <main className="mobile-content">{children}</main>

      {activeTab && (
        <nav className="bottom-nav" aria-label="Bottom navigation">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`bottom-nav__tab ${activeTab === tab.id ? 'bottom-nav__tab--active' : ''}`.trim()}
              onClick={() => navigate(tab.to)}
            >
              <Icon name={tab.icon} size={22} />
              <span>{t(tab.label)}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
