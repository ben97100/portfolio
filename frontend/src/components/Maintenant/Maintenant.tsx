import { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../context/LanguageContext';
import { EN_CE_MOMENT, MIS_A_JOUR } from '../../data/maintenant';
import '../Rapport/Rapport.css';

const TEXTES = {
  fr: { retour: '← Retour au rapport', kicker: 'Journal de bord', titre: 'En ce moment', maj: 'Mis à jour le', voir: 'Voir' },
  en: { retour: '← Back to the report', kicker: 'Logbook', titre: 'Right now', maj: 'Updated on', voir: 'See' },
};

/** Page « En ce moment » (une « now page ») : ce sur quoi je travaille, daté. */
export default function Maintenant() {
  const { language } = useContext(LanguageContext);
  const t = TEXTES[language];
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'long' }).format(new Date(`${MIS_A_JOUR}T12:00:00`));

  useEffect(() => {
    document.title = `${t.titre} | Benoît Maillot`;
  }, [t.titre]);

  return (
    <div className="rapport">
      <main id="contenu" className="wrap r-labo">
        <Link className="r-btn" to="/" viewTransition>{t.retour}</Link>
        <p className="r-kicker">{t.kicker}</p>
        <h1 className="display">{t.titre}</h1>
        <p className="r-note">{t.maj} <time dateTime={MIS_A_JOUR}>{date}</time></p>
        <ol className="r-maintenant">
          {EN_CE_MOMENT[language].map((e) => (
            <li key={e.titre}>
              <h2>{e.titre}</h2>
              <p>{e.texte}</p>
              {e.lien && <Link className="r-lien" to={e.lien} viewTransition>{t.voir} →</Link>}
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
