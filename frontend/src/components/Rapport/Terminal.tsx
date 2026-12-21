import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { EMAIL, GITHUB, LINKEDIN } from './contact';
import { FLAGS, soumettreFlag, chargerTableau } from '../../data/api';
import { statut } from '../../data/http';
import { traduire } from '../../utils/textes';
import type { Langue, Projet, RapportTechnique } from '../../types';

type TypeLigne = 'sortie' | 'commande' | 'erreur' | 'succes';
interface Ligne {
  type: TypeLigne;
  texte: string;
}

interface ProprietesTerminal {
  projets: Projet[];
  rapports: RapportTechnique[];
  language: Langue;
  onFlag?: () => void;
}

const COMMANDES = ['help', 'whoami', 'ls', 'cat', 'open', 'rapports', 'read', 'replay', 'labo', 'now', 'stage', 'distinctions', 'contact', 'github', 'linkedin', 'agent', 'submit', 'flags', 'agents', 'clear'];
const PSEUDO_VALIDE = /^[A-Za-z0-9_-]{3,20}$/;

const AIDE = {
  fr: [
    'Enquête',
    '  whoami              qui est le sujet',
    '  ls                  lister les dossiers',
    '  cat <dossier>       lire un dossier         open <dossier>  ouvrir sa fiche',
    '  rapports            lister les rapports     read <rapport>  ouvrir un rapport',
    '  replay              rejouer une vraie attaque détectée par Wazuh',
    '  labo                salle d’entraînement : attaque une page, ma règle te détecte',
    '  now                 ce sur quoi je travaille en ce moment',
    '  stage | distinctions | contact | github | linkedin',
    'Mini-CTF (4 flags cachés sur le site)',
    '  agent <pseudo>      choisir ton nom d’agent',
    '  submit <flag>       valider un flag',
    '  flags               indices et flags trouvés',
    '  agents              tableau des agents',
    '  clear               effacer l’écran       [Tab] compléter   [↑ ↓] historique',
  ],
  en: [
    'Investigation',
    '  whoami              who the subject is',
    '  ls                  list case files',
    '  cat <case>          read a case file        open <case>     open its record',
    '  rapports            list reports            read <report>   open a report',
    '  replay              replay a real attack detected by Wazuh',
    '  labo                training room: attack a page, my rule detects you',
    '  now                 what I am working on right now',
    '  stage | distinctions | contact | github | linkedin',
    'Mini-CTF (4 flags hidden on the site)',
    '  agent <name>        choose your agent name',
    '  submit <flag>       submit a flag',
    '  flags               hints and captured flags',
    '  agents              agents leaderboard',
    '  clear               clear the screen      [Tab] complete    [↑ ↓] history',
  ],
};

