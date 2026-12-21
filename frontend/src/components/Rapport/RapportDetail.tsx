import { useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LanguageContext } from '../../context/LanguageContext';
import { chargerRapport, chargerRapports, rapportsDeSecours } from '../../data/api';
import { dateLisible } from './Rapports';
import type { RapportTechnique, TexteRapport } from '../../types';
import { traduire } from '../../utils/textes';
import Introuvable from './Introuvable';
import './Rapport.css';

const TEXTES = {
  fr: { retour: '← Retour aux rapports', chargement: 'Déchiffrement du rapport…', rapport: 'Rapport technique', par: 'par' },
  en: { retour: '← Back to reports', chargement: 'Decrypting report…', rapport: 'Technical report', par: 'by' },
};

// Liens du Markdown : internes via le routeur, externes dans un nouvel onglet sécurisé.
// react-markdown n'interprète jamais de HTML brut : pas d'injection de script possible.
function Lien({ href = '', children }: { href?: string; children?: ReactNode }) {
  if (href.startsWith('/')) return <Link to={href} viewTransition>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function RapportDetail() {
  const { id = '' } = useParams();
  const { language } = useContext(LanguageContext);
  const t = TEXTES[language];
  const [rapport, setRapport] = useState<RapportTechnique | null>(null);
  const [etat, setEtat] = useState<'chargement' | 'ok' | 'erreur'>('chargement');
  const [liste, setListe] = useState(rapportsDeSecours);

  useEffect(() => {
    let actif = true;
    setEtat('chargement');
    window.scrollTo(0, 0);
    void chargerRapport(id).then((r) => {
      if (!actif) return;
      setRapport(r);
      setEtat(r ? 'ok' : 'erreur');
    });
    void chargerRapports().then((l) => actif && setListe(l));
    return () => {
      actif = false;
    };
  }, [id]);

  if (etat === 'erreur') return <Introuvable />;
  const c = rapport ? traduire<TexteRapport>(rapport, language) : null;
  const index = liste.findIndex((r) => r.id === id);
  const precedent = index > 0 ? liste[index - 1] : null;
  const suivant = index >= 0 && index < liste.length - 1 ? liste[index + 1] : null;
  const titre = (r: RapportTechnique) => traduire<TexteRapport>(r, language).title;

  return (
    <div className="rapport">
      <main className="wrap r-page">
        <Link to="/#rapports" className="r-btn" viewTransition>{t.retour}</Link>
        {etat === 'chargement' && <p className="r-etat" role="status" style={{ marginTop: 32 }}>{t.chargement}</p>}
        {etat === 'ok' && rapport && c && (
          <article>
            <p className="r-kicker" style={{ margin: '48px 0 24px' }}>
              {t.rapport} · {dateLisible(rapport.date, language)} · {t.par} {rapport.author}
            </p>
            <h1 className="display r-page__titre">{c.title}</h1>
            <p className="r-lead">{c.summary}</p>
            <div className="r-tags">{(rapport.tags || []).map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="r-prose">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: Lien }}>{c.content}</ReactMarkdown>
            </div>
          </article>
        )}
        {etat === 'ok' && (precedent || suivant) && (
          <nav className="r-suite" aria-label="Rapports">
            {precedent ? <Link className="r-btn" to={`/rapport/${precedent.id}`} viewTransition>← {titre(precedent)}</Link> : <span />}
            {suivant && <Link className="r-btn" to={`/rapport/${suivant.id}`} viewTransition>{titre(suivant)} →</Link>}
          </nav>
        )}
      </main>
    </div>
  );
}
