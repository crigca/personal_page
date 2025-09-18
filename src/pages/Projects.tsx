import React from 'react';
import useTranslation from '../hooks/useTranslation';
import './Projects.css';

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
              <button className="btn download disabled" onClick={() => {}}>
                {t('projects.underConstruction')}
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
              <button className="btn download disabled" onClick={() => {}}>
                {t('projects.underConstruction')}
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
            </div>
          </article>
        </div>
      </section>
    </>
  );
};

export default Projects;