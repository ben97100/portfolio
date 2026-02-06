export const SITE_CONFIG = {
  name: "Benoit Maillot",
  title: "Développeur & DJ",
  location: "La Réunion",
  email: "contact@djben.dev",
  
  siteUrl: "https://djben.dev",
  
  social: {
    github: "https://github.com/djben",
    linkedin: "https://linkedin.com/in/djben",
    instagram: "https://instagram.com/djben",
  },
  
  seo: {
    title: "Benoit Maillot - Portfolio | Développeur & DJ",
    description: "Développeur Web Full-Stack & DJ basé à La Réunion. Créateur d'expériences digitales uniques.",
    keywords: ["Benoit Maillot", "développeur web", "full-stack", "React", "Node.js", "DJ", "La Réunion", "portfolio"],
    ogImage: "/og-image.png",
  },
  
  theme: {
    primaryColor: "#a855f7",
    secondaryColor: "#ec4899",
    accentColor: "#ff6b00",
  },
  
  sections: ["home", "experiences", "projects", "skills", "contact"],
  
  stats: {
    yearsXP: "3+",
    projects: "10+",
    djEvents: "50+",
  },
  
  mainTech: ["React", "Node.js", "Leaflet Map", "DJ Shatta"],
};

export const ANIMATION_CONFIG = {
  fast: 150,
  normal: 300,
  slow: 500,
  
  easeOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
};

export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
};

export default SITE_CONFIG;
