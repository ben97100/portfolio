import { useCallback, useEffect, useRef, useState } from 'react';
import type { Langue } from '../../types';
import { assetUrl } from '../../utils/asset';
import type { Avatar as Scene3D } from './scene';
import './Avatar.css';

type Sujet = 'accueil' | 'pourquoi' | 'projet' | 'stage' | 'exegol' | 'contact';

/** Ce que dit l'avatar, sujet par sujet. Tout vient du contenu déjà publié sur le site. */
const REPLIQUES: Record<Langue, Record<Sujet, string[]>> = {
  fr: {
    accueil: [
      'Bonjour, vous êtes sur mon portfolio !',
      'Je suis Benoît, étudiant à Epitech La Réunion, en cybersécurité et en développement.',
      'Je cherche un stage de quatre mois, du 5 avril au 31 juillet 2027.',
      'Posez-moi une question ci-dessous, ou ouvrez mes dossiers. Bonne enquête !',
    ],
    pourquoi: [
      'Pendant mon stage au CHU de La Réunion, j’ai vu de près une équipe sécurité qui manque de bras face à beaucoup de demandes.',
      'Déployer un scanner de vulnérabilités sur une machine que j’avais durcie moi-même m’a confirmé que c’est le métier que je veux faire.',
    ],
    projet: [
      'Sentinel X. J’y ai écrit les règles Wazuh qui détectent en direct le brute force, les injections, les IDOR et la SSRF.',
      'Quarante-neuf tests de règles sur cinquante passent, et vous pouvez rejouer la vraie attaque dans la section Replay.',
    ],
    stage: [
      'Je cherche un stage de quatre mois, du 5 avril au 31 juillet 2027.',
      'En cybersécurité, côté défense ou côté attaque, ou en développement.',
    ],
    exegol: [
      'Au CTF Exegol d’Epitech, j’ai fini premier de La Réunion dans ma promo.',
      'Vingt flags, chacun documenté dans un write-up : injection, cracking, reverse et fuzzing.',
    ],
    contact: [
      'Le plus simple : le formulaire en bas de la page, ou un e-mail à benoit.maillot@epitech.eu.',
    ],
  },
  en: {
    accueil: [
      'Hello, welcome to my portfolio!',
      'I’m Benoît, a student at Epitech in Réunion Island, working in cybersecurity and development.',
      'I’m looking for a four-month internship, from April 5 to July 31, 2027.',
      'Ask me a question below, or open my case files. Happy investigating!',
    ],
    pourquoi: [
      'During my internship at La Réunion’s university hospital, I saw first-hand a security team short of hands facing many requests.',
      'Deploying a vulnerability scanner on a machine I had hardened myself confirmed this is the job I want to do.',
    ],
    projet: [
      'Sentinel X. I wrote the Wazuh rules that detect brute force, injections, IDOR and SSRF live.',
      'Forty-nine of fifty rule tests pass, and you can replay the real attack in the Replay section.',
    ],
    stage: [
      'I’m looking for a four-month internship, from April 5 to July 31, 2027.',
      'In cybersecurity, on the defence or the offence side, or in development.',
    ],
    exegol: [
      'In Epitech’s Exegol CTF, I finished first in Réunion Island in my class.',
      'Twenty flags, each one documented in a write-up: injection, cracking, reverse engineering and fuzzing.',
    ],
    contact: [
      'The easiest way: the form at the bottom of the page, or an email to benoit.maillot@epitech.eu.',
    ],
  },
};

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
  const [bulle, setBulle] = useState(true);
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
    const voix = synthese.getVoices().find((v) => v.lang.replace('_', '-').startsWith(codeLangue.slice(0, 2)));
    lignes.forEach((texte, i) => {
      const enonce = new SpeechSynthesisUtterance(texte);
      enonce.lang = codeLangue;
      if (voix) enonce.voice = voix;
      enonce.rate = 1.02;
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
    <aside className="r-avatar" aria-label={t.role}>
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
