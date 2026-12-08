import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  SURGICAL_TRANSLATIONS,
  type AppLanguage,
  type SurgicalTranslationSet,
} from '../i18n/surgicalTranslations';

const LANG_STORAGE_KEY = 'app_lang';

interface LanguageContextValue {
  lang: AppLanguage;
  isRtl: boolean;
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  t: SurgicalTranslationSet;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readSavedLanguage(): AppLanguage {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ku' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => readSavedLanguage());

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: AppLanguage = prev === 'en' ? 'ku' : 'en';
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'ku' ? 'ckb' : 'en';
    document.documentElement.dir = lang === 'ku' ? 'rtl' : 'ltr';
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    isRtl: lang === 'ku',
    setLang,
    toggleLang,
    t: SURGICAL_TRANSLATIONS[lang],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
