import { Link } from 'react-router-dom';
import type { Langue } from '../../types';

const TEXTES = {
  fr: {
    titre: 'Distinctions',
    sous: 'Mentions au dossier',
    rang: '1er',
    rangDetail: 'de La Réunion dans ma promo',
    exegol: 'Exegol · CTF offensif Epitech',
    exegolTexte: '20 flags capturés et documentés en write-ups : injection, cracking, reverse et fuzzing, jusqu’à root.',
    lire: 'Lire le bilan',
    certifs: 'Certifications',
    tampon: ['Classé', 'premier'],
  },
  en: {
    titre: 'Distinctions',
    sous: 'Commendations on file',
    rang: '1st',
    rangDetail: 'in Réunion Island in my class',
    exegol: 'Exegol · Epitech offensive CTF',
    exegolTexte: '20 flags captured and documented in write-ups: injection, cracking, reverse and fuzzing, all the way to root.',
    lire: 'Read the wrap-up',
    certifs: 'Certifications',
    tampon: ['Ranked', 'first'],
  },
};

// Certifications déjà publiées sur l'ancienne version du portfolio.
const CERTIFS = [
  { nom: 'Introduction to Cybersecurity', emetteur: 'Cisco', annee: '2024' },
  { nom: 'React Fundamentals', emetteur: 'Meta', annee: '2024' },
  { nom: 'Python for Everybody', emetteur: 'University of Michigan', annee: '2023' },
];

export default function Distinctions({ language }: { language: Langue }) {
  const t = TEXTES[language];
  return (
    <section id="distinctions" className="r-section" aria-labelledby="distinctions-titre">
      <div className="r-head">
        <h2 id="distinctions-titre" className="display">{t.titre}</h2>
        <p>{t.sous}</p>
      </div>
      <div className="r-distinctions">
        <article className="r-medaille">
          <p className="r-medaille__rang display">{t.rang}</p>
          <div>
            <p className="r-medaille__detail">{t.rangDetail}</p>
            <h3 className="display">{t.exegol}</h3>
            <p>{t.exegolTexte}</p>
            <Link className="r-lien" to="/rapport/bilan-exegol" viewTransition>{t.lire} →</Link>
          </div>
          <div className="r-medaille__tampon display" aria-hidden="true">{t.tampon[0]}<small>{t.tampon[1]}</small></div>
        </article>
        <div className="r-certifs">
          <h3>{t.certifs.toUpperCase()}</h3>
          <ul>
            {CERTIFS.map((c) => (
              <li key={c.nom}>
                <strong>{c.nom}</strong>
                <span>{c.emetteur} · {c.annee}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
