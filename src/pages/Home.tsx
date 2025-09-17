import React from 'react';
import useTypewriter from '../hooks/useTypewriter';
import useTranslation from '../hooks/useTranslation';
import './Home.css';

// Función para renderizar página de inicio
const Home: React.FC = () => {
  // Hook para traducciones e idioma actual
  const { t, currentLang } = useTranslation();

  // Texto dinámico según idioma para efecto typewriter
  const typewriterText = currentLang === 'es'
    ? "Hola, Mi nombre es Cristian"
    : "Hi, My name is Cristian";

  // Hook para efecto de máquina de escribir
  const { displayText, isTyping } = useTypewriter({
    text: typewriterText,
    speed: 100,
    key: currentLang // Key para reiniciar cuando cambia el idioma
  });

  return (
    <>
      {/* Header principal con efecto typewriter */}
      <header id="home">
        {/* Fondo decorativo */}
        <div className="inside-bg"></div>
        <div className="wrap">
          {/* Título con efecto de escritura */}
          <h1 className={isTyping ? 'typewriter-cursor' : ''}>
            {displayText}
          </h1>
          <p className="subtitle">{t('home.subtitle')}</p>
          <p className="lead">
            {t('home.description')}
          </p>
        </div>
      </header>

      {/* Sección sobre mí */}
      <section id="about">
        <h2>{t('home.about.title')}</h2>
        <div className="wrap grid about">
          <div>
            {/* Descripción personal */}
            <p>
              {t('home.about.text')}
            </p>
            {/* Stack principal */}
            <p>
              {currentLang === 'es'
                ? 'Stack Principal: TypeScript, React, Node, NestJS, PostgreSQL, AWS.'
                : 'Main Stack: TypeScript, React, Node, NestJS, PostgreSQL, AWS.'
              }
            </p>
          </div>
          <div>
            {/* Grid de habilidades técnicas */}
            <div className="skills">
              <div className="skill">TypeScript</div>
              <div className="skill">JavaScript</div>
              <div className="skill">Nest.js</div>
              <div className="skill">React</div>
              <div className="skill">Node.js</div>
              <div className="skill">PostgreSQL</div>
              <div className="skill">MongoDB</div>
              <div className="skill">CSS / Tailwind</div>
              <div className="skill">Docker</div>
              <div className="skill">AWS</div>
              <div className="skill">Github</div>
              <div className="skill">Solidity</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;