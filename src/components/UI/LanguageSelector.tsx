import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './LanguageSelector.css';

// Función para renderizar selector de idiomas
const LanguageSelector: React.FC = () => {
  // Hook para obtener idioma actual y función de cambio
  const { currentLang, changeLanguage } = useLanguage();

  return (
    <div className="language-selector">
      {/* Botón para inglés */}
      <button
        className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`}
        onClick={() => changeLanguage('en')}
        data-lang="en"
      >
        [EN]
      </button>
      {/* Botón para español */}
      <button
        className={`lang-btn ${currentLang === 'es' ? 'active' : ''}`}
        onClick={() => changeLanguage('es')}
        data-lang="es"
      >
        [ES]
      </button>
    </div>
  );
};

export default LanguageSelector;