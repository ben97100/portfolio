import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EMAIL, GITHUB, LINKEDIN, FLAG } from './contact';

const PROMPT = 'visiteur@rapport:~$';

const AIDE = {
  fr: [
    'Commandes disponibles :',
    '  whoami          qui est le sujet',
    '  ls              lister les dossiers',
    '  cat <dossier>   lire un dossier (ex. cat sentinel-x)',
    '  open <dossier>  ouvrir la fiche complète',
    '  stage           disponibilité pour un stage',
    '  contact         me joindre',
    '  github | linkedin',
    '  submit <flag>   valider un flag trouvé sur le site',
    '  clear           effacer l’écran',
  ],
  en: [
    'Available commands:',
    '  whoami          who the subject is',
    '  ls              list case files',
    '  cat <case>      read a case file (e.g. cat sentinel-x)',
    '  open <case>     open the full record',
    '  stage           internship availability',
    '  contact         get in touch',
    '  github | linkedin',
    '  submit <flag>   submit a flag found on the site',
    '  clear           clear the screen',
  ],
};

const MSG = {
  fr: {
    accueil: 'Session ouverte. Tape « help » pour la liste des commandes.',
    whoami: ['Benoît Maillot — étudiant Epitech La Réunion, Bachelor 2e année.', 'Je construis, je surveille, j’attaque, je défends.'],
    stage: ['Recherche un stage du 5 avril au 31 juillet 2027.', 'Domaines : cybersécurité (blue/red team) ou développement.'],
    introuvable: (c) => `commande introuvable : ${c}. Tape « help ».`,
    dossierInconnu: (d) => `dossier introuvable : ${d}. Tape « ls ».`,
    usage: (c) => `usage : ${c} <dossier>`,
    ouverture: (d) => `ouverture du dossier ${d}…`,
    sudo: 'Tentative d’élévation de privilèges consignée au rapport. Bien essayé.',
    flagFichier: 'Permission refusée. Le flag n’est pas rangé ici. Indice : un rapport se lit jusqu’au bout.',
    flagOk: 'Flag validé. Tu as l’œil : écris-moi, on a sûrement des choses à se dire.',
    flagKo: 'Flag invalide. Continue de chercher.',
    rm: 'Opération refusée : ce rapport est en lecture seule.',
    contact: 'E-mail : ',
    nouvelOnglet: 'ouverture dans un nouvel onglet…',
    label: 'Commande du terminal',
  },
  en: {
    accueil: 'Session opened. Type “help” for the list of commands.',
    whoami: ['Benoît Maillot — Epitech student in Réunion Island, Bachelor year 2.', 'I build, monitor, attack and defend.'],
    stage: ['Looking for an internship from April 5 to July 31, 2027.', 'Fields: cybersecurity (blue/red team) or development.'],
    introuvable: (c) => `command not found: ${c}. Type “help”.`,
    dossierInconnu: (d) => `case not found: ${d}. Type “ls”.`,
    usage: (c) => `usage: ${c} <case>`,
    ouverture: (d) => `opening case ${d}…`,
    sudo: 'Privilege escalation attempt logged in the report. Nice try.',
    flagFichier: 'Permission denied. The flag is not stored here. Hint: a report is read to the very end.',
    flagOk: 'Flag accepted. You have a sharp eye: write to me, we surely have things to talk about.',
    flagKo: 'Invalid flag. Keep looking.',
    rm: 'Operation denied: this report is read-only.',
    contact: 'Email: ',
    nouvelOnglet: 'opening in a new tab…',
    label: 'Terminal command',
  },
};

export default function Terminal({ projets, language }) {
  const m = MSG[language] || MSG.fr;
  const navigate = useNavigate();
  const [lignes, setLignes] = useState([{ type: 'sortie', texte: m.accueil }]);
  const [saisie, setSaisie] = useState('');
  const [historique, setHistorique] = useState([]);
  const [position, setPosition] = useState(-1);
  const champ = useRef(null);
  const ecran = useRef(null);

  useEffect(() => {
    if (ecran.current) ecran.current.scrollTop = ecran.current.scrollHeight;
  }, [lignes]);

  const trouver = (id) => projets.find((p) => p.id === id);

  function executer(brut) {
    const commande = brut.trim();
    const [nom = '', ...args] = commande.split(/\s+/);
    const arg = args.join(' ');
    const sortie = [];
    const dire = (texte, type = 'sortie') => sortie.push({ type, texte });

    switch (nom.toLowerCase()) {
      case '':
        break;
      case 'help':
      case 'aide':
        (AIDE[language] || AIDE.fr).forEach((l) => dire(l));
        break;
      case 'whoami':
        m.whoami.forEach((l) => dire(l));
        break;
      case 'ls':
        dire(projets.map((p) => p.id).join('   '));
        break;
      case 'cat':
        if (!arg) dire(m.usage('cat'), 'erreur');
        else if (arg === 'flag.txt' || arg === 'flag') dire(m.flagFichier, 'erreur');
        else if (!trouver(arg)) dire(m.dossierInconnu(arg), 'erreur');
        else {
          const p = trouver(arg);
          const t = p[language] || p.en || p.fr;
          dire(`== ${t.title.toUpperCase()} ==`);
          dire(t.description);
          dire(`stack : ${(p.tags || []).join(', ')}`);
        }
        break;
      case 'open':
        if (!arg) dire(m.usage('open'), 'erreur');
        else if (!trouver(arg)) dire(m.dossierInconnu(arg), 'erreur');
        else {
          dire(m.ouverture(arg));
          setTimeout(() => navigate(`/project/${arg}`), 300);
        }
        break;
      case 'stage':
        m.stage.forEach((l) => dire(l));
        break;
      case 'contact':
        dire(m.contact + EMAIL);
        break;
      case 'github':
      case 'linkedin':
        dire(m.nouvelOnglet);
        window.open(nom.toLowerCase() === 'github' ? GITHUB : LINKEDIN, '_blank', 'noopener,noreferrer');
        break;
      case 'submit':
        dire(arg === FLAG ? m.flagOk : m.flagKo, arg === FLAG ? 'succes' : 'erreur');
        break;
      case 'sudo':
        dire(m.sudo, 'erreur');
        break;
      case 'rm':
        dire(m.rm, 'erreur');
        break;
      case 'clear':
        setLignes([]);
        return;
      default:
        dire(m.introuvable(nom), 'erreur');
    }
    setLignes((l) => [...l, { type: 'commande', texte: commande }, ...sortie].slice(-200));
  }

  function auClavier(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      executer(saisie);
      if (saisie.trim()) setHistorique((h) => [saisie, ...h].slice(0, 50));
      setSaisie('');
      setPosition(-1);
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
        <em>interrogatoire.sh</em>
      </div>
      <div className="r-term__ecran" ref={ecran} role="log" aria-live="polite">
        {lignes.map((l, i) => (
          <p key={i} className={`r-term__ligne r-term__ligne--${l.type}`}>
            {l.type === 'commande' && <span className="r-term__prompt">{PROMPT} </span>}
            {l.texte}
          </p>
        ))}
        <div className="r-term__saisie">
          <label htmlFor="terminal-saisie" className="r-term__prompt">{PROMPT}</label>
          <input
            id="terminal-saisie"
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
