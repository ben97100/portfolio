import { useState } from 'react';
import './AccessibilityWidget.css';

/**
 * Widget d'accessibilité pour personnaliser l'affichage
 */
const AccessibilityWidget = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState({
    fontSize: 100,
    contrast: 'normal',
    reducedMotion: false,
    dyslexicFont: false,
    highlightLinks: false,
    bigCursor: false,
  });

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    
    const root = document.documentElement;
    
    switch (key) {
      case 'fontSize':
        root.style.fontSize = `${value}%`;
        break;
      case 'contrast':
        root.setAttribute('data-contrast', value);
        break;
      case 'reducedMotion':
        root.classList.toggle('reduced-motion', value);
        break;
      case 'dyslexicFont':
        root.classList.toggle('dyslexic-font', value);
        break;
      case 'highlightLinks':
        root.classList.toggle('highlight-links', value);
        break;
      case 'bigCursor':
        root.classList.toggle('big-cursor', value);
        break;
    }
  };

  const resetSettings = () => {
    const root = document.documentElement;
    root.style.fontSize = '';
    root.removeAttribute('data-contrast');
    root.classList.remove('reduced-motion', 'dyslexic-font', 'highlight-links', 'big-cursor');
    
    setSettings({
      fontSize: 100,
      contrast: 'normal',
      reducedMotion: false,
      dyslexicFont: false,
      highlightLinks: false,
      bigCursor: false,
    });
  };

  return (
    <div className={`accessibility-widget ${isOpen ? 'accessibility-widget--open' : ''} ${className}`}>
      <button
        className="accessibility-widget__toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Paramètres d'accessibilité"
        aria-expanded={isOpen}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
      </button>

      <div className="accessibility-widget__panel">
        <div className="accessibility-widget__header">
          <h3>Accessibilité</h3>
          <button 
            className="accessibility-widget__close"
            onClick={() => setIsOpen(false)}
            aria-label="Fermer"
          >
            ×
          </button>
        </div>

        <div className="accessibility-widget__content">
          {/* Font Size */}
          <div className="accessibility-widget__option">
            <label>Taille du texte</label>
            <div className="accessibility-widget__slider-container">
              <button 
                onClick={() => updateSetting('fontSize', Math.max(80, settings.fontSize - 10))}
                aria-label="Réduire la taille"
              >
                A-
              </button>
              <input
                type="range"
                min="80"
                max="150"
                step="10"
                value={settings.fontSize}
                onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
              />
              <button 
                onClick={() => updateSetting('fontSize', Math.min(150, settings.fontSize + 10))}
                aria-label="Augmenter la taille"
              >
                A+
              </button>
            </div>
            <span className="accessibility-widget__value">{settings.fontSize}%</span>
          </div>

          {/* Contrast */}
          <div className="accessibility-widget__option">
            <label>Contraste</label>
            <div className="accessibility-widget__buttons">
              {['normal', 'high', 'inverted'].map((mode) => (
                <button
                  key={mode}
                  className={settings.contrast === mode ? 'active' : ''}
                  onClick={() => updateSetting('contrast', mode)}
                >
                  {mode === 'normal' ? 'Normal' : mode === 'high' ? 'Élevé' : 'Inversé'}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="accessibility-widget__toggles">
            <label className="accessibility-widget__toggle-option">
              <input
                type="checkbox"
                checked={settings.reducedMotion}
                onChange={(e) => updateSetting('reducedMotion', e.target.checked)}
              />
              <span className="toggle-switch" />
              <span>Réduire les animations</span>
            </label>

            <label className="accessibility-widget__toggle-option">
              <input
                type="checkbox"
                checked={settings.dyslexicFont}
                onChange={(e) => updateSetting('dyslexicFont', e.target.checked)}
              />
              <span className="toggle-switch" />
              <span>Police dyslexique</span>
            </label>

            <label className="accessibility-widget__toggle-option">
              <input
                type="checkbox"
                checked={settings.highlightLinks}
                onChange={(e) => updateSetting('highlightLinks', e.target.checked)}
              />
              <span className="toggle-switch" />
              <span>Surligner les liens</span>
            </label>

            <label className="accessibility-widget__toggle-option">
              <input
                type="checkbox"
                checked={settings.bigCursor}
                onChange={(e) => updateSetting('bigCursor', e.target.checked)}
              />
              <span className="toggle-switch" />
              <span>Grand curseur</span>
            </label>
          </div>

          {/* Reset */}
          <button 
            className="accessibility-widget__reset"
            onClick={resetSettings}
          >
            Réinitialiser tout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccessibilityWidget;
