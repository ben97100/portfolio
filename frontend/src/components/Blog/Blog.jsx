import React, { useContext } from 'react';
import { LanguageContext } from '../../main.jsx';
import { FaBookOpen, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';

const blogData = {
  fr: {
    badge: 'Blog & Articles',
    title: 'Derniers articles',
    desc: 'Partager mes connaissances et découvertes techniques.',
    readMore: 'Lire la suite',
    viewAll: 'Voir tous les articles',
  },
  en: {
    badge: 'Blog & Articles',
    title: 'Latest articles',
    desc: 'Sharing my knowledge and technical discoveries.',
    readMore: 'Read more',
    viewAll: 'View all articles',
  },
};

const articles = [
  {
    title: 'Introduction à React Hooks',
    excerpt: 'Découvrez comment les hooks révolutionnent le développement de composants React avec des exemples pratiques.',
    date: '2024-03-15',
    readTime: '5 min',
    tags: ['React', 'JavaScript'],
    link: '#',
  },
  {
    title: 'Sécuriser une application Node.js',
    excerpt: 'Les bonnes pratiques OWASP pour protéger vos applications web des vulnérabilités courantes.',
    date: '2024-02-20',
    readTime: '8 min',
    tags: ['Security', 'Node.js'],
    link: '#',
  },
  {
    title: 'Docker pour les développeurs',
    excerpt: 'Comment containeriser vos applications pour un déploiement rapide et cohérent.',
    date: '2024-01-10',
    readTime: '6 min',
    tags: ['Docker', 'DevOps'],
    link: '#',
  },
];

export default function Blog() {
  const { language } = useContext(LanguageContext);
  const t = blogData[language] || blogData.fr;

  return (
    <section id="blog" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <FaBookOpen />
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
            <p className="mt-4 text-base md:text-lg text-white/75">{t.desc}</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <FadeIn key={i} delay={i * 100}>
              <article className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 hover:border-cyan-300/30 transition-all duration-300 group cursor-pointer">
                <div className="flex flex-wrap gap-2 mb-3">
                  {article.tags.map((tag, j) => (
                    <span key={j} className="text-xs px-2 py-1 bg-cyan-400/20 text-cyan-200 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>{article.date}</span>
                  <span>{article.readTime} read</span>
                </div>
                <button className="mt-4 w-full py-2 bg-white/5 text-white rounded-lg text-sm font-medium group-hover:bg-cyan-400/20 group-hover:text-cyan-200 transition-all flex items-center justify-center gap-2">
                  {t.readMore}
                  <FaExternalLinkAlt className="text-xs" />
                </button>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={300}>
          <div className="mt-10 text-center">
            <a href="https://github.com/benoitmaillot" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 hover:border-cyan-300/30 transition-all">
              <FaGithub />
              {t.viewAll}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}