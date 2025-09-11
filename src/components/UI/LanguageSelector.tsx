import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './LanguageSelector.css';

const LanguageSelector: React.FC = () => {
  const { currentLang, changeLanguage } = useLanguage();

  return (
    <div className="language-selector">
      <button 
        className={`lang-btn ${currentLang === 'en' ? 'active' : ''}`}
        onClick={() => changeLanguage('en')}
        data-lang="en"
      >
        [EN]
      </button>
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