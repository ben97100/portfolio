import { StrictMode, Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { createRoot } from 'react-dom/client';

import Rapport from './components/Rapport/Rapport';
// Pages de détail chargées à la demande : la page d'accueil reste légère.
const ProjectDetail = lazy(() => import('./components/ProjectDetail/ProjectDetail'));
const RapportDetail = lazy(() => import('./components/Rapport/RapportDetail'));
const Entrainement = lazy(() => import('./components/Entrainement/Entrainement'));
const Defi = lazy(() => import('./components/Defi/Defi'));
const Maintenant = lazy(() => import('./components/Maintenant/Maintenant'));
import Introuvable from './components/Rapport/Introuvable';
import './fonts.css';
import './styles.css';

import { LanguageContext } from './context/LanguageContext';
import { signalerVisite } from './data/api';
import { themeInitial } from './utils/theme';
import Palette from './components/Rapport/Palette';
import type { Langue } from './types';

// Anti-clickjacking : GitHub Pages ne permet pas l'en-tête X-Frame-Options, donc si un autre
// site affiche le portfolio dans un cadre, on en sort.
if (window.top !== window.self) {
  try {
    window.top!.location.href = window.self.location.href;
  } catch {
    document.documentElement.style.display = 'none';
  }
}

// Petit mot pour les curieux qui ouvrent la console (et un flag encodé en base64 pour le mini-CTF).
console.log(
  '%cRAPPORT D\'INTRUSION%c\nTu lis la console : bon réflexe. Pièce à conviction n° 2 :\n%s\nDécode-la puis valide-la avec « submit » dans le terminal.',
  'font: 700 20px Anton, sans-serif; color: #ff3b1f',
  'font: 13px monospace',
  'ZmxhZ3tsYV9jb25zb2xlX25lX21lbnRfamFtYWlzfQ==',
);

// Thème posé avant le premier rendu : pas de flash de la mauvaise couleur.
document.documentElement.dataset.theme = themeInitial();

signalerVisite();

function AncienBlog() {
  const { id } = useParams();
  return <Navigate to={`/rapport/${id}`} replace />;
}

function App() {
  const [language, setLanguage] = useState<Langue>(() => {
    const stored = localStorage.getItem('language');
    return stored === 'en' ? 'en' : 'fr';
  });

  useEffect(() => localStorage.setItem('language', language), [language]);
  const contexte = useMemo(() => ({ language, setLanguage }), [language]);

  return (
    <LanguageContext.Provider value={contexte}>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
        <Palette />
        <Suspense fallback={<div className="rapport" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Rapport />} />
          {/* Ancienne adresse du portfolio : on garde les liens existants fonctionnels */}
          <Route path="/portfolio" element={<Navigate to="/" replace />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/rapport/:id" element={<RapportDetail />} />
          <Route path="/entrainement" element={<Entrainement />} />
          <Route path="/defi" element={<Defi />} />
          <Route path="/maintenant" element={<Maintenant />} />
          {/* Ancienne adresse des articles */}
          <Route path="/blog/:id" element={<AncienBlog />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </LanguageContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
