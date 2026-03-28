import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import './About.css'; // Importation du fichier CSS

const texts = {
  fr: { title: 'À propos', desc: 'Étudiant en MSc Pro Ingénierie Logicielle à Epitech Lyon, je suis passionné par le développement web et mobile...', cv: 'Télécharger mon CV' },
  en: { title: 'About', desc: 'I am a passionate web developer who loves creating modern and performant applications...', cv: 'Download my CV' },
  es: { title: 'Acerca de', desc: 'Soy un desarrollador web apasionado por crear aplicaciones modernas y de alto rendimiento...', cv: 'Descargar mi CV' },
};

export default function About() {
  const { language } = useContext(LanguageContext);
  const t = texts[language] || texts.fr;

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="about-title">{t.title}</h2>
        
        <div className="about-content">
          <img 
            src="/assets/avatar.jpg" 
            alt="Portrait" 
            className="about-avatar" 
          />
          
          <div className="about-text-wrapper">
            <p className="about-description">{t.desc}</p>
            <a href="/path/to/cv.pdf" download className="cv-button">
              {t.cv}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}