const MSG = {
  fr: {
    accueil: 'Session ouverte. Tape « help » pour la liste des commandes.',
    whoami: ['Benoît Maillot — étudiant Epitech La Réunion, Bachelor 2e année.', 'Je construis, je surveille, j’attaque, je défends.'],
    stage: ['Recherche un stage du 5 avril au 31 juillet 2027.', 'Domaines : cybersécurité (blue/red team) ou développement.'],
    distinctions: ['1er de La Réunion de ma promo — Exegol (CTF offensif Epitech).', 'Détails : section Distinctions et rapport « bilan-exegol ».'],
    introuvable: (c: string) => `commande introuvable : ${c}. Tape « help ».`,
    inconnu: (d: string) => `introuvable : ${d}.`,
    usage: (c: string) => `usage : ${c}`,
    ouverture: (d: string) => `ouverture de ${d}…`,
    sudo: 'Tentative d’élévation de privilèges consignée au rapport. Bien essayé.',
    flagFichier: 'Permission refusée. Les flags ne sont pas rangés dans un fichier. Tape « flags » pour les indices.',
    rm: 'Opération refusée : ce rapport est en lecture seule.',
    contact: 'E-mail : ',
    nouvelOnglet: 'ouverture dans un nouvel onglet…',
    label: 'Commande du terminal',
    pseudoOk: (p: string) => `Agent enregistré : ${p}. Tes flags seront inscrits à ton nom.`,
    pseudoKo: 'Nom d’agent invalide : 3 à 20 caractères, lettres, chiffres, - ou _.',
    pseudoRequis: 'Choisis d’abord ton nom d’agent : agent <pseudo>',
    verif: 'Vérification…',
    flagOk: (f: string, n?: number, sur?: number) => `Flag validé : « ${f} ».${n ? ` Score : ${n}/${sur}.` : ''}`,
    flagDeja: (f: string) => `Flag « ${f} » déjà validé pour cet agent.`,
    flagKo: 'Flag invalide. Continue de chercher.',
    horsLigne: '(serveur injoignable : vérifié localement, pas encore inscrit au tableau)',
    tropVite: 'Trop de tentatives. Patiente quelques minutes.',
    tableauVide: 'Aucun agent pour l’instant. Sois le premier.',
    tableauKo: 'Tableau indisponible pour le moment.',
    trouve: 'trouvé', aTrouver: 'à trouver',
  },
  en: {
    accueil: 'Session opened. Type “help” for the list of commands.',
    whoami: ['Benoît Maillot — Epitech student in Réunion Island, Bachelor year 2.', 'I build, monitor, attack and defend.'],
    stage: ['Looking for an internship from April 5 to July 31, 2027.', 'Fields: cybersecurity (blue/red team) or development.'],
    distinctions: ['1st in Réunion Island in my class — Exegol (Epitech offensive CTF).', 'Details: Distinctions section and the “bilan-exegol” report.'],
    introuvable: (c: string) => `command not found: ${c}. Type “help”.`,
    inconnu: (d: string) => `not found: ${d}.`,
    usage: (c: string) => `usage: ${c}`,
    ouverture: (d: string) => `opening ${d}…`,
    sudo: 'Privilege escalation attempt logged in the report. Nice try.',
    flagFichier: 'Permission denied. Flags are not stored in a file. Type “flags” for hints.',
    rm: 'Operation denied: this report is read-only.',
    contact: 'Email: ',
    nouvelOnglet: 'opening in a new tab…',
    label: 'Terminal command',
    pseudoOk: (p: string) => `Agent registered: ${p}. Your flags will be recorded under this name.`,
    pseudoKo: 'Invalid agent name: 3 to 20 characters, letters, digits, - or _.',
    pseudoRequis: 'Choose your agent name first: agent <name>',
    verif: 'Checking…',
    flagOk: (f: string, n?: number, sur?: number) => `Flag accepted: “${f}”.${n ? ` Score: ${n}/${sur}.` : ''}`,
    flagDeja: (f: string) => `Flag “${f}” already captured by this agent.`,
    flagKo: 'Invalid flag. Keep looking.',
    horsLigne: '(server unreachable: checked locally, not yet on the leaderboard)',
    tropVite: 'Too many attempts. Wait a few minutes.',
    tableauVide: 'No agents yet. Be the first.',
    tableauKo: 'Leaderboard unavailable right now.',
    trouve: 'captured', aTrouver: 'to find',
  },
};

function lire<T>(cle: string, defaut: T): T {
  try {
    return (JSON.parse(localStorage.getItem(cle) ?? 'null') as T | null) ?? defaut;
  } catch {
    return defaut;
  }
}

function ecrire(cle: string, valeur: unknown): void {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch {
    /* stockage indisponible (navigation privée) : on continue sans mémoriser */
  }
}

