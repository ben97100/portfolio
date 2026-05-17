import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaReact, FaJs, FaNodeJs, FaPython, FaDocker, FaGitAlt, FaFigma } from 'react-icons/fa';
import { SiPostgresql } from 'react-icons/si';
import FadeIn from '../Animations/FadeIn';
import './Skills.css';

const skillsData = [
  { name: 'React', icon: FaReact, color: '#61DAFB', desc: "Library for building interactive UIs — components, hooks and SPA patterns." },
  { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', desc: "Vanilla JS, ES6+, DOM, asynchronous programming and web APIs." },
  { name: 'Node.js', icon: FaNodeJs, color: '#339933', desc: "Server-side JavaScript, REST APIs, and lightweight backend services." },
  { name: 'Python', icon: FaPython, color: '#3776AB', desc: "Scripting, data tooling and simple backend scripts; used for automation and ML prototypes." },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791', desc: "Reliable relational DB with strong querying and transactions support." },
  { name: 'Docker', icon: FaDocker, color: '#2496ED', desc: "Containerization for predictable environments and deployments." },
  { name: 'Git', icon: FaGitAlt, color: '#F05032', desc: "Version control workflow: branching, PRs, rebases and release flows." },
  { name: 'Figma', icon: FaFigma, color: '#F24E1E', desc: "UI/UX design and prototyping for pixel-perfect interfaces." }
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
    <section id="skills" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              {language === 'fr' ? 'Expertise technique' : 'Technical expertise'}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{title}</h2>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-white/75">
              {language === 'fr'
                ? 'Technologies et outils que je maîtrise au quotidien pour créer des expériences web modernes et performantes.'
                : 'Technologies and tools I master daily to create modern, performant web experiences.'}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skillsData.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <FadeIn key={i} delay={i * 50}>
                <div className="relative group" role="listitem">
                  <div className="skill-badge bg-white/5 border border-white/10 text-white py-4 px-4 rounded-2xl text-center shadow hover:scale-105 hover:bg-white/10 hover:border-cyan-300/30 transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 backdrop-blur-xl" tabIndex={0} aria-label={skill.name}>
                    <Icon className="text-3xl mb-2 mx-auto" style={{ color: skill.color }} />
                    <span className="block font-semibold">{skill.name}</span>
                  </div>
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 absolute left-1/2 -translate-x-1/2 mt-2 w-56 bg-slate-900/95 text-white rounded-xl p-4 text-sm shadow-xl z-20 border border-white/10">
                    <p>{skill.desc}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}