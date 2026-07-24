import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// Import translation files
import trCommon from '@/locales/tr/common.json';
import enCommon from '@/locales/en/common.json';

const resources = {
  tr: { common: trCommon },
  en: { common: enCommon },
};

// Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr', // Default language
    fallbackLng: 'tr',
    defaultNS: 'common',
    ns: ['common'],
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v4',
    react: {
      useSuspense: false,
    },
  });

// Detect system language
const getSystemLanguage = (): 'tr' | 'en' => {
  const locales = Localization.getLocales();
  if (locales.length > 0) {
    const languageCode = locales[0].languageCode || 'tr';
    return languageCode.startsWith('tr') ? 'tr' : 'en';
  }
  return 'tr';
};

// Initialize with system language
const systemLang = getSystemLanguage();
i18n.changeLanguage(systemLang);

// Types
interface LocalizationContextType {
  t: (key: string, options?: any) => string;
  language: 'tr' | 'en';
  setLanguage: (lang: 'tr' | 'en') => Promise<void>;
  i18n: typeof i18n;
}

const LocalizationContext = createContext<LocalizationContextType | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<'tr' | 'en'>(systemLang);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initI18n = async () => {
      await i18n.changeLanguage(systemLang);
      setLanguageState(systemLang);
      setIsReady(true);
    };
    initI18n();
  }, []);

  const setLanguage = async (lang: 'tr' | 'en') => {
    await i18n.changeLanguage(lang);
    setLanguageState(lang);
  };

  const t = (key: string, options?: any): string => i18n.t(key, options) as string;

  return (
    <LocalizationContext.Provider value={{ t, language, setLanguage, i18n }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within a LanguageProvider');
  }
  return context;
};

export const useTranslation = (namespace?: string) => {
  const { t, language, setLanguage, i18n } = useLocalization();
  return {
    t: (key: string, options?: any) => t(key, { ns: namespace, ...options }),
    language,
    setLanguage,
    i18n,
  };
};

export default i18n;