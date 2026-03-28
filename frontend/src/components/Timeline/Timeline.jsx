import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import FadeIn from '../Animations/FadeIn';
import './Timeline.css';

const timelineData = {
  fr: {
    title: 'Mon Parcours',
    experiences: [
      { year: '2025 - 2028', title: 'Bachelor en Informatique', company: 'Epitech, Réunion', desc: 'Expertise en développement logiciel et innovation.'},
      { year: '2022 - 2024', title: 'Baccalauréat Scientifique', company: 'Lycée Mahatma Gandhi', desc: 'Spécialité Mathématiques et Sciences.'},
    ],
  },
  en: {
    title: 'My Journey',
    experiences: [
      { year: '2025 - 2028', title: 'Bachelor of Computer Science', company: 'Epitech, Reunion', desc: 'Expertise in software development and innovation.'},
      { year: '2022 - 2024', title: 'Scientific High School Diploma', company: 'Mahatma Gandhi High School', desc: 'Specializing in Mathematics and Sciences.'},
    ],
  },
};

export default function Timeline() {
  const { language } = useContext(LanguageContext);
  const t = timelineData[language] || timelineData.fr;

  return (
    <section id="timeline" className="timeline-section">
      <div className="timeline-container">
        <FadeIn>
          <h2 className="timeline-title">{t.title}</h2>
        </FadeIn>

        <div className="timeline-main">
          {/* La ligne verticale centrale */}
          <div className="timeline-line"></div>

          {t.experiences.map((exp, i) => (
            <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
              <FadeIn delay={i * 200}>
                <div className="timeline-content">
                  <div className="timeline-dot"></div>
                  <span className="timeline-year">{exp.year}</span>
                  <h3 className="timeline-exp-title">{exp.title}</h3>
                  <h4 className="timeline-company">{exp.company}</h4>
                  <p className="timeline-desc">{exp.desc}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}