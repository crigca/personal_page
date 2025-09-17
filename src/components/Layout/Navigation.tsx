import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageSelector from '../UI/LanguageSelector';
import useTranslation from '../../hooks/useTranslation';
import './Navigation.css';

// Función para renderizar la navegación principal
const Navigation: React.FC = () => {
  // Hook para obtener la ubicación actual
  const location = useLocation();
  // Hook para obtener traducciones
  const { t } = useTranslation();

  // Función para verificar si una ruta está activa
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav aria-label="Principal">
      <div className="wrap nav">
        {/* Selector de idioma */}
        <LanguageSelector />
        {/* Lista de links de navegación */}
        <ul className="menu">
          <li>
            <Link
              to="/"
              className={isActive('/') ? 'is-active' : ''}
            >
              {t('nav.home')}
            </Link>
          </li>
          <li>
            <Link
              to="/projects"
              className={isActive('/projects') ? 'is-active' : ''}
            >
              {t('nav.projects')}
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={isActive('/contact') ? 'is-active' : ''}
            >
              {t('nav.contact')}
            </Link>
          </li>
          <li>
            <Link
              to="/resume"
              className={isActive('/resume') ? 'is-active' : ''}
            >
              {t('nav.resume')}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;