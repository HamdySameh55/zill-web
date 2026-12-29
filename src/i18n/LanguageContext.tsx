import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Key, type Lang } from './translations';

interface LanguageContextValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: Key, vars?: Record<string, string | number>) => string;
}

const STORAGE_KEY = 'zill-lang';
const LanguageContext = createContext<LanguageContextValue | null>(null);

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  const next: Lang = saved === 'ar' || saved === 'en' ? saved : 'en';
  document.documentElement.setAttribute('lang', next);
  document.documentElement.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');
  return next;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const t = (key: Key, vars?: Record<string, string | number>) => {
    let text = translations[lang][key];
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }
    return text;
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: lang === 'ar' ? 'rtl' : 'ltr',
        setLang: setLangState,
        toggleLang: () => setLangState((prev) => (prev === 'en' ? 'ar' : 'en')),
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}
