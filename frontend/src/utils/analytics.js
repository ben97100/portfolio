/**
 * Google Analytics 4 - DJ BEN Portfolio
 * Remplace GA_MEASUREMENT_ID par ton vrai ID (format: G-XXXXXXXXXX)
 */

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_ID || 'G-XXXXXXXXXX';

// Initialiser GA
export const initGA = () => {
  if (typeof window === 'undefined' || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
    console.log('[GA] Analytics désactivé (pas d\'ID configuré)');
    return;
  }

  // Charger le script gtag.js
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Configurer gtag
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    page_title: document.title,
    page_location: window.location.href,
  });

  console.log('[GA] Analytics initialisé');
};

// Tracker une page vue
export const trackPageView = (path, title) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
    page_title: title,
  });
};

// Tracker un événement
export const trackEvent = (action, category, label, value) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Events prédéfinis pour le portfolio
export const analytics = {
  // Navigation
  clickNav: (section) => trackEvent('click', 'navigation', section),
  
  // Projets
  viewProject: (name) => trackEvent('view', 'project', name),
  clickProjectLink: (name) => trackEvent('click', 'project_link', name),
  
  // Contact
  submitContact: (subject) => trackEvent('submit', 'contact_form', subject),
  
  // CV
  downloadCV: () => trackEvent('download', 'cv', 'cv.pdf'),
  
  // Thème
  toggleTheme: (theme) => trackEvent('toggle', 'theme', theme),
  
  // Langue
  changeLang: (lang) => trackEvent('change', 'language', lang),
  
  // Terminal Easter Egg
  openTerminal: () => trackEvent('easter_egg', 'terminal', 'opened'),
  
  // Audio Player
  playAudio: () => trackEvent('play', 'audio', 'dj_mix'),
};

export default analytics;
