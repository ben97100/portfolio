import type { Capture, Langue, Mesures } from '../../types';
import { assetUrl, captureReduite, srcsetCapture } from '../../utils/asset';

const TEXTES = {
  fr: { captures: 'Pièces à conviction', ouvrir: 'Ouvrir la capture en taille réelle', mesures: 'Mesures', piece: 'Pièce' },
  en: { captures: 'Exhibits', ouvrir: 'Open the full-size capture', mesures: 'Measurements', piece: 'Exhibit' },
};

/** Captures d'écran réelles du projet : chaque image s'ouvre en taille réelle dans un nouvel onglet. */
export function Captures({ captures, language }: { captures: Capture[]; language: Langue }) {
  const t = TEXTES[language];
  return (
    <section className="r-preuves" aria-labelledby="preuves-titre">
      <h2 id="preuves-titre">{t.captures.toUpperCase()}</h2>
      {captures.map((c, i) => (
        <figure key={c.src} className="r-capture">
          {c.video ? (
            // Vidéo muette, lancée seulement par le visiteur ; la légende la décrit.
            <video controls muted playsInline preload="none" poster={captureReduite(c)} width={c.largeur} height={c.hauteur} aria-label={c[language]}>
              <source src={assetUrl(c.video)} type="video/mp4" />
            </video>
          ) : null}
          {c.video ? (
            // À l'impression, la vidéo est remplacée par son affiche.
            <img className="r-capture__impression" src={captureReduite(c)} alt="" width={c.largeur} height={c.hauteur} />
          ) : (
            <a href={assetUrl(c.src)} target="_blank" rel="noopener noreferrer" aria-label={`${t.ouvrir} : ${c[language]}`}>
              <img
                src={assetUrl(c.src)}
                srcSet={srcsetCapture(c)}
                sizes="(max-width: 900px) 100vw, 860px"
                width={c.largeur}
                height={c.hauteur}
                alt={c[language]}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </a>
          )}
          <figcaption>
            <span className="r-capture__num">{t.piece.toUpperCase()} {String(i + 1).padStart(2, '0')}</span> {c[language]}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

/** Mesures chiffrées en barres horizontales : du HTML simple, lisible par les lecteurs d'écran. */
export function GraphiqueMesures({ mesures, language }: { mesures: Mesures; language: Langue }) {
  const t = TEXTES[language];
  const textes = mesures[language];
  return (
    <section className="r-mesures" aria-labelledby="mesures-titre">
      <h2 id="mesures-titre">{t.mesures.toUpperCase()}</h2>
      <p className="r-mesures__titre">{textes.titre}</p>
      <ul>
        {mesures.barres.map((b) => (
          <li key={b.fr} className={b.bon ? 'r-mesures__barre--bon' : undefined}>
            <span className="r-mesures__libelle">{b[language]}</span>
            <span className="r-mesures__piste" aria-hidden="true">
              <span style={{ width: `${Math.max(b.valeur, 0.8)}%` }} />
            </span>
            <strong className="r-mesures__valeur">{b.texte}</strong>
          </li>
        ))}
      </ul>
      <p className="r-note">{textes.note}</p>
    </section>
  );
}
