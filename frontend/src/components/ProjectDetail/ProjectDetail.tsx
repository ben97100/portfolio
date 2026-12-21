import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { LanguageContext } from '../../context/LanguageContext';
import { assetUrl } from '../../utils/asset';
import { traduire } from '../../utils/textes';
import type { DetailsProjet, Projet, TexteProjet } from '../../types';
import { chargerProjet, chargerProjets, projetsDeSecours } from '../../data/projets';
import Introuvable from '../Rapport/Introuvable';
import { Captures, GraphiqueMesures } from './Preuves';
import '../Rapport/Rapport.css';

const TEXTES = {
  fr: {
    retour: '← Retour aux dossiers',
    chargement: 'Déchiffrement du dossier…',
    dossier: 'Dossier',
    stack: 'Stack',
    equipe: 'Équipe',
    solo: 'Solo',
    personnes: (n: number) => `${n} personnes`,
    code: 'Voir le code sur GitHub',
    codePrive: 'Code privé (projet d’école) : je le montre en entretien',
    codeEntreprise: 'Mission en entreprise : configuration et résultats détaillés restent confidentiels',
    demo: 'Voir le site',
    imprimer: 'Imprimer ou enregistrer en PDF',
    impression: 'Dossier extrait du portfolio de Benoît Maillot · étudiant Epitech La Réunion, en recherche de stage du 5 avril au 31 juillet 2027',
    precedent: 'Dossier précédent',
    suivant: 'Dossier suivant',
    sections: { contexte: 'Contexte', role: 'Mon rôle', realisations: 'Ce que j’ai fait', resultats: 'Résultats' },
  },
  en: {
    retour: '← Back to case files',
    chargement: 'Decrypting case file…',
    dossier: 'Case file',
    stack: 'Stack',
    equipe: 'Team',
    solo: 'Solo',
    personnes: (n: number) => `${n} people`,
    code: 'View the code on GitHub',
    codePrive: 'Private code (school project): I can walk you through it in an interview',
    codeEntreprise: 'Company assignment: detailed configuration and results stay confidential',
    demo: 'Visit the site',
    imprimer: 'Print or save as PDF',
    impression: 'Case file from Benoît Maillot’s portfolio · Epitech student in La Réunion, looking for an internship from 5 April to 31 July 2027',
    precedent: 'Previous case',
    suivant: 'Next case',
    sections: { contexte: 'Context', role: 'My role', realisations: 'What I did', resultats: 'Results' },
  },
};

