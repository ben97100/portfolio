
import React, { useRef, useState } from 'react';

// Simple sanitize function to prevent XSS
function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '');
}
import styles from './Settings.module.css';

const defaultSocials = [
  { name: 'GitHub', url: 'https://github.com/' },
  { name: 'LinkedIn', url: 'https://linkedin.com/' },
];

// Ajoute une prop isAdmin (par défaut false)
export default function Settings({ darkMode, setDarkMode, language, setLanguage, showOnline, setShowOnline, showSocial, setShowSocial, isAdmin = false }) {
  const [theme, setTheme] = useState(darkMode ? 'dark' : 'light');
  const [displayName, setDisplayName] = useState('Benoit Maillot');
  const [avatar, setAvatar] = useState('/assets/avatar.jpg');
  const [socials, setSocials] = useState(defaultSocials);
  const [newSocial, setNewSocial] = useState({ name: '', url: '' });
  const [fontSize, setFontSize] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);
  const fileInputRef = useRef();

  React.useEffect(() => {
    setTheme(darkMode ? 'dark' : 'light');
  }, [darkMode]);



  React.useEffect(() => {
    document.body.style.fontSize = fontSize === 'large' ? '1.2em' : '1em';
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [fontSize, highContrast]);

  function handleThemeChange(e) {
    const val = e.target.value;
    setTheme(val);
    setDarkMode(val === 'dark');
  }

  function handleAvatarChange(e) {
    const file = e.target.files[0];
      if (file) {
      const reader = new FileReader();
      reader.onload = ev => setAvatar(ev.target.result);
      reader.readAsDataURL(file);
    }
  }

  function handleAddSocial(e) {
    e.preventDefault();
    if (newSocial.name && newSocial.url) {
      setSocials([...socials, newSocial]);
      setNewSocial({ name: '', url: '' });
    }
  }

  function handleRemoveSocial(idx) {
    setSocials(socials.filter((_, i) => i !== idx));
  }

  function handleReset() {
    setTheme('light');
    setDarkMode(false);
    setLanguage('fr');
    setShowOnline(true);
    setShowSocial(true);
    setDisplayName('Benoit Maillot');
    setAvatar('/assets/avatar.jpg');
    setSocials(defaultSocials);
    setFontSize('normal');
    setHighContrast(false);
  }

  return (
    <div className={styles['settings-container']}>
      <h1>Paramètres</h1>

      {isAdmin && <>
        <div className={styles['settings-section']}>
          <label className={styles['settings-label']} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <span>Nom affiché</span>
            <input type="text" value={displayName} onChange={e => setDisplayName(sanitizeInput(e.target.value))} style={{ fontSize: '1rem', padding: '0.5rem' }} />
          </label>
        </div>

        <div className={styles['settings-section']}>
          <label className={styles['settings-label']} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <span>Photo de profil</span>
            <img src={avatar} alt="avatar" className={styles['settings-avatar']} />
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleAvatarChange} />
          </label>
        </div>

        <div className={styles['settings-section']}>
          <label className={styles['settings-label']}>
            <input type="checkbox" checked={showSocial} onChange={e => setShowSocial(e.target.checked)} />
            Afficher les liens sociaux
          </label>
          {showSocial && (
            <div style={{ marginTop: 12 }}>
              <ul className={styles['settings-social-list']}>
                {socials.map((s, i) => (
                  <li key={i}>
                    <span>{s.name}:</span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a>
                    <button onClick={() => handleRemoveSocial(i)}>✕</button>
                  </li>
                ))}
              </ul>
              <form onSubmit={handleAddSocial} className={styles['settings-form-row']}>
                <input type="text" placeholder="Nom" value={newSocial.name} onChange={e => setNewSocial({ ...newSocial, name: sanitizeInput(e.target.value) })} style={{ fontSize: '1rem' }} />
                <input type="url" placeholder="URL" value={newSocial.url} onChange={e => setNewSocial({ ...newSocial, url: sanitizeInput(e.target.value) })} style={{ fontSize: '1rem' }} />
                <button type="submit">Ajouter</button>
              </form>
            </div>
          )}
        </div>
      </>}
      <div className={styles['settings-section']}>
        <label className={styles['settings-label']}>
          <span>Thème</span>
          <select value={theme} onChange={handleThemeChange} style={{ fontSize: '1rem' }}>
            <option value="light">Clair</option>
            <option value="dark">Sombre</option>
          </select>
        </label>
        <label className={styles['settings-label']} style={{ marginTop: 8 }}>
          <input type="checkbox" checked={highContrast} onChange={e => setHighContrast(e.target.checked)} />
          Mode contraste élevé (accessibilité)
        </label>
      </div>

      <div className={styles['settings-section']}>
        <label className={styles['settings-label']}>
          <span>Langue</span>
          <select value={language} onChange={e => setLanguage(e.target.value)} style={{ fontSize: '1rem' }}>
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </label>
      </div>

      <div className={styles['settings-section']}>
        <label className={styles['settings-label']}>
          <input type="checkbox" checked={showOnline} onChange={e => setShowOnline(e.target.checked)} />
          Afficher le statut en ligne
        </label>
      </div>

      <div className={styles['settings-section']}>
        <label className={styles['settings-label']}>
          <input type="checkbox" checked={showSocial} onChange={e => setShowSocial(e.target.checked)} />
          Afficher les liens sociaux
        </label>
        {showSocial && (
          <div style={{ marginTop: 12 }}>
            <ul className={styles['settings-social-list']}>
              {socials.map((s, i) => (
                <li key={i}>
                  <span>{s.name}:</span>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a>
                  <button onClick={() => handleRemoveSocial(i)}>✕</button>
                </li>
              ))}
            </ul>
            <form onSubmit={handleAddSocial} className={styles['settings-form-row']}>
              <input type="text" placeholder="Nom" value={newSocial.name} onChange={e => setNewSocial({ ...newSocial, name: e.target.value })} style={{ fontSize: '1rem' }} />
              <input type="url" placeholder="URL" value={newSocial.url} onChange={e => setNewSocial({ ...newSocial, url: e.target.value })} style={{ fontSize: '1rem' }} />
              <button type="submit">Ajouter</button>
            </form>
          </div>
        )}
      </div>

      <div className={styles['settings-section']}>
        <label className={styles['settings-label']}>
          <span>Taille de police</span>
          <select value={fontSize} onChange={e => setFontSize(e.target.value)} style={{ fontSize: '1rem' }}>
            <option value="normal">Normale</option>
            <option value="large">Grande</option>
          </select>
        </label>
        <label className={styles['settings-label']} style={{ marginTop: 8 }}>
          <input type="checkbox" checked={highContrast} onChange={e => setHighContrast(e.target.checked)} />
          Contraste élevé
        </label>
      </div>

      <div className={styles['settings-section']}>
        <button onClick={handleReset} className={styles['settings-reset-btn']}>
          Réinitialiser les paramètres
        </button>
      </div>

    </div>
  );
}
