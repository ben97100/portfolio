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
    <footer className="bg-blue-900/70 backdrop-blur-lg py-8 mt-12 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="text-white font-bold text-lg">Benoit Maillot</div>
          <div className="flex items-center gap-3 text-white/80">
            <a href="https://github.com/ben97100" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cyan-300 transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/benoît-maillot-5551bb347" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cyan-300 transition">
              <FaLinkedin />
            </a>
            <a href="mailto:Benoit.Maillot@epitech.eu" aria-label="Email" className="hover:text-cyan-300 transition">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <p className="text-white/70 text-sm">{t.copyright}</p>

        <div>
          <a href="/mentions-legales.md" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-cyan-300 transition">{t.legal}</a>
        </div>
      </div>
    </footer>
  );
}