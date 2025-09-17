import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import useMatrixNotification from '../hooks/useMatrixNotification';

// Tipos de idiomas soportados
type Language = 'en' | 'es';

// Interfaz para el tipo del contexto de idiomas
interface LanguageContextType {
  currentLang: Language;
  changeLanguage: (lang: Language) => void;
}

// Contexto para manejar el estado global del idioma
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Interfaz para las props del proveedor
interface LanguageProviderProps {
  children: ReactNode;
}

// Proveedor del contexto de idiomas
export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Estado para el idioma actual
  const [currentLang, setCurrentLang] = useState<Language>('en');
  // Hook para mostrar notificaciones
  const { showNotification } = useMatrixNotification();

  // Efecto para cargar idioma guardado del localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
      setCurrentLang(savedLang);
    }
  }, []);

  // Función para cambiar idioma con persistencia y notificación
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

  return (
    <LanguageContext.Provider value={{ currentLang, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Hook para usar el contexto de idiomas
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};