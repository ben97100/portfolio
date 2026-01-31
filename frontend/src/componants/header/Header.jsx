import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Header.css";

// Icône download SVG
const DownloadIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

// Icône Soleil (light mode)
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

// Icône Lune (dark mode)
const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

// Icône GitHub
const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

// Icône LinkedIn
const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Icône Globe (langue)
const GlobeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export default function Header({ activeSection, isScrolled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const btnRef = useRef(null);
  const { lang, changeLang, t } = useLanguage();

  // Initialiser le thème depuis localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  // Toggle dark/light mode
  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setIsDark(!isDark);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Changer la langue
  const handleLangChange = (newLang) => {
    changeLang(newLang);
    setLangMenuOpen(false);
  };

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Fermer le menu si on appuie sur Escape
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
        setLangMenuOpen(false);
        btnRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fermer le menu quand on clique un lien
  function onNavClick() {
    setIsOpen(false);
  }

  return (
    <>
      {/* Skip link pour l'accessibilité */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className={`header ${isScrolled ? "header--scrolled" : ""}`}>
        <div className="header__logo">
          DJ BEN<span>.</span>
          <span className="header__tagline">DJ / Dev</span>
        </div>

        {/* Desktop nav */}
        <nav className="header__nav" aria-label="Primary navigation">
          <a href="#home" className={activeSection === "home" ? "active" : ""}>
            {t.nav.home}
          </a>
          <a
            href="#experiences"
            className={activeSection === "experiences" ? "active" : ""}
          >
            {t.nav.experiences}
          </a>
          <a
            href="#projects"
            className={activeSection === "projects" ? "active" : ""}
          >
            {t.nav.projects}
          </a>
          <a
            href="#skills"
            className={activeSection === "skills" ? "active" : ""}
          >
            {t.nav.skills || (lang === "FR" ? "Skills" : "Skills")}
          </a>
          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
          >
            {t.nav.contact}
          </a>
        </nav>

        {/* Desktop CTA & Controls */}
        <div className="header__cta">
          {/* Social Links */}
          <div className="header__socials">
            <a
              href="https://github.com/ton-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-link"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://linkedin.com/in/ton-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-link"
            >
              <LinkedInIcon />
            </a>
          </div>

          {/* Language Selector */}
          <div className="lang-selector">
            <button
              className="lang-btn"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
            >
              <GlobeIcon />
              <span>{lang}</span>
            </button>
            {langMenuOpen && (
              <div className="lang-dropdown" role="listbox">
                <button
                  className={`lang-option ${lang === "FR" ? "active" : ""}`}
                  onClick={() => handleLangChange("FR")}
                  role="option"
                  aria-selected={lang === "FR"}
                >
                  🇫🇷 FR
                </button>
                <button
                  className={`lang-option ${lang === "EN" ? "active" : ""}`}
                  onClick={() => handleLangChange("EN")}
                  role="option"
                  aria-selected={lang === "EN"}
                >
                  🇬🇧 EN
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <a className="btn btn--ghost" href="/cv.pdf" download>
            <DownloadIcon /> {t.cv}
          </a>
        </div>

        {/* Burger (mobile only) */}
        <button
          ref={btnRef}
          className={`burger ${isOpen ? "burger--open" : ""}`}
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="burger__line" />
          <span className="burger__line" />
          <span className="burger__line" />
        </button>

        {/* Overlay (click outside to close) */}
        <div
          className={`overlay ${isOpen ? "overlay--open" : ""}`}
          onClick={() => setIsOpen(false)}
          aria-hidden={!isOpen}
        />

        {/* Mobile menu panel */}
        <nav
          id="mobile-menu"
          className={`mobileMenu ${isOpen ? "mobileMenu--open" : ""}`}
          aria-label="Mobile navigation"
        >
          <a
            href="#home"
            className={activeSection === "home" ? "active" : ""}
            onClick={onNavClick}
          >
            {t.nav.home}
          </a>
          <a
            href="#experiences"
            className={activeSection === "experiences" ? "active" : ""}
            onClick={onNavClick}
          >
            {t.nav.experiences}
          </a>
          <a
            href="#projects"
            className={activeSection === "projects" ? "active" : ""}
            onClick={onNavClick}
          >
            {t.nav.projects}
          </a>
          <a
            href="#skills"
            className={activeSection === "skills" ? "active" : ""}
            onClick={onNavClick}
          >
            {t.nav.skills || "Skills"}
          </a>
          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
            onClick={onNavClick}
          >
            {t.nav.contact}
          </a>

          {/* Mobile Controls */}
          <div className="mobileMenu__controls">
            <div className="mobileMenu__socials">
              <a
                href="https://github.com/ton-username"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-link"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://linkedin.com/in/ton-username"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-link"
              >
                <LinkedInIcon />
              </a>
            </div>

            <div className="mobileMenu__settings">
              <button
                className="lang-btn"
                onClick={() => handleLangChange(lang === "FR" ? "EN" : "FR")}
              >
                <GlobeIcon />
                <span>{lang === "FR" ? "EN" : "FR"}</span>
              </button>

              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
              >
                {isDark ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>

          <a className="btn btn--solid" href="/cv.pdf" download onClick={onNavClick}>
            <DownloadIcon /> {t.downloadCv}
          </a>
        </nav>
      </header>
    </>
  );
}
