import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const texts = {
  fr: { copyright: '© 2025 Benoit Maillot. Tous droits réservés.', legal: 'Mentions légales & RGPD' },
  en: { copyright: '© 2025 Benoit Maillot. All rights reserved.', legal: 'Legal Notice & GDPR' },
  es: { copyright: '© 2025 Benoit Maillot. Todos los derechos reservados.', legal: 'Aviso legal & RGPD' },
};

export default function Footer() {
  const { language } = useContext(LanguageContext);
  const t = texts[language] || texts.fr;

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Social Links avec Icônes Pro */}
        <div className="footer-socials">
          <a href="https://github.com/benoitmaillot" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/benoitmaillot" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:Benoit.Maillot@epitech.eu" aria-label="Email">
            <FaEnvelope />
          </a>
        </div>

        {/* Texte de Copyright */}
        <p className="footer-copyright">{t.copyright}</p>

        {/* Liens secondaires */}
        <div className="footer-bottom-links">
          <a href="/mentions-legales.md" target="_blank" rel="noopener noreferrer" className="legal-link">
            {t.legal}
          </a>
        </div>
      </div>
    </footer>
  );
}