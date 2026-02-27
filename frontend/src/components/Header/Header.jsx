import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';


function BurgerMenu({ onClick, open }) {
    return (
        <button className="burger-menu" onClick={onClick} aria-label="Menu">
            <span className={open ? "burger open" : "burger"}></span>
        </button>
    );
}


function sanitizeUrl(url) {
    if (typeof url !== 'string') 
        return '/assets/avatar.jpg';
    if (!/^https?:\/\//.test(url) && !/^\//.test(url)) 
        return '/assets/avatar.jpg';
    if (/^(javascript:|data:|vbscript:|file:)/i.test(url)) 
        return '/assets/avatar.jpg';
    if (/["'<>]/.test(url)) 
        return '/assets/avatar.jpg';
    return url;
}


function sanitizeText(text) {
    if (typeof text !== 'string') 
        return '';
    return text.replace(/[<>]/g, '');
}


function getGravatarUrl(email) {
    return `https://www.gravatar.com/avatar/${btoa(email)}?d=identicon`;
}

function UserAvatar({ src, gravatarEmail, onClick }) {
    const avatarSrc = gravatarEmail ? getGravatarUrl(gravatarEmail) : sanitizeUrl(src) || '/assets/avatar.jpg';
    return (
        <img
            src={avatarSrc}
            alt="Avatar utilisateur"
            className="user-avatar"
            aria-label="Avatar utilisateur"
            tabIndex={0}
            style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', cursor: onClick ? 'pointer' : 'default' }}
            onClick={onClick}
            draggable={false}
        />
    );
}


function OnlineStatus({ isOnline }) {
  return (
    <span
      className={"online-status " + (isOnline ? "online" : "offline")}
      aria-label={isOnline ? "En ligne" : "Hors ligne"}
      title={isOnline ? "En ligne" : "Hors ligne"}
      style={{
        display: 'inline-block',
        width: 10,
        height: 10,
        borderRadius: '50%',
        background: isOnline ? '#4caf50' : '#ccc',
        marginLeft: 8,
        verticalAlign: 'middle',
      }}
    />
  );
}


function Header({ showOnline = true, showSocial = true, language = 'fr', isAdmin = false, onLanguageChange, onToggleDarkMode, darkMode = false }) {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const userName = sanitizeText('Benoit Maillot');
    const userAvatarUrl = sanitizeUrl('/assets/avatar.jpg');
    const gravatarEmail = '';
    const navLabels = {
        fr: { home: 'Accueil', about: 'À propos', contact: 'Contact', settings: 'Paramètres', admin: 'Admin', user: 'Utilisateur', downloadCV: 'CV' },
        en: { home: 'Home', about: 'About', contact: 'Contact', settings: 'Settings', admin: 'Admin', user: 'User', downloadCV: 'CV' },
        es: { home: 'Inicio', about: 'Acerca', contact: 'Contacto', settings: 'Ajustes', admin: 'Admin', user: 'Usuario', downloadCV: 'CV' },
    };
    const t = navLabels[language] || navLabels.fr;

    return (
        <header className="header" role="banner" aria-label="En-tête principal">
            <div className="header-left">
                <span className="site-title animated" aria-label="Titre du site" tabIndex={0} style={{color:'#fff',fontWeight:700,fontSize:'1.3rem'}}>Benoit Maillot</span>
            </div>
            <div className="header-center">
                <nav className={menuOpen ? "open" : ""} role="navigation" aria-label="Navigation principale">
                    <ul>
                        <li>
                            <a href="#accueil" aria-label={t.home} tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>Accueil</a>
                        </li>
                        <li>
                            <a href="#about" aria-label={t.about} tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>À propos</a>
                        </li>
                        <li>
                            <a href="#projects" aria-label="Projets" tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>Projets</a>
                        </li>
                        <li>
                            <a href="#skills" aria-label="Compétences" tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>Compétences</a>
                        </li>
                        <li>
                            <a href="#contact" aria-label={t.contact} tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>Contact</a>
                        </li>
                        <li>
                            <a href="#footer" aria-label="Footer" tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>Footer</a>
                        </li>
                        <li>
                            <a href="/settings" aria-label={t.settings} tabIndex={0} style={{color:'#1a237e',fontWeight:600}}>Paramètres</a>
                        </li>
                    </ul>
                </nav>
                <BurgerMenu onClick={() => setMenuOpen(!menuOpen)} open={menuOpen} aria-label="Ouvrir le menu" tabIndex={0} />
            </div>
            <div className="header-right">
                <div style={{display:'flex',alignItems:'center',gap:'0.7rem'}}>
                  <select
                    aria-label="Changer la langue"
                    value={language}
                    onChange={e => onLanguageChange && onLanguageChange(e.target.value)}
                    style={{borderRadius:'6px',padding:'0.2rem 0.5rem',fontSize:'1rem'}}
                  >
                    <option value="fr">FR</option>
                    <option value="en">EN</option>
                    <option value="es">ES</option>
                  </select>
                  <UserAvatar src={userAvatarUrl} gravatarEmail={gravatarEmail} onClick={() => alert('Changer la photo de profil (fonction à implémenter)')} />
                  {showOnline && <span title={isAdmin ? 'Statut admin' : 'Statut utilisateur'} style={{display:'inline-block',marginLeft:8}}><OnlineStatus isOnline={true} /></span>}
                </div>
            </div>
            <style>{`
              .burger-menu .burger {
                transition: background 0.3s;
              }
              .burger-menu:hover .burger {
                background: #4caf50;
              }
              .cv-link {
                font-weight: 600;
                color: #ff9800;
                text-decoration: underline dotted;
                margin-left: 0.5rem;
              }
            `}</style>
        </header>
    );
}

export default Header;