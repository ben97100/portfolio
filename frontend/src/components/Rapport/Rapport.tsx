import { Fragment, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../context/LanguageContext';
import { assetUrl, captureReduite } from '../../utils/asset';
import { traduire } from '../../utils/textes';
import type { Langue, Projet, TexteProjet } from '../../types';
import { chargerProjets, projetsDeSecours } from '../../data/projets';
import { chargerRapports, rapportsDeSecours } from '../../data/api';
import { EMAIL, GITHUB, LINKEDIN, FLAG, CV_DISPONIBLE } from './contact';
import FadeIn from '../Animations/FadeIn';
import Terminal from './Terminal';
import Distinctions from './Distinctions';
import Rapports from './Rapports';
import Systeme from './Systeme';
import Transmission from './Transmission';
import Haut from './Haut';
import Replay from './Replay';
import Blindage from './Blindage';
import BoutonTheme from './BoutonTheme';
import Avatar from '../Avatar/Avatar';
import './Rapport.css';

// Filtres des dossiers : chaque filtre regroupe un ou plusieurs types (champ « kind » du projet).
type CleFiltre = 'tous' | 'defense' | 'attaque' | 'ia' | 'dev';

const FILTRES: { cle: CleFiltre; kinds: string[] | null }[] = [
  { cle: 'tous', kinds: null },
  { cle: 'defense', kinds: ['detection'] },
  { cle: 'attaque', kinds: ['attack'] },
  { cle: 'ia', kinds: ['ai-security', 'ai'] },
  { cle: 'dev', kinds: ['web', 'data'] },
];

// Projets d'école plus anciens ou plus courts : rangés dans « Autres projets » pour laisser
// la place aux dossiers les plus solides.
const ARCHIVES = new Set(['level-up-rpg', 'portfolio-react', 'tardis', 'nextbuy', 'yowl', 'todo-app', 'owasp-challenge']);

const OUTILS = ['ACCESS GRANTED', 'WAZUH', 'GRAFANA', 'PROMETHEUS', 'OLLAMA', 'N8N', 'REACT', 'FASTAPI', 'DOCKER', 'JAVA', 'PYTHON'];

const TEXTES = {
  fr: {
    bar: ["RAPPORT D'INTRUSION · DOSSIER N° BM-2026", 'CLASSIFICATION :', 'PUBLIC', 'ÉMIS À SAINT-ANDRÉ, LA RÉUNION'],
    nav: { dossiers: 'Dossiers', replay: 'Replay', rapports: 'Rapports', arsenal: 'Arsenal', parcours: 'Parcours', console: 'Console', contact: 'Contact' },
    menu: 'Menu',
    palette: 'Ouvrir la palette de commandes',
    langue: 'Langue',
    evitement: 'Aller au contenu',
    filtres: { tous: 'Tous', defense: 'Défense', attaque: 'Attaque', ia: 'IA', dev: 'Dev' },
    filtrerPar: 'Filtrer les dossiers',
    consoleTitre: 'Console',
    consoleSous: 'Interroge le sujet directement',
    kicker: 'Sujet identifié — étudiant Epitech, Bachelor 2e année',
    lead: ['Je construis des applications, je les surveille, puis je les attaque pour mieux les défendre. Dernière activité suspecte : ', 'un agent LLM', ' durci contre 5 familles d’injection de prompt.'],
    redactLabel: 'Passe la souris ou le focus pour lire le passage caviardé',
    ctaDossiers: 'Ouvrir les dossiers →',
    ctaCv: 'Télécharger le CV',
    fiche: 'Fiche signalétique',
    champs: [
      ['Rôle', 'Dev & cybersécurité'],
      ['École', 'Epitech · Bachelor, 2e année'],
      ['Défense', 'Wazuh, Grafana, Prometheus'],
      ['Attaque', 'OWASP, injection de prompt'],
      ['Dev', 'React, FastAPI, Java, Docker'],
      ['Mention', '1er de La Réunion · Exegol'],
    ],
    statut: 'Statut',
    stage: 'En recherche de stage',
    periode: 'du 5 avril au 31 juillet 2027',
    tampon: ['Accès autorisé', 'Vérifié · 2026'],
    dossiersTitre: 'Dossiers',
    dossiersSous: (n: number) => `${n} affaires au dossier`,
    types: { detection: 'Détection', attack: 'Attaque', 'ai-security': 'IA · Sécurité', ai: 'IA · Automatisation', web: 'Dev · Web', data: 'Dev · Data' } as Record<string, string>,
    stack: 'Stack',
    equipe: 'Équipe',
    solo: 'Solo',
    personnes: (n: number) => `${n} personnes`,
    ouvrir: 'Ouvrir le dossier',
    archives: (n: number) => `Autres projets (${n})`,
    archivesNote: 'Projets d’école plus anciens ou plus courts.',
    resume: {
      titre: 'En 30 secondes',
      sous: 'Pour les recruteurs',
      blocs: [
        ['Je cherche', 'Un stage de 4 mois, du 5 avril au 31 juillet 2027. En cybersécurité, côté défense ou attaque, ou en développement.'],
        ['Ce que je sais faire', 'Écrire des règles de détection Wazuh et les tester (49 tests sur 50 passent). Durcir un serveur selon l’ANSSI. Attaquer et défendre un agent LLM. Développer une application complète avec React, FastAPI et Docker.'],
        ['Preuves', 'Un stage en cybersécurité au CHU de La Réunion. 1er de La Réunion de ma promo au CTF Exegol. Des captures et des mesures réelles dans chaque dossier.'],
        ['Langues', 'Français, anglais professionnel (TOEIC 710).'],
      ] as [string, string][],
      ecrire: 'M’écrire',
    },
    arsenalTitre: 'Arsenal',
    arsenalSous: 'Outils saisis lors des interventions',
    arsenal: [
      ['Blue team', ['Wazuh (SIEM)', 'Greenbone (OpenVAS)', 'Prometheus · Grafana', 'Règles de détection', 'Analyse de logs']],
      ['Red team', ['OWASP Top 10', 'Injection de prompt', 'Attaque de watermarks', 'Exegol']],
      ['Dev', ['React · Vite · Tailwind', 'Python · FastAPI', 'Java · POO', 'Docker · CI/CD']],
      ['Data & IA', ['Ollama · LLM locaux', 'n8n', 'pandas · scikit-learn', 'PostgreSQL · MongoDB']],
    ] as [string, string[]][],
    parcoursTitre: 'Parcours',
    parcoursSous: 'Chronologie du sujet',
    voirDossier: 'Ouvrir le dossier du stage',
    parcours: [
      { quand: 'Avril → juillet 2027', actif: true, titre: 'Stage recherché', detail: 'Du 5 avril au 31 juillet 2027 · cybersécurité ou développement' },
      { quand: 'Juin 2027', titre: 'Passage en Bachelor 3e année', detail: 'Epitech La Réunion' },
      { quand: 'Juin → juillet 2026', titre: 'CHU de La Réunion · stage en cybersécurité', detail: 'Plateforme de scan de vulnérabilités Greenbone sur une VM Debian durcie (ANSSI BP-028)', dossier: 'chu-greenbone' },
      { quand: 'Juillet → août 2025', titre: 'Mairie de Saint-André · service administratif', detail: 'Accompagnement des usagers (AAH, retraite) et organisation administrative' },
      { quand: '2024 → aujourd’hui', titre: 'Epitech · Bachelor', detail: 'Cybersécurité, IA, POO, data et développement web' },
      { quand: 'Sept. 2022 → aujourd’hui', titre: 'Développeur web freelance', detail: 'Amélioration de sites d’entreprises : design, backend, performances (Next.js, Docker)' },
      { quand: '2021 → 2024', titre: 'Baccalauréat', detail: 'Lycée Mahatma Gandhi' },
    ],
    finGrand: ['Accès', 'autorisé'],
    fin: 'Fin du rapport',
    maintenant: 'En ce moment',
    contacter: 'Me contacter',
  },
  en: {
    bar: ['INTRUSION REPORT · FILE NO. BM-2026', 'CLASSIFICATION:', 'PUBLIC', 'ISSUED IN SAINT-ANDRÉ, RÉUNION ISLAND'],
    nav: { dossiers: 'Cases', replay: 'Replay', rapports: 'Reports', arsenal: 'Arsenal', parcours: 'Timeline', console: 'Console', contact: 'Contact' },
    menu: 'Menu',
    palette: 'Open the command palette',
    langue: 'Language',
    evitement: 'Skip to content',
    filtres: { tous: 'All', defense: 'Defence', attaque: 'Offence', ia: 'AI', dev: 'Dev' },
    filtrerPar: 'Filter case files',
    consoleTitre: 'Console',
    consoleSous: 'Question the subject directly',
    kicker: 'Subject identified — Epitech student, Bachelor year 2',
    lead: ['I build applications, monitor them, then attack them to defend them better. Last suspicious activity: ', 'an LLM agent', ' hardened against 5 families of prompt injection.'],
    redactLabel: 'Hover or focus to read the redacted passage',
    ctaDossiers: 'Open the case files →',
    ctaCv: 'Download my CV',
    fiche: 'Subject record',
    champs: [
      ['Role', 'Dev & cybersecurity'],
      ['School', 'Epitech · Bachelor, year 2'],
      ['Defence', 'Wazuh, Grafana, Prometheus'],
      ['Offence', 'OWASP, prompt injection'],
      ['Dev', 'React, FastAPI, Java, Docker'],
      ['Honour', '1st in Réunion · Exegol'],
    ],
    statut: 'Status',
    stage: 'Looking for an internship',
    periode: 'April 5 to July 31, 2027',
    tampon: ['Access granted', 'Verified · 2026'],
    dossiersTitre: 'Case files',
    dossiersSous: (n: number) => `${n} cases on file`,
    types: { detection: 'Detection', attack: 'Offence', 'ai-security': 'AI · Security', ai: 'AI · Automation', web: 'Dev · Web', data: 'Dev · Data' } as Record<string, string>,
    stack: 'Stack',
    equipe: 'Team',
    solo: 'Solo',
    personnes: (n: number) => `${n} people`,
    ouvrir: 'Open the file',
    archives: (n: number) => `Other projects (${n})`,
    archivesNote: 'Older or shorter school projects.',
    resume: {
      titre: 'In 30 seconds',
      sous: 'For recruiters',
      blocs: [
        ['I am looking for', 'A 4-month internship, from April 5 to July 31, 2027. In cybersecurity, defence or offence, or in development.'],
        ['What I can do', 'Write Wazuh detection rules and test them (49 of 50 tests pass). Harden a server following ANSSI guidance. Attack and defend an LLM agent. Build a full application with React, FastAPI and Docker.'],
        ['Proof', 'A cybersecurity internship at La Réunion’s university hospital. 1st in Réunion in my class at the Exegol CTF. Real screenshots and measurements in every case file.'],
        ['Languages', 'French, professional English (TOEIC 710).'],
      ] as [string, string][],
      ecrire: 'Email me',
    },
    arsenalTitre: 'Arsenal',
    arsenalSous: 'Tools seized during operations',
    arsenal: [
      ['Blue team', ['Wazuh (SIEM)', 'Greenbone (OpenVAS)', 'Prometheus · Grafana', 'Detection rules', 'Log analysis']],
      ['Red team', ['OWASP Top 10', 'Prompt injection', 'Watermark attacks', 'Exegol']],
      ['Dev', ['React · Vite · Tailwind', 'Python · FastAPI', 'Java · OOP', 'Docker · CI/CD']],
      ['Data & AI', ['Ollama · local LLMs', 'n8n', 'pandas · scikit-learn', 'PostgreSQL · MongoDB']],
    ] as [string, string[]][],
    parcoursTitre: 'Timeline',
    parcoursSous: 'Subject history',
    voirDossier: 'Open the internship case file',
    parcours: [
      { quand: 'April → July 2027', actif: true, titre: 'Internship wanted', detail: 'April 5 to July 31, 2027 · cybersecurity or development' },
      { quand: 'June 2027', titre: 'Moving to Bachelor year 3', detail: 'Epitech Réunion Island' },
      { quand: 'June → July 2026', titre: 'CHU de La Réunion (university hospital) · cybersecurity internship', detail: 'Greenbone vulnerability scanning platform on a hardened Debian VM (ANSSI BP-028)', dossier: 'chu-greenbone' },
      { quand: 'July → August 2025', titre: 'Saint-André town hall · administrative office', detail: 'Helping residents with paperwork (disability, pension) and office organisation' },
      { quand: '2024 → today', titre: 'Epitech · Bachelor', detail: 'Cybersecurity, AI, OOP, data and web development' },
      { quand: 'Sept. 2022 → today', titre: 'Freelance web developer', detail: 'Improving company websites: design, backend, performance (Next.js, Docker)' },
      { quand: '2021 → 2024', titre: 'High school diploma (baccalauréat)', detail: 'Mahatma Gandhi high school' },
    ],
    finGrand: ['Access', 'granted'],
    fin: 'End of report',
    maintenant: 'Right now',
    contacter: 'Contact me',
  },
};

function Ticker() {
  const ligne = OUTILS.map((o) => (
    <Fragment key={o}>{o}<i>✕</i></Fragment>
  ));
  return (
    <div className="r-ticker display r-imprimer-non" aria-hidden="true">
      <div className="r-ticker__piste"><span>{ligne}</span><span>{ligne}</span></div>
    </div>
  );
}

interface ProprietesDossier {
  projet: Projet;
  numero: number;
  t: (typeof TEXTES)[Langue];
  language: Langue;
}

function Dossier({ projet, numero, t, language }: ProprietesDossier) {
  const texte = traduire<TexteProjet>(projet, language);
  const critique = projet.kind === 'detection';
  return (
    <article className={`r-case${critique ? ' r-case--critique' : ''}`}>
      <div className="r-case__top">
        <span>CASE #{String(numero).padStart(2, '0')}</span>
        <b>■ {t.types[projet.kind] || projet.category}</b>
      </div>
      {projet.captures?.[0] && (
        <img
          className="r-case__capture"
          src={captureReduite(projet.captures[0])}
          width={projet.captures[0].largeur}
          height={projet.captures[0].hauteur}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="r-case__body">
        <h3 className="display">{texte.title}</h3>
        <p>{texte.description}</p>
      </div>
      <dl className="r-case__meta">
        <dt>{t.stack}</dt>
        <dd>{(projet.tags || []).join(' · ')}</dd>
        {projet.team ? (
          <>
            <dt>{t.equipe}</dt>
            <dd>{projet.team === 1 ? t.solo : t.personnes(projet.team)}</dd>
          </>
        ) : null}
      </dl>
      <Link className="r-case__open" to={`/project/${projet.id}`} viewTransition>
        <span>{t.ouvrir}<span className="sr-only"> : {texte.title}</span></span>
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export default function Rapport() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = TEXTES[language];
  // Les dossiers s'affichent tout de suite grâce à la copie intégrée, puis l'API les met à jour.
  const [projets, setProjets] = useState(projetsDeSecours);
  const [filtre, setFiltre] = useState<CleFiltre>('tous');
  const [rapports, setRapports] = useState(rapportsDeSecours);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [flagsValides, setFlagsValides] = useState(0);

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'fr';
    // Titre de l'onglet dans la langue choisie (il restait en français en anglais).
    document.title = language === 'en' ? 'Benoît Maillot | Developer & cybersecurity' : 'Benoît Maillot | Développeur & cybersécurité';
  }, [language]);

  useEffect(() => {
    let actif = true;
    void chargerProjets().then((data) => actif && setProjets(data));
    void chargerRapports().then((data) => actif && setRapports(data));
    return () => {
      actif = false;
    };
  }, []);

  // Arrivée depuis une fiche projet (/#dossiers) : on défile jusqu'à la section demandée.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  const kinds = FILTRES.find((f) => f.cle === filtre)?.kinds;
  const visibles = kinds ? projets.filter((p) => kinds.includes(p.kind)) : projets;
  const vedettes = visibles.filter((p) => !ARCHIVES.has(p.id));
  const archives = visibles.filter((p) => ARCHIVES.has(p.id));

  return (
    <div className="rapport">
      <a className="r-evitement" href="#contenu">{t.evitement}</a>
      <div className="r-bar">
        <div className="wrap">
          <span>{t.bar[0]}</span>
          <span>{t.bar[1]} <b>{t.bar[2]}</b></span>
          <span>{t.bar[3]}</span>
        </div>
      </div>

      <header className="r-nav">
        <div className="wrap">
          <a className="r-logo display" href="#sujet">B.Maillot<span>_</span></a>
          <button
            type="button"
            className="r-burger"
            aria-expanded={menuOuvert}
            aria-controls="menu-principal"
            onClick={() => setMenuOuvert((o) => !o)}
          >
            <span aria-hidden="true">{menuOuvert ? '✕' : '≡'}</span> {t.menu}
          </button>
          <nav aria-label="Navigation principale" className={`r-menu${menuOuvert ? ' r-menu--ouvert' : ''}`}>
            <ul id="menu-principal">
              {(['dossiers', 'replay', 'rapports', 'arsenal', 'parcours', 'console', 'contact'] as const).map((cle) => (
                <li key={cle}><a href={`#${cle}`} onClick={() => setMenuOuvert(false)}>{t.nav[cle]}</a></li>
              ))}
            </ul>
          </nav>
          <button type="button" className="r-kbd" onClick={() => window.dispatchEvent(new Event('palette'))} aria-label={t.palette}>
            <kbd>Ctrl K</kbd>
          </button>
          <BoutonTheme language={language} />
          <div className="r-lang" role="group" aria-label={t.langue}>
            <button type="button" aria-pressed={language !== 'en'} onClick={() => setLanguage('fr')}>FR</button>
            <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          </div>
        </div>
      </header>

      <main id="contenu">
        <div className="wrap">
          <section id="sujet" className="r-hero">
            <div>
              <p className="r-kicker">{t.kicker}</p>
              <h1 className="display">Benoît<br />Maillot<em>.</em></h1>
              <p className="r-lead">
                {t.lead[0]}
                {/* Focusable pour que le passage caviardé se révèle aussi au clavier. */}
                {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
                <span className="r-redact" tabIndex={0} title={t.redactLabel}>{t.lead[1]}</span>
                {t.lead[2]}
              </p>
              <div className="r-cta">
                <a className="r-btn r-btn--plein" href="#dossiers">{t.ctaDossiers}</a>
                {CV_DISPONIBLE && <a className="r-btn" href={assetUrl('cv.pdf')} download>{t.ctaCv}</a>}
              </div>
            </div>
            <aside className="r-fiche" aria-labelledby="fiche-titre">
              <h2 id="fiche-titre">{t.fiche.toUpperCase()}</h2>
              <dl>
                {t.champs.map(([cle, valeur]) => (
                  <Fragment key={cle}>
                    <dt>{cle}</dt>
                    <dd>{valeur}</dd>
                  </Fragment>
                ))}
                <dt>{t.statut}</dt>
                <dd><b>● {t.stage}</b><br />{t.periode}</dd>
              </dl>
            </aside>
            <div className="r-stamp display" aria-hidden="true">{t.tampon[0]}<small>{t.tampon[1]}</small></div>
          </section>
        </div>

        <Ticker />

        <div className="wrap">
          <section id="resume" className="r-section r-resume" aria-labelledby="resume-titre">
            <div className="r-head">
              <h2 id="resume-titre" className="display">{t.resume.titre}</h2>
              <p>{t.resume.sous}</p>
            </div>
            <dl className="r-resume__grille">
              {t.resume.blocs.map(([cle, valeur]) => (
                <div key={cle}>
                  <dt>{cle}</dt>
                  <dd>{valeur}</dd>
                </div>
              ))}
            </dl>
            <div className="r-cta">
              <a className="r-btn r-btn--plein" href={`mailto:${EMAIL}`}>{t.resume.ecrire} →</a>
              {CV_DISPONIBLE && <a className="r-btn" href={assetUrl('cv.pdf')} download>{t.ctaCv}</a>}
            </div>
          </section>

          <FadeIn><Distinctions language={language} /></FadeIn>

          <section id="dossiers" className="r-section" aria-labelledby="dossiers-titre">
            <div className="r-head">
              <h2 id="dossiers-titre" className="display">{t.dossiersTitre}</h2>
              <p>{t.dossiersSous(visibles.length)}</p>
            </div>
            <div className="r-filtres" role="group" aria-label={t.filtrerPar}>
              {FILTRES.map((f) => (
                <button key={f.cle} type="button" aria-pressed={filtre === f.cle} onClick={() => setFiltre(f.cle)}>
                  {t.filtres[f.cle]}
                </button>
              ))}
            </div>
            <div className="r-grid">
              {vedettes.map((p) => (
                <Dossier key={p.id} projet={p} numero={projets.length - projets.indexOf(p)} t={t} language={language} />
              ))}
            </div>
            {archives.length > 0 && (
              <details className="r-archives">
                <summary>{t.archives(archives.length)}</summary>
                <p className="r-note">{t.archivesNote}</p>
                <ul>
                  {archives.map((p) => {
                    const texte = traduire<TexteProjet>(p, language);
                    return (
                      <li key={p.id}>
                        <Link to={`/project/${p.id}`} viewTransition>
                          <b>{texte.title}</b>
                          <span>{texte.description}</span>
                          <small>{(p.tags || []).join(' · ')}</small>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            )}
          </section>

          <FadeIn><Replay language={language} /></FadeIn>

          <FadeIn><Rapports rapports={rapports} language={language} /></FadeIn>

          <FadeIn>
          <section id="arsenal" className="r-section" aria-labelledby="arsenal-titre">
            <div className="r-head">
              <h2 id="arsenal-titre" className="display">{t.arsenalTitre}</h2>
              <p>{t.arsenalSous}</p>
            </div>
            <div className="r-arsenal">
              {t.arsenal.map(([titre, items]) => (
                <div key={titre}>
                  <h3><span aria-hidden="true">■ </span>{titre.toUpperCase()}</h3>
                  <ul>{items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
          </FadeIn>

          <FadeIn>
          <section id="parcours" className="r-section" aria-labelledby="parcours-titre">
            <div className="r-head">
              <h2 id="parcours-titre" className="display">{t.parcoursTitre}</h2>
              <p>{t.parcoursSous}</p>
            </div>
            <ol className="r-parcours">
              {t.parcours.map((e) => (
                <li key={e.titre}>
                  <span className={`quand${e.actif ? ' quand--actif' : ''}`}>{e.quand}</span>
                  <span><strong>{e.titre}</strong><span className="detail">{e.detail}</span>{'dossier' in e && e.dossier && <Link className="r-lien" to={`/project/${e.dossier}`} viewTransition>{t.voirDossier} →</Link>}</span>
                </li>
              ))}
            </ol>
          </section>
          </FadeIn>

          <FadeIn><Systeme language={language} rafraichir={flagsValides} /></FadeIn>

          <FadeIn><Blindage language={language} /></FadeIn>

          <section id="console" className="r-section r-imprimer-non" aria-labelledby="console-titre">
            <div className="r-head">
              <h2 id="console-titre" className="display">{t.consoleTitre}</h2>
              <p>{t.consoleSous}</p>
            </div>
            <Terminal projets={projets} rapports={rapports} language={language} onFlag={() => setFlagsValides((n) => n + 1)} />
          </section>

          <div id="contact"><Transmission language={language} /></div>
        </div>
      </main>

      <footer className="r-footer">
        <div className="wrap">
          <p className="r-big display">{t.finGrand[0]}<br />{t.finGrand[1]}<em>.</em></p>
          <div className="r-footer__bas">
            <span>
              {t.fin.toUpperCase()} · © {new Date().getFullYear()} BENOÎT MAILLOT
              <br />
              <span className="r-flag">{FLAG}</span>
            </span>
            <span className="r-cta" style={{ marginTop: 0 }}>
              <a className="r-btn r-btn--plein" href={`mailto:${EMAIL}`}>{t.contacter}</a>
              <a className="r-btn" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="r-btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <Link className="r-btn" to="/maintenant" viewTransition>{t.maintenant}</Link>
            </span>
          </div>
        </div>
      </footer>
      <Haut language={language} />
      <Avatar language={language} />
    </div>
  );
}
