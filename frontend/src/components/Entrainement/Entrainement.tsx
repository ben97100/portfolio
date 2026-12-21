import { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../context/LanguageContext';
import { assetUrl } from '../../utils/asset';
import { chargerEtatAgent } from '../../data/api';
import '../Rapport/Rapport.css';

/**
 * Règle Wazuh 100300 de Sentinel X (wazuh/rules/1003_xss.xml), recopiée telle quelle :
 * seules les entités XML (&lt; &gt; &amp;) sont remises en caractères.
 */
const REGLE_100300 = /(<script|%3cscript|<img[^>]*\bon\w+\s*=|<svg[^>]*\bon\w+|\bon(error|load|mouseover|focus)\s*=|javascript:|document\.cookie|<iframe|&#x?0*6a)/i;

interface Essai {
  texte: string;
  detecte: boolean;
}

const TEXTES = {
  fr: {
    retour: '← Retour au rapport',
    kicker: 'Salle d’entraînement',
    titre: 'Attaque, puis détecte',
    intro:
      'Ci-dessous, une copie de la page « profil » de SupportDesk, l’application volontairement vulnérable de Sentinel X. Elle tourne isolée dans un cadre sandbox : elle n’a accès ni à ce site, ni à tes cookies, ni à ton stockage. À toi de jouer.',
    mission: 'Mission : fais exécuter du JavaScript à la page, par exemple un alert(1), en passant par le champ « nom affiché ».',
    indice: 'Besoin d’un indice ?',
    indices: [
      'La page insère ton nom avec innerHTML : le HTML que tu tapes est interprété.',
      'Une balise <script> insérée par innerHTML ne s’exécute pas. Un attribut d’événement, si.',
      'Une image qui ne charge pas déclenche son événement onerror.',
    ],
    vulnerable: 'Mode vulnérable',
    corrige: 'Mode corrigé',
    cadre: 'Page SupportDesk volontairement vulnérable (isolée)',
    detection: 'Ma détection en direct',
    detectionIntro: 'Chaque envoi passe dans ma règle Wazuh 100300 de Sentinel X, recopiée telle quelle.',
    aucun: 'Aucun envoi pour l’instant.',
    alerte: 'ALERTE 100300 · niveau 7 · T1059.007',
    rien: 'rien de détecté',
    bravo: 'XSS réussie : la page a exécuté ton JavaScript.',
    bravoDetecte: 'Et ma règle t’a vu passer : en production, l’alerte serait arrivée dans Wazuh.',
    bravoContourne: 'Et tu as contourné ma règle ! Elle ne couvre pas tous les attributs d’événement. Écris-moi ton payload, je corrigerai la règle et je te citerai.',
    corrigeOk: 'En mode corrigé, le même payload reste du texte : textContent n’interprète jamais le HTML.',
    leconsTitre: 'Comment on s’en protège',
    lecons: [
      'Insérer le texte avec textContent (ou l’échappement automatique de React) plutôt qu’innerHTML.',
      'Une Content-Security-Policy sans « unsafe-inline » : même injecté, un onerror ne s’exécuterait pas. Ce site en applique une.',
      'Détecter quand même les tentatives : c’est le rôle de la règle 100300, qui alerte au niveau 7, puis au niveau 10 après six essais en une minute.',
    ],
    contact: 'M’écrire',
    defi: 'Autre salle : défiez mon agent IA',
  },
  en: {
    retour: '← Back to the report',
    kicker: 'Training room',
    titre: 'Attack, then detect',
    intro:
      'Below is a copy of the “profile” page of SupportDesk, the deliberately vulnerable app from Sentinel X. It runs isolated in a sandboxed frame: it has no access to this site, your cookies or your storage. Your move.',
    mission: 'Mission: make the page run JavaScript, for example alert(1), through the “display name” field.',
    indice: 'Need a hint?',
    indices: [
      'The page inserts your name with innerHTML: the HTML you type is interpreted.',
      'A <script> tag inserted through innerHTML does not run. An event attribute does.',
      'An image that fails to load fires its onerror event.',
    ],
    vulnerable: 'Vulnerable mode',
    corrige: 'Fixed mode',
    cadre: 'Deliberately vulnerable SupportDesk page (isolated)',
    detection: 'My live detection',
    detectionIntro: 'Every submission goes through my Wazuh rule 100300 from Sentinel X, copied as is.',
    aucun: 'No submission yet.',
    alerte: 'ALERT 100300 · level 7 · T1059.007',
    rien: 'nothing detected',
    bravo: 'XSS succeeded: the page ran your JavaScript.',
    bravoDetecte: 'And my rule saw you: in production, the alert would have reached Wazuh.',
    bravoContourne: 'And you bypassed my rule! It does not cover every event attribute. Send me your payload: I will fix the rule and credit you.',
    corrigeOk: 'In fixed mode, the same payload stays plain text: textContent never interprets HTML.',
    leconsTitre: 'How to defend against it',
    lecons: [
      'Insert text with textContent (or React’s automatic escaping) instead of innerHTML.',
      'A Content-Security-Policy without “unsafe-inline”: even injected, an onerror would not run. This site enforces one.',
      'Still detect the attempts: that is the job of rule 100300, which alerts at level 7, then level 10 after six tries within a minute.',
    ],
    contact: 'Write to me',
    defi: 'Another room: challenge my AI agent',
  },
};

export default function Entrainement() {
  const { language } = useContext(LanguageContext);
  const t = TEXTES[language];
  const cadre = useRef<HTMLIFrameElement>(null);
  const [mode, setMode] = useState<'vulnerable' | 'corrige'>('vulnerable');
  const [essais, setEssais] = useState<Essai[]>([]);
  const [reussi, setReussi] = useState<null | { detecte: boolean }>(null);
  const dernier = useRef<Essai | null>(null);
  const [agentActif, setAgentActif] = useState(false);

  // Le lien vers le défi n'apparaît que si l'agent est en service.
  useEffect(() => {
    let vivant = true;
    chargerEtatAgent().then((e) => vivant && setAgentActif(e?.actif === true));
    return () => {
      vivant = false;
    };
  }, []);

  useEffect(() => {
    document.title = `${t.kicker} | Benoît Maillot`;
  }, [t.kicker]);

  useEffect(() => {
    function recevoir(e: MessageEvent) {
      // Seuls les messages de notre cadre comptent (son origine est opaque : « null »).
      if (e.source !== cadre.current?.contentWindow) return;
      const data = e.data as { labo?: string; essai?: unknown; reussi?: boolean };
      if (data?.labo !== 'xss') return;
      if (typeof data.essai === 'string') {
        const essai = { texte: data.essai, detecte: REGLE_100300.test(data.essai) };
        dernier.current = essai;
        setEssais((liste) => [essai, ...liste].slice(0, 8));
      }
      if (data.reussi) setReussi({ detecte: dernier.current?.detecte ?? false });
    }
    window.addEventListener('message', recevoir);
    return () => window.removeEventListener('message', recevoir);
  }, []);

  return (
    <div className="rapport">
      <main id="contenu" className="wrap r-labo">
        <Link className="r-btn" to="/" viewTransition>{t.retour}</Link>
        <p className="r-kicker">{t.kicker}</p>
        <h1 className="display">{t.titre}</h1>
        <p className="r-labo__intro">{t.intro}</p>
        <p className="r-labo__mission"><b>{t.mission}</b></p>
        <details className="r-labo__indices">
          <summary>{t.indice}</summary>
          <ol>{t.indices.map((i) => <li key={i}>{i}</li>)}</ol>
        </details>

        <div className="r-labo__grille">
          <div>
            <div className="r-filtres" role="group" aria-label={t.kicker}>
              <button type="button" aria-pressed={mode === 'vulnerable'} onClick={() => setMode('vulnerable')}>{t.vulnerable}</button>
              <button type="button" aria-pressed={mode === 'corrige'} onClick={() => setMode('corrige')}>{t.corrige}</button>
            </div>
            <iframe
              key={mode}
              ref={cadre}
              className="r-labo__cadre"
              title={t.cadre}
              src={assetUrl(`labo/xss.html#${mode}`)}
              sandbox="allow-scripts allow-forms"
              referrerPolicy="no-referrer"
            />
            {reussi && (
              <div className="r-labo__resultat" role="status">
                <p><b>✓ {t.bravo}</b></p>
                <p>{reussi.detecte ? t.bravoDetecte : t.bravoContourne}</p>
                {!reussi.detecte && <Link className="r-btn r-btn--plein" to="/#contact">{t.contact}</Link>}
              </div>
            )}
            {mode === 'corrige' && essais.length > 0 && <p className="r-note">{t.corrigeOk}</p>}
          </div>
          <aside className="r-labo__detection" aria-labelledby="detection-titre">
            <h2 id="detection-titre">{t.detection.toUpperCase()}</h2>
            <p className="r-note">{t.detectionIntro}</p>
            <ol aria-live="polite">
              {!essais.length && <li className="r-note">{t.aucun}</li>}
              {essais.map((e, i) => (
                <li key={`${i}-${e.texte}`} className={e.detecte ? 'r-labo__essai r-labo__essai--alerte' : 'r-labo__essai'}>
                  <code>{e.texte || '""'}</code>
                  <span>{e.detecte ? t.alerte : t.rien}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <section className="r-labo__lecons" aria-labelledby="lecons-titre">
          <h2 id="lecons-titre">{t.leconsTitre.toUpperCase()}</h2>
          <ul>{t.lecons.map((l) => <li key={l}>{l}</li>)}</ul>
          {agentActif && <Link className="r-btn r-btn--plein" to="/defi" viewTransition>{t.defi} →</Link>}
        </section>
      </main>
    </div>
  );
}
