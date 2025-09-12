import React from 'react';
import useTranslation from '../hooks/useTranslation';
import './Projects.css';

const Projects: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <header className="page-header">
        <div className="wrap">
          <h1>{t('projects.title')}</h1>
          <p className="lead">{t('projects.description')}</p>
        </div>
      </header>

      <section>
        <div className="wrap grid cards">
          <article className="card">
            <h3>{t('projects.musicPlayer.title')}</h3>
            <p>{t('projects.musicPlayer.description')}</p>
            <div className="tech">
              <span className="tag">React.js</span>
              <span className="tag">Nest.js</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">MongoDB</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => console.log('Project clicked')}>
                {t('projects.viewProject')}
              </button>
            </div>
          </article>

          <article className="card">
            <h3>{t('projects.checkManager.title')}</h3>
            <p>{t('projects.checkManager.description')}</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">MySql</span>
              <span className="tag">Next.js</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => console.log('Project clicked')}>
                {t('projects.viewProject')}
              </button>
            </div>
          </article>

          <article className="card">
            <h3>{t('projects.casino.title')}</h3>
            <p>{t('projects.casino.description')}</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">OPP</span>
              <span className="tag">Node.js</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => console.log('Project clicked')}>
                {t('projects.viewProject')}
              </button>
            </div>
          </article>

          <article className="card">
            <h3>{t('projects.ecommerce.title')}</h3>
            <p>{t('projects.ecommerce.description')}</p>
            <div className="tech">
              <span className="tag">NestJS</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">JWT</span>
              <span className="tag">Stripe</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => console.log('Project clicked')}>
                {t('projects.viewProject')}
              </button>
            </div>
          </article>

          <article className="card">
            <h3>{t('projects.taskManager.title')}</h3>
            <p>{t('projects.taskManager.description')}</p>
            <div className="tech">
              <span className="tag">React</span>
              <span className="tag">Socket.io</span>
              <span className="tag">MongoDB</span>
              <span className="tag">Express</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => console.log('Project clicked')}>
                {t('projects.viewProject')}
              </button>
            </div>
          </article>

          <article className="card">
            <h3>{t('projects.weather.title')}</h3>
            <p>{t('projects.weather.description')}</p>
            <div className="tech">
              <span className="tag">Vue.js</span>
              <span className="tag">Chart.js</span>
              <span className="tag">API REST</span>
              <span className="tag">CSS Grid</span>
            </div>
            <div className="btns">
              <button className="btn download" onClick={() => console.log('Project clicked')}>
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