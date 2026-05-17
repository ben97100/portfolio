import React, { useContext, useState } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import { assetUrl } from '../../utils/asset';
import './Projects.css';

const projectsData = {
  fr: [
    { title: 'Portfolio React', description: 'Site portfolio moderne avec React, Vite, multilingue et mode sombre.', link: 'https://benoitmaillot.github.io/portfolio-react/', github: 'https://github.com/benoitmaillot/portfolio-react', tags: ['React', 'Vite', 'JavaScript'], category: 'frontend', cover: 'assets/projects/portfolio-react.jpg' },
    { title: 'TARDIS', description: 'Prédiction des retards de trains pour la SNCF avec dashboard Streamlit.', link: '#', github: 'https://github.com/EpitechBachelorPromo2028/B-DAT-200-RUN-2-1-tardis-1', tags: ['Python', 'Streamlit', 'ML'], category: 'DATA IA', cover: 'assets/projects/tardis.jpg' },
    { title: 'NextBuy', description: 'Plateforme e-commerce complète pour les courses en ligne.', link: '#', github: 'https://github.com/benoitmaillot/B-DAT-201-RUN-2-1-nextbuy-1', tags: ['React', 'Node.js', 'MongoDB'], category: 'DATA IA', cover: 'assets/projects/nextbuy.jpg' },
    { title: 'Todo App', description: 'Application de gestion de tâches avec stockage local et filtres.', link: '#', github: 'https://github.com/benoitmaillot/todo-app', tags: ['React', 'Localstorage', 'CSS'], category: 'frontend', cover: 'assets/projects/todo-app.jpg' },
    { title: 'Yowl', description: 'Application de notation et review de films (Projet Epitech).', link: '#', github: 'https://github.com/benoitmaillot/B-TBM-100-RUN-1-1-yowl-3', tags: ['React', 'API', 'Web'], category: 'marketing', cover: 'assets/projects/yowl.jpg' },
    { title: 'Owasp challenge', description: 'Challenge de cybersécurité OWASP avec vulnérabilités à exploiter.', link: '#', github: 'https://github.com/benoitmaillot/owasp-challenge', tags: ['Python', 'Security', 'Web'], category: 'cybersecurity', cover: 'assets/projects/owasp-challenge.jpg' }
  ],
  en: [
    { title: 'React Portfolio', description: 'Modern portfolio with React, Vite, multilingual and dark mode.', link: 'https://benoitmaillot.github.io/portfolio-react/', github: 'https://github.com/benoitmaillot/portfolio-react', tags: ['React', 'Vite', 'JavaScript'], category: 'frontend', cover: 'assets/projects/portfolio-react.jpg' },
    { title: 'TARDIS', description: 'Train delay prediction for SNCF with Streamlit dashboard.', link: '#', github: 'https://github.com/EpitechBachelorPromo2028/B-DAT-200-RUN-2-1-tardis-1', tags: ['Python', 'Streamlit', 'ML'], category: 'DATA IA', cover: 'assets/projects/tardis.jpg' },
    { title: 'NextBuy', description: 'Full e-commerce platform for online shopping.', link: '#', github: 'https://github.com/benoitmaillot/B-DAT-201-RUN-2-1-nextbuy-1', tags: ['React', 'Node.js', 'MongoDB'], category: 'DATA IA', cover: 'assets/projects/nextbuy.jpg' },
    { title: 'Todo App', description: 'Task management app with local storage and filters.', link: '#', github: 'https://github.com/benoitmaillot/todo-app', tags: ['React', 'Localstorage', 'CSS'], category: 'frontend', cover: 'assets/projects/todo-app.jpg' },
    { title: 'Yowl', description: 'Movie rating and review application (Epitech Project).', link: '#', github: 'https://github.com/benoitmaillot/B-TBM-100-RUN-1-1-yowl-3', tags: ['React', 'API', 'Web'], category: 'marketing', cover: 'assets/projects/yowl.jpg' },
    { title: 'Owasp challenge', description: 'OWASP cybersecurity challenge with exploitable vulnerabilities.', link: '#', github: 'https://github.com/benoitmaillot/owasp-challenge', tags: ['Python', 'Security', 'Web'], category: 'cybersecurity', cover: 'assets/projects/owasp-challenge.jpg' }
  ],
};

const categories = {
  fr: { all: 'Tous', frontend: 'Frontend', backend: 'DATA IA', cybersecurity: 'Cybersécurité', marketing: 'Marketing' },
  en: { all: 'All', frontend: 'Frontend', backend: 'DATA IA', cybersecurity: 'Cybersecurity', marketing: 'Marketing' },
};

