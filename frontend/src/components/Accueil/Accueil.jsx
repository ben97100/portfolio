import React, { useState, useContext, useEffect } from 'react';
import { LanguageContext } from '../../main.jsx';
import { useNavigate } from 'react-router-dom';
import { assetUrl } from '../../utils/asset';
// import './Accueil.css';

export default function Accueil() {
  const { language } = useContext(LanguageContext);
  const [slide, setSlide] = useState(0);
  const navigate = useNavigate();

  const texts = {
    fr: {
      badge: 'Disponible pour de nouveaux défis',
      name: 'Benoit Maillot',
      role: 'Développeur Full Stack et cybersécurité',
      cta: 'Découvrir mon travail',
      slides: ['Bienvenue sur mon portfolio', 'Ingénierie Logicielle', 'Solutions Web & Mobile', 'Passionné par l\'innovation']
    },
    en: {
      badge: 'Available for new challenges',
      name: 'Benoit Maillot',
      role: 'Full Stack Developer and Cybersecurity Enthusiast',
      cta: 'View my work',
      slides: ['Welcome to my portfolio', 'Software Engineering', 'Web & Mobile Solutions', 'Driven by innovation']
    },
    es: {
      badge: 'Disponible para nuevos desafíos',
      name: 'Benoit Maillot',
      role: 'Desarrollador Full Stack y Entusiasta de la Ciberseguridad',
      cta: 'Ver mi trabajo',
      slides: ['Bienvenido a mi portafolio', 'Ingeniería de Software', 'Soluciones Web y Móviles', 'Apasionado por la innovación']
    }
  };

  const t = texts[language] || texts.fr;

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide(s => (s + 1) % t.slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [t.slides.length]);

  return (
    <section id="accueil" className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 relative overflow-hidden">
      {/* Fond animé */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-gradient-to-tr from-cyan-400/10 via-blue-400/10 to-blue-900/10 animate-pulse-slow" />
      </div>
      <div className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row items-center justify-center px-6 py-20 gap-12 md:gap-0">
        {/* Avatar à gauche avec fade-in left */}
        <div className="flex-1 flex flex-col items-center md:items-end md:pr-8 animate-fade-in-left">
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-2xl animate-avatar-pop">
            <img src={assetUrl('assets/avatar.jpg')} alt="Benoit Maillot" className="w-full h-full object-cover" />
          </div>
          <div className="mt-6 flex items-center gap-2 animate-fade-in">
            <span className="inline-block w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-white font-medium text-sm md:text-base">{t.badge}</span>
          </div>
        </div>
        {/* Texte à droite avec fade-in right */}
          <div className="flex-1 flex flex-col items-center md:items-start animate-fade-in-right">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 drop-shadow-lg animate-slide-up text-center md:text-left">{t.name}</h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-6 animate-fade-in delay-100 text-center md:text-left">{t.role}</p>
          <div className="mb-4 animate-fade-in delay-200">
            <span className="text-cyan-200 text-lg md:text-xl font-semibold block italic text-center md:text-left">"Créer, innover, inspirer : le code comme passion."</span>
          </div>
          <div className="flex flex-col items-center md:items-start mb-8 w-full">
            <div className="flex flex-col gap-2 h-8 md:h-10 relative w-full">
              {t.slides.map((text, idx) => (
                <span
                  key={idx}
                  className={`absolute left-0 right-0 text-lg md:text-xl font-semibold text-cyan-200 transition-opacity duration-700 ${slide === idx ? 'opacity-100' : 'opacity-0'}`}
                  style={{ top: 0 }}
                >
                  {text}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <button
              className="mt-4 px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:from-blue-500 hover:to-cyan-400 transition-all duration-200 text-xl focus:outline-none focus:ring-4 focus:ring-cyan-400"
              onClick={() => navigate('/portfolio')}
              aria-label="Entrer dans le portfolio"
            >
              {t.cta}
            </button>
            <a href={assetUrl('assets/CV_Benoit_Maillot.pdf')} download className="mt-4 inline-flex items-center px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition">Télécharger CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}