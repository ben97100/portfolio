import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Langue } from '../../types';

/** Une alerte Wazuh réelle, levée pendant le rejeu de la chaîne d'attaques de Sentinel X. */
interface Alerte {
  /** Secondes écoulées depuis la première alerte. */
  s: number;
  id: string;
  /** Niveau Wazuh (3 = information, 12 = critique). */
  n: number;
  d: string;
  m: string[];
}

const TEXTES = {
  fr: {
    titre: 'Replay',
    sous: 'Une vraie attaque, rejouée',
    intro:
      'Ces 114 alertes ont été levées par mes règles Wazuh pendant un rejeu de la chaîne d’attaques de Sentinel X : brute force, prise de compte, injection SQL, XSS, path traversal, IDOR massif et SSRF. Rien n’est simulé : seuls l’horloge et l’affichage sont rejoués ici.',
    lancer: '▶ Lancer l’attaque',
    pause: '❚❚ Pause',
    reprendre: '▶ Reprendre',
    rejouer: '↺ Rejouer',
    vitesse: 'Vitesse',
    alertes: 'Alertes',
    critiques: 'Critiques (niveau ≥ 10)',
    techniques: 'Techniques MITRE ATT&CK',
    attente: 'En attente… lance l’attaque pour voir les alertes arriver.',
    journal: 'Journal des alertes Wazuh',
    matrice: 'Matrice MITRE ATT&CK : chaque case s’allume quand une alerte la touche',
    fois: (n: number) => `${n} alerte${n > 1 ? 's' : ''}`,
    source: 'Données : alertes exportées de Wazuh 4.14 (rejeu local, adresses du labo 172.30.0.0/24).',
    labo: 'À ton tour : attaque une page vulnérable, ma règle te détecte',
  },
  en: {
    titre: 'Replay',
    sous: 'A real attack, replayed',
    intro:
      'These 114 alerts were raised by my Wazuh rules during a replay of the Sentinel X attack chain: brute force, account takeover, SQL injection, XSS, path traversal, mass IDOR and SSRF. Nothing is simulated: only the clock and the display are replayed here.',
    lancer: '▶ Launch the attack',
    pause: '❚❚ Pause',
    reprendre: '▶ Resume',
    rejouer: '↺ Replay',
    vitesse: 'Speed',
    alertes: 'Alerts',
    critiques: 'Critical (level ≥ 10)',
    techniques: 'MITRE ATT&CK techniques',
    attente: 'Waiting… launch the attack to watch the alerts come in.',
    journal: 'Wazuh alert log',
    matrice: 'MITRE ATT&CK matrix: each cell lights up when an alert hits it',
    fois: (n: number) => `${n} alert${n > 1 ? 's' : ''}`,
    source: 'Data: alerts exported from Wazuh 4.14 (local replay, lab addresses 172.30.0.0/24).',
    labo: 'Your turn: attack a vulnerable page, my rule detects you',
  },
};

const VITESSES = [5, 10, 30];

/**
 * Matrice MITRE ATT&CK réduite aux techniques que mes règles Wazuh détectent dans Sentinel X,
 * rangées par tactique (noms officiels en anglais). T1078 relève de plusieurs tactiques :
 * elle est classée ici en accès initial, son usage dans la chaîne d'attaques.
 */
const MATRICE: { tactique: Record<Langue, string>; techniques: [string, string][] }[] = [
  { tactique: { fr: 'Reconnaissance', en: 'Reconnaissance' }, techniques: [['T1595', 'Active Scanning'], ['T1595.003', 'Wordlist Scanning']] },
  { tactique: { fr: 'Accès initial', en: 'Initial Access' }, techniques: [['T1190', 'Exploit Public-Facing Application'], ['T1078', 'Valid Accounts']] },
  { tactique: { fr: 'Exécution', en: 'Execution' }, techniques: [['T1059.007', 'JavaScript']] },
  { tactique: { fr: 'Élévation de privilèges', en: 'Privilege Escalation' }, techniques: [['T1068', 'Exploitation for Privilege Escalation']] },
  { tactique: { fr: 'Accès aux identifiants', en: 'Credential Access' }, techniques: [['T1110', 'Brute Force'], ['T1110.001', 'Password Guessing']] },
  { tactique: { fr: 'Découverte', en: 'Discovery' }, techniques: [['T1083', 'File and Directory Discovery']] },
  { tactique: { fr: 'Collecte', en: 'Collection' }, techniques: [['T1213', 'Data from Information Repositories'], ['T1005', 'Data from Local System']] },
];

