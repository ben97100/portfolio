import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import RayBackground from "../components/RayBackground/RayBackground";
import "./PageLayout.css";
import "./LegalPage.css";

function LegalPage() {
  return (
    <>
      <RayBackground variant="default" />
      <Header activeSection="" isScrolled={true} />
      <main className="page-main legal-page">
        <div className="page-header">
          <Link to="/" className="back-link">
            ← Retour à l'accueil
          </Link>
        </div>
        
        <div className="legal-content">
          <h1>Mentions Légales</h1>
          
          <section className="legal-section">
            <h2>1. Éditeur du site</h2>
            <p>
              <strong>Nom :</strong> Benoît Maillot<br />
              <strong>Statut :</strong> Auto-entrepreneur / Étudiant<br />
              <strong>Adresse :</strong> Île de La Réunion, France<br />
              <strong>Email :</strong> contact@djben.re<br />
              <strong>Téléphone :</strong> Sur demande
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Hébergement</h2>
            <p>
              Ce site est hébergé par :<br />
              <strong>Vercel Inc.</strong><br />
              340 S Lemon Ave #4133<br />
              Walnut, CA 91789, USA<br />
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
            </p>
          </section>

          <section className="legal-section">
            <h2>3. Propriété intellectuelle</h2>
            <p>
              L'ensemble des contenus présents sur ce site (textes, images, vidéos, logos, etc.) 
              sont protégés par le droit d'auteur. Toute reproduction, même partielle, est interdite 
              sans autorisation préalable.
            </p>
            <p>
              Les marques et logos des technologies mentionnées (React, Node.js, etc.) appartiennent 
              à leurs propriétaires respectifs.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Données personnelles (RGPD)</h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez 
              des droits suivants concernant vos données personnelles :
            </p>
            <ul>
              <li>Droit d'accès</li>
              <li>Droit de rectification</li>
              <li>Droit à l'effacement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d'opposition</li>
            </ul>
            <p>
              <strong>Données collectées :</strong> Lors de l'utilisation du formulaire de contact, 
              nous collectons votre nom, email et message. Ces données sont uniquement utilisées 
              pour répondre à votre demande.
            </p>
            <p>
              <strong>Cookies :</strong> Ce site utilise des cookies techniques nécessaires au 
              fonctionnement et des cookies analytiques (avec votre consentement) pour améliorer 
              l'expérience utilisateur.
            </p>
            <p>
              Pour exercer vos droits, contactez : <a href="mailto:contact@djben.re">contact@djben.re</a>
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Cookies</h2>
            <p>
              Ce site utilise les cookies suivants :
            </p>
            <ul>
              <li><strong>Cookies techniques :</strong> Nécessaires au fonctionnement (préférences de langue, thème)</li>
              <li><strong>Cookies analytiques :</strong> Google Analytics (avec consentement)</li>
            </ul>
            <p>
              Vous pouvez gérer vos préférences de cookies à tout moment via le widget 
              de consentement en bas de page.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Responsabilité</h2>
            <p>
              L'éditeur ne saurait être tenu responsable des erreurs ou omissions présentes 
              sur le site, ni des dommages directs ou indirects résultant de l'utilisation 
              de ce site.
            </p>
            <p>
              Les liens vers des sites tiers sont fournis à titre informatif. L'éditeur 
              n'exerce aucun contrôle sur ces sites et décline toute responsabilité 
              quant à leur contenu.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Droit applicable</h2>
            <p>
              Le présent site est soumis au droit français. En cas de litige, les tribunaux 
              français seront seuls compétents.
            </p>
          </section>

          <p className="legal-update">
            Dernière mise à jour : Février 2026
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default LegalPage;
