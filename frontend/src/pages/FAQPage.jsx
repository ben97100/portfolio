import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import RayBackground from "../components/RayBackground/RayBackground";
import "./PageLayout.css";

const FAQ = lazy(() => import("../components/FAQ/FAQ"));
const Newsletter = lazy(() => import("../components/Newsletter/Newsletter"));

function LoadingFallback() {
  return (
    <div className="loading-section" aria-busy="true">
      <div className="loading-spinner" />
    </div>
  );
}

function FAQPage() {
  return (
    <>
      <RayBackground variant="default" />
      <Header activeSection="" isScrolled={true} />
      <main className="page-main">
        <div className="page-header">
          <Link to="/" className="back-link">
            ← Retour à l'accueil
          </Link>
        </div>
        <Suspense fallback={<LoadingFallback />}>
          <FAQ />
          <Newsletter />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default FAQPage;
