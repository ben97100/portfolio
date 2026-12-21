import { Link } from 'react-router-dom';
import type { Langue, RapportTechnique, TexteRapport } from '../../types';
import { traduire } from '../../utils/textes';

const TEXTES = {
  fr: { titre: 'Rapports', sous: 'Synthèses techniques, sans spoiler', lire: 'Lire le rapport', note: 'Les flags et les solutions pas à pas restent privés : ces challenges servent encore aux promotions suivantes.' },
  en: { titre: 'Reports', sous: 'Technical write-ups, spoiler-free', lire: 'Read the report', note: 'Flags and step-by-step solutions stay private: these challenges are still used by later classes.' },
};

export function dateLisible(iso: string, language: Langue): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(language === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Rapports({ rapports, language }: { rapports: RapportTechnique[]; language: Langue }) {
  const t = TEXTES[language];
  return (
    <section id="rapports" className="r-section" aria-labelledby="rapports-titre">
      <div className="r-head">
        <h2 id="rapports-titre" className="display">{t.titre}</h2>
        <p>{t.sous}</p>
      </div>
      <ol className="r-rapports">
        {rapports.map((r, i) => {
          const c = traduire<TexteRapport>(r, language);
          return (
            <li key={r.id}>
              <Link to={`/rapport/${r.id}`} viewTransition>
                <span className="r-rapports__num">R-{String(rapports.length - i).padStart(2, '0')}</span>
                <span className="r-rapports__corps">
                  <strong className="display">{c.title}</strong>
                  <span>{c.summary}</span>
                  <span className="r-rapports__meta">{dateLisible(r.date, language)} · {(r.tags || []).join(' · ')}</span>
                </span>
                <span className="r-rapports__fleche" aria-hidden="true">→</span>
                <span className="sr-only">{t.lire}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="r-note">{t.note}</p>
    </section>
  );
}
