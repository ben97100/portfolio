import { lazy, Suspense, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import MatrixRain from "./components/MatrixRain/MatrixRain";
import Preloader from "./components/Preloader/Preloader";
import AccessibilityWidget from "./components/AccessibilityWidget/AccessibilityWidget";
import CookieConsent from "./components/CookieConsent/CookieConsent";
import StructuredData from "./components/StructuredData/StructuredData";
import PageLinks from "./components/PageLinks/PageLinks";
import OfflineIndicator from "./components/OfflineIndicator/OfflineIndicator";
import EasterEggs from "./components/EasterEggs/EasterEggs";
import FloatingElements from "./components/FloatingElements/FloatingElements";
import "./print.css";

// Pages
const BlogPage = lazy(() => import("./pages/BlogPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const StatsPage = lazy(() => import("./pages/StatsPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));

// Components
const Experiences = lazy(() => import("./components/Experiences/Experiences"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Skills = lazy(() => import("./components/Skills/Skills"));
const Contact = lazy(() => import("./components/Contact/Contact"));
const AudioPlayer = lazy(() => import("./components/AudioPlayer/AudioPlayer"));
const Terminal = lazy(() => import("./components/Terminal/Terminal"));
const NotFound = lazy(() => import("./components/NotFound/NotFound"));
const About = lazy(() => import("./components/About/About"));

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
  const [loading, setLoading] = useState(true);
  
  // Easter egg: Konami Code active le mode Matrix
  useKonamiCode(() => setMatrixActive(true));

  // Register service worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.error);
    }
  }, []);

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} minDuration={2000} />;
  }

  return (
    <>
      <StructuredData />
      <ScrollProgress position="top" color="gradient" height={3} />
      <RayBackground variant="default" interactive />
      <FloatingElements count={12} />
      <MatrixRain active={matrixActive} onClose={() => setMatrixActive(false)} />
      <SkipLink />
      <CustomCursor />
      <Header activeSection={activeSection} isScrolled={isScrolled} />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<LoadingFallback />}>
          <About />
          <Experiences />
          <Projects />
          <Skills />
          <PageLinks />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <CookieConsent />
      <OfflineIndicator />
      <EasterEggs />
      {/* Accessibility widget au-dessus du terminal */}
      <AccessibilityWidget />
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
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<AppContent />} />
              <Route path="/blog" element={
                <Suspense fallback={<LoadingFallback />}>
                  <BlogPage />
                </Suspense>
              } />
              <Route path="/services" element={
                <Suspense fallback={<LoadingFallback />}>
                  <ServicesPage />
                </Suspense>
              } />
              <Route path="/stats" element={
                <Suspense fallback={<LoadingFallback />}>
                  <StatsPage />
                </Suspense>
              } />
              <Route path="/faq" element={
                <Suspense fallback={<LoadingFallback />}>
                  <FAQPage />
                </Suspense>
              } />
              <Route path="/legal" element={
                <Suspense fallback={<LoadingFallback />}>
                  <LegalPage />
                </Suspense>
              } />
              <Route path="*" element={
                <Suspense fallback={<LoadingFallback />}>
                  <NotFound />
                </Suspense>
              } />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;
