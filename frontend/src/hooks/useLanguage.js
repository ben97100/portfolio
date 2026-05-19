import { useContext } from 'react';
import { LanguageContext } from '../main';

const translations = {
  fr: {
    hero: {
      eyebrow: "Développeur Full Stack",
      title: "Benoit Maillot",
      titleBr: "DJ & Développeur",
      subtitle: "Je transforme vos idées en expériences numériques innovantes.",
      ctaProjects: "Voir mes projets",
      ctaContact: "Me contacter",
      nowPlaying: "En train de coder...",
      scroll: "Découvrir",
      stats: {
        xp: "ans d'expérience",
        projects: "projets réalisés",
        events: "événements"
      }
    },
    nav: {
      home: "Accueil",
      projects: "Projets",
      services: "Services",
      blog: "Blog",
      contact: "Contact",
      skills: "Compétences"
    },
    cv: "Télécharger CV",
    downloadCv: "Télécharger mon CV"
  },
  en: {
    hero: {
      eyebrow: "Full Stack Developer",
      title: "Benoit Maillot",
      titleBr: "DJ & Developer",
      subtitle: "I turn your ideas into innovative digital experiences.",
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
      nowPlaying: "Currently coding...",
      scroll: "Discover",
      stats: {
        xp: "years of experience",
        projects: "projects completed",
        events: "events"
      }
    },
    nav: {
      home: "Home",
      projects: "Projects",
      services: "Services",
      blog: "Blog",
      contact: "Contact",
      skills: "Skills"
    },
    cv: "Download CV",
    downloadCv: "Download my CV"
  }
};

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);

  return {
    lang: language,
    changeLang: setLanguage,
    t: translations[language]
  };
}

export default useLanguage;