import React from 'react';
import useMatrixNotification from '../hooks/useMatrixNotification';
import useTranslation from '../hooks/useTranslation';
import './Resume.css';

// Función para renderizar página de currículum
const Resume: React.FC = () => {
  // Hook para mostrar notificaciones
  const { showNotification } = useMatrixNotification();
  // Hook para obtener traducciones
  const { t } = useTranslation();

  // Función para manejar descarga del CV
  const handleDownload = () => {
    showNotification('SUCCESS', t('resume.downloadSuccess'));
    console.log('CV downloaded by user');
  };

  return (
    <>
      {/* Header con botón de descarga */}
      <header id="home" className="page-header">
        {/* Fondo decorativo */}
        <div className="inside-bg"></div>
        <div className="wrap">
          <h1>{t('resume.title')}</h1>
          {/* Botón para descargar CV */}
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

      {/* Sección con resumen del CV */}
      <section id="about">
        <h2>{t('resume.summaryTitle')}</h2>
        <div className="wrap grid about">
          <div>
            {/* Párrafos del resumen profesional */}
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