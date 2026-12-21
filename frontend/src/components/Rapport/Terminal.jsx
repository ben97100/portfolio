import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EMAIL, GITHUB, LINKEDIN } from './contact';
import { FLAGS, soumettreFlag, chargerTableau } from '../../data/api';

const COMMANDES = ['help', 'whoami', 'ls', 'cat', 'open', 'rapports', 'read', 'stage', 'distinctions', 'contact', 'github', 'linkedin', 'agent', 'submit', 'flags', 'agents', 'clear'];
const PSEUDO_VALIDE = /^[A-Za-z0-9_-]{3,20}$/;

const AIDE = {
  fr: [
    'Enquête',
    '  whoami              qui est le sujet',
    '  ls                  lister les dossiers',
    '  cat <dossier>       lire un dossier         open <dossier>  ouvrir sa fiche',
    '  rapports            lister les rapports     read <rapport>  ouvrir un rapport',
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
    introuvable: (c) => `commande introuvable : ${c}. Tape « help ».`,
    inconnu: (d) => `introuvable : ${d}.`,
    usage: (c) => `usage : ${c}`,
    ouverture: (d) => `ouverture de ${d}…`,
    sudo: 'Tentative d’élévation de privilèges consignée au rapport. Bien essayé.',
    flagFichier: 'Permission refusée. Les flags ne sont pas rangés dans un fichier. Tape « flags » pour les indices.',
    rm: 'Opération refusée : ce rapport est en lecture seule.',
    contact: 'E-mail : ',
    nouvelOnglet: 'ouverture dans un nouvel onglet…',
    label: 'Commande du terminal',
    pseudoOk: (p) => `Agent enregistré : ${p}. Tes flags seront inscrits à ton nom.`,
    pseudoKo: 'Nom d’agent invalide : 3 à 20 caractères, lettres, chiffres, - ou _.',
    pseudoRequis: 'Choisis d’abord ton nom d’agent : agent <pseudo>',
    verif: 'Vérification…',
    flagOk: (f, n, sur) => `Flag validé : « ${f} ».${n ? ` Score : ${n}/${sur}.` : ''}`,
    flagDeja: (f) => `Flag « ${f} » déjà validé pour cet agent.`,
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
    introuvable: (c) => `command not found: ${c}. Type “help”.`,
    inconnu: (d) => `not found: ${d}.`,
    usage: (c) => `usage: ${c}`,
    ouverture: (d) => `opening ${d}…`,
    sudo: 'Privilege escalation attempt logged in the report. Nice try.',
    flagFichier: 'Permission denied. Flags are not stored in a file. Type “flags” for hints.',
    rm: 'Operation denied: this report is read-only.',
    contact: 'Email: ',
    nouvelOnglet: 'opening in a new tab…',
    label: 'Terminal command',
    pseudoOk: (p) => `Agent registered: ${p}. Your flags will be recorded under this name.`,
    pseudoKo: 'Invalid agent name: 3 to 20 characters, letters, digits, - or _.',
    pseudoRequis: 'Choose your agent name first: agent <name>',
    verif: 'Checking…',
    flagOk: (f, n, sur) => `Flag accepted: “${f}”.${n ? ` Score: ${n}/${sur}.` : ''}`,
    flagDeja: (f) => `Flag “${f}” already captured by this agent.`,
    flagKo: 'Invalid flag. Keep looking.',
    horsLigne: '(server unreachable: checked locally, not yet on the leaderboard)',
    tropVite: 'Too many attempts. Wait a few minutes.',
    tableauVide: 'No agents yet. Be the first.',
    tableauKo: 'Leaderboard unavailable right now.',
    trouve: 'captured', aTrouver: 'to find',
  },
};

const lire = (cle, defaut) => {
  try {
    return JSON.parse(localStorage.getItem(cle)) ?? defaut;
  } catch {
    return defaut;
  }
};
const ecrire = (cle, valeur) => {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch {
    /* stockage indisponible (navigation privée) : on continue sans mémoriser */
  }
};

