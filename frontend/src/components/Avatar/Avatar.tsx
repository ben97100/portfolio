import { useCallback, useEffect, useRef, useState } from 'react';
import type { Langue } from '../../types';
import { assetUrl } from '../../utils/asset';
import type { Avatar as Scene3D } from './scene';
import './Avatar.css';

type Sujet = 'accueil' | 'pourquoi' | 'projet' | 'stage' | 'exegol' | 'contact';

/**
 * Ce que dit l'avatar, sujet par sujet, écrit comme on parle (phrases courtes, à l'oral).
 * Tout vient du contenu déjà publié sur le site.
 */
const REPLIQUES: Record<Langue, Record<Sujet, string[]>> = {
  fr: {
    accueil: [
      'Bonjour, et bienvenue !',
      'Moi, c’est Benoît. Je suis en deuxième année à Epitech, à La Réunion, et je fais surtout de la cybersécurité.',
      'Là, je cherche un stage de quatre mois, d’avril à fin juillet 2027.',
      'Une question ? Cliquez juste en dessous. Sinon, bonne visite !',
    ],
    pourquoi: [
      'Franchement ? C’est mon stage au CHU de La Réunion qui m’a décidé.',
      'J’ai vu une équipe sécurité avec énormément de demandes, et pas assez de monde pour suivre.',
      'Et le jour où j’ai lancé un scanner de vulnérabilités sur un serveur que j’avais sécurisé moi-même… là, je me suis dit : c’est ça que je veux faire.',
    ],
    projet: [
      'Je dirais Sentinel X.',
      'C’est moi qui ai écrit les règles Wazuh. Elles repèrent en direct le brute force, les injections, les IDOR, la SSRF…',
      'Sur cinquante tests, quarante-neuf passent. Et vous pouvez rejouer la vraie attaque, dans la partie Replay.',
    ],
    stage: [
      'Je cherche un stage de quatre mois, du 5 avril au 31 juillet 2027.',
      'Idéalement en cybersécurité, côté défense ou côté attaque. Mais le développement m’intéresse aussi, hein.',
    ],
    exegol: [
      'Exegol, c’est le CTF d’Epitech.',
      'J’ai fini premier de La Réunion dans ma promo, avec vingt flags.',
      'Et chacun a son write-up : injection, cassage de mots de passe, reverse, fuzzing… Tout est dans les rapports.',
    ],
    contact: [
      'Le plus simple, c’est le formulaire, tout en bas de la page.',
      'Ou écrivez-moi directement : benoit.maillot@epitech.eu. Je réponds vite, promis.',
    ],
  },
  en: {
    accueil: [
      'Hi there, and welcome!',
      'I’m Benoît. I’m a second-year student at Epitech, on Réunion Island, and I mostly do cybersecurity.',
      'Right now, I’m looking for a four-month internship, from April to the end of July 2027.',
      'Got a question? Just click below. Otherwise, enjoy the visit!',
    ],
    pourquoi: [
      'Honestly? My internship at the Réunion university hospital made up my mind.',
      'I saw a security team with a huge number of requests, and not enough people to keep up.',
      'And the day I ran a vulnerability scanner on a server I had hardened myself… that’s when I thought: this is what I want to do.',
    ],
    projet: [
      'I’d say Sentinel X.',
      'I wrote the Wazuh rules. They catch brute force, injections, IDOR, SSRF… live.',
      'Forty-nine out of fifty tests pass. And you can replay the real attack, in the Replay section.',
    ],
    stage: [
      'I’m looking for a four-month internship, from April 5 to July 31, 2027.',
      'Ideally in cybersecurity, defence or offence. But I’m into development too.',
    ],
    exegol: [
      'Exegol is Epitech’s CTF.',
      'I finished first in Réunion Island in my class, with twenty flags.',
      'And each one has its write-up: injection, password cracking, reverse engineering, fuzzing… It’s all in the reports.',
    ],
    contact: [
      'The easiest way is the form, right at the bottom of the page.',
      'Or email me directly: benoit.maillot@epitech.eu. I reply quickly, promise.',
    ],
  },
};

