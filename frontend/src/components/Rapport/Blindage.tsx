import { useEffect, useState } from 'react';
import type { Langue } from '../../types';
import { assetUrl } from '../../utils/asset';

const DEPOT = 'https://github.com/ben97100/portfolio';

const TEXTES = {
  fr: {
    titre: 'Blindage',
    sous: 'Ce site est lui-même un dossier',
    intro: 'Je ne parle pas seulement de sécurité : ce portfolio l’applique. Chaque mesure ci-dessous se vérifie dans le code public ou directement dans ton navigateur.',
    mesures: [
      ['Politique de sécurité du contenu (CSP)', 'Aucun script tiers ni script en ligne : seuls les fichiers du site et l’API sont autorisés.'],
      ['Anti-clickjacking', 'Le site refuse de s’afficher dans le cadre d’un autre site.'],
      ['API durcie', 'En-têtes de sécurité (helmet), CORS sur liste blanche, corps limités à 10 ko, filtres MongoDB assainis, limites de débit, erreurs sans détail interne.'],
      ['Conteneur sans root', 'L’API tourne dans une image Node 22 avec un utilisateur non privilégié et un contrôle de santé.'],
      ['Chaîne d’intégration', 'À chaque modification : recherche de secrets sur tout l’historique (gitleaks), audit des dépendances, types stricts, tests unitaires, d’API et de bout en bout. La branche principale est protégée.'],
      ['Divulgation responsable', 'Un fichier security.txt indique comment me signaler une faille en privé.'],
      ['Vie privée', 'Pas de cookie, pas de traceur, polices hébergées sur le site. Les visites sont comptées sans adresse IP.'],
    ],
    csp: 'Politique réellement appliquée à cette page (lue à l’instant dans ton navigateur) :',
    cspAbsente: 'La CSP est ajoutée au moment du build : elle n’existe pas en mode développement.',
    liens: { ci: 'Voir la chaîne d’intégration', securite: 'Lire security.txt' },
  },
  en: {
    titre: 'Hardening',
    sous: 'This site is a case file too',
    intro: 'I do not just talk about security: this portfolio applies it. Every measure below can be checked in the public code or right in your browser.',
    mesures: [
      ['Content Security Policy (CSP)', 'No third-party or inline scripts: only the site’s own files and the API are allowed.'],
      ['Anti-clickjacking', 'The site refuses to be displayed inside another site’s frame.'],
      ['Hardened API', 'Security headers (helmet), allow-listed CORS, 10 kB body limit, sanitised MongoDB filters, rate limits, errors without internal details.'],
      ['Rootless container', 'The API runs in a Node 22 image as an unprivileged user, with a health check.'],
      ['Integration pipeline', 'On every change: secret scanning over the whole history (gitleaks), dependency audit, strict types, unit, API and end-to-end tests. The main branch is protected.'],
      ['Responsible disclosure', 'A security.txt file explains how to report a vulnerability privately.'],
      ['Privacy', 'No cookies, no trackers, self-hosted fonts. Visits are counted without IP addresses.'],
    ],
    csp: 'Policy actually enforced on this page (read just now in your browser):',
    cspAbsente: 'The CSP is added at build time: it does not exist in development mode.',
    liens: { ci: 'See the integration pipeline', securite: 'Read security.txt' },
  },
};

export default function Blindage({ language }: { language: Langue }) {
  const t = TEXTES[language];
  const [csp, setCsp] = useState<string[] | null>(null);

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[http-equiv="Content-Security-Policy"]');
    setCsp(meta ? meta.content.split(';').map((d) => d.trim()).filter(Boolean) : []);
  }, []);

  return (
    <section id="blindage" className="r-section" aria-labelledby="blindage-titre">
      <div className="r-head">
        <h2 id="blindage-titre" className="display">{t.titre}</h2>
        <p>{t.sous}</p>
      </div>
      <p className="r-replay__intro">{t.intro}</p>
      <div className="r-blindage">
        <ol className="r-blindage__mesures">
          {t.mesures.map(([titre, detail]) => (
            <li key={titre}>
              <strong>{titre}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
        <div className="r-blindage__csp">
          <p>{t.csp}</p>
          {csp && csp.length > 0 ? (
            <pre>{csp.join(';\n')}</pre>
          ) : (
            <p className="r-note">{t.cspAbsente}</p>
          )}
          <div className="r-cta" style={{ marginTop: 20 }}>
            <a className="r-btn" href={`${DEPOT}/blob/main/.github/workflows/ci.yml`} target="_blank" rel="noopener noreferrer">{t.liens.ci}</a>
            <a className="r-btn" href={assetUrl('.well-known/security.txt')} target="_blank" rel="noopener noreferrer">{t.liens.securite}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
