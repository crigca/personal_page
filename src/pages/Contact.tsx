import React from 'react';
import ContactForm from '../components/Forms/ContactForm';
import useTranslation from '../hooks/useTranslation';
import './Contact.css';

// Función para renderizar página de contacto
const Contact: React.FC = () => {
  // Hook para obtener traducciones
  const { t } = useTranslation();

  return (
    <>
      {/* Header de la página con título y descripción */}
      <header className="page-header">
        <div className="wrap">
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.description')}</p>
        </div>
      </header>

      {/* Sección con formulario de contacto */}
      <section>
        <div className="wrap">
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Contact;