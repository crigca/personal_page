import React from 'react';
import useTypewriter from '../hooks/useTypewriter';
import useTranslation from '../hooks/useTranslation';
import './Home.css';

const Home: React.FC = () => {
  const { t, currentLang } = useTranslation();
  
  const typewriterText = currentLang === 'es' 
    ? "Hola, Mi nombre es Cristian" 
    : "Hi, My name is Cristian";
    
  const { displayText, isTyping } = useTypewriter({ 
    text: typewriterText, 
    speed: 100,
    key: currentLang // Esta key forza el reinicio cuando cambia el idioma
  });

  return (
    <>
      <header id="home"> 
        <div className="inside-bg"></div>
        <div className="wrap">
          <h1 className={isTyping ? 'typewriter-cursor' : ''}>
            {displayText}
          </h1>
          <p className="subtitle">{t('home.subtitle')}</p>
          <p className="lead">
            {t('home.description')}
          </p>
        </div>
      </header>

      <section id="about">
        <h2>{t('home.about.title')}</h2>
        <div className="wrap grid about">
          <div>
            <p>
              {t('home.about.text')}
            </p>
            <p>
              {currentLang === 'es' 
                ? 'Stack Principal: TypeScript, React, Node, NestJS, PostgreSQL, AWS.' 
                : 'Main Stack: TypeScript, React, Node, NestJS, PostgreSQL, AWS.'
              }
            </p>
          </div>
          <div>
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