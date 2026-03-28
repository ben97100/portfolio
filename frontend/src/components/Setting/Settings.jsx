import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaPalette, FaGlobe, FaTextHeight, FaEye, FaUndo } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Settings.css';

const texts = {
  fr: { title: 'Paramètres', theme: 'Thème', light: 'Clair', dark: 'Sombre', language: 'Langue', fontSize: 'Taille police', normal: 'Normale', large: 'Grande', highContrast: 'Contraste élevé', showOnline: 'Statut en ligne', showSocial: 'Réseaux sociaux', reset: 'Réinitialiser' },
  en: { title: 'Settings', theme: 'Theme', light: 'Light', dark: 'Dark', language: 'Language', fontSize: 'Font size', normal: 'Normal', large: 'Large', highContrast: 'High contrast', showOnline: 'Online status', showSocial: 'Social networks', reset: 'Reset' },
  es: { title: 'Ajustes', theme: 'Tema', light: 'Claro', dark: 'Oscuro', language: 'Idioma', fontSize: 'Tamaño fuente', normal: 'Normal', large: 'Grande', highContrast: 'Alto contraste', showOnline: 'Estado en línea', showSocial: 'Redes sociales', reset: 'Restablecer' },
};

export default function Settings({ prefs, setPrefs, language, setLanguage, isAdmin }) {
  const { language: currentLang } = useContext(LanguageContext);
  const t = texts[currentLang] || texts.fr;

  // Gestion de la taille de police & contraste via useEffect
  const [fontSize, setFontSize] = React.useState('normal');
  const [highContrast, setHighContrast] = React.useState(false);

  React.useEffect(() => {
    document.body.style.fontSize = fontSize === 'large' ? '1.15rem' : '1rem';
    document.body.classList.toggle('high-contrast', highContrast);
  }, [fontSize, highContrast]);

  const handleReset = () => {
    setPrefs({ darkMode: false, showOnline: true, showSocial: true });
    setLanguage('fr');
    setFontSize('normal');
    setHighContrast(false);
  };

  return (
    <div className="settings-page">
      <FadeIn>
        <div className="settings-container">
          <h1 className="settings-title">{t.title}</h1>

          {/* Section Apparence */}
          <div className="settings-group">
            <h3><FaPalette /> {t.theme}</h3>
            <div className="settings-row">
              <span>{t.dark}</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={prefs.darkMode} 
                  onChange={() => setPrefs({...prefs, darkMode: !prefs.darkMode})} 
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="settings-row">
              <span>{t.highContrast}</span>
              <input type="checkbox" checked={highContrast} onChange={e => setHighContrast(e.target.checked)} />
            </div>
          </div>

          {/* Section Langue & Texte */}
          <div className="settings-group">
            <h3><FaGlobe /> {t.language}</h3>
            <select value={language} onChange={e => setLanguage(e.target.value)} className="settings-select">
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>

          <div className="settings-group">
            <h3><FaTextHeight /> {t.fontSize}</h3>
            <div className="font-buttons">
              <button className={fontSize === 'normal' ? 'active' : ''} onClick={() => setFontSize('normal')}>{t.normal}</button>
              <button className={fontSize === 'large' ? 'active' : ''} onClick={() => setFontSize('large')}>{t.large}</button>
            </div>
          </div>

          {/* Section Visibilité */}
          <div className="settings-group">
            <h3><FaEye /> Affichage</h3>
            <label className="settings-checkbox">
              <input type="checkbox" checked={prefs.showOnline} onChange={e => setPrefs({...prefs, showOnline: e.target.checked})} />
              {t.showOnline}
            </label>
            <label className="settings-checkbox">
              <input type="checkbox" checked={prefs.showSocial} onChange={e => setPrefs({...prefs, showSocial: e.target.checked})} />
              {t.showSocial}
            </label>
          </div>

          <button className="reset-btn" onClick={handleReset}>
            <FaUndo /> {t.reset}
          </button>
        </div>
      </FadeIn>
    </div>
  );
}