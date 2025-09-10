import React from 'react';
import ContactForm from '../components/Forms/ContactForm';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <div className="wrap">
          <h1>Contact</h1>
          <p className="lead">Tell me about your project or technical needs.</p>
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