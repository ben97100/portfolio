import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ReactDOM from 'react-dom/client';

import Rapport from './components/Rapport/Rapport';
import ProjectDetail from './components/ProjectDetail/ProjectDetail';
import PostDetail from './components/PostDetail/PostDetail';
import Introuvable from './components/Rapport/Introuvable';
import './styles.css';

import { LanguageContext } from './context/LanguageContext';

// Ré-export pour les anciens composants qui importent encore le contexte depuis main.jsx.
export { LanguageContext };

// Anti-clickjacking : GitHub Pages ne permet pas l'en-tête X-Frame-Options, donc si un autre
// site affiche le portfolio dans un cadre, on en sort.
if (window.top !== window.self) {
  try {
    window.top.location = window.self.location.href;
  } catch {
    document.documentElement.style.display = 'none';
  }
}

// Petit mot pour les curieux qui ouvrent la console.
console.log(
  '%cRAPPORT D\'INTRUSION%c\nTu lis la console : bon réflexe. Il y a un flag caché sur ce site, valide-le avec « submit » dans le terminal.',
  'font: 700 20px Anton, sans-serif; color: #ff3b1f',
  'font: 13px monospace',
);

function App() {
  const [language, setLanguage] = React.useState(() => {
    const stored = localStorage.getItem('language');
    return stored === 'en' ? 'en' : 'fr';
  });

  React.useEffect(() => localStorage.setItem('language', language), [language]);
  const contexte = React.useMemo(() => ({ language, setLanguage }), [language]);

  return (
    <LanguageContext.Provider value={contexte}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Rapport />} />
          {/* Ancienne adresse du portfolio : on garde les liens existants fonctionnels */}
          <Route path="/portfolio" element={<Navigate to="/" replace />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/blog/:id" element={<PostDetail />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </BrowserRouter>
    </LanguageContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
