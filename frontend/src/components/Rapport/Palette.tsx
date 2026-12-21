import { useContext, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LanguageContext } from '../../context/LanguageContext';
import { projetsDeSecours } from '../../data/projets';
import { rapportsDeSecours } from '../../data/api';
import { appliquerTheme, themeActuel } from '../../utils/theme';
import { assetUrl } from '../../utils/asset';
import { traduire } from '../../utils/textes';
import type { TexteProjet, TexteRapport } from '../../types';
import { EMAIL, GITHUB, LINKEDIN } from './contact';

interface Action {
  id: string;
  groupe: string;
  libelle: string;
  executer: () => void;
}

const TEXTES = {
  fr: {
    titre: 'Palette de commandes',
    recherche: 'Tape une commande, un dossier ou un rapport…',
    aucun: 'Aucun résultat.',
    aide: '↑ ↓ pour choisir · Entrée pour ouvrir · Échap pour fermer',
    groupes: { aller: 'Aller à', dossier: 'Dossiers', rapport: 'Rapports', action: 'Actions' },
    sections: { sujet: 'Accueil', dossiers: 'Dossiers', replay: 'Replay d’attaque', rapports: 'Rapports', arsenal: 'Arsenal', parcours: 'Parcours', systeme: 'État du système', blindage: 'Blindage du site', console: 'Console', contact: 'Contact' },
    labo: 'Salle d’entraînement : attaque une page vulnérable',
    maintenant: 'En ce moment : ce sur quoi je travaille',
    nuit: 'Basculer le mode nuit',
    langue: 'Passer en anglais',
    cv: 'Télécharger le CV',
    email: 'Copier mon adresse e-mail',
    copie: 'Adresse copiée',
    github: 'Ouvrir GitHub',
    linkedin: 'Ouvrir LinkedIn',
  },
  en: {
    titre: 'Command palette',
    recherche: 'Type a command, a case file or a report…',
    aucun: 'No results.',
    aide: '↑ ↓ to choose · Enter to open · Esc to close',
    groupes: { aller: 'Go to', dossier: 'Case files', rapport: 'Reports', action: 'Actions' },
    sections: { sujet: 'Home', dossiers: 'Case files', replay: 'Attack replay', rapports: 'Reports', arsenal: 'Arsenal', parcours: 'Timeline', systeme: 'System status', blindage: 'Site hardening', console: 'Console', contact: 'Contact' },
    labo: 'Training room: attack a vulnerable page',
    maintenant: 'Right now: what I am working on',
    nuit: 'Toggle night mode',
    langue: 'Switch to French',
    cv: 'Download my CV',
    email: 'Copy my email address',
    copie: 'Address copied',
    github: 'Open GitHub',
    linkedin: 'Open LinkedIn',
  },
};

