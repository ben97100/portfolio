import { useCallback, useEffect, useRef, useState } from 'react';
import type { Langue } from '../../types';
import type { Avatar as Scene3D } from './scene';
import './Avatar.css';

const REPLIQUES: Record<Langue, string[]> = {
  fr: [
    'Bonjour, vous êtes sur mon portfolio !',
    'Je suis Benoît, étudiant à Epitech La Réunion, en cybersécurité et en développement.',
    'Je cherche un stage de quatre mois, du 5 avril au 31 juillet 2027.',
    'Ouvrez mes dossiers, lancez le replay d’attaque, ou tapez help dans la console. Bonne enquête !',
  ],
  en: [
    'Hello, welcome to my portfolio!',
    'I’m Benoît, a student at Epitech in Réunion Island, working in cybersecurity and development.',
    'I’m looking for a four-month internship, from April 5 to July 31, 2027.',
    'Open my case files, launch the attack replay, or type help in the console. Happy investigating!',
  ],
};

const TEXTES = {
  fr: { ecouter: '▶ Écouter', stop: '■ Stop', fermer: 'Fermer l’avatar', ouvrir: 'BM : afficher l’avatar', role: 'Avatar 3D de Benoît', bulle: 'Afficher ou masquer ce que dit l’avatar' },
  en: { ecouter: '▶ Listen', stop: '■ Stop', fermer: 'Close the avatar', ouvrir: 'BM: show the avatar', role: 'Benoît’s 3D avatar', bulle: 'Show or hide what the avatar says' },
};

const CLE_FERME = 'avatar-ferme';

/** Petit Benoît en 3D qui accueille les visiteurs. La voix ne démarre qu'au clic (jamais en lecture automatique). */
export default function Avatar({ language }: { language: Langue }) {
  const t = TEXTES[language];
  const repliques = REPLIQUES[language];
  // Sur petit écran, l'avatar démarre replié pour ne pas masquer le contenu.
  const [ferme, setFerme] = useState(() => {
    const choix = sessionStorage.getItem(CLE_FERME);
    return choix ? choix === '1' : window.matchMedia('(max-width: 640px)').matches;
  });
  const [bulle, setBulle] = useState(true);
  const [ligne, setLigne] = useState(0);
  const [parle, setParle] = useState(false);
  const [sans3D, setSans3D] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene3D | null>(null);
  const bouche = useRef(0);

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
    const minuteur = setTimeout(() => setBulle(false), 9000);
    return () => clearTimeout(minuteur);
  }, [bulle, parle]);

  // Mouvement de la bouche pendant la parole : une impulsion à chaque mot, qui retombe doucement.
  useEffect(() => {
    if (!parle) {
      scene.current?.parler(0);
      return undefined;
    }
    let image = requestAnimationFrame(function animer(maintenant) {
      bouche.current *= 0.86;
      const base = 0.25 + 0.2 * Math.sin(maintenant / 70);
      scene.current?.parler(Math.max(bouche.current, base));
      image = requestAnimationFrame(animer);
    });
    return () => cancelAnimationFrame(image);
  }, [parle]);

  const arreter = useCallback(() => {
    window.speechSynthesis?.cancel();
    setParle(false);
  }, []);

  useEffect(() => arreter, [arreter, language]);

  function ecouter() {
    if (parle) return arreter();
    const synthese = window.speechSynthesis;
    setParle(true);
    if (!synthese) {
      // Pas de synthèse vocale : on fait défiler les sous-titres seuls.
      repliques.forEach((_, i) => setTimeout(() => setLigne(i), i * 3500));
      setTimeout(() => setParle(false), repliques.length * 3500);
      return undefined;
    }
    synthese.cancel();
    const codeLangue = language === 'en' ? 'en-GB' : 'fr-FR';
    const voix = synthese.getVoices().find((v) => v.lang.replace('_', '-').startsWith(codeLangue.slice(0, 2)));
    repliques.forEach((texte, i) => {
      const enonce = new SpeechSynthesisUtterance(texte);
      enonce.lang = codeLangue;
      if (voix) enonce.voice = voix;
      enonce.rate = 1.02;
      enonce.onstart = () => setLigne(i);
      enonce.onboundary = () => {
        bouche.current = 1;
      };
      if (i === repliques.length - 1) enonce.onend = () => setParle(false);
      enonce.onerror = () => setParle(false);
      synthese.speak(enonce);
    });
    return undefined;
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
        <p aria-live="polite">{repliques[ligne]}</p>
        <button type="button" className="r-avatar__ecouter" onClick={ecouter} aria-pressed={parle}>
          {parle ? t.stop : t.ecouter}
        </button>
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
