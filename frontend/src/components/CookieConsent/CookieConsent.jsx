import { useState, useEffect } from 'react';
import './CookieConsent.css';

/**
 * Bannière de consentement cookies (RGPD)
 */
const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Toujours activé
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Délai pour ne pas gêner le preloader
      setTimeout(() => setIsVisible(true), 3000);
    }
  }, []);

  const acceptAll = () => {
    const allConsent = { necessary: true, analytics: true, marketing: true };
    localStorage.setItem('cookie-consent', JSON.stringify(allConsent));
    setIsVisible(false);
  };

  const acceptSelected = () => {
    localStorage.setItem('cookie-consent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  const rejectAll = () => {
    const minimalConsent = { necessary: true, analytics: false, marketing: false };
    localStorage.setItem('cookie-consent', JSON.stringify(minimalConsent));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-consent">
      <div className="cookie-consent__container">
        <div className="cookie-consent__icon">🍪</div>
        
        <div className="cookie-consent__content">
          <h3 className="cookie-consent__title">Nous utilisons des cookies</h3>
          <p className="cookie-consent__text">
            Ce site utilise des cookies pour améliorer votre expérience. 
            Vous pouvez personnaliser vos préférences ou accepter tous les cookies.
          </p>

          {showDetails && (
            <div className="cookie-consent__details">
              <label className="cookie-consent__option">
                <input
                  type="checkbox"
                  checked={preferences.necessary}
                  disabled
                />
                <span className="cookie-consent__checkbox" />
                <div>
                  <strong>Nécessaires</strong>
                  <small>Essentiels au fonctionnement du site</small>
                </div>
              </label>

              <label className="cookie-consent__option">
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences(p => ({ ...p, analytics: e.target.checked }))}
                />
                <span className="cookie-consent__checkbox" />
                <div>
                  <strong>Analytiques</strong>
                  <small>Pour comprendre comment vous utilisez le site</small>
                </div>
              </label>

              <label className="cookie-consent__option">
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) => setPreferences(p => ({ ...p, marketing: e.target.checked }))}
                />
                <span className="cookie-consent__checkbox" />
                <div>
                  <strong>Marketing</strong>
                  <small>Pour des publicités personnalisées</small>
                </div>
              </label>
            </div>
          )}
        </div>

        <div className="cookie-consent__actions">
          <button 
            className="cookie-consent__btn cookie-consent__btn--secondary"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Masquer' : 'Personnaliser'}
          </button>
          
          <button 
            className="cookie-consent__btn cookie-consent__btn--secondary"
            onClick={rejectAll}
          >
            Refuser
          </button>

          {showDetails ? (
            <button 
              className="cookie-consent__btn cookie-consent__btn--primary"
              onClick={acceptSelected}
            >
              Enregistrer
            </button>
          ) : (
            <button 
              className="cookie-consent__btn cookie-consent__btn--primary"
              onClick={acceptAll}
            >
              Accepter tout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
