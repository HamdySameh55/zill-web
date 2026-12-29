import { useI18n } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { Icon } from './Icon';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const label = isDark ? t('lightMode') : t('darkMode');

  return (
    <button
      type="button"
      className={compact ? 'chrome-btn' : 'theme-toggle'}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Icon name={isDark ? 'sun' : 'moon'} size={compact ? 17 : 18} strokeWidth={1.5} />
      {!compact && <span>{label}</span>}
    </button>
  );
}