// Recherche tolérante : sans accents ni majuscules.
const normaliser = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Palette ouverte par Ctrl+K (⌘K sur Mac) ou l'événement « palette » : tout le site au clavier. */
export default function Palette() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = TEXTES[language];
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [ouverte, setOuverte] = useState(false);
  const [requete, setRequete] = useState('');
  const [position, setPosition] = useState(0);
  const [annonce, setAnnonce] = useState('');
  const dialogue = useRef<HTMLDialogElement>(null);
  const champ = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const auClavier = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOuverte((o) => !o);
      }
    };
    const ouvrir = () => setOuverte(true);
    window.addEventListener('keydown', auClavier);
    window.addEventListener('palette', ouvrir);
    return () => {
      window.removeEventListener('keydown', auClavier);
      window.removeEventListener('palette', ouvrir);
    };
  }, []);

  useEffect(() => {
    const d = dialogue.current;
    if (!d) return;
    if (ouverte && !d.open) {
      setRequete('');
      setPosition(0);
      d.showModal?.();
      champ.current?.focus();
    } else if (!ouverte && d.open) {
      d.close();
    }
  }, [ouverte]);

  const actions = useMemo<Action[]>(() => {
    const allerA = (ancre: string) => () => {
      if (pathname === '/') document.getElementById(ancre)?.scrollIntoView({ behavior: 'smooth' });
      else navigate(`/#${ancre}`);
    };
    return [
      ...(Object.entries(t.sections) as [string, string][]).map(([ancre, libelle]) => ({ id: `aller-${ancre}`, groupe: t.groupes.aller, libelle, executer: allerA(ancre) })),
      ...projetsDeSecours.map((p) => ({ id: `p-${p.id}`, groupe: t.groupes.dossier, libelle: traduire<TexteProjet>(p, language).title, executer: () => navigate(`/project/${p.id}`, { viewTransition: true }) })),
      ...rapportsDeSecours.map((r) => ({ id: `r-${r.id}`, groupe: t.groupes.rapport, libelle: traduire<TexteRapport>(r, language).title, executer: () => navigate(`/rapport/${r.id}`, { viewTransition: true }) })),
      { id: 'labo', groupe: t.groupes.aller, libelle: t.labo, executer: () => navigate('/entrainement', { viewTransition: true }) },
      { id: 'maintenant', groupe: t.groupes.aller, libelle: t.maintenant, executer: () => navigate('/maintenant', { viewTransition: true }) },
      { id: 'nuit', groupe: t.groupes.action, libelle: t.nuit, executer: () => appliquerTheme(themeActuel() === 'nuit' ? 'jour' : 'nuit') },
      { id: 'langue', groupe: t.groupes.action, libelle: t.langue, executer: () => setLanguage(language === 'en' ? 'fr' : 'en') },
      { id: 'cv', groupe: t.groupes.action, libelle: t.cv, executer: () => window.open(assetUrl('cv.pdf'), '_blank', 'noopener') },
      { id: 'email', groupe: t.groupes.action, libelle: t.email, executer: () => void navigator.clipboard?.writeText(EMAIL).then(() => setAnnonce(t.copie)) },
      { id: 'github', groupe: t.groupes.action, libelle: t.github, executer: () => window.open(GITHUB, '_blank', 'noopener,noreferrer') },
      { id: 'linkedin', groupe: t.groupes.action, libelle: t.linkedin, executer: () => window.open(LINKEDIN, '_blank', 'noopener,noreferrer') },
    ];
  }, [t, language, navigate, pathname, setLanguage]);

  const resultats = useMemo(() => {
    const q = normaliser(requete.trim());
    return q ? actions.filter((a) => normaliser(`${a.libelle} ${a.groupe}`).includes(q)) : actions;
  }, [actions, requete]);

  const choisir = (a: Action | undefined) => {
    if (!a) return;
    setOuverte(false);
    a.executer();
  };

  function auClavier(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPosition((p) => Math.min(p + 1, resultats.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPosition((p) => Math.max(p - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choisir(resultats[position]);
    }
  }

  useEffect(() => {
    document.getElementById(`palette-${resultats[position]?.id}`)?.scrollIntoView({ block: 'nearest' });
  }, [position, resultats]);

  return (
    <>
      {/* Le clic sur le fond ferme la palette ; au clavier, Échap la ferme nativement (onClose). */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialogue}
        className="r-palette"
        aria-label={t.titre}
        onClose={() => setOuverte(false)}
        onClick={(e) => e.target === dialogue.current && setOuverte(false)}
      >
        <div className="r-palette__boite">
          <input
            ref={champ}
            value={requete}
            onChange={(e) => {
              setRequete(e.target.value);
              setPosition(0);
            }}
            onKeyDown={auClavier}
            placeholder={t.recherche}
            aria-label={t.recherche}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-liste"
            aria-activedescendant={resultats[position] ? `palette-${resultats[position].id}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <ul id="palette-liste" role="listbox" aria-label={t.titre}>
            {resultats.length === 0 && <li className="r-palette__vide">{t.aucun}</li>}
            {resultats.map((a, i) => (
              <li
                key={a.id}
                id={`palette-${a.id}`}
                role="option"
                aria-selected={i === position}
                onMouseEnter={() => setPosition(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choisir(a);
                }}
              >
                <span>{a.libelle}</span>
                <small>{a.groupe}</small>
              </li>
            ))}
          </ul>
          <p className="r-palette__aide">{t.aide}</p>
        </div>
      </dialog>
      <p className="sr-only" role="status">{annonce}</p>
    </>
  );
}
