import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReactDOM from 'react-dom/client';

import Header from './components/Header/Header';
import Settings from './components/Setting/Settings';
import Accueil from './components/Accueil/Accueil';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Timeline from './components/Timeline/Timeline';
import Map from './components/Map/Map';
import './components/Map/Map.css';
import './components/Timeline/Timeline.css';
import Loader from './components/Loader/Loader';
import './components/About/About.css';
import './components/Projects/Projects.css';
import './components/Skills/Skills.css';
import './components/Contact/Contact.css';
import './components/Footer/Footer.css';


function Home() {
  return (
    <>
      <Accueil />
      <About />
      <Timeline />
      <Map />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}




function App() {

  const [darkMode, setDarkMode] = React.useState(() => {
    const stored = localStorage.getItem('darkMode');
    return stored ? JSON.parse(stored) : false;
  });
  const [language, setLanguage] = React.useState(() => {
    return localStorage.getItem('language') || 'fr';
  });
  const [showOnline, setShowOnline] = React.useState(() => {
    const stored = localStorage.getItem('showOnline');
    return stored ? JSON.parse(stored) : true;
  });
  const [showSocial, setShowSocial] = React.useState(() => {
    const stored = localStorage.getItem('showSocial');
    return stored ? JSON.parse(stored) : true;
  });
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  React.useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  React.useEffect(() => {
    localStorage.setItem('showOnline', JSON.stringify(showOnline));
  }, [showOnline]);

  React.useEffect(() => {
    localStorage.setItem('showSocial', JSON.stringify(showSocial));
  }, [showSocial]);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const headerProps = { showOnline, showSocial, language };

  if (loading) {
    return <Loader />;
  }
  return (
    <BrowserRouter>
      <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 1000 }}>
        <button onClick={() => setIsAdmin(a => !a)} style={{ padding: '0.5rem 1rem', borderRadius: 6, border: '1px solid #888', background: isAdmin ? '#4caf50' : '#eee', color: isAdmin ? '#fff' : '#222', cursor: 'pointer' }}>
          {isAdmin ? 'Mode Admin : ON' : 'Mode Admin : OFF'}
        </button>
      </div>
      <Header {...headerProps} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={
          <Settings
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            language={language}
            setLanguage={setLanguage}
            showOnline={showOnline}
            setShowOnline={setShowOnline}
            showSocial={showSocial}
            setShowSocial={setShowSocial}
            isAdmin={isAdmin}
          />
        } />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
