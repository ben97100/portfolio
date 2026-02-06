import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import RayBackground from "../components/RayBackground/RayBackground";
import "./PageLayout.css";

const Stats = lazy(() => import("../components/Stats/Stats"));
const GitHubStats = lazy(() => import("../components/GitHubStats/GitHubStats"));
const Timeline = lazy(() => import("../components/Timeline/Timeline"));
const Clients = lazy(() => import("../components/Clients/Clients"));

function LoadingFallback() {
  return (
    <div className="loading-section" aria-busy="true">
      <div className="loading-spinner" />
    </div>
  );
}

function StatsPage() {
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
          <Stats />
          <Clients />
          <Timeline />
          <GitHubStats username="ben97100" />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default StatsPage;