export default function Terminal({ projets, rapports, language, onFlag }: ProprietesTerminal) {
  const m = MSG[language];
  const navigate = useNavigate();
  const [lignes, setLignes] = useState<Ligne[]>([{ type: 'sortie', texte: m.accueil }]);
  const [saisie, setSaisie] = useState('');
  const [historique, setHistorique] = useState<string[]>([]);
  const [position, setPosition] = useState(-1);
  const [pseudo, setPseudo] = useState(() => lire<string>('ctf-pseudo', ''));
  const [trouves, setTrouves] = useState(() => lire<string[]>('ctf-trouves', []));
  const champ = useRef<HTMLInputElement>(null);
  const ecran = useRef<HTMLDivElement>(null);
  // Démonstration : à la première apparition, la console tape seule deux commandes.
  const visiteurActif = useRef(false);
  const executerRef = useRef<(commande: string) => void>(() => {});

  useEffect(() => {
    if (ecran.current) ecran.current.scrollTop = ecran.current.scrollHeight;
  }, [lignes]);

  useEffect(() => {
    executerRef.current = executer;
  });

  // Changement de langue : le message d'accueil suit, tant que la session n'a pas commencé.
  useEffect(() => {
    setLignes((l) => (l.length === 1 && l[0]?.type === 'sortie' ? [{ type: 'sortie', texte: m.accueil }] : l));
  }, [m.accueil]);

  useEffect(() => {
    const zone = ecran.current;
    if (!zone || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const minuteurs: number[] = [];
    const taper = (commandes: string[], delai: number) => {
      let t = delai;
      for (const commande of commandes) {
        for (let i = 1; i <= commande.length; i += 1) {
          t += 90;
          minuteurs.push(window.setTimeout(() => !visiteurActif.current && setSaisie(commande.slice(0, i)), t));
        }
        t += 450;
        minuteurs.push(window.setTimeout(() => {
          if (visiteurActif.current) return;
          executerRef.current(commande);
          setSaisie('');
        }, t));
        t += 900;
      }
    };
    const observateur = new IntersectionObserver(([entree]) => {
      if (!entree?.isIntersecting) return;
      observateur.disconnect();
      taper(['whoami', 'ls'], 400);
    }, { threshold: 0.6 });
    observateur.observe(zone);
    return () => {
      observateur.disconnect();
      minuteurs.forEach(clearTimeout);
    };
  }, []);

  const afficher = (nouvelles: Ligne[]) => setLignes((l) => [...l, ...nouvelles].slice(-200));
  const dire = (texte: string, type: TypeLigne = 'sortie') => afficher([{ type, texte }]);
  const titre = (o: Projet | RapportTechnique) => traduire<{ title: string }>(o, language).title;
  const projet = (id: string) => projets.find((p) => p.id === id);
  const rapport = (id: string) => rapports.find((p) => p.id === id);

  async function valider(flag: string): Promise<void> {
    if (!pseudo) return dire(m.pseudoRequis, 'erreur');
    dire(m.verif);
    try {
      const r = await soumettreFlag(flag, pseudo);
      if (!r.ok || !r.flag) return dire(m.flagKo, 'erreur');
      const nom = r.flag[language];
      const deja = r.nouveau === false;
      if (!trouves.includes(r.flag.id)) {
        const liste = [...trouves, r.flag.id];
        setTrouves(liste);
        ecrire('ctf-trouves', liste);
      }
      dire(deja ? m.flagDeja(nom) : m.flagOk(nom, r.total, r.sur), 'succes');
      if (r.horsLigne) dire(m.horsLigne);
      onFlag?.();
    } catch (err) {
      dire(statut(err) === 429 ? m.tropVite : m.pseudoKo, 'erreur');
    }
  }

  async function tableau(): Promise<void> {
    const t = await chargerTableau();
    if (!t) return dire(m.tableauKo, 'erreur');
    if (!t.agents.length) return dire(m.tableauVide);
    afficher(t.agents.map((a, i): Ligne => ({ type: 'sortie', texte: `${String(i + 1).padStart(2)}. ${a.pseudo.padEnd(20)} ${a.flags}/${t.sur}` })));
  }

  function executer(brut: string): void {
    const commande = brut.trim();
    const [nom = '', ...args] = commande.split(/\s+/);
    const arg = args.join(' ');
    afficher([{ type: 'commande', texte: commande }]);

    switch (nom.toLowerCase()) {
      case '':
        break;
      case 'help':
      case 'aide':
        afficher(AIDE[language].map((texte): Ligne => ({ type: 'sortie', texte })));
        break;
      case 'whoami':
        afficher(m.whoami.map((texte): Ligne => ({ type: 'sortie', texte })));
        break;
      case 'ls':
        dire(projets.map((p) => p.id).join('   '));
        break;
      case 'rapports':
        afficher(rapports.map((r): Ligne => ({ type: 'sortie', texte: `${r.id.padEnd(26)} ${titre(r)}` })));
        break;
      case 'cat':
        if (!arg) dire(m.usage('cat <dossier>'), 'erreur');
        else if (/flag/i.test(arg)) dire(m.flagFichier, 'erreur');
        else if (!projet(arg)) dire(m.inconnu(arg), 'erreur');
        else {
          const p = projet(arg)!;
          const t = traduire(p, language);
          afficher([
            { type: 'sortie', texte: `== ${t.title.toUpperCase()} ==` },
            { type: 'sortie', texte: t.description },
            { type: 'sortie', texte: `stack : ${(p.tags || []).join(', ')}` },
          ]);
        }
        break;
      case 'open':
      case 'read': {
        const cible = nom === 'open' ? projet(arg) : rapport(arg);
        if (!arg) dire(m.usage(`${nom} <id>`), 'erreur');
        else if (!cible) dire(m.inconnu(arg), 'erreur');
        else {
          dire(m.ouverture(arg));
          setTimeout(() => navigate(nom === 'open' ? `/project/${arg}` : `/rapport/${arg}`, { viewTransition: true }), 300);
        }
        break;
      }
      case 'now':
        dire(m.ouverture('now'));
        setTimeout(() => navigate('/maintenant', { viewTransition: true }), 300);
        break;
      case 'labo':
        dire(m.ouverture('labo'));
        setTimeout(() => navigate('/entrainement', { viewTransition: true }), 300);
        break;
      case 'replay':
        dire(m.ouverture('replay'));
        document.getElementById('replay')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'stage':
        afficher(m.stage.map((texte): Ligne => ({ type: 'sortie', texte })));
        break;
      case 'distinctions':
        afficher(m.distinctions.map((texte): Ligne => ({ type: 'sortie', texte })));
        break;
      case 'contact':
        dire(m.contact + EMAIL);
        break;
      case 'github':
      case 'linkedin':
        dire(m.nouvelOnglet);
        window.open(nom.toLowerCase() === 'github' ? GITHUB : LINKEDIN, '_blank', 'noopener,noreferrer');
        break;
      case 'agent':
        if (!PSEUDO_VALIDE.test(arg)) dire(pseudo && !arg ? `agent : ${pseudo}` : m.pseudoKo, pseudo && !arg ? 'sortie' : 'erreur');
        else {
          setPseudo(arg);
          ecrire('ctf-pseudo', arg);
          dire(m.pseudoOk(arg), 'succes');
        }
        break;
      case 'submit':
        if (!arg) dire(m.usage('submit <flag>'), 'erreur');
        else void valider(arg);
        break;
      case 'flags':
        afficher(FLAGS.map((f) => ({
          type: (trouves.includes(f.id) ? 'succes' : 'sortie') as TypeLigne,
          texte: `[${trouves.includes(f.id) ? 'x' : ' '}] ${(language === 'en' ? f.en : f.fr).padEnd(20)} ${trouves.includes(f.id) ? m.trouve : (language === 'en' ? f.indiceEn : f.indiceFr)}`,
        })));
        break;
      case 'agents':
        void tableau();
        break;
      case 'sudo':
        dire(m.sudo, 'erreur');
        break;
      case 'rm':
        dire(m.rm, 'erreur');
        break;
      case 'clear':
        setLignes([]);
        break;
      default:
        dire(m.introuvable(nom), 'erreur');
    }
  }

  // Autocomplétion : commande, puis identifiant de dossier ou de rapport.
  function completer(): void {
    const [nom = '', ...reste] = saisie.split(' ');
    if (reste.length === 0) {
      const choix = COMMANDES.filter((c) => c.startsWith(nom));
      if (choix.length === 1) setSaisie(`${choix[0]} `);
      else if (choix.length > 1) dire(choix.join('   '));
      return;
    }
    const debut = reste.join(' ');
    const ids = (['read'].includes(nom) ? rapports : ['cat', 'open'].includes(nom) ? projets : []).map((p) => p.id);
    const choix = ids.filter((id) => id.startsWith(debut));
    if (choix.length === 1) setSaisie(`${nom} ${choix[0]}`);
    else if (choix.length > 1) dire(choix.join('   '));
  }

  function auClavier(e: KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') {
      e.preventDefault();
      executer(saisie);
      if (saisie.trim()) setHistorique((h) => [saisie, ...h].slice(0, 50));
      setSaisie('');
      setPosition(-1);
    } else if (e.key === 'Tab' && saisie.trim()) {
      // Tab sur une saisie vide garde son rôle normal : passer à l'élément suivant (accessibilité).
      e.preventDefault();
      completer();
    } else if (e.key === 'ArrowUp' && historique.length) {
      e.preventDefault();
      const p = Math.min(position + 1, historique.length - 1);
      setPosition(p);
      setSaisie(historique[p] ?? '');
    } else if (e.key === 'ArrowDown' && position >= 0) {
      e.preventDefault();
      const p = position - 1;
      setPosition(p);
      setSaisie(p >= 0 ? (historique[p] ?? '') : '');
    }
  }

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className="r-term" onClick={() => champ.current?.focus()}>
      <div className="r-term__barre" aria-hidden="true">
        <span /><span /><span />
        <em>interrogatoire.sh{pseudo ? ` — agent ${pseudo}` : ''}</em>
      </div>
      <div className="r-term__ecran" ref={ecran} role="log" aria-live="polite">
        {lignes.map((l, i) => (
          <p key={i} className={`r-term__ligne r-term__ligne--${l.type}`}>
            {l.type === 'commande' && <span className="r-term__prompt">{pseudo || 'visiteur'}@rapport:~$ </span>}
            {l.texte}
          </p>
        ))}
        <div className="r-term__saisie">
          <span className="r-term__prompt" aria-hidden="true">{pseudo || 'visiteur'}@rapport:~$</span>
          <input
            ref={champ}
            value={saisie}
            onChange={(e) => {
              visiteurActif.current = true;
              setSaisie(e.target.value);
            }}
            onKeyDown={(e) => {
              visiteurActif.current = true;
              auClavier(e);
            }}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            maxLength={200}
            aria-label={m.label}
          />
        </div>
      </div>
    </div>
  );
}
