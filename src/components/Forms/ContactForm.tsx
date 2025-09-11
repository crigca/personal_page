import React, { useState } from 'react';
import useMatrixNotification from '../../hooks/useMatrixNotification';
import useTranslation from '../../hooks/useTranslation';
import './ContactForm.css';

const ContactForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showNotification } = useMatrixNotification();
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const button = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = button.textContent || t('contact.form.send');

    setIsSubmitting(true);
    button.disabled = true;
    button.textContent = t('contact.form.sending');
    button.style.opacity = '0.7';

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          'name': formData.get('name') as string,
          'email': formData.get('email') as string,
          'msg': formData.get('msg') as string
        }).toString()
      });

      if (response.ok) {
        showNotification('SUCCESS', t('contact.form.success'));
        form.reset();
      } else {
        showNotification('ERROR', t('contact.form.error'));
      }
    } catch (error) {
      showNotification('ERROR', t('contact.form.connectionError'));
    }

    setTimeout(() => {
      setIsSubmitting(false);
      button.disabled = false;
      button.textContent = originalText;
      button.style.opacity = '1';
    }, 2000);
  };

  return (
    <div>
      <form className="contact-form" name="contact" method="POST" onSubmit={handleSubmit} data-netlify="true" data-netlify-honeypot="bot-field">
        <input type="hidden" name="form-name" value="contact" />
        <p style={{display: 'none'}}>
          <label>Don't fill this out: <input name="bot-field" /></label>
        </p>
        
        <div className="row">
          <label htmlFor="name">{t('contact.form.name')}</label>
          <input id="name" name="name" type="text" placeholder={t('contact.form.name')} required />
        </div>

        <div className="row">
          <label htmlFor="email">{t('contact.form.email')}</label>
          <input id="email" name="email" type="email" placeholder={t('contact.form.email')} required />
        </div>

        <div className="row">
          <label htmlFor="msg">{t('contact.form.message')}</label>
          <textarea id="msg" name="msg" rows={5} placeholder={t('contact.form.message')} required></textarea>
        </div>

        <button className="btn" type="submit" disabled={isSubmitting}>
          {t('contact.form.send')}
        </button>
      </form>

      <p style={{marginTop: '24px', textAlign: 'center'}}>
        {t('contact.thanks')}
      </p>
    </div>
  );
};

export default ContactForm;