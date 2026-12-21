import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import ReactDOM from 'react-dom/client';

import Rapport from './components/Rapport/Rapport';
// Pages de détail chargées à la demande : la page d'accueil reste légère.
const ProjectDetail = React.lazy(() => import('./components/ProjectDetail/ProjectDetail'));
const RapportDetail = React.lazy(() => import('./components/Rapport/RapportDetail'));
import Introuvable from './components/Rapport/Introuvable';
import './fonts.css';
import './styles.css';

import { LanguageContext } from './context/LanguageContext';
import { signalerVisite } from './data/api';

// Anti-clickjacking : GitHub Pages ne permet pas l'en-tête X-Frame-Options, donc si un autre
// site affiche le portfolio dans un cadre, on en sort.
if (window.top !== window.self) {
  try {
    window.top.location = window.self.location.href;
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

signalerVisite();

function AncienBlog() {
  const { id } = useParams();
  return <Navigate to={`/rapport/${id}`} replace />;
}

function App() {
  const [language, setLanguage] = React.useState(() => {
    const stored = localStorage.getItem('language');
    return stored === 'en' ? 'en' : 'fr';
  });

  React.useEffect(() => localStorage.setItem('language', language), [language]);
  const contexte = React.useMemo(() => ({ language, setLanguage }), [language]);

  return (
    <LanguageContext.Provider value={contexte}>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
        <React.Suspense fallback={<div className="rapport" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Rapport />} />
          {/* Ancienne adresse du portfolio : on garde les liens existants fonctionnels */}
          <Route path="/portfolio" element={<Navigate to="/" replace />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/rapport/:id" element={<RapportDetail />} />
          {/* Ancienne adresse des articles */}
          <Route path="/blog/:id" element={<AncienBlog />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
        </React.Suspense>
      </BrowserRouter>
    </LanguageContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