export default function Projects() {
  const { language } = useContext(LanguageContext);
  const [filter, setFilter] = useState('all');
  const [brokenCovers, setBrokenCovers] = useState({});
  
  const t = projectsData[language] || projectsData.fr;
  const cats = categories[language] || categories.fr;
  
  const filteredData = filter === 'all' ? t : t.filter(p => p.category === filter);
  const featuredProject = filteredData[0] || t[0];
  const projectCount = filteredData.length;

  const isBroken = (key) => Boolean(brokenCovers[key]);
  const markBroken = (key) => setBrokenCovers((current) => ({ ...current, [key]: true }));

  return (
    <section id="projects" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.20),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              {language === 'fr' ? 'Sélection de travaux' : 'Selected work'}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">
              {language === 'fr' ? 'Mes Projets' : 'My Projects'}
            </h2>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-white/75">
              {language === 'fr'
                ? 'Chaque carte est pensée pour fonctionner avec ou sans capture. Si tu ajoutes tes images dans public/assets/projects, elles seront affichées automatiquement.'
                : 'Each card is designed to work with or without screenshots. If you add images in public/assets/projects, they will show automatically.'}
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-3 mb-10">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-lg">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">{language === 'fr' ? 'Affichés' : 'Visible'}</p>
            <p className="mt-2 text-3xl font-black text-white">{projectCount}</p>
            <p className="mt-2 text-sm text-white/70">{language === 'fr' ? 'Projets selon ton filtre actuel' : 'Projects in the active filter'}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-lg">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">{language === 'fr' ? 'Visuels' : 'Visuals'}</p>
            <p className="mt-2 text-3xl font-black text-white">100%</p>
            <p className="mt-2 text-sm text-white/70">{language === 'fr' ? 'Prêt pour tes captures d’écran' : 'Ready for your screenshots'}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-lg">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">{language === 'fr' ? 'Style' : 'Style'}</p>
            <p className="mt-2 text-3xl font-black text-white">Glass</p>
            <p className="mt-2 text-sm text-white/70">{language === 'fr' ? 'Cartes plus lisibles et plus premium' : 'Cleaner, more premium cards'}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          {Object.entries(cats).map(([key, label]) => (
            <button 
              key={key} 
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${filter === key ? 'bg-cyan-400 text-blue-950 border-cyan-300 shadow-lg shadow-cyan-400/20' : 'bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/20'}`}
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
            >
              {label}
            </button>
          ))}
        </div>

        {featuredProject && (
          <FadeIn>
            <article className="mb-10 overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_24px_90px_rgba(2,12,27,0.35)]">
              <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="relative min-h-[320px] bg-slate-950">
                  {featuredProject.cover && !isBroken(`${featuredProject.title}-featured`) ? (
                    <img
                      src={assetUrl(featuredProject.cover)}
                      alt={featuredProject.title}
                      className="h-full w-full object-cover"
                      onError={() => markBroken(`${featuredProject.title}-featured`)}
                    />
                  ) : (
                    <div className="flex min-h-[320px] items-end bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.28),_transparent_35%),linear-gradient(135deg,_rgba(14,165,233,0.35),_rgba(15,23,42,1))] p-8">
                      <div>
                        <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
                          {language === 'fr' ? 'Projet à la une' : 'Featured project'}
                        </span>
                        <h3 className="mt-4 text-4xl font-black text-white">{featuredProject.title}</h3>
                        <p className="mt-3 max-w-xl text-white/80">{featuredProject.description}</p>
                      </div>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-xs font-semibold text-cyan-100 backdrop-blur">
                    {featuredProject.category}
                  </div>
                </div>

                <div className="p-7 md:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">{language === 'fr' ? 'À explorer' : 'Explore it'}</p>
                    <h3 className="mt-3 text-2xl md:text-3xl font-black text-white">{featuredProject.title}</h3>
                    <p className="mt-4 text-white/75 leading-7">{featuredProject.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {featuredProject.tags.map((tag, idx) => (
                        <span key={idx} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={featuredProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                      <FaGithub />
                      GitHub
                    </a>
                    <a href={featuredProject.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-blue-950 transition hover:bg-cyan-300">
                      <FaExternalLinkAlt />
                      Live
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </FadeIn>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredData.slice(1).map((p, i) => (
            <FadeIn key={i} delay={i * 100}>
              <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-cyan-400/10">
                <div className="relative mb-5 h-52 overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                  {p.cover && !isBroken(`${p.title}-${i}`) ? (
                    <img
                      src={assetUrl(p.cover)}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={() => markBroken(`${p.title}-${i}`)}
                    />
                  ) : (
                    <div className="flex h-full items-end bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.25),_transparent_35%),linear-gradient(135deg,_rgba(14,165,233,0.35),_rgba(30,41,59,1))] p-5">
                      <div>
                        <div className="mb-3 inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100 border border-white/10">
                          {p.category}
                        </div>
                        <h3 className="text-2xl font-black text-white">{p.title}</h3>
                        <p className="mt-2 max-w-sm text-sm text-white/75">{p.description}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-sm leading-6 text-white/75">{p.description}</p>
                  </div>
                  <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200 text-sm font-black border border-white/10">
                    {p.title.split(' ').slice(0, 2).map((word) => word[0]).join('')}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 my-5">
                  {p.tags.map((tag, idx) => (
                    <span key={idx} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 items-center">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15" aria-label="GitHub">
                    <FaGithub />
                    GitHub
                  </a>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-blue-950 transition hover:bg-cyan-300" aria-label="Live site">
                    <FaExternalLinkAlt />
                    Live
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}