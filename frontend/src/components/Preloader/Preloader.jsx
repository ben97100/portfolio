import { useState, useEffect } from 'react';
import './Preloader.css';

/**
 * Écran de chargement initial animé
 */
const Preloader = ({ minDuration = 2000, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / minDuration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(interval);
        setIsComplete(true);
        setTimeout(() => {
          setIsHiding(true);
          setTimeout(() => {
            onComplete?.();
          }, 800);
        }, 300);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [minDuration, onComplete]);

  if (isHiding) {
    return (
      <div className="preloader preloader--hiding">
        <div className="preloader__curtain preloader__curtain--left" />
        <div className="preloader__curtain preloader__curtain--right" />
      </div>
    );
  }

  return (
    <div className={`preloader ${isComplete ? 'preloader--complete' : ''}`}>
      {/* Background effects */}
      <div className="preloader__bg">
        <div className="preloader__orb preloader__orb--1" />
        <div className="preloader__orb preloader__orb--2" />
        <div className="preloader__orb preloader__orb--3" />
      </div>

      {/* Main content */}
      <div className="preloader__content">
        {/* Logo animation */}
        <div className="preloader__logo">
          <svg viewBox="0 0 100 100" className="preloader__svg">
            <defs>
              <linearGradient id="preloader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#preloader-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${progress * 2.83} 283`}
              transform="rotate(-90 50 50)"
              className="preloader__progress-ring"
            />
            <text
              x="50"
              y="50"
              textAnchor="middle"
              dominantBaseline="middle"
              className="preloader__initials"
            >
              B
            </text>
          </svg>
        </div>

        {/* Text */}
        <div className="preloader__text">
          <span className="preloader__name">Benoit Maillot</span>
          <span className="preloader__tagline">Portfolio Loading...</span>
        </div>

        {/* Progress bar */}
        <div className="preloader__progress">
          <div 
            className="preloader__progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="preloader__percentage">{Math.round(progress)}%</span>
      </div>

      {/* Particles */}
      <div className="preloader__particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="preloader__particle"
            style={{
              '--delay': `${Math.random() * 2}s`,
              '--x': `${Math.random() * 100}%`,
              '--duration': `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Preloader;
