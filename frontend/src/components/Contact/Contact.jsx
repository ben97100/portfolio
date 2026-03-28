import React, { useContext, useState } from 'react';
import { LanguageContext } from '../../main.jsx';
import FadeIn from '../Animations/FadeIn';
import './Contact.css';


const texts = {
  fr: {
    title: 'Contact',
    note: 'N’hésitez pas à me contacter via ce formulaire.',
    nameLabel: 'Nom',
    namePlaceholder: 'Votre nom',
    emailLabel: 'Email',
    emailPlaceholder: 'Votre email',
    message: 'Message',
    messagePlaceholder: 'Votre message',
    send: 'Envoyer',
    sending: 'Envoi en cours...',
    sent: 'Message envoyé !',
    error: 'Erreur lors de l’envoi.',
  },
  en: {
    title: 'Contact',
    note: 'Feel free to contact me using this form.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'Your email',
    message: 'Message',
    messagePlaceholder: 'Your message',
    send: 'Send',
    sending: 'Sending...',
    sent: 'Message sent!',
    error: 'Error while sending.',
  }
};

function validate(values) {
  const errors = {};
  if (!values.name) errors.name = 'Required';
  if (!values.email) {
    errors.email = 'Required';
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) {
    errors.email = 'Invalid email';
  }
  if (!values.message) errors.message = 'Required';
  return errors;
}

export default function Contact() {
  const { language } = useContext(LanguageContext);
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});
  const t = texts[language] || texts.fr;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Ton système de validation actuel est parfait
    const validationErrors = validate(data);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/xjgellre', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });
      if (response.ok) {
        setStatus('sent');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <FadeIn>
          <h2 className="contact-title">{t.title}</h2>
          <p className="contact-subtitle">{t.note}</p>
        </FadeIn>

        <FadeIn delay={200}>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">{t.nameLabel}</label>
              <input 
                id="name" 
                name="name" 
                className={errors.name ? 'error' : ''} 
                placeholder={t.namePlaceholder} 
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">{t.emailLabel}</label>
              <input 
                id="email" 
                name="email" 
                type="email"
                className={errors.email ? 'error' : ''} 
                placeholder={t.emailPlaceholder} 
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">{t.message}</label>
              <textarea 
                id="message" 
                name="message" 
                rows={5}
                className={errors.message ? 'error' : ''} 
                placeholder={t.messagePlaceholder} 
              />
              {errors.message && <span className="error-message">{errors.message}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? t.sending : t.send}
            </button>

            {status && status !== 'sending' && (
              <div className={`status-msg ${status}`}>
                {status === 'sent' ? t.sent : t.error}
              </div>
            )}
          </form>
        </FadeIn>
      </div>
    </section>
  );
}