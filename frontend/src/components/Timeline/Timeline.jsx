import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaBriefcase, FaCode, FaLaptopCode, FaServer, FaShieldAlt } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Timeline.css';

const timelineData = {
  fr: {
    badge: 'Mon parcours',
    title: 'Expérience professionnelle',
    items: [
      { year: '2024 - Present', role: 'Développeur Full Stack', company: 'Projets Epitech', type: 'stage', icon: FaCode, desc: 'Développement de projets web et applications React, Node.js, PostgreSQL' },
      { year: '2023', role: 'Développeur Web', company: 'Stage - Entreprise locale', type: 'stage', icon: FaLaptopCode, desc: 'Création de sites web et maintenance' },
      { year: '2022', role: 'Initiation à la cybersécurité', company: 'Epitech', type: 'formation', icon: FaShieldAlt, desc: 'Premiers pas en sécurité informatique et OWASP' },
    ]
  },
  en: {
    badge: 'My journey',
    title: 'Professional experience',
    items: [
      { year: '2024 - Present', role: 'Full Stack Developer', company: 'Epitech Projects', type: 'stage', icon: FaCode, desc: 'Development of web projects and React, Node.js, PostgreSQL applications' },
      { year: '2023', role: 'Web Developer', company: 'Internship - Local company', type: 'stage', icon: FaLaptopCode, desc: 'Website creation and maintenance' },
      { year: '2022', role: 'Cybersecurity introduction', company: 'Epitech', type: 'formation', icon: FaShieldAlt, desc: 'First steps in IT security and OWASP' },
    ]
  },
};

export default function Timeline() {
  const { language } = useContext(LanguageContext);
  const t = timelineData[language] || timelineData.fr;

  return (
    <section id="timeline" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <FaBriefcase />
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
          </div>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400" />

          {t.items.map((item, i) => {
            const Icon = item.icon;
            const isLeft = i % 2 === 0;
            return (
              <FadeIn key={i} delay={i * 150}>
                <div className={`relative flex items-center mb-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 hover:border-cyan-300/30 transition-all duration-300 ml-16 md:ml-0 group">
                      <span className="inline-block px-3 py-1 bg-cyan-400/20 text-cyan-200 text-xs font-semibold rounded-full mb-2">{item.year}</span>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">{item.role}</h3>
                      <p className="text-cyan-200 font-medium">{item.company}</p>
                      <p className="text-white/70 text-sm mt-2">{item.desc}</p>
                      <span className={`inline-block mt-3 text-xs px-2 py-1 rounded ${item.type === 'stage' ? 'bg-green-400/20 text-green-200' : 'bg-blue-400/20 text-blue-200'}`}>
                        {item.type === 'stage' ? (language === 'fr' ? 'Stage' : 'Internship') : (language === 'fr' ? 'Formation' : 'Training')}
                      </span>
                    </div>
                  </div>
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/30 z-10">
                    <Icon className="text-blue-950 text-lg" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}