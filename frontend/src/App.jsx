import { lazy, Suspense, useState } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { useScrollPosition, useActiveSection, useKonamiCode } from "./hooks";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Footer from "./components/Footer/Footer";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import BackToTop from "./components/BackToTop/BackToTop";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import { ToastProvider } from "./components/Toast/Toast";
import RayBackground from "./components/RayBackground/RayBackground";
import Scene3D from "./components/Scene3D/Scene3D";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import MatrixRain from "./components/MatrixRain/MatrixRain";

const Experiences = lazy(() => import("./components/Experiences/Experiences"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Skills = lazy(() => import("./components/Skills/Skills"));
const Contact = lazy(() => import("./components/Contact/Contact"));
const AudioPlayer = lazy(() => import("./components/AudioPlayer/AudioPlayer"));
const Terminal = lazy(() => import("./components/Terminal/Terminal"));

function LoadingFallback() {
  return (
    <div className="loading-section" aria-busy="true">
      <div className="loading-spinner" />
    </div>
  );
}

function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Aller au contenu principal
    </a>
  );
}

function AppContent() {
  const isScrolled = useScrollPosition(8);
  const activeSection = useActiveSection();
  const [matrixActive, setMatrixActive] = useState(false);
  
  // Easter egg: Konami Code active le mode Matrix
  useKonamiCode(() => setMatrixActive(true));

  return (
    <>
      <ScrollProgress position="top" color="gradient" height={3} />
      <RayBackground variant="default" interactive />
      <Scene3D />
      <MatrixRain active={matrixActive} onClose={() => setMatrixActive(false)} />
      <SkipLink />
      <CustomCursor />
      <Header activeSection={activeSection} isScrolled={isScrolled} />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<LoadingFallback />}>
          <Experiences />
          <Projects />
          <Skills />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <Suspense fallback={null}>
        <Terminal />
        <AudioPlayer />
      </Suspense>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;
