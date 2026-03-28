import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaUniversity, FaGraduationCap } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn'; // Importe ton nouveau composant d'animation
import './Certifications.css';

const certData = {
  fr: {
    title: 'Parcours & Certifications',
    edu: [
      { year: '2025 - 2028', school: 'Epitech, Reunion', degree: 'Bachelor', level: 'Bac +3', icon: 'epi' },
      { year: '2021 - 2024', school: 'Lycée Mahatma Gandhi', degree: 'BACCALAUREATE', level: 'Bac', icon: 'high' },
    ],
  },
  en: {
    title: 'Education & Certifications',
    edu: [
      { year: '2025 - 2028', school: 'Epitech, Reunion', degree: 'Bachelor', level: 'Bac +3', icon: 'epi' },
      { year: '2021 - 2024', school: 'Lycée Mahatma Gandhi', degree: 'BACCALAUREATE', level: 'High School', icon: 'high' },
    ],
  },
};

export default function Certifications() {
  const { language } = useContext(LanguageContext);
  const t = certData[language] || certData.fr;

  return (
    <section id="certifications" className="cert-section">
      <FadeIn>
        <h2 className="cert-title">{t.title}</h2>
      </FadeIn>

      <div className="timeline-container">
        {t.edu.map((e, i) => (
          <FadeIn key={i} delay={i * 200}>
            <div className="timeline-item">
              <div className="timeline-dot">
                {e.icon === 'epi' ? <FaGraduationCap /> : <FaUniversity />}
              </div>
              
              <div className="timeline-content">
                <span className="cert-year">{e.year}</span>
                <h3 className="cert-degree">{e.degree}</h3>
                <p className="cert-school">{e.school}</p>
                {e.level && <span className="cert-level">{e.level}</span>}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}