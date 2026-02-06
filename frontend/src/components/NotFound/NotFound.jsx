import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

/**
 * Page 404 créative
 */
const NotFound = () => {
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="not-found">
      {/* Background */}
      <div className="not-found__bg">
        <div className="not-found__grid" />
        <div className="not-found__orb not-found__orb--1" />
        <div className="not-found__orb not-found__orb--2" />
      </div>

      {/* Content */}
      <div className="not-found__content">
        {/* 404 Number */}
        <div className={`not-found__number ${glitchActive ? 'glitch' : ''}`}>
          <span data-text="404">404</span>
        </div>

        {/* Message */}
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__message">
          Oops! Il semblerait que cette page se soit perdue dans le cyberespace...
        </p>

        {/* Terminal effect */}
        <div className="not-found__terminal">
          <div className="not-found__terminal-header">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
          </div>
          <div className="not-found__terminal-body">
            <p><span className="prompt">$</span> cd /portfolio</p>
            <p><span className="prompt">$</span> ls -la</p>
            <p className="error">Error: Page not found</p>
            <p><span className="prompt">$</span> <span className="cursor">_</span></p>
          </div>
        </div>

        {/* Actions */}
        <div className="not-found__actions">
          <Link to="/" className="not-found__btn not-found__btn--primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Retour à l'accueil
          </Link>
          <button 
            className="not-found__btn not-found__btn--secondary"
            onClick={() => window.history.back()}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Page précédente
          </button>
        </div>
      </div>

      {/* Floating elements */}
      <div className="not-found__floating">
        {['?', '!', '#', '@', '*', '&'].map((char, i) => (
          <span 
            key={i} 
            className="not-found__float-char"
            style={{ '--delay': `${i * 0.5}s`, '--x': `${10 + i * 15}%` }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default NotFound;
