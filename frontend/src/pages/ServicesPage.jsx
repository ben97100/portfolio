import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import RayBackground from "../components/RayBackground/RayBackground";
import "./PageLayout.css";

const Services = lazy(() => import("../components/Services/Services"));

function LoadingFallback() {
  return (
    <div className="loading-section" aria-busy="true">
      <div className="loading-spinner" />
    </div>
  );
}

function ServicesPage() {
  return (
    <>
      <RayBackground variant="default" />
      <Header activeSection="services" isScrolled={true} />
      <main className="page-main">
        <div className="page-header">
          <Link to="/" className="back-link">
            ← Retour à l'accueil
          </Link>
        </div>
        <Suspense fallback={<LoadingFallback />}>
          <Services />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default ServicesPage;
