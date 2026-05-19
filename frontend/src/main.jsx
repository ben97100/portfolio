import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReactDOM from 'react-dom/client';

import Header from './components/Header/Header';
import Settings from './components/Setting/Settings';
import Accueil from './components/Accueil/Accueil';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Timeline from './components/Timeline/Timeline';
import Certifications from './components/Certifications/Certifications';
import Map from './components/Map/Map';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Loader from './components/Loader/Loader';
import FadeIn from './components/Animations/FadeIn';
import BackToTop from './components/BackToTop/BackToTop';
import Stats from './components/Stats/Stats';
import Blog from './components/Blog/Blog';
import Chatbot from './components/Chatbot/Chatbot';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import ProjectDetail from './components/ProjectDetail/ProjectDetail';
import PostDetail from './components/PostDetail/PostDetail';
import './styles.css';

export const LanguageContext = React.createContext('fr');


function Portfolio() {
  return (
    <>
      <FadeIn><About /></FadeIn>
      <FadeIn delay={100}><Projects /></FadeIn>
      <FadeIn delay={200}><Skills /></FadeIn>
      <FadeIn delay={150}><Stats /></FadeIn>
      <FadeIn delay={300}><Timeline /></FadeIn>
      <FadeIn delay={350}><Certifications /></FadeIn>
      <FadeIn delay={400}><Map /></FadeIn>
      <FadeIn delay={500}><Blog /></FadeIn>
      <FadeIn delay={500}><Contact /></FadeIn>
      <Footer />
      <Chatbot />
      <MusicPlayer />
    </>
  );
}

function App() {
  const isDev = import.meta.env.DEV;

  const [darkMode, setDarkMode] = React.useState(() => {
    const stored = localStorage.getItem('darkMode');
    return stored ? JSON.parse(stored) : false;
  });
  const [language, setLanguage] = React.useState(() => localStorage.getItem('language') || 'fr');
  const [showOnline, setShowOnline] = React.useState(() => {
    const stored = localStorage.getItem('showOnline');
    return stored ? JSON.parse(stored) : true;
  });
  const [showSocial, setShowSocial] = React.useState(() => {
    const stored = localStorage.getItem('showSocial');
    return stored ? JSON.parse(stored) : true;
  });
  // Admin state removed
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  React.useEffect(() => localStorage.setItem('language', language), [language]);
  React.useEffect(() => localStorage.setItem('showOnline', JSON.stringify(showOnline)), [showOnline]);
  React.useEffect(() => localStorage.setItem('showSocial', JSON.stringify(showSocial)), [showSocial]);
  // Admin effect removed

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <BrowserRouter>
        {/* Admin button removed */}
        <Header showOnline={showOnline} showSocial={showSocial} language={language} onLanguageChange={setLanguage} />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/blog/:id" element={<PostDetail />} />
        </Routes>
        <BackToTop />
        <Settings darkMode={darkMode} setDarkMode={setDarkMode} language={language} setLanguage={setLanguage} />
      </BrowserRouter>
    </LanguageContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
