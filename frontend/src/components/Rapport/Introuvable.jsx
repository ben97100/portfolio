import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../context/LanguageContext';
import './Rapport.css';

const TEXTES = {
  fr: { code: 'Erreur 404 · Classification : inconnue', titre: ['Dossier', 'introuvable'], texte: 'Ce document n’existe pas, a été déclassé ou n’a jamais été rédigé.', retour: '← Retour au rapport' },
  en: { code: 'Error 404 · Classification: unknown', titre: ['File', 'not found'], texte: 'This document does not exist, was declassified, or was never written.', retour: '← Back to the report' },
};

export default function Introuvable() {
  const { language } = useContext(LanguageContext);
  const t = TEXTES[language] || TEXTES.fr;
  return (
    <div className="rapport">
      <main className="wrap" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 48, paddingBottom: 48 }}>
        <p className="r-kicker" style={{ marginBottom: 32 }}>{t.code}</p>
        <h1 className="display" style={{ fontSize: 'clamp(64px, 12vw, 180px)', lineHeight: 1.02, margin: 0 }}>
          {t.titre[0]}<br />{t.titre[1]}<span style={{ color: 'var(--alerte)' }}>.</span>
        </h1>
        <p className="r-lead">{t.texte}</p>
        <div className="r-cta"><Link className="r-btn r-btn--plein" to="/">{t.retour}</Link></div>
      </main>
    </div>
  );
}
