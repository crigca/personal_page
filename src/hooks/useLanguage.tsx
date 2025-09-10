import { useState, useEffect } from 'react';
import useMatrixNotification from './useMatrixNotification';

type Language = 'en' | 'es';

const useLanguage = () => {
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

  return {
    currentLang,
    changeLanguage
  };
};

export default useLanguage;