import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaProjectDiagram, FaCode, FaLaptopCode } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Stats.css';

const statsData = {
  fr: { title: 'En chiffres', projects: 'Projets', years: 'Années exp.', skills: 'Technologies' },
  en: { title: 'In numbers', projects: 'Projects', years: 'Years exp.', skills: 'Technologies' },
  es: { title: 'En cifras', projects: 'Proyectos', years: 'Años exp.', skills: 'Tecnologías' },
};

const stats = [
  { key: 'projects', value: 15, icon: FaProjectDiagram },
  { key: 'years', value: 4, icon: FaCode }, // Mis à jour à 4 ans
  { key: 'skills', value: 11, icon: FaLaptopCode }, // Mis à jour pour correspondre à ta liste de skills
];

export default function Stats() {
  const { language } = useContext(LanguageContext);
  const t = statsData[language] || statsData.fr;

  return (
    <section id="stats" className="stats-section">
      <div className="stats-container">
        <FadeIn>
          <h2 className="stats-title">{t.title}</h2>
        </FadeIn>
        
        <div className="stats-grid">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const label = t[stat.key];
            return (
              <FadeIn key={i} delay={i * 150}>
                <div className="stat-card">
                  <div className="stat-icon-wrapper">
                    <Icon className="stat-icon" />
                  </div>
                  <div className="stat-value">{stat.value}+</div>
                  <div className="stat-label">{label}</div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}