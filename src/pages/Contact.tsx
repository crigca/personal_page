import React from 'react';
import ContactForm from '../components/Forms/ContactForm';
import useTranslation from '../hooks/useTranslation';
import './Contact.css';

const Contact: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <header className="page-header">
        <div className="wrap">
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.description')}</p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Contact;