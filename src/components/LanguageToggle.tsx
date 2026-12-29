import { useI18n } from '../i18n/LanguageContext';
import { Icon } from './Icon';

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, toggleLang, t } = useI18n();
  const label = lang === 'en' ? t('arabic') : t('english');

  return (
    <button
      type="button"
      className={compact ? 'chrome-btn' : 'theme-toggle'}
      onClick={toggleLang}
      aria-label={label}
      title={label}
    >
      <Icon name="globe" size={compact ? 16 : 18} strokeWidth={1.5} />
      <span className={compact ? 'chrome-btn__short' : undefined}>
        {compact ? (lang === 'en' ? 'ع' : 'EN') : label}
      </span>
    </button>
  );
}
