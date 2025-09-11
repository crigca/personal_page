import React from 'react';
import useMatrixNotification from '../hooks/useMatrixNotification';
import useTranslation from '../hooks/useTranslation';
import './Resume.css';

const Resume: React.FC = () => {
  const { showNotification } = useMatrixNotification();
  const { t } = useTranslation();

  const handleDownload = () => {
    showNotification('SUCCESS', t('resume.downloadSuccess'));
    console.log('CV downloaded by user');
  };

  return (
    <>
      <header id="home" className="page-header">
        <div className="inside-bg"></div>
        <div className="wrap">
          <h1>{t('resume.title')}</h1>
          <div className="btns" aria-label="Acciones">
            <a 
              className="btn download" 
              href="/assets/cv/Resume-Cristian.Calvo.pdf" 
              download
              onClick={handleDownload}
            >
              {t('resume.download')}
            </a>
          </div>
        </div>
      </header>

      <section id="about">
        <h2>{t('resume.summaryTitle')}</h2>
        <div className="wrap grid about">
          <div>
            <p>
              {t('resume.summary.p1')}
            </p>
            <p>
              {t('resume.summary.p2')}
            </p>
            <p>
              {t('resume.summary.p3')}
            </p>
            <p>
              {t('resume.summary.p4')}
            </p>
          </div>
          <div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Resume;