import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import FadeIn from '../Animations/FadeIn';
import './Skills.css';

const skillsData = [
  'React', 'JavaScript', 'Node.js', 'Python', 
  'C/C++', 'Java', 'PostgreSQL', 'MongoDB', 
  'Docker', 'Git', 'Figma'
];

const titles = { 
  fr: 'Compétences', 
  en: 'Skills', 
  es: 'Habilidades' 
};

export default function Skills() {
  const { language } = useContext(LanguageContext);
  const title = titles[language] || titles.fr;

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <FadeIn>
          <h2 className="skills-title">{title}</h2>
        </FadeIn>
        
        <div className="skills-grid">
          {skillsData.map((skill, i) => (
            <FadeIn key={i} delay={i * 50}>
              <div className="skill-badge">
                {skill}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}