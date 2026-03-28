import React, { useState, useContext, useEffect } from 'react';
import { LanguageContext } from '../../main.jsx';
import './Accueil.css';

export default function Accueil() {
  const { language } = useContext(LanguageContext);
  const [slide, setSlide] = useState(0);

  const texts = {
    fr: {
      badge: 'Disponible pour de nouveaux défis',
      name: 'Benoit Maillot',
      role: 'Développeur Full Stack',
      cta: 'Découvrir mon travail',
      slides: ['Bienvenue sur mon portfolio', 'Ingénierie Logicielle', 'Solutions Web & Mobile', 'Passionné par l\'innovation']
    },
    en: {
      badge: 'Available for new challenges',
      name: 'Benoit Maillot',
      role: 'Full Stack Developer',
      cta: 'View my work',
      slides: ['Welcome to my portfolio', 'Software Engineering', 'Web & Mobile Solutions', 'Driven by innovation']
    },
    es: {
      badge: 'Disponible para nuevos desafíos',
      name: 'Benoit Maillot',
      role: 'Desarrollador Full Stack',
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
    <section id="accueil" className="hero-section">
      {/* Background décoratif (Effet de lumière) */}
      <div className="hero-glow"></div>

      <div className="hero-container">
        <div className="hero-badge">
          <span className="pulse"></span>
          {t.badge}
        </div>

        <div className="hero-main">
          <div className="hero-text-content">
            <h1 className="hero-name">{t.name}</h1>
            <p className="hero-role">{t.role}</p>
            
            <div className="hero-slider">
              {t.slides.map((text, idx) => (
                <span key={idx} className={`slide-item ${slide === idx ? 'active' : ''}`}>
                  {text}
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">{t.cta}</a>
              <div className="mouse-scroll">
                <div className="mouse-wheel"></div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-frame">
              <img src="/assets/avatar.jpg" alt="Benoit Maillot" className="hero-avatar" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}