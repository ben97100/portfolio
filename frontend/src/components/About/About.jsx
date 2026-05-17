import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { assetUrl } from '../../utils/asset';
import './About.css';

const texts = {
  fr: {
    title: 'À propos',
    desc: "Étudiant en Bachelor à Epitech Réunion, passionné par le développement web moderne, l'innovation et la création d'expériences utilisateurs performantes. Curieux, rigoureux et toujours prêt à apprendre de nouvelles technologies pour relever des défis stimulants.",
    cv: 'Télécharger mon CV',
    alt: 'Portrait professionnel de Benoit Maillot',
  },
  en: {
    title: 'About',
    desc: "Bachelor's student at Epitech Reunion, passionate about modern web development, innovation, and crafting high-performance user experiences. Curious, rigorous, and always eager to learn new technologies to tackle exciting challenges.",
    cv: 'Download my CV',
    alt: 'Professional portrait of Benoit Maillot',
  },
  es: {
    title: 'Acerca de',
    desc: "Estudiante de Bachelor en Epitech Reunion, apasionado por el desarrollo web moderno, la innovación y la creación de experiencias de usuario de alto rendimiento. Curioso, riguroso y siempre listo para aprender nuevas tecnologías y afrontar retos estimulantes.",
    cv: 'Descargar mi CV',
    alt: 'Retrato profesional de Benoit Maillot',
  },
};

export default function About() {
  const { language } = useContext(LanguageContext);
  const t = texts[language] || texts.fr;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="w-full py-16 bg-gradient-to-br from-blue-800/80 via-blue-700/80 to-cyan-600/70 backdrop-blur-xl relative"
    >
      <div className="absolute inset-0 bg-white/5 rounded-3xl shadow-2xl blur-xl pointer-events-none" aria-hidden="true" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <h2
          className="text-3xl md:text-4xl font-extrabold text-white text-center mb-8 drop-shadow-lg tracking-tight animate-fade-in"
          id="about-title"
        >
          <span className="inline-block px-4 py-1 bg-cyan-500/20 rounded-xl shadow text-cyan-200 text-lg font-semibold mb-2 animate-bounce">{t.title}</span>
        </h2>
        <div className="flex flex-wrap md:flex-nowrap items-center gap-8 md:gap-10 bg-white/10 rounded-2xl shadow-xl p-6 md:p-10 backdrop-blur-lg border border-white/20 animate-fade-in-up">
          <figure className="flex-shrink-0 flex flex-col items-center group">
            <div className="relative">
              <img
                src={assetUrl('assets/avatar.jpg')}
                alt={t.alt}
                className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover shadow-2xl border-4 border-white group-hover:scale-105 group-hover:shadow-cyan-400/40 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-300"
                loading="lazy"
                tabIndex={0}
              />
              <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-green-400 border-2 border-white animate-pulse shadow-lg" title="En ligne" />
            </div>
            <figcaption className="sr-only">{t.alt}</figcaption>
          </figure>
          <div className="flex-1 min-w-[220px] flex flex-col gap-4">
            <p className="text-lg text-white/90 mb-2 font-medium animate-fade-in delay-100">{t.desc}</p>
            <a
              href={assetUrl('assets/CV_Benoit_Maillot.pdf')}
              download
              className="inline-block mt-2 px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:from-blue-500 hover:to-cyan-400 transition-all duration-200 text-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 animate-bounce"
              aria-label={t.cv}
              tabIndex={0}
            >
              {t.cv}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}