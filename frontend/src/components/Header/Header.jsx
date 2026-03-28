import React, { useState } from 'react';
import { HashLink } from 'react-router-hash-link'; // Utilise cette lib pour le scroll vers les ID
import './Header.css';

// --- Composants Internes ---
function BurgerMenu({ onClick, open }) {
  return (
    <button className="burger-menu" onClick={onClick} aria-label="Menu">
      <span className={open ? "burger open" : "burger"}></span>
    </button>
  );
}

function OnlineStatus({ isOnline }) {
  return (
    <span 
      className={`status-dot ${isOnline ? 'online' : 'offline'}`}
      aria-label={isOnline ? 'En ligne' : 'Hors ligne'} 
    />
  );
}

const navLabels = {
  fr: { home: 'Accueil', about: 'À propos', projects: 'Projets', skills: 'Compétences', contact: 'Contact', settings: 'Paramètres' },
  en: { home: 'Home', about: 'About', projects: 'Projects', skills: 'Skills', contact: 'Contact', settings: 'Settings' },
  es: { home: 'Inicio', about: 'Acerca de', projects: 'Proyectos', skills: 'Habilidades', contact: 'Contacto', settings: 'Ajustes' },
};

function Header({ language = 'fr', onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = navLabels[language] || navLabels.fr;

  // Fonction pour fermer le menu après un clic (important sur mobile)
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-left">
        {/* Plus de style inline ici, tout est dans .user-name */}
        <span className="user-name">Benoit Maillot</span>
      </div>

    <div className="header-center">
      <nav className={menuOpen ? "nav-menu open" : "nav-menu"}>
        <ul>
            {/* Utilisation de HashLink pour le scroll fluide */}
            <li><HashLink smooth to="/#accueil" onClick={closeMenu}>{t.home}</HashLink></li>
            <li><HashLink smooth to="/#about" onClick={closeMenu}>{t.about}</HashLink></li>
            <li><HashLink smooth to="/#projects" onClick={closeMenu}>{t.projects}</HashLink></li>
            <li><HashLink smooth to="/#skills" onClick={closeMenu}>{t.skills}</HashLink></li>
            <li><HashLink smooth to="/#contact" onClick={closeMenu}>{t.contact}</HashLink></li>
          </ul>
        </nav>
        <BurgerMenu onClick={() => setMenuOpen(!menuOpen)} open={menuOpen} />
      </div>

      <div className="header-right">
        <select 
          className="lang-select" 
          value={language} 
          onChange={e => onLanguageChange(e.target.value)}
        >
          <option value="fr">FR</option>
          <option value="en">EN</option>
          <option value="es">ES</option>
        </select>
      
        <div className="avatar-wrapper">
          <img src="/assets/avatar.jpg" alt="Avatar" className="header-avatar" />
          <OnlineStatus isOnline={true} />
        </div>
      </div>
    </header>
  );
}

export default Header;