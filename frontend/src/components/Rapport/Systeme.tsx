import { useEffect, useState } from 'react';
import { attendreReveil, chargerStats, chargerActiviteGithub } from '../../data/api';
import type { EvenementGithub, Langue, Stats } from '../../types';

const TEXTES = {
  fr: {
    titre: 'État du système',
    sous: 'Données en direct de l’API',
    veille: 'Le serveur gratuit se réveille (jusqu’à une minute) : les compteurs s’afficheront tout seuls.',
    compteurs: { visites30j: 'Visites (30 jours)', agents: 'Agents en enquête', flagsTrouves: 'Flags capturés', projets: 'Dossiers', rapports: 'Rapports' },
    activite: 'Activité GitHub récente',
    aucune: 'Pas d’activité publique récente.',
    indispo: 'Activité indisponible tant que le serveur dort.',
    types: { push: 'push', create: 'création', pullrequest: 'pull request', release: 'version' } as Record<string, string>,
    commits: (n: number) => `${n} commit${n > 1 ? 's' : ''}`,
    anonyme: 'Visites comptées sans cookie ni adresse IP.',
    defi: 'Quatre flags sont cachés sur ce site. Personne ne les a encore trouvés : sois le premier.',
    defiLien: 'Ouvrir la console →',
    fois: (n: number, type: string) => `${n} ${type}${n > 1 && !type.endsWith('s') ? 's' : ''}`,
  },
  en: {
    titre: 'System status',
    sous: 'Live data from the API',
    veille: 'The free server is waking up (up to a minute): the counters will appear on their own.',
    compteurs: { visites30j: 'Visits (30 days)', agents: 'Agents investigating', flagsTrouves: 'Flags captured', projets: 'Case files', rapports: 'Reports' },
    activite: 'Recent GitHub activity',
    aucune: 'No recent public activity.',
    indispo: 'Activity unavailable while the server is asleep.',
    types: { push: 'push', create: 'create', pullrequest: 'pull request', release: 'release' } as Record<string, string>,
    commits: (n: number) => `${n} commit${n > 1 ? 's' : ''}`,
    anonyme: 'Visits counted without cookies or IP addresses.',
    defi: 'Four flags are hidden on this site. Nobody has found them yet: be the first.',
    defiLien: 'Open the console →',
    fois: (n: number, type: string) => `${n} ${type}${n > 1 && !type.endsWith('s') ? 's' : ''}`,
  },
};

// Chaque unité, avec sa durée en secondes et la limite au-delà de laquelle on passe à la suivante.
const UNITES: [Intl.RelativeTimeFormatUnit, number, number][] = [
  ['second', 1, 60], ['minute', 60, 3600], ['hour', 3600, 86400], ['day', 86400, 604800],
  ['week', 604800, 2629800], ['month', 2629800, 31557600], ['year', 31557600, Infinity],
];

function depuis(iso: string, language: Langue): string {
  const secondes = (new Date(iso).getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(language, { numeric: 'auto' });
  const [unite, duree] = UNITES.find(([, , limite]) => Math.abs(secondes) < limite) ?? UNITES[UNITES.length - 1]!;
  return rtf.format(Math.round(secondes / duree), unite);
}

interface Groupe {
  type: string;
  depot: string;
  nombre: number;
  commits: number;
  date: string;
}

/** Regroupe les événements qui se suivent sur le même dépôt et du même type (« 9 pull requests »). */
function regrouper(evenements: EvenementGithub[]): Groupe[] {
  const groupes: Groupe[] = [];
  for (const e of evenements) {
    const dernier = groupes[groupes.length - 1];
    if (dernier && dernier.type === e.type && dernier.depot === e.depot) {
      dernier.nombre += 1;
      dernier.commits += e.commits || 0;
      if (e.date > dernier.date) dernier.date = e.date;
    } else {
      groupes.push({ type: e.type, depot: e.depot, nombre: 1, commits: e.commits || 0, date: e.date });
    }
  }
  return groupes.slice(0, 5);
}

export default function Systeme({ language, rafraichir }: { language: Langue; rafraichir: number }) {
  const t = TEXTES[language];
  const [stats, setStats] = useState<Stats | null>(null);
  // null : en cours de chargement · false : serveur injoignable
  const [activite, setActivite] = useState<EvenementGithub[] | false | null>(null);

  useEffect(() => {
    let actif = true;
    const charger = async () => {
      const [s, a] = await Promise.all([chargerStats(), chargerActiviteGithub()]);
      if (!actif) return;
      setStats(s);
      setActivite(a);
      // Serveur endormi : on attend son réveil, puis on recharge une seule fois.
      if ((s === null || a === false) && (await attendreReveil()) && actif) {
        const [s2, a2] = await Promise.all([chargerStats(), chargerActiviteGithub()]);
        if (actif) {
          setStats(s2);
          setActivite(a2);
        }
      }
    };
    void charger();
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
              {(Object.entries(t.compteurs) as [keyof Stats, string][])
                // Un compteur à zéro donne l'air d'un site abandonné : il laisse la place à l'invitation.
                .filter(([cle]) => !(stats.flagsTrouves === 0 && (cle === 'agents' || cle === 'flagsTrouves')))
                .map(([cle, libelle]) => (
                <div key={cle}>
                  <dt>{libelle}</dt>
                  <dd className="display">{new Intl.NumberFormat(language).format(stats[cle] ?? 0)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="r-etat" role="status">{t.veille}</p>
          )}
          {stats?.flagsTrouves === 0 && (
            <p className="r-systeme__defi">{t.defi} <a href="#console">{t.defiLien}</a></p>
          )}
          <p className="r-note">{t.anonyme}</p>
        </div>
        <div className="r-activite">
          <h3>{t.activite.toUpperCase()}</h3>
          {activite === null && <p className="r-note" role="status">…</p>}
          {activite === false && <p className="r-note">{t.indispo}</p>}
          {activite && activite.length === 0 && <p className="r-note">{t.aucune}</p>}
          {activite && activite.length > 0 && (
            <ul>
              {regrouper(activite).map((e) => (
                <li key={`${e.depot}-${e.date}`}>
                  <span className="r-activite__type">{e.nombre > 1 ? t.fois(e.nombre, t.types[e.type] || e.type) : t.types[e.type] || e.type}</span>
                  <a href={`https://github.com/${e.depot}`} target="_blank" rel="noopener noreferrer">{e.depot.split('/')[1]}</a>
                  {e.type === 'push' && !!e.commits && <span className="r-note"> · {t.commits(e.commits)}</span>}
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