export default function ProjectDetail() {
  const { id = '' } = useParams();
  const { language } = useContext(LanguageContext);
  const t = TEXTES[language];
  const [project, setProject] = useState<Projet | null>(null);
  const [etat, setEtat] = useState<'chargement' | 'ok' | 'erreur'>('chargement');
  const [liste, setListe] = useState(projetsDeSecours);

  useEffect(() => {
    let actif = true;
    setEtat('chargement');
    window.scrollTo(0, 0);
    void chargerProjet(id).then((data) => {
      if (!actif) return;
      setProject(data);
      setEtat(data ? 'ok' : 'erreur');
    });
    void chargerProjets().then((data) => actif && setListe(data));
    return () => {
      actif = false;
    };
  }, [id]);

  const index = liste.findIndex((p) => p.id === id);
  const precedent = index > 0 ? liste[index - 1] : null;
  const suivant = index >= 0 && index < liste.length - 1 ? liste[index + 1] : null;
  const titre = (p: Projet) => traduire<TexteProjet>(p, language).title;

  const titreDocument = project ? titre(project) : undefined;
  useEffect(() => {
    if (titreDocument) document.title = `${titreDocument} | Benoît Maillot`;
  }, [titreDocument]);

  if (etat === 'erreur') return <Introuvable />;

  const texte = project ? traduire<TexteProjet>(project, language) : null;
  const details = project?.details ? traduire<DetailsProjet>(project.details, language) : null;

  return (
    <div className="rapport">
      <main className="wrap" style={{ paddingTop: 48, paddingBottom: 96, maxWidth: 960 }}>
        <Link to="/#dossiers" className="r-btn r-imprimer-non" style={{ marginBottom: 48 }} viewTransition>{t.retour}</Link>

        {etat === 'chargement' && <p className="r-etat" role="status">{t.chargement}</p>}

        {etat === 'ok' && project && texte && (
          <article>
            {/* Visible seulement à l'impression : qui, comment me joindre, d'où vient la page. */}
            <p className="r-impression">
              {t.impression}
              <br />
              benoit.maillot@epitech.eu · https://ben97100.github.io/portfolio/project/{project.id}
            </p>
            <p className="r-kicker" style={{ marginBottom: 24 }}>{t.dossier} · {project.id}</p>
            <h1 className="display" style={{ fontSize: 'clamp(56px, 9vw, 120px)', lineHeight: 1.02, margin: 0 }}>{texte.title}</h1>
            <p className="r-lead" style={{ maxWidth: 760 }}>{texte.description}</p>

            {project.cover && (
              <img src={assetUrl(project.cover)} alt={texte.title} style={{ width: '100%', border: '2px solid var(--encre)', marginTop: 40 }} />
            )}

            <dl className="r-case__meta" style={{ marginTop: 40, border: '2px solid var(--encre)', background: 'var(--papier-clair)', fontSize: 14 }}>
              <dt>{t.stack}</dt>
              <dd>{(project.tags || []).join(' · ')}</dd>
              {project.team ? (
                <>
                  <dt>{t.equipe}</dt>
                  <dd>{project.team === 1 ? t.solo : t.personnes(project.team)}</dd>
                </>
              ) : null}
            </dl>

            {!!project.captures?.length && <Captures captures={project.captures} language={language} />}
            {project.mesures && <GraphiqueMesures mesures={project.mesures} language={language} />}

            {details?.contexte && (
              <div className="r-details">
                <section>
                  <h2>{t.sections.contexte.toUpperCase()}</h2>
                  <p>{details.contexte}</p>
                </section>
                {details.role && (
                  <section>
                    <h2>{t.sections.role.toUpperCase()}</h2>
                    <p>{details.role}</p>
                  </section>
                )}
                {!!details.realisations?.length && (
                  <section>
                    <h2>{t.sections.realisations.toUpperCase()}</h2>
                    <ul>{details.realisations.map((r) => <li key={r}>{r}</li>)}</ul>
                  </section>
                )}
                {!!details.resultats?.length && (
                  <section className="r-details__resultats">
                    <h2>{t.sections.resultats.toUpperCase()}</h2>
                    <ul>{details.resultats.map((r) => <li key={r}>{r}</li>)}</ul>
                  </section>
                )}
              </div>
            )}

            <div className="r-cta">
              {project.github ? (
                <a className="r-btn r-btn--plein" href={project.github} target="_blank" rel="noopener noreferrer">{t.code}</a>
              ) : (
                <p className="r-note r-code-prive">{project.entreprise ? t.codeEntreprise : t.codePrive}</p>
              )}
              {project.link && project.link !== '#' && (
                <a className="r-btn" href={project.link} target="_blank" rel="noopener noreferrer">{t.demo}</a>
              )}
              <button type="button" className="r-btn" onClick={() => window.print()}>{t.imprimer}</button>
            </div>
          </article>
        )}

        {etat === 'ok' && (precedent || suivant) && (
          <nav className="r-imprimer-non" aria-label={`${t.precedent} / ${t.suivant}`} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, marginTop: 72, paddingTop: 24, borderTop: '2px solid var(--encre)' }}>
            {precedent ? <Link className="r-btn" to={`/project/${precedent.id}`} viewTransition>← {titre(precedent)}</Link> : <span />}
            {suivant && <Link className="r-btn" to={`/project/${suivant.id}`} viewTransition>{titre(suivant)} →</Link>}
          </nav>
        )}
      </main>
    </div>
  );
}
