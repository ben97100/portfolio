import React, { useContext, useState } from 'react';
import { LanguageContext } from '../../main.jsx';
import FadeIn from '../Animations/FadeIn';
import './Contact.css';

const texts = {
  fr: {
    badge: 'Restons en contact',
    title: 'Me contacter',
    note: "Une question, un projet ou simplement envie de discuter ? N’hésitez pas à m’envoyer un message.",
    nameLabel: 'Nom',
    namePlaceholder: 'Votre nom',
    emailLabel: 'Email',
    emailPlaceholder: 'Votre email',
    message: 'Message',
    messagePlaceholder: "Votre message",
    send: "Envoyer",
    sending: "Envoi en cours...",
    sent: 'Message envoyé !',
    error: 'Erreur lors de l\’envoi.',
  },
  en: {
    badge: "Let’s stay in touch",
    title: "Get in touch",
    note: "Have a question, a project, or just want to chat? Feel free to send me a message.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "Your email",
    message: "Message",
    messagePlaceholder: "Your message",
    send: "Send",
    sending: "Sending...",
    sent: "Message sent!",
    error: "Error while sending.",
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
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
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
    <section id="contact" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
            <p className="mt-4 text-base md:text-lg text-white/75">{t.note}</p>
          </div>

          <form className="grid grid-cols-1 gap-5 bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl backdrop-blur-xl" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col text-white">
                <span className="mb-2 text-sm font-semibold text-cyan-200">{t.nameLabel}</span>
                <input className="p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400/50 transition-all" type="text" name="name" placeholder={t.namePlaceholder} aria-invalid={errors.name ? 'true' : 'false'} />
                {errors.name && <small className="text-red-300 mt-1">{errors.name}</small>}
              </label>

              <label className="flex flex-col text-white">
                <span className="mb-2 text-sm font-semibold text-cyan-200">{t.emailLabel}</span>
                <input className="p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400/50 transition-all" type="email" name="email" placeholder={t.emailPlaceholder} aria-invalid={errors.email ? 'true' : 'false'} />
                {errors.email && <small className="text-red-300 mt-1">{errors.email}</small>}
              </label>
            </div>

            <label className="flex flex-col text-white">
              <span className="mb-2 text-sm font-semibold text-cyan-200">{t.message}</span>
              <textarea className="p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400/50 transition-all min-h-[160px] resize-none" name="message" placeholder={t.messagePlaceholder} aria-invalid={errors.message ? 'true' : 'false'} />
              {errors.message && <small className="text-red-300 mt-1">{errors.message}</small>}
            </label>

            <div className="flex items-center justify-between pt-2">
              <button type="submit" className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-400/20 hover:scale-105 hover:shadow-cyan-400/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed" disabled={status === 'sending'}>
                {status === 'sending' ? t.sending : t.send}
              </button>
              <div className="text-sm font-medium">
                {status === 'sent' && <span className="text-green-400">{t.sent}</span>}
                {status === 'error' && <span className="text-red-400">{t.error}</span>}
              </div>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
