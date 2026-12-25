import React from 'react';
import useTranslation from '../hooks/useTranslation';
import './Projects.css';

// Componente de icono de GitHub
const GitHubIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

// Función para renderizar página de proyectos
const Projects: React.FC = () => {
  // Hook para obtener traducciones
  const { t } = useTranslation();

  return (
    <>
      {/* Header de la página */}
      <header className="page-header">
        <div className="wrap">
          <h1>{t('projects.title')}</h1>
          <p className="lead">{t('projects.description')}</p>
        </div>
      </header>

      {/* Grid de tarjetas de proyectos */}
      <section>
        <div className="wrap grid cards">
          {/* Proyecto: Frente de Acero */}
          <article className="card">
            <h3>{t('projects.frenteDeAcero.title')}</h3>
            <p>{t('projects.frenteDeAcero.description')}</p>
            <div className="tech">
              <span className="tag">HTML5</span>
              <span className="tag">JavaScript</span>
              <span className="tag">Vercel</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://frente-de-acero.vercel.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/frente-de-acero', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Pernos A-N */}
          <article className="card">
            <h3>{t('projects.pernosan.title')}</h3>
            <p>{t('projects.pernosan.description')}</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">Vercel</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://pernosan.vercel.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/pernos-a-n', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Kitau */}
          <article className="card">
            <h3>{t('projects.kitau.title')}</h3>
            <p>{t('projects.kitau.description')}</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">Anthropic</span>
              <span className="tag">Vercel</span>
              <span className="tag">Railway</span>
              <span className="tag">Mercado Pago</span>
              <span className="tag">Resend</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://kitauapp.com/', '_blank')}>
                {t('projects.viewProject')}
              </button>
            </div>
          </article>

          {/* Proyecto: Music Player + AI */}
          <article className="card">
            <h3>{t('projects.musicPlayer.title')}</h3>
            <p>{t('projects.musicPlayer.description')}</p>
            {/* Tags de tecnologías */}
            <div className="tech">
              <span className="tag">React.js</span>
              <span className="tag">Nest.js</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">MongoDB</span>
            </div>
            {/* Botón para ver proyecto */}
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://vibra-kohl.vercel.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/repo-back-Vibra', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Check Manager */}
          <article className="card">
            <h3>{t('projects.checkManager.title')}</h3>
            <p>{t('projects.checkManager.description')}</p>
            <div className="tech">
              <span className="tag">Next.js</span>
              <span className="tag">TypeScript</span>
              <span className="tag">Prisma</span>
              <span className="tag">Tailwind</span>
              <span className="tag">Vercel</span>
              <span className="tag">Aurora MySQL</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://gestor-cheques.vercel.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/gestorCheques', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Casino Backend */}
          <article className="card">
            <h3>{t('projects.casino.title')}</h3>
            <p>{t('projects.casino.description')}</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">Node.js</span>
              <span className="tag">OOP</span>
              <span className="tag">GitHub</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://github.com/crigca/Casino-Backend', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/Casino-Backend', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Supermercado La Estrella */}
          <article className="card">
            <h3>{t('projects.ecommerce.title')}</h3>
            <p>{t('projects.ecommerce.description')}</p>
            <div className="tech">
              <span className="tag">JavaScript</span>
              <span className="tag">CSS3</span>
              <span className="tag">HTML5</span>
              <span className="tag">Voiceflow</span>
              <span className="tag">Netlify</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://supermercado-la-estrella.netlify.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/supermercado.js', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Three Element */}
          <article className="card">
            <h3>{t('projects.taskManager.title')}</h3>
            <p>{t('projects.taskManager.description')}</p>
            <div className="tech">
              <span className="tag">JavaScript</span>
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
              <span className="tag">Netlify</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://three-element.netlify.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/tres_elemetos', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: GymPlanner Dashboard */}
          <article className="card">
            <h3>{t('projects.gymPlanner.title')}</h3>
            <p>{t('projects.gymPlanner.description')}</p>
            <div className="tech">
              <span className="tag">REACT</span>
              <span className="tag">Vite</span>
              <span className="tag">CSS3</span>
              <span className="tag">Netlify</span>
              <span className="tag">HTML5</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://minigymplanner.netlify.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/MiniGymPlanner', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: TO DO List */}
          <article className="card">
            <h3>{t('projects.todoList.title')}</h3>
            <p>{t('projects.todoList.description')}</p>
            <div className="tech">
              <span className="tag">JavaScript</span>
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
              <span className="tag">Netlify</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://simple-t-d-l.netlify.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/simpleToDoList', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Car Check */}
          <article className="card">
            <h3>{t('projects.carCheck.title')}</h3>
            <p>{t('projects.carCheck.description')}</p>
            <div className="tech">
              <span className="tag">Nest.js</span>
              <span className="tag">SQL</span>
              <span className="tag">Netlify</span>
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://car-checker-car.vercel.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/carChecker', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>

          {/* Proyecto: Cocktail API */}
          <article className="card">
            <h3>{t('projects.cocktailApi.title')}</h3>
            <p>{t('projects.cocktailApi.description')}</p>
            <div className="tech">
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
              <span className="tag">JavaScript</span>
              <span className="tag">Netlify</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => window.open('https://thecocktailapi.netlify.app/', '_blank')}>
                {t('projects.viewProject')}
              </button>
              <button className="btn github" onClick={() => window.open('https://github.com/crigca/The_cocktail_API', '_blank')}>
                <GitHubIcon />
                GitHub
              </button>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};

export default Projects;