const horloge = (s: number) => `+${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const gravite = (n: number) => (n >= 10 ? 'critique' : n >= 7 ? 'haute' : 'info');

export default function Replay({ language }: { language: Langue }) {
  const t = TEXTES[language];
  const [alertes, setAlertes] = useState<Alerte[]>([]);
  const [temps, setTemps] = useState(0);
  const [enCours, setEnCours] = useState(false);
  const [vitesse, setVitesse] = useState(10);
  const journal = useRef<HTMLOListElement>(null);

  // Les données (14 ko) ne sont chargées que si la section est affichée.
  useEffect(() => {
    let actif = true;
    void import('../../data/replay-sentinelx.json').then((m) => actif && setAlertes(m.default as Alerte[]));
    return () => {
      actif = false;
    };
  }, []);

  const duree = alertes.length ? alertes[alertes.length - 1]!.s : 0;

  useEffect(() => {
    if (!enCours) return undefined;
    let precedent = performance.now();
    let image = requestAnimationFrame(function avancer(maintenant) {
      const ecoule = ((maintenant - precedent) / 1000) * vitesse;
      precedent = maintenant;
      setTemps((x) => Math.min(x + ecoule, duree));
      image = requestAnimationFrame(avancer);
    });
    return () => cancelAnimationFrame(image);
  }, [enCours, vitesse, duree]);

  useEffect(() => {
    if (enCours && temps >= duree && duree > 0) setEnCours(false);
  }, [temps, duree, enCours]);

  const visibles = useMemo(() => alertes.filter((a) => a.s <= temps), [alertes, temps]);
  const critiques = visibles.filter((a) => a.n >= 10).length;
  const techniques = useMemo(() => [...new Set(visibles.flatMap((a) => a.m))].sort(), [visibles]);
  const parTechnique = useMemo(() => {
    const compte = new Map<string, number>();
    for (const a of visibles) for (const m of a.m) compte.set(m, (compte.get(m) ?? 0) + 1);
    return compte;
  }, [visibles]);

  useEffect(() => {
    if (journal.current) journal.current.scrollTop = journal.current.scrollHeight;
  }, [visibles.length]);

  const fini = duree > 0 && temps >= duree;
  function basculer() {
    if (fini) {
      setTemps(0);
      setEnCours(true);
    } else {
      setEnCours((e) => !e);
    }
  }

  return (
    <section id="replay" className="r-section" aria-labelledby="replay-titre">
      <div className="r-head">
        <h2 id="replay-titre" className="display">{t.titre}</h2>
        <p>{t.sous}</p>
      </div>
      <p className="r-replay__intro">{t.intro}</p>
      <div className="r-replay">
        <div className="r-replay__barre">
          <button type="button" className="r-btn r-btn--plein" onClick={basculer} disabled={!alertes.length}>
            {fini ? t.rejouer : enCours ? t.pause : temps > 0 ? t.reprendre : t.lancer}
          </button>
          <div className="r-replay__vitesse" role="group" aria-label={t.vitesse}>
            {VITESSES.map((v) => (
              <button key={v} type="button" aria-pressed={vitesse === v} onClick={() => setVitesse(v)}>×{v}</button>
            ))}
          </div>
          <span className="r-replay__horloge" aria-hidden="true">{horloge(temps)} / {horloge(duree)}</span>
        </div>
        <div className="r-replay__progression" aria-hidden="true">
          <span style={{ width: duree ? `${(temps / duree) * 100}%` : 0 }} />
        </div>
        <div className="r-replay__corps">
          <dl className="r-replay__compteurs">
            <div><dt>{t.alertes}</dt><dd className="display">{visibles.length}</dd></div>
            <div className={critiques ? 'r-replay__critique' : undefined}><dt>{t.critiques}</dt><dd className="display">{critiques}</dd></div>
            <div>
              <dt>{t.techniques}</dt>
              <dd className="r-replay__techniques">{techniques.length ? techniques.map((m) => <span key={m}>{m}</span>) : '—'}</dd>
            </div>
          </dl>
          <ol ref={journal} className="r-replay__journal" aria-label={t.journal}>
            {!visibles.length && <li className="r-replay__vide">{t.attente}</li>}
            {visibles.map((a, i) => (
              <li key={i} className={`r-replay__alerte r-replay__alerte--${gravite(a.n)}`}>
                <time>{horloge(a.s)}</time>
                <b>{a.n}</b>
                <span>{a.d}</span>
                <code>{a.id}</code>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="r-mitre">
        <h3>{t.matrice.toUpperCase()}</h3>
        <div className="r-mitre__grille">
          {MATRICE.map((col) => (
            <div key={col.tactique.en} className="r-mitre__colonne">
              <h4>{col.tactique[language]}</h4>
              <ul>
                {col.techniques.map(([id, nom]) => {
                  const n = parTechnique.get(id) ?? 0;
                  // Intensité de 0 à 1 : la case la plus touchée (42 alertes) est la plus rouge.
                  const intensite = Math.min(n / 20, 1);
                  return (
                    <li
                      key={id}
                      className={n ? 'r-mitre__case r-mitre__case--touchee' : 'r-mitre__case'}
                      style={n ? { ['--intensite' as string]: String(0.25 + intensite * 0.75) } : undefined}
                    >
                      <code>{id}</code>
                      <span>{nom}</span>
                      <small>{n ? t.fois(n) : '—'}</small>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Résumé accessible : annoncé une seule fois à la fin, pas à chaque alerte. */}
      <p className="sr-only" role="status">{fini ? `${visibles.length} ${t.alertes}, ${critiques} ${t.critiques}.` : ''}</p>
      <p className="r-note">{t.source}</p>
      <Link className="r-btn r-btn--plein" to="/entrainement" viewTransition>{t.labo} →</Link>
    </section>
  );
}
