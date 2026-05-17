import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import FadeIn from '../Animations/FadeIn';
import './Skills.css';

const skillsData = [
  { name: 'React', desc: "Library for building interactive UIs — components, hooks and SPA patterns." },
  { name: 'JavaScript', desc: "Vanilla JS, ES6+, DOM, asynchronous programming and web APIs." },
  { name: 'Node.js', desc: "Server-side JavaScript, REST APIs, and lightweight backend services." },
  { name: 'Python', desc: "Scripting, data tooling and simple backend scripts; used for automation and ML prototypes." },
  { name: 'PostgreSQL', desc: "Reliable relational DB with strong querying and transactions support." },
  { name: 'Docker', desc: "Containerization for predictable environments and deployments." },
  { name: 'Git', desc: "Version control workflow: branching, PRs, rebases and release flows." },
  { name: 'Figma', desc: "UI/UX design and prototyping for pixel-perfect interfaces." }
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
    <section id="skills" className="py-16 bg-gradient-to-br from-blue-800 to-cyan-700">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-extrabold text-white mb-6">{title}</h2>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skillsData.map((skill, i) => (
            <FadeIn key={i} delay={i * 50}>
              <div className="relative group" role="listitem">
                <div className="skill-badge bg-white/6 text-white py-3 px-4 rounded-xl text-center shadow hover:scale-105 transform transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-300" tabIndex={0} aria-label={skill.name}>
                  {skill.name}
                </div>
                <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 absolute left-1/2 -translate-x-1/2 mt-2 w-48 bg-blue-900/95 text-white rounded-lg p-3 text-sm shadow-lg z-20">
                  {skill.desc}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}