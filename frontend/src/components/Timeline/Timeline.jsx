import React from 'react';
import './Timeline.css';

const parcours = [
  { year: '2022', title: 'Début formation web', desc: 'Premiers projets HTML/CSS/JS.' },
  { year: '2023', title: 'Stage React', desc: 'Développement d’applications React.' },
  { year: '2024', title: 'Freelance', desc: 'Création de sites pour clients.' },
  { year: '2025', title: 'Portfolio', desc: 'Lancement du portfolio moderne.' },
];

export default function Timeline() {
  return (
    <section id="timeline" className="timeline-section">
      <h2 style={{textAlign:'center',marginBottom:'2rem'}}>Mon parcours</h2>
      <div className="timeline">
        {parcours.map((step, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <span className="timeline-year">{step.year}</span>
              <span className="timeline-title">{step.title}</span>
              <span className="timeline-desc">{step.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
