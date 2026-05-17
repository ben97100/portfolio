import React, { useContext, useState } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Projects.css';

const projectsData = {
  fr: [
    { title: 'Portfolio React', description: 'Site portfolio moderne avec React, Vite, multilingue et mode sombre.', link: 'https://benoitmaillot.github.io/portfolio-react/', github: 'https://github.com/benoitmaillot/portfolio-react', tags: ['React', 'Vite', 'JavaScript'], category: 'frontend' },
    { title: 'TARDIS', description: 'Prédiction des retards de trains pour la SNCF avec dashboard Streamlit.', link: '#', github: 'https://github.com/EpitechBachelorPromo2028/B-DAT-200-RUN-2-1-tardis-1', tags: ['Python', 'Streamlit', 'ML'], category: 'DATA IA' },
    { title: 'NextBuy', description: 'Plateforme e-commerce complète pour les courses en ligne.', link: '#', github: 'https://github.com/benoitmaillot/B-DAT-201-RUN-2-1-nextbuy-1', tags: ['React', 'Node.js', 'MongoDB'], category: 'DATA IA' },
    { title: 'Todo App', description: 'Application de gestion de tâches avec stockage local et filtres.', link: '#', github: 'https://github.com/benoitmaillot/todo-app', tags: ['React', 'Localstorage', 'CSS'], category: 'frontend' },
    { title: 'Yowl', description: 'Application de notation et review de films (Projet Epitech).', link: '#', github: 'https://github.com/benoitmaillot/B-TBM-100-RUN-1-1-yowl-3', tags: ['React', 'API', 'Web'], category: 'marketing' },
    { title: 'Owasp challenge', description: 'Challenge de cybersécurité OWASP avec vulnérabilités à exploiter.', link: '#', github: 'https://github.com/benoitmaillot/owasp-challenge', tags: ['Python', 'Security', 'Web'], category: 'cybersecurity' }
  ],
  en: [
    { title: 'React Portfolio', description: 'Modern portfolio with React, Vite, multilingual and dark mode.', link: 'https://benoitmaillot.github.io/portfolio-react/', github: 'https://github.com/benoitmaillot/portfolio-react', tags: ['React', 'Vite', 'JavaScript'], category: 'frontend' },
    { title: 'TARDIS', description: 'Train delay prediction for SNCF with Streamlit dashboard.', link: '#', github: 'https://github.com/EpitechBachelorPromo2028/B-DAT-200-RUN-2-1-tardis-1', tags: ['Python', 'Streamlit', 'ML'], category: 'DATA IA' },
    { title: 'NextBuy', description: 'Full e-commerce platform for online shopping.', link: '#', github: 'https://github.com/benoitmaillot/B-DAT-201-RUN-2-1-nextbuy-1', tags: ['React', 'Node.js', 'MongoDB'], category: 'DATA IA' },
    { title: 'Todo App', description: 'Task management app with local storage and filters.', link: '#', github: 'https://github.com/benoitmaillot/todo-app', tags: ['React', 'Localstorage', 'CSS'], category: 'frontend' },
    { title: 'Yowl', description: 'Movie rating and review application (Epitech Project).', link: '#', github: 'https://github.com/benoitmaillot/B-TBM-100-RUN-1-1-yowl-3', tags: ['React', 'API', 'Web'], category: 'marketing' },
    { title: 'Owasp challenge', description: 'OWASP cybersecurity challenge with exploitable vulnerabilities.', link: '#', github: 'https://github.com/benoitmaillot/owasp-challenge', tags: ['Python', 'Security', 'Web'], category: 'cybersecurity' }
  ],
};

const categories = {
  fr: { all: 'Tous', frontend: 'Frontend', backend: 'DATA IA', cybersecurity: 'Cybersécurité', marketing: 'Marketing' },
  en: { all: 'All', frontend: 'Frontend', backend: 'DATA IA', cybersecurity: 'Cybersecurity', marketing: 'Marketing' },
};

export default function Projects() {
  const { language } = useContext(LanguageContext);
  const [filter, setFilter] = useState('all');
  
  const t = projectsData[language] || projectsData.fr;
  const cats = categories[language] || categories.fr;
  
  const filteredData = filter === 'all' ? t : t.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-16 bg-gradient-to-br from-blue-900 to-blue-700">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">{language === 'fr' ? 'Mes Projets' : 'My Projects'}</h2>
        </FadeIn>

        <div className="flex flex-wrap gap-3 mb-8">
          {Object.entries(cats).map(([key, label]) => (
            <button 
              key={key} 
              className={`px-3 py-2 rounded-full text-sm font-medium ${filter === key ? 'bg-cyan-400 text-blue-900 shadow-lg' : 'bg-white/10 text-white'} focus:outline-none focus:ring-2 focus:ring-cyan-300 transition-all`}
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredData.map((p, i) => (
            <FadeIn key={i} delay={i * 100}>
              <article className="group relative bg-white/6 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-white/10 overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-inner">{p.title.split(' ').slice(0,2).map(w => w[0]).join('')}</div>
                  <div className="flex-1">
                    <h3 className="text-white text-lg font-bold mb-1">{p.title}</h3>
                    <p className="text-white/80 text-sm mb-3 line-clamp-3">{p.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {p.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs bg-white/10 text-white px-2 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                    <div className="flex gap-3 items-center">
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-cyan-300" aria-label="GitHub">
                        <FaGithub />
                      </a>
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-cyan-300" aria-label="Live site">
                        <FaExternalLinkAlt />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Overlay détaillé visible au survol */}
                <div className="pointer-events-none absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                  <div className="max-w-full text-center text-white">
                    <h4 className="text-xl font-bold mb-2">{p.title}</h4>
                    <p className="mb-4 text-white/90">{p.description}</p>
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {p.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs bg-white/10 text-white px-2 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                    <div className="flex justify-center gap-4">
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition">Voir le repo</a>
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-cyan-400 text-blue-900 rounded-lg hover:opacity-90 transition">Visiter</a>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}