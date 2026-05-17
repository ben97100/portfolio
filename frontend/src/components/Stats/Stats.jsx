import React, { useContext, useState, useEffect, useRef } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaProjectDiagram, FaCode, FaLaptopCode, FaCoffee } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Stats.css';

function AnimatedCounter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}</span>;
}

const statsData = {
  fr: { badge: 'En chiffres', title: 'Mon parcours', projects: 'Projets', years: "Années d'exp.", skills: 'Technologies', coffee: 'Tasses de café' },
  en: { badge: 'In numbers', title: 'My journey', projects: 'Projects', years: 'Years exp.', skills: 'Technologies', coffee: 'Coffee cups' },
  es: { badge: 'En cifras', title: 'Mi trayectoria', projects: 'Proyectos', years: 'Años exp.', skills: 'Tecnologías', coffee: 'Tazas de café' },
};

const stats = [
  { key: 'projects', value: 15, icon: FaProjectDiagram },
  { key: 'years', value: 3, icon: FaCode },
  { key: 'skills', value: 12, icon: FaLaptopCode },
  { key: 'coffee', value: 500, icon: FaCoffee },
];

export default function Stats() {
  const { language } = useContext(LanguageContext);
  const t = statsData[language] || statsData.fr;

  return (
    <section id="stats" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const label = t[stat.key];
            return (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg flex flex-col items-center gap-3 backdrop-blur-xl hover:bg-white/10 hover:border-cyan-300/30 transition-all duration-300">
                  <div className="p-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl text-blue-950 shadow-lg shadow-cyan-400/20">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="text-4xl font-black text-white">
                    <AnimatedCounter end={stat.value} />
                    <span className="text-cyan-400">+</span>
                  </div>
                  <div className="text-sm text-white/70 font-medium">{label}</div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}