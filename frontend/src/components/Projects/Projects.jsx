import React, { useContext, useState } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Projects.css';

const projectsData = {
  fr: [
    { title: 'Portfolio React', description: 'Site portfolio moderne avec React, Vite, multilingue et mode sombre.', image: '/assets/projects/portfolio.jpg', link: 'https://benoitmaillot.github.io/portfolio-react/', github: 'https://github.com/benoitmaillot/portfolio-react', tags: ['React', 'Vite', 'JavaScript'], category: 'frontend' },
    { title: 'TARDIS', description: 'Prédiction des retards de trains pour la SNCF avec dashboard Streamlit.', image: '/assets/projects/tardis.jpg', link: '#', github: 'https://github.com/EpitechBachelorPromo2028/B-DAT-200-RUN-2-1-tardis-1', tags: ['Python', 'Streamlit', 'ML'], category: 'backend' },
    { title: 'NextBuy', description: 'Plateforme e-commerce complète pour les courses en ligne.', image: '/assets/projects/nextbuy.jpg', link: '#', github: 'https://github.com/benoitmaillot/B-DAT-201-RUN-2-1-nextbuy-1', tags: ['React', 'Node.js', 'MongoDB'], category: 'fullstack' },
    { title: 'Todo App', description: 'Application de gestion de tâches avec stockage local et filtres.', image: '/assets/projects/todo.jpg', link: '#', github: 'https://github.com/benoitmaillot/todo-app', tags: ['React', 'Localstorage', 'CSS'], category: 'frontend' },
    { title: 'Yowl', description: 'Application de notation et review de films (Projet Epitech).', image: '/assets/projects/yowl.jpg', link: '#', github: 'https://github.com/benoitmaillot/B-TBM-100-RUN-1-1-yowl-3', tags: ['React', 'API', 'Web'], category: 'fullstack' },
  ],
  en: [
    { title: 'React Portfolio', description: 'Modern portfolio with React, Vite, multilingual and dark mode.', image: '/assets/projects/portfolio.jpg', link: 'https://benoitmaillot.github.io/portfolio-react/', github: 'https://github.com/benoitmaillot/portfolio-react', tags: ['React', 'Vite', 'JavaScript'], category: 'frontend' },
    { title: 'TARDIS', description: 'Train delay prediction for SNCF with Streamlit dashboard.', image: '/assets/projects/tardis.jpg', link: '#', github: 'https://github.com/EpitechBachelorPromo2028/B-DAT-200-RUN-2-1-tardis-1', tags: ['Python', 'Streamlit', 'ML'], category: 'backend' },
    { title: 'NextBuy', description: 'Full e-commerce platform for online shopping.', image: '/assets/projects/nextbuy.jpg', link: '#', github: 'https://github.com/benoitmaillot/B-DAT-201-RUN-2-1-nextbuy-1', tags: ['React', 'Node.js', 'MongoDB'], category: 'fullstack' },
    { title: 'Todo App', description: 'Task management app with local storage and filters.', image: '/assets/projects/todo.jpg', link: '#', github: 'https://github.com/benoitmaillot/todo-app', tags: ['React', 'Localstorage', 'CSS'], category: 'frontend' },
    { title: 'Yowl', description: 'Movie rating and review application (Epitech Project).', image: '/assets/projects/yowl.jpg', link: '#', github: 'https://github.com/benoitmaillot/B-TBM-100-RUN-1-1-yowl-3', tags: ['React', 'API', 'Web'], category: 'fullstack' },
  ],
};

const categories = {
  fr: { all: 'Tous', frontend: 'Frontend', backend: 'Backend', fullstack: 'Full Stack' },
  en: { all: 'All', frontend: 'Frontend', backend: 'Backend', fullstack: 'Full Stack' },
};

export default function Projects() {
  const { language } = useContext(LanguageContext);
  const [filter, setFilter] = useState('all');
  
  const t = projectsData[language] || projectsData.fr;
  const cats = categories[language] || categories.fr;
  
  const filteredData = filter === 'all' ? t : t.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <FadeIn>
        <h2 className="section-title">{language === 'fr' ? 'Mes Projets' : 'My Projects'}</h2>
      </FadeIn>

      <div className="filter-container">
        {Object.entries(cats).map(([key, label]) => (
          <button 
            key={key} 
            className={`filter-btn ${filter === key ? 'active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredData.map((p, i) => (
          <FadeIn key={i} delay={i * 100}>
            <div className="project-card">
              <div className="project-image">
                <img src={p.image} alt={p.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={p.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                    <a href={p.link} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /></a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}