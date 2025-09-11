import React, { useState } from 'react';
import useMatrixNotification from '../../hooks/useMatrixNotification';
import './ContactForm.css';

const ContactForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showNotification } = useMatrixNotification();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const button = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = button.textContent || 'Send Message';

    setIsSubmitting(true);
    button.disabled = true;
    button.textContent = 'TRANSMITTING...';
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
        showNotification('SUCCESS', 'Message transmitted successfully');
        form.reset();
      } else {
        showNotification('ERROR', 'Transmission failed');
      }
    } catch (error) {
      showNotification('ERROR', 'Connection lost');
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
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Name " required />
        </div>

        <div className="row">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="Email" required />
        </div>

        <div className="row">
          <label htmlFor="msg">Message</label>
          <textarea id="msg" name="msg" rows={5} placeholder="Subject" required></textarea>
        </div>

        <button className="btn" type="submit" disabled={isSubmitting}>
          Send
        </button>
      </form>

      <p style={{marginTop: '24px', textAlign: 'center'}}>
        thanks for reaching out
      </p>
    </div>
  );
};

export default ContactForm;