/** Ce qui s'écrit d'une façon mais se dit d'une autre (sous-titres intacts, voix naturelle). */
const PRONONCIATION: Record<Langue, [RegExp, string][]> = {
  fr: [
    [/benoit\.maillot@epitech\.eu/g, 'benoît point maillot, arobase épitèque point E.U.'],
    [/Epitech/g, 'Épitèque'],
    [/CTF/g, 'C.T.F.'],
    [/IDOR/g, 'I.D.O.R.'],
    [/SSRF/g, 'S.S.R.F.'],
    [/CHU/g, 'C.H.U.'],
    [/write-up/g, 'raïte-eup'],
    [/2027/g, 'deux mille vingt-sept'],
  ],
  en: [
    [/benoit\.maillot@epitech\.eu/g, 'benoit dot maillot, at epitech dot e u'],
    [/IDOR/g, 'I.D.O.R.'],
    [/SSRF/g, 'S.S.R.F.'],
    [/CTF/g, 'C.T.F.'],
  ],
};

const prononcer = (texte: string, langue: Langue) => PRONONCIATION[langue].reduce((t, [motif, dit]) => t.replace(motif, dit), texte);

/**
 * Choisit la voix la plus naturelle du navigateur : les voix « neuronales » ou « premium »
 * (Edge, Chrome, macOS) avant les voix de base, et une voix d'homme quand il y en a une.
 */
function meilleureVoix(voix: SpeechSynthesisVoice[], langue: Langue): SpeechSynthesisVoice | undefined {
  const code = langue === 'en' ? 'en' : 'fr';
  const note = (v: SpeechSynthesisVoice) => {
    let n = 0;
    if (/natural|neural|online/i.test(v.name)) n += 60;
    if (/premium|enhanced|améliorée|siri/i.test(v.name)) n += 45;
    if (/google/i.test(v.name)) n += 25;
    if (/thomas|henri|paul|remy|rémy|jérôme|nicolas|daniel|guy|ryan|andrew|brian|arthur|oliver|aaron|christopher/i.test(v.name)) n += 15;
    if (/fr-FR|en-GB|en-US/i.test(v.lang.replace('_', '-'))) n += 5;
    // Voix « gadget » de macOS, très robotiques.
    if (/albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|grandma|grandpa|jester|junior|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox|fred|kathy/i.test(v.name)) n -= 100;
    return n;
  };
  return voix.filter((v) => v.lang.toLowerCase().startsWith(code)).sort((a, b) => note(b) - note(a))[0];
}

const QUESTIONS: Record<Langue, [Exclude<Sujet, 'accueil'>, string][]> = {
  fr: [['pourquoi', 'Pourquoi la cyber ?'], ['projet', 'Ton meilleur projet ?'], ['stage', 'Quel stage ?'], ['exegol', 'Exegol ?'], ['contact', 'Te contacter ?']],
  en: [['pourquoi', 'Why cyber?'], ['projet', 'Best project?'], ['stage', 'Which internship?'], ['exegol', 'Exegol?'], ['contact', 'Contact you?']],
};

/**
 * Enregistrements de ma vraie voix, s'ils existent : public/voix/<langue>/<sujet>.mp3.
 * Un sujet absent de cette liste est lu par la synthèse vocale du navigateur.
 */
const ENREGISTREMENTS: Partial<Record<Langue, Sujet[]>> = {};

const TEXTES = {
  fr: { ecouter: '▶ Écouter', stop: '■ Stop', fermer: 'Fermer l’avatar', ouvrir: 'BM : afficher l’avatar', role: 'Avatar 3D de Benoît', bulle: 'Afficher ou masquer ce que dit l’avatar', questions: 'Questions à Benoît', voix: 'ma voix' },
  en: { ecouter: '▶ Listen', stop: '■ Stop', fermer: 'Close the avatar', ouvrir: 'BM: show the avatar', role: 'Benoît’s 3D avatar', bulle: 'Show or hide what the avatar says', questions: 'Questions for Benoît', voix: 'my voice' },
};

const CLE_FERME = 'avatar-ferme';

