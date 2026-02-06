import { Link } from "react-router-dom";
import "./PageLinks.css";

const PAGES = [
  {
    path: "/services",
    icon: "💼",
    titleFR: "Services",
    titleEN: "Services",
    descFR: "Mes prestations dev & DJ",
    descEN: "My dev & DJ services"
  },
  {
    path: "/blog",
    icon: "📝",
    titleFR: "Blog",
    titleEN: "Blog",
    descFR: "Articles et actualités",
    descEN: "Articles and news"
  },
  {
    path: "/stats",
    icon: "📊",
    titleFR: "Statistiques",
    titleEN: "Statistics",
    descFR: "Chiffres et parcours",
    descEN: "Numbers and journey"
  },
  {
    path: "/faq",
    icon: "❓",
    titleFR: "FAQ",
    titleEN: "FAQ",
    descFR: "Questions fréquentes",
    descEN: "Frequently asked questions"
  }
];

function PageLinks() {
  return (
    <section className="page-links-section" id="more">
      <div className="page-links-container">
        <h2 className="page-links-title">
          Découvrir plus de <span>Pages</span>
        </h2>
        <div className="page-links-grid">
          {PAGES.map((page) => (
            <Link key={page.path} to={page.path} className="page-link-card">
              <span className="page-link-icon">{page.icon}</span>
              <span className="page-link-title">{page.titleFR}</span>
              <span className="page-link-description">{page.descFR}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PageLinks;
