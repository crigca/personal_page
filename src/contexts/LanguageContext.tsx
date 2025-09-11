import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import useMatrixNotification from '../hooks/useMatrixNotification';

type Language = 'en' | 'es';

interface LanguageContextType {
  currentLang: Language;
  changeLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const { showNotification } = useMatrixNotification();

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
      setCurrentLang(savedLang);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    if (lang !== currentLang) {
      setCurrentLang(lang);
      localStorage.setItem('language', lang);
      
      const langMessages = { 
        en: 'Language switched to ENGLISH', 
        es: 'Idioma cambiado a ESPAÑOL' 
      };
      
      showNotification('LANG', langMessages[lang]);
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLang, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};