/** Petit Benoît en 3D qui accueille les visiteurs et répond à quelques questions. La voix ne démarre qu'au clic. */
export default function Avatar({ language }: { language: Langue }) {
  const t = TEXTES[language];
  // Sur petit écran, l'avatar démarre replié pour ne pas masquer le contenu.
  const [ferme, setFerme] = useState(() => {
    const choix = sessionStorage.getItem(CLE_FERME);
    return choix ? choix === '1' : window.matchMedia('(max-width: 640px)').matches;
  });
  // La bulle ne s'ouvre qu'une fois l'accueil dépassé : elle ne cache jamais l'en-tête du site.
  const [bulle, setBulle] = useState(false);
  const salue = useRef(false);
  // Le buste n'apparaît qu'une fois l'en-tête dépassé, pour ne jamais masquer la fiche.
  const [apparu, setApparu] = useState(() => window.scrollY >= window.innerHeight * 0.6);
  const [sujet, setSujet] = useState<Sujet>('accueil');
  const [ligne, setLigne] = useState(0);
  const [parle, setParle] = useState(false);
  const [sans3D, setSans3D] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene3D | null>(null);
  const bouche = useRef(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const analyse = useRef<AnalyserNode | null>(null);
  const minuteurs = useRef<number[]>([]);
  const voixDispo = useRef<SpeechSynthesisVoice[]>([]);
  const repliques = REPLIQUES[language][sujet];

  // Chargement différé de Three.js : rien n'est téléchargé tant que l'avatar n'est pas affiché.
  useEffect(() => {
    if (ferme || !canvas.current) return undefined;
    let annule = false;
    const animer = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('./scene')
      .then(({ creerAvatar }) => {
        if (annule || !canvas.current) return;
        scene.current = creerAvatar(canvas.current, animer);
      })
      .catch(() => setSans3D(true)); // WebGL indisponible : la bulle reste, sans le buste
    const suivre = (e: PointerEvent) => {
      const zone = canvas.current?.getBoundingClientRect();
      if (!zone) return;
      scene.current?.regarder((e.clientX - (zone.left + zone.width / 2)) / window.innerWidth * 2, -(e.clientY - (zone.top + zone.height / 2)) / window.innerHeight * 2);
    };
    window.addEventListener('pointermove', suivre, { passive: true });
    return () => {
      annule = true;
      window.removeEventListener('pointermove', suivre);
      scene.current?.detruire();
      scene.current = null;
    };
  }, [ferme]);

  // Visible seulement hors de l'en-tête (y compris quand on y remonte) ; salut une seule fois.
  useEffect(() => {
    if (ferme) return undefined;
    const surDefilement = () => {
      const dehors = window.scrollY >= window.innerHeight * 0.6;
      setApparu(dehors);
      if (dehors && !salue.current) {
        salue.current = true;
        setBulle(true);
      }
    };
    surDefilement();
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, [ferme]);

  // La bulle se replie seule après quelques secondes, sauf pendant la parole.
  useEffect(() => {
    if (!bulle || parle) return undefined;
    const minuteur = setTimeout(() => setBulle(false), 12000);
    return () => clearTimeout(minuteur);
  }, [bulle, parle, sujet]);

  // Mouvement de la bouche : volume réel de l'enregistrement, ou une impulsion par mot avec la synthèse.
  useEffect(() => {
    if (!parle) {
      scene.current?.parler(0);
      return undefined;
    }
    const echantillons = new Uint8Array(256);
    let image = requestAnimationFrame(function animer(maintenant) {
      if (analyse.current) {
        analyse.current.getByteTimeDomainData(echantillons);
        let somme = 0;
        for (const v of echantillons) somme += ((v - 128) / 128) ** 2;
        scene.current?.parler(Math.min(1, Math.sqrt(somme / echantillons.length) * 5));
      } else {
        bouche.current *= 0.86;
        const base = 0.25 + 0.2 * Math.sin(maintenant / 70);
        scene.current?.parler(Math.max(bouche.current, base));
      }
      image = requestAnimationFrame(animer);
    });
    return () => cancelAnimationFrame(image);
  }, [parle]);

  const arreter = useCallback(() => {
    window.speechSynthesis?.cancel();
    audio.current?.pause();
    audio.current = null;
    analyse.current = null;
    minuteurs.current.forEach(clearTimeout);
    minuteurs.current = [];
    setParle(false);
  }, []);

  useEffect(() => arreter, [arreter, language]);

  // Les voix arrivent en différé dans Chrome : on les garde sous la main pour parler dès le clic.
  useEffect(() => {
    const synthese = window.speechSynthesis;
    if (!synthese) return undefined;
    const charger = () => {
      voixDispo.current = synthese.getVoices();
    };
    charger();
    synthese.addEventListener('voiceschanged', charger);
    return () => synthese.removeEventListener('voiceschanged', charger);
  }, []);

  /** Lit ma vraie voix ; renvoie false si l'enregistrement est indisponible. */
  function lireEnregistrement(choix: Sujet): boolean {
    if (!ENREGISTREMENTS[language]?.includes(choix)) return false;
    const lecteur = new Audio(assetUrl(`voix/${language}/${choix}.mp3`));
    audio.current = lecteur;
    try {
      const contexte = new AudioContext();
      const noeud = contexte.createAnalyser();
      noeud.fftSize = 256;
      contexte.createMediaElementSource(lecteur).connect(noeud);
      noeud.connect(contexte.destination);
      analyse.current = noeud;
    } catch {
      analyse.current = null; // sans Web Audio : la bouche suit le rythme par défaut
    }
    // Sous-titres : une phrase après l'autre, au prorata de leur longueur.
    lecteur.onloadedmetadata = () => {
      const lignes = REPLIQUES[language][choix];
      const total = lignes.reduce((n, l) => n + l.length, 0);
      let debut = 0;
      lignes.forEach((l, i) => {
        minuteurs.current.push(window.setTimeout(() => setLigne(i), (debut / total) * lecteur.duration * 1000));
        debut += l.length;
      });
    };
    lecteur.onended = () => setParle(false);
    lecteur.onerror = () => setParle(false);
    void lecteur.play().catch(() => setParle(false));
    return true;
  }

  function lireSynthese(lignes: string[]) {
    const synthese = window.speechSynthesis;
    if (!synthese) {
      // Pas de synthèse vocale : on fait défiler les sous-titres seuls.
      lignes.forEach((_, i) => minuteurs.current.push(window.setTimeout(() => setLigne(i), i * 3500)));
      minuteurs.current.push(window.setTimeout(() => setParle(false), lignes.length * 3500));
      return;
    }
    synthese.cancel();
    const codeLangue = language === 'en' ? 'en-GB' : 'fr-FR';
    const voix = meilleureVoix(voixDispo.current.length ? voixDispo.current : synthese.getVoices(), language);
    lignes.forEach((texte, i) => {
      const enonce = new SpeechSynthesisUtterance(prononcer(texte, language));
      enonce.lang = voix?.lang ?? codeLangue;
      if (voix) enonce.voice = voix;
      // Débit posé et légère variation d'une phrase à l'autre : moins mécanique.
      enonce.rate = 0.97 + (i % 2) * 0.04;
      enonce.pitch = 0.95 + (i % 3) * 0.03;
      enonce.onstart = () => setLigne(i);
      enonce.onboundary = () => {
        bouche.current = 1;
      };
      if (i === lignes.length - 1) enonce.onend = () => setParle(false);
      enonce.onerror = () => setParle(false);
      synthese.speak(enonce);
    });
  }

  function dire(choix: Sujet) {
    arreter();
    setSujet(choix);
    setLigne(0);
    setParle(true);
    if (!lireEnregistrement(choix)) lireSynthese(REPLIQUES[language][choix]);
  }

  function basculer(fermer: boolean) {
    arreter();
    setFerme(fermer);
    setBulle(!fermer);
    setApparu(true);
    salue.current = true;
    try {
      sessionStorage.setItem(CLE_FERME, fermer ? '1' : '0');
    } catch {
      /* navigation privée */
    }
  }

  if (ferme) {
    return (
      <button type="button" className="r-avatar-rappel" onClick={() => basculer(false)} aria-label={t.ouvrir}>
        BM
      </button>
    );
  }

  return (
    <aside className={`r-avatar${apparu ? '' : ' r-avatar--cache'}`} aria-label={t.role} inert={!apparu}>
      <button type="button" className="r-avatar__fermer" onClick={() => basculer(true)} aria-label={t.fermer}>×</button>
      <div className="r-avatar__bulle" hidden={!bulle}>
        <p aria-live="polite">{repliques[ligne] ?? repliques[0]}</p>
        <div className="r-avatar__actions">
          <button type="button" className="r-avatar__ecouter" onClick={() => (parle ? arreter() : dire(sujet))} aria-pressed={parle}>
            {parle ? t.stop : t.ecouter}
          </button>
          {ENREGISTREMENTS[language]?.includes(sujet) && <span className="r-avatar__voix">● {t.voix}</span>}
        </div>
        <ul className="r-avatar__questions" aria-label={t.questions}>
          {QUESTIONS[language].map(([cle, libelle]) => (
            <li key={cle}>
              <button type="button" aria-current={sujet === cle ? 'true' : undefined} onClick={() => dire(cle)}>{libelle}</button>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="r-avatar__buste" onClick={() => setBulle((b) => !b)} aria-expanded={bulle} aria-label={t.bulle}>
        {sans3D ? (
          <span className="r-avatar__repli display" aria-hidden="true">BM</span>
        ) : (
          <canvas ref={canvas} className="r-avatar__scene" aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
