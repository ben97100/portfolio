import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaUniversity, FaGraduationCap, FaSchool, FaAward } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import './Certifications.css';

const certData = {
  fr: {
    badge: 'Parcours académique',
    title: 'Formation & Certifications',
    edu: [
      { year: '2025 - 2028', school: 'Epitech, Réunion', degree: 'Bachelor informatique', level: 'Bac +3', icon: FaGraduationCap, desc: 'Spécialisation développement web et cybersécurité' },
      { year: '2021 - 2024', school: 'Lycée Mahatma Gandhi', degree: 'Baccalauréat STI2D', level: 'Bac', icon: FaSchool, desc: 'Option systèmes d\'information et numérique' },
    ],
    certs: [
      { name: 'React Fundamentals', issuer: 'Meta', year: '2024', icon: FaAward },
      { name: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2024', icon: FaAward },
      { name: 'Python for Everybody', issuer: 'University of Michigan', year: '2023', icon: FaAward },
    ]
  },
  en: {
    badge: 'Academic background',
    title: 'Education & Certifications',
    edu: [
      { year: '2025 - 2028', school: 'Epitech, Reunion', degree: 'Bachelor in Computer Science', level: 'Bac +3', icon: FaGraduationCap, desc: 'Specialization in web development and cybersecurity' },
      { year: '2021 - 2024', school: 'Lycée Mahatma Gandhi', degree: 'High School Diploma STI2D', level: 'Bac', icon: FaSchool, desc: 'Option information systems and digital' },
    ],
    certs: [
      { name: 'React Fundamentals', issuer: 'Meta', year: '2024', icon: FaAward },
      { name: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2024', icon: FaAward },
      { name: 'Python for Everybody', issuer: 'University of Michigan', year: '2023', icon: FaAward },
    ]
  },
};

export default function Certifications() {
  const { language } = useContext(LanguageContext);
  const t = certData[language] || certData.fr;

  return (
    <section id="certifications" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
          </div>
        </FadeIn>

        {/* Timeline Education */}
        <div className="relative mb-12">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400" />

          {t.edu.map((e, i) => {
            const Icon = e.icon;
            const isLeft = i % 2 === 0;
            return (
              <FadeIn key={i} delay={i * 150}>
                <div className={`relative flex items-center mb-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 hover:border-cyan-300/30 transition-all duration-300 ml-16 md:ml-0">
                      <span className="inline-block px-3 py-1 bg-cyan-400/20 text-cyan-200 text-xs font-semibold rounded-full mb-2">{e.year}</span>
                      <h3 className="text-xl font-bold text-white">{e.degree}</h3>
                      <p className="text-cyan-200 font-medium">{e.school}</p>
                      <p className="text-white/70 text-sm mt-2">{e.desc}</p>
                      <span className="inline-block mt-2 text-xs text-white/50">{e.level}</span>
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

        {/* Certifications */}
        <FadeIn delay={300}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <FaAward className="text-cyan-400" />
            {language === 'fr' ? 'Certifications' : 'Certifications'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.isArray(t.certs) && t.certs.length > 0 ? (
              t.certs.map((cert, i) => {
                const Icon = cert.icon;
                return (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl hover:bg-white/10 hover:border-cyan-300/30 transition-all duration-300 group">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-cyan-400/20 rounded-lg text-cyan-200 group-hover:bg-cyan-400/30 transition-colors">
                        <Icon className="text-xl" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{cert.name}</h4>
                        <p className="text-sm text-white/70">{cert.issuer}</p>
                        <span className="text-xs text-cyan-200">{cert.year}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="md:col-span-3 bg-white/5 border border-white/10 rounded-2xl p-6 text-center text-white/75">
                {language === 'fr' ? (
                  <>
                    <p className="font-semibold text-white">Aucune certification pour le moment</p>
                    <p className="mt-2 text-sm">Tu peux supprimer cette section ou l'ajouter plus tard depuis le fichier du composant.</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-white">No certifications for now</p>
                    <p className="mt-2 text-sm">You can remove this section or add certifications later from the component file.</p>
                  </>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}