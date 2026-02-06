import { useLanguage } from '../../hooks';
import './Timeline.css';

const TIMELINE_EVENTS = [
  {
    year: '2026',
    titleFR: 'Portfolio v2',
    titleEN: 'Portfolio v2',
    descFR: 'Refonte complète avec React 19, animations 3D et PWA.',
    descEN: 'Complete redesign with React 19, 3D animations and PWA.',
    type: 'dev',
    icon: '🚀',
  },
  {
    year: '2025',
    titleFR: 'DJ @ Sakifo Festival',
    titleEN: 'DJ @ Sakifo Festival',
    descFR: 'Mix sur la scène électro du plus grand festival de La Réunion.',
    descEN: 'Mix on the electro stage of Reunion\'s biggest festival.',
    type: 'dj',
    icon: '🎵',
  },
  {
    year: '2025',
    titleFR: 'Stage Développeur Full-Stack',
    titleEN: 'Full-Stack Developer Internship',
    descFR: 'Stage de 6 mois en entreprise. React, Node.js, PostgreSQL.',
    descEN: '6-month internship. React, Node.js, PostgreSQL.',
    type: 'dev',
    icon: '💼',
  },
  {
    year: '2024',
    titleFR: 'Début Epitech',
    titleEN: 'Started Epitech',
    descFR: 'Intégration de l\'école d\'informatique Epitech Réunion.',
    descEN: 'Joined Epitech Reunion computer science school.',
    type: 'edu',
    icon: '🎓',
  },
  {
    year: '2023',
    titleFR: 'Première prestation DJ',
    titleEN: 'First DJ gig',
    descFR: 'Premier set en public lors d\'une soirée privée.',
    descEN: 'First public set at a private party.',
    type: 'dj',
    icon: '🎧',
  },
  {
    year: '2022',
    titleFR: 'Découverte du code',
    titleEN: 'Discovered coding',
    descFR: 'Premiers pas en HTML/CSS et JavaScript en autodidacte.',
    descEN: 'First steps in HTML/CSS and JavaScript, self-taught.',
    type: 'dev',
    icon: '💡',
  },
];

/**
 * Timeline verticale du parcours
 */
const Timeline = ({ className = '' }) => {
  const { lang } = useLanguage();

  const t = {
    FR: {
      eyebrow: 'Parcours',
      title: 'Mon histoire',
      subtitle: 'Les étapes clés de mon évolution',
    },
    EN: {
      eyebrow: 'Journey',
      title: 'My story',
      subtitle: 'Key milestones of my evolution',
    },
  };

  const content = t[lang] || t.FR;

  return (
    <section id="timeline" className={`timeline ${className}`}>
      <div className="timeline__container">
        <div className="timeline__header">
          <span className="timeline__eyebrow">{content.eyebrow}</span>
          <h2 className="timeline__title">{content.title}</h2>
          <p className="timeline__subtitle">{content.subtitle}</p>
        </div>

        <div className="timeline__track">
          <div className="timeline__line" />
          
          {TIMELINE_EVENTS.map((event, index) => (
            <div 
              key={index} 
              className={`timeline__item timeline__item--${event.type} ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline__dot">
                <span>{event.icon}</span>
              </div>
              <div className="timeline__card">
                <span className="timeline__year">{event.year}</span>
                <h3 className="timeline__card-title">
                  {lang === 'EN' ? event.titleEN : event.titleFR}
                </h3>
                <p className="timeline__card-desc">
                  {lang === 'EN' ? event.descEN : event.descFR}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
