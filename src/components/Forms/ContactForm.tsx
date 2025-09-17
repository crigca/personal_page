import React, { useState } from 'react';
import useMatrixNotification from '../../hooks/useMatrixNotification';
import useTranslation from '../../hooks/useTranslation';
import './ContactForm.css';

// Función para renderizar formulario de contacto
const ContactForm: React.FC = () => {
  // Estado para controlar el envío del formulario
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Hook para mostrar notificaciones estilo matrix
  const { showNotification } = useMatrixNotification();
  // Hook para obtener traducciones
  const { t } = useTranslation();

  // Función para manejar el envío del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Bloque para obtener elementos del formulario
    const form = e.currentTarget;
    const formData = new FormData(form);
    const button = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = button.textContent || t('contact.form.send');

    // Bloque para cambiar estado visual del botón durante envío
    setIsSubmitting(true);
    button.disabled = true;
    button.textContent = t('contact.form.sending');
    button.style.opacity = '0.7';

    try {
      // Bloque para enviar formulario a Netlify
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

      // Bloque para manejar respuesta exitosa o fallida
      if (response.ok) {
        showNotification('SUCCESS', t('contact.form.success'));
        form.reset();
      } else {
        showNotification('ERROR', t('contact.form.error'));
      }
    } catch (error) {
      showNotification('ERROR', t('contact.form.connectionError'));
    }

    // Bloque para restaurar estado del botón después de 2 segundos
    setTimeout(() => {
      setIsSubmitting(false);
      button.disabled = false;
      button.textContent = originalText;
      button.style.opacity = '1';
    }, 2000);
  };

  return (
    <div>
      {/* Formulario configurado para Netlify con protección anti-spam */}
      <form className="contact-form" name="contact" method="POST" onSubmit={handleSubmit} data-netlify="true" data-netlify-honeypot="bot-field">
        {/* Campo oculto requerido por Netlify */}
        <input type="hidden" name="form-name" value="contact" />
        {/* Campo honeypot para prevenir spam */}
        <p style={{display: 'none'}}>
          <label>Don't fill this out: <input name="bot-field" /></label>
        </p>

        {/* Campo para el nombre */}
        <div className="row">
          <label htmlFor="name">{t('contact.form.name')}</label>
          <input id="name" name="name" type="text" placeholder={t('contact.form.name')} required />
        </div>

        {/* Campo para el email */}
        <div className="row">
          <label htmlFor="email">{t('contact.form.email')}</label>
          <input id="email" name="email" type="email" placeholder={t('contact.form.email')} required />
        </div>

        {/* Campo para el mensaje */}
        <div className="row">
          <label htmlFor="msg">{t('contact.form.message')}</label>
          <textarea id="msg" name="msg" rows={5} placeholder={t('contact.form.message')} required></textarea>
        </div>

        {/* Botón de envío con estado dinámico */}
        <button className="btn" type="submit" disabled={isSubmitting}>
          {t('contact.form.send')}
        </button>
      </form>

      {/* Mensaje de agradecimiento */}
      <p style={{marginTop: '24px', textAlign: 'center'}}>
        {t('contact.thanks')}
      </p>
    </div>
  );
};

export default ContactForm;