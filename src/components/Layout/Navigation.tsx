import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageSelector from '../UI/LanguageSelector';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();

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
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/projects" 
              className={isActive('/projects') ? 'is-active' : ''}
            >
              Projects
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className={isActive('/contact') ? 'is-active' : ''}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link 
              to="/resume" 
              className={isActive('/resume') ? 'is-active' : ''}
            >
              Resume
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;