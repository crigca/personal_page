import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageSelector from '../UI/LanguageSelector';
import useTranslation from '../../hooks/useTranslation';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav aria-label="Principal">
      <div className="wrap nav">
        <LanguageSelector />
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