import { useState, useEffect } from 'react';
import useMatrixNotification from './useMatrixNotification';

// Tipos de idiomas soportados
type Language = 'en' | 'es';

// Hook personalizado para manejar idiomas (versión alternativa)
const useLanguage = () => {
  // Estado para el idioma actual
  const [currentLang, setCurrentLang] = useState<Language>('en');
  // Hook para mostrar notificaciones
  const { showNotification } = useMatrixNotification();

  // Efecto para cargar idioma guardado al iniciar
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
      setCurrentLang(savedLang);
    }
  }, []);

  // Función para cambiar idioma
  const changeLanguage = (lang: Language) => {
    if (lang !== currentLang) {
      setCurrentLang(lang);
      localStorage.setItem('language', lang);

      // Mensajes de confirmación para cada idioma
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