import React, { useState, useEffect } from 'react';
// Utilitaire pour détecter la section active (scrollspy)
const sectionIds = ['about', 'projects', 'skills', 'timeline', 'certifications', 'blog', 'contact'];

import { HashLink } from 'react-router-hash-link';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaProjectDiagram, FaTools, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { assetUrl } from '../../utils/asset';

// --- Composants Internes ---
function BurgerMenu({ onClick, open }) {
  return (
    <button
      className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      onClick={onClick}
      aria-label="Menu"
      aria-expanded={open}
    >
      <span
        className={`block w-7 h-1 bg-white rounded transition-all duration-300 mb-1 ${open ? 'rotate-45 translate-y-2' : ''}`}
      ></span>
      <span
        className={`block w-7 h-1 bg-white rounded transition-all duration-300 mb-1 ${open ? 'opacity-0' : ''}`}
      ></span>
      <span
        className={`block w-7 h-1 bg-white rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}
      ></span>
    </button>
  );
}

function OnlineStatus({ isOnline }) {
  return (
    <span
      className={`inline-block w-3 h-3 rounded-full mr-2 ${isOnline ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}
      aria-label={isOnline ? 'En ligne' : 'Hors ligne'}
      title={isOnline ? 'En ligne' : 'Hors ligne'}
    />
  );
}

const navLabels = {
  fr: { home: 'Accueil', about: 'À propos', projects: 'Projets', skills: 'Compétences', contact: 'Contact', settings: 'Paramètres' },
  en: { home: 'Home', about: 'About', projects: 'Projects', skills: 'Skills', contact: 'Contact', settings: 'Settings' },
  es: { home: 'Inicio', about: 'Acerca de', projects: 'Proyectos', skills: 'Habilidades', contact: 'Contacto', settings: 'Ajustes' },
};

function Header({ language = 'fr', onLanguageChange, isOnline = true }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    return stored ? JSON.parse(stored) : false;
  });
  const [activeSection, setActiveSection] = useState('about');
  const t = navLabels[language] || navLabels.fr;
  const location = useLocation();
  const isLanding = location.pathname === '/';

  // Effet de shadow dynamique au scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      // Scrollspy
      let found = 'about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            found = id;
            break;
          }
        }
      }
      setActiveSection(found);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Switch dark/light mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Fermer le menu après clic (mobile)
  const closeMenu = () => setMenuOpen(false);

  // Affiche le header sur la landing page, mais adapte la navigation

  // Animation d'apparition slide/fade
  return (
    <header className={`sticky top-0 z-40 w-full bg-blue-800/60 backdrop-blur-2xl bg-opacity-80 ${scrolled ? 'shadow-2xl' : 'shadow'} flex items-center justify-between px-4 md:px-10 h-16 animate-fade-in transition-shadow duration-300 border-b border-blue-600 motion-safe:animate-slide-down rounded-b-2xl`} style={{backdropFilter:'blur(18px)'}}>
      <div className="flex items-center gap-3">
        {/* Titre dynamique de la section active */}
        <span className="hidden md:inline-block text-cyan-200 font-semibold text-base mr-4 animate-fade-in" aria-live="polite">
          {activeSection === 'about' && t.about}
          {activeSection === 'projects' && t.projects}
          {activeSection === 'skills' && t.skills}
          {activeSection === 'contact' && t.contact}
        </span>
        {/* Logo ou icône */}
        <button
          className="flex items-center gap-2 text-cyan-300 hover:text-cyan-400 focus:outline-none"
          onClick={() => window.location.href = '/'}
          aria-label="Retour à l'accueil"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
            <path d="M12 3l9 9-1.5 1.5L18 12.5V20a1 1 0 01-1 1h-3v-5H10v5H7a1 1 0 01-1-1v-7.5l-1.5 1.5L3 12l9-9z" />
          </svg>
          <span className="font-extrabold text-white text-lg md:text-2xl tracking-tight">Benoit Maillot</span>
        </button>
        <OnlineStatus isOnline={isOnline} />
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <button
          className={`group flex items-center gap-2 text-white hover:text-cyan-400 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded relative ${activeSection === 'about' ? 'font-bold underline underline-offset-8' : ''}`}
          onClick={() => {
            if (location.pathname === '/portfolio') {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              navigate('/portfolio');
              setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 300);
            }
            closeMenu();
          }}
          aria-label={t.about}
        >
          <FaUser className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.about}</span>
        </button>
        <button
          className={`group flex items-center gap-2 text-white hover:text-cyan-400 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded relative ${activeSection === 'projects' ? 'font-bold underline underline-offset-8' : ''}`}
          onClick={() => {
            if (location.pathname === '/portfolio') {
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              navigate('/portfolio');
              setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 300);
            }
            closeMenu();
          }}
          aria-label={t.projects}
        >
          <FaProjectDiagram className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.projects}</span>
        </button>
        <button
          className={`group flex items-center gap-2 text-white hover:text-cyan-400 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded relative ${activeSection === 'skills' ? 'font-bold underline underline-offset-8' : ''}`}
          onClick={() => {
            if (location.pathname === '/portfolio') {
              document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              navigate('/portfolio');
              setTimeout(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }), 300);
            }
            closeMenu();
          }}
          aria-label={t.skills}
        >
          <FaTools className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.skills}</span>
        </button>
        <button
          className={`group flex items-center gap-2 text-white hover:text-cyan-400 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded relative ${activeSection === 'contact' ? 'font-bold underline underline-offset-8' : ''}`}
          onClick={() => {
            if (location.pathname === '/portfolio') {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              navigate('/portfolio');
              setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 300);
            }
            closeMenu();
          }}
          aria-label={t.contact}
        >
          <FaEnvelope className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.contact}</span>
        </button>
      </nav>
      <div className="flex items-center gap-4">
        {/* Switch dark/light mode */}
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 hover:bg-blue-600 text-yellow-300 dark:text-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
          onClick={() => setDarkMode(d => !d)}
          aria-label={darkMode ? 'Activer le mode clair' : 'Activer le mode sombre'}
        >
          {darkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
            </svg>
          )}
        </button>
        <select
          className="bg-blue-700 text-white rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          value={language}
          onChange={e => onLanguageChange(e.target.value)}
        >
          <option value="fr">FR</option>
          <option value="en">EN</option>
          <option value="es">ES</option>
        </select>
        {/* Avatar cliquable vers À propos */}
        <HashLink smooth to="/portfolio-react/portfolio#about" className="w-10 h-10 rounded-full overflow-hidden border-2 border-cyan-300 shadow focus:outline-none focus:ring-2 focus:ring-cyan-400">
          <img src={assetUrl('assets/avatar.jpg')} alt="Avatar" className="w-full h-full object-cover" />
        </HashLink>
        <BurgerMenu onClick={() => setMenuOpen(!menuOpen)} open={menuOpen} />
      </div>
      {/* Menu mobile animé */}
      <div className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />
      <nav className={`fixed top-0 right-0 w-64 h-full bg-blue-900/95 flex flex-col items-center gap-6 py-16 shadow-2xl md:hidden z-50 transform transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`} aria-hidden={!menuOpen} style={{backdropFilter:'blur(12px)'}}>
        <button
          className="flex items-center gap-2 text-cyan-300 hover:text-cyan-400 focus:outline-none mb-2"
          onClick={() => { window.location.href = '/portfolio-react/'; closeMenu(); }}
          aria-label="Retour à l'accueil"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M12 3l9 9-1.5 1.5L18 12.5V20a1 1 0 01-1 1h-3v-5H10v5H7a1 1 0 01-1-1v-7.5l-1.5 1.5L3 12l9-9z" />
          </svg>
          <span className="font-bold text-white">Accueil</span>
        </button>
        <HashLink smooth to="/portfolio-react/portfolio#about" className="group flex items-center gap-2 text-white text-lg hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded" onClick={closeMenu} aria-label={t.about}>
          <FaUser className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.about}</span>
        </HashLink>
        <HashLink smooth to="/portfolio-react/portfolio#projects" className="group flex items-center gap-2 text-white text-lg hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded" onClick={closeMenu} aria-label={t.projects}>
          <FaProjectDiagram className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.projects}</span>
        </HashLink>
        <HashLink smooth to="/portfolio-react/portfolio#skills" className="group flex items-center gap-2 text-white text-lg hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded" onClick={closeMenu} aria-label={t.skills}>
          <FaTools className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.skills}</span>
        </HashLink>
        <HashLink smooth to="/portfolio-react/portfolio#contact" className="group flex items-center gap-2 text-white text-lg hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 px-2 py-1 rounded" onClick={closeMenu} aria-label={t.contact}>
          <FaEnvelope className="text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="group-hover:underline group-hover:underline-offset-8 group-hover:translate-y-[-2px] transition-all">{t.contact}</span>
        </HashLink>

        {/* Switch dark/light mode mobile */}
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 hover:bg-blue-600 text-yellow-300 dark:text-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 mt-4"
          onClick={() => { setDarkMode(d => !d); closeMenu(); }}
          aria-label={darkMode ? 'Activer le mode clair' : 'Activer le mode sombre'}
        >
          {darkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.07l-.71.71M21 12h-1M4 12H3m16.66 5.66l-.71-.71M4.05 4.93l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}

export default Header;