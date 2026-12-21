import React, { useEffect, useState } from 'react';
import { chargerStats, chargerActiviteGithub } from '../../data/api';

const TEXTES = {
  fr: {
    titre: 'État du système',
    sous: 'Données en direct de l’API',
    veille: 'Serveur en veille : les données arrivent dans quelques secondes.',
    compteurs: { visites30j: 'Visites (30 jours)', agents: 'Agents en enquête', flagsTrouves: 'Flags capturés', projets: 'Dossiers', rapports: 'Rapports' },
    activite: 'Activité GitHub récente',
    aucune: 'Pas d’activité publique récente.',
    indispo: 'Activité indisponible tant que le serveur dort.',
    types: { push: 'push', create: 'création', pullrequest: 'pull request', release: 'version' },
    commits: (n) => `${n} commit${n > 1 ? 's' : ''}`,
    anonyme: 'Visites comptées sans cookie ni adresse IP.',
  },
  en: {
    titre: 'System status',
    sous: 'Live data from the API',
    veille: 'Server waking up: data will arrive in a few seconds.',
    compteurs: { visites30j: 'Visits (30 days)', agents: 'Agents investigating', flagsTrouves: 'Flags captured', projets: 'Case files', rapports: 'Reports' },
    activite: 'Recent GitHub activity',
    aucune: 'No recent public activity.',
    indispo: 'Activity unavailable while the server is asleep.',
    types: { push: 'push', create: 'create', pullrequest: 'pull request', release: 'release' },
    commits: (n) => `${n} commit${n > 1 ? 's' : ''}`,
    anonyme: 'Visits counted without cookies or IP addresses.',
  },
};

function depuis(iso, language) {
  const secondes = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(language === 'en' ? 'en' : 'fr', { numeric: 'auto' });
  const pas = [[60, 'second'], [3600, 'minute'], [86400, 'hour'], [604800, 'day'], [2629800, 'week'], [31557600, 'month'], [Infinity, 'year']];
  const diviseurs = { second: 1, minute: 60, hour: 3600, day: 86400, week: 604800, month: 2629800, year: 31557600 };
  const [, unite] = pas.find(([limite]) => Math.abs(secondes) < limite);
  return rtf.format(Math.round(secondes / diviseurs[unite]), unite);
}

export default function Systeme({ language, rafraichir }) {
  const t = TEXTES[language] || TEXTES.fr;
  const [stats, setStats] = useState(null);
  const [activite, setActivite] = useState(null);

  useEffect(() => {
    let actif = true;
    chargerStats().then((s) => actif && setStats(s));
    chargerActiviteGithub().then((a) => actif && setActivite(a));
    return () => {
      actif = false;
    };
  }, [rafraichir]);

  return (
    <section id="systeme" className="r-section" aria-labelledby="systeme-titre">
      <div className="r-head">
        <h2 id="systeme-titre" className="display">{t.titre}</h2>
        <p><span className={`r-voyant${stats ? ' r-voyant--ok' : ''}`} aria-hidden="true" /> {t.sous}</p>
      </div>
      <div className="r-systeme">
        <div>
          {stats ? (
            <dl className="r-compteurs">
              {Object.entries(t.compteurs).map(([cle, libelle]) => (
                <div key={cle}>
                  <dt>{libelle}</dt>
                  <dd className="display">{new Intl.NumberFormat(language === 'en' ? 'en' : 'fr').format(stats[cle] ?? 0)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="r-etat" role="status">{t.veille}</p>
          )}
          <p className="r-note">{t.anonyme}</p>
        </div>
        <div className="r-activite">
          <h3>{t.activite.toUpperCase()}</h3>
          {activite === null && <p className="r-note" role="status">…</p>}
          {activite === false && <p className="r-note">{t.indispo}</p>}
          {activite?.length === 0 && <p className="r-note">{t.aucune}</p>}
          {activite?.length > 0 && (
            <ul>
              {activite.map((e) => (
                <li key={`${e.depot}-${e.date}`}>
                  <span className="r-activite__type">{t.types[e.type] || e.type}</span>
                  <a href={`https://github.com/${e.depot}`} target="_blank" rel="noopener noreferrer">{e.depot.split('/')[1]}</a>
                  {e.type === 'push' && e.commits > 0 && <span className="r-note"> · {t.commits(e.commits)}</span>}
                  <time dateTime={e.date}>{depuis(e.date, language)}</time>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