export default function Terminal({ projets, rapports, language, onFlag }) {
  const m = MSG[language] || MSG.fr;
  const navigate = useNavigate();
  const [lignes, setLignes] = useState([{ type: 'sortie', texte: m.accueil }]);
  const [saisie, setSaisie] = useState('');
  const [historique, setHistorique] = useState([]);
  const [position, setPosition] = useState(-1);
  const [pseudo, setPseudo] = useState(() => lire('ctf-pseudo', ''));
  const [trouves, setTrouves] = useState(() => lire('ctf-trouves', []));
  const champ = useRef(null);
  const ecran = useRef(null);

  useEffect(() => {
    if (ecran.current) ecran.current.scrollTop = ecran.current.scrollHeight;
  }, [lignes]);

  const afficher = (nouvelles) => setLignes((l) => [...l, ...nouvelles].slice(-200));
  const dire = (texte, type = 'sortie') => afficher([{ type, texte }]);
  const titre = (o) => (o[language] || o.en || o.fr).title;
  const projet = (id) => projets.find((p) => p.id === id);
  const rapport = (id) => rapports.find((p) => p.id === id);

  async function valider(flag) {
    if (!pseudo) return dire(m.pseudoRequis, 'erreur');
    dire(m.verif);
    try {
      const r = await soumettreFlag(flag, pseudo);
      if (!r.ok) return dire(m.flagKo, 'erreur');
      const nom = r.flag[language] || r.flag.fr;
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
      dire(err.status === 429 ? m.tropVite : m.pseudoKo, 'erreur');
    }
    return undefined;
  }

  async function tableau() {
    const t = await chargerTableau();
    if (!t) return dire(m.tableauKo, 'erreur');
    if (!t.agents.length) return dire(m.tableauVide);
    afficher(t.agents.map((a, i) => ({ type: 'sortie', texte: `${String(i + 1).padStart(2)}. ${a.pseudo.padEnd(20)} ${a.flags}/${t.sur}` })));
    return undefined;
  }

  function executer(brut) {
    const commande = brut.trim();
    const [nom = '', ...args] = commande.split(/\s+/);
    const arg = args.join(' ');
    afficher([{ type: 'commande', texte: commande }]);

    switch (nom.toLowerCase()) {
      case '':
        break;
      case 'help':
      case 'aide':
        afficher((AIDE[language] || AIDE.fr).map((texte) => ({ type: 'sortie', texte })));
        break;
      case 'whoami':
        afficher(m.whoami.map((texte) => ({ type: 'sortie', texte })));
        break;
      case 'ls':
        dire(projets.map((p) => p.id).join('   '));
        break;
      case 'rapports':
        afficher(rapports.map((r) => ({ type: 'sortie', texte: `${r.id.padEnd(26)} ${titre(r)}` })));
        break;
      case 'cat':
        if (!arg) dire(m.usage('cat <dossier>'), 'erreur');
        else if (/flag/i.test(arg)) dire(m.flagFichier, 'erreur');
        else if (!projet(arg)) dire(m.inconnu(arg), 'erreur');
        else {
          const p = projet(arg);
          const t = p[language] || p.en || p.fr;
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
      case 'stage':
        afficher(m.stage.map((texte) => ({ type: 'sortie', texte })));
        break;
      case 'distinctions':
        afficher(m.distinctions.map((texte) => ({ type: 'sortie', texte })));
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
        else valider(arg);
        break;
      case 'flags':
        afficher(FLAGS.map((f) => ({
          type: trouves.includes(f.id) ? 'succes' : 'sortie',
          texte: `[${trouves.includes(f.id) ? 'x' : ' '}] ${(language === 'en' ? f.en : f.fr).padEnd(20)} ${trouves.includes(f.id) ? m.trouve : (language === 'en' ? f.indiceEn : f.indiceFr)}`,
        })));
        break;
      case 'agents':
        tableau();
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
  function completer() {
    const [nom, ...reste] = saisie.split(' ');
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

  function auClavier(e) {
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
      setSaisie(historique[p]);
    } else if (e.key === 'ArrowDown' && position >= 0) {
      e.preventDefault();
      const p = position - 1;
      setPosition(p);
      setSaisie(p >= 0 ? historique[p] : '');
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
            onChange={(e) => setSaisie(e.target.value)}
            onKeyDown={auClavier}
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
