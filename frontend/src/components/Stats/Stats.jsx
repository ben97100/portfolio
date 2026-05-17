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
  { key: 'projects', value: 10, icon: FaProjectDiagram },
  { key: 'years', value: 2, icon: FaCode },
  { key: 'skills', value: 8, icon: FaLaptopCode },
];

export default function Stats() {
  const { language } = useContext(LanguageContext);
  const t = statsData[language] || statsData.fr;

  return (
    <section id="stats" className="py-16 bg-gradient-to-br from-blue-800 to-cyan-700">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-extrabold text-white mb-6">{t.title}</h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const label = t[stat.key];
            return (
              <FadeIn key={i} delay={i * 150}>
                <div className="bg-white/6 rounded-2xl p-6 shadow-lg flex flex-col items-center gap-3">
                  <div className="p-3 bg-cyan-400 rounded-xl text-blue-900 shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-3xl font-extrabold text-white">{stat.value}+</div>
                  <div className="text-sm text-white/80">{label}</div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}