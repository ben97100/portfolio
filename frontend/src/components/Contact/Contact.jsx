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
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="py-16 bg-gradient-to-br from-blue-700 to-cyan-600">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-extrabold text-white mb-2">{t.title}</h2>
          <p className="text-white/90 mb-6">{t.note}</p>

          <form className="grid grid-cols-1 gap-4 bg-white/6 p-6 rounded-2xl shadow-lg" onSubmit={handleSubmit} noValidate>
            <label className="flex flex-col text-white">
              <span className="mb-1">{t.nameLabel}</span>
              <input className="p-3 rounded-md bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-300" type="text" name="name" placeholder={t.namePlaceholder} aria-invalid={errors.name ? 'true' : 'false'} />
              {errors.name && <small className="text-red-300 mt-1">{errors.name}</small>}
            </label>

            <label className="flex flex-col text-white">
              <span className="mb-1">{t.emailLabel}</span>
              <input className="p-3 rounded-md bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-300" type="email" name="email" placeholder={t.emailPlaceholder} aria-invalid={errors.email ? 'true' : 'false'} />
              {errors.email && <small className="text-red-300 mt-1">{errors.email}</small>}
            </label>

            <label className="flex flex-col text-white">
              <span className="mb-1">{t.message}</span>
              <textarea className="p-3 rounded-md bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-300 min-h-[140px]" name="message" placeholder={t.messagePlaceholder} aria-invalid={errors.message ? 'true' : 'false'} />
              {errors.message && <small className="text-red-300 mt-1">{errors.message}</small>}
            </label>

            <div className="flex items-center justify-between">
              <button type="submit" className="px-5 py-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold rounded-lg shadow hover:scale-105 transition-transform" disabled={status === 'sending'}>
                {status === 'sending' ? t.sending : t.send}
              </button>
              <div className="text-sm">
                {status === 'sent' && <span className="text-green-300">{t.sent}</span>}
                {status === 'error' && <span className="text-red-300">{t.error}</span>}
              </div>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
