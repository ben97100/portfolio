import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../main.jsx';
import { FaBookOpen } from 'react-icons/fa';
import FadeIn from '../Animations/FadeIn';
import { assetUrl } from '../../utils/asset';
import './Blog.css';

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

export default function Blog() {
  const { language } = useContext(LanguageContext);
  const [posts, setPosts] = useState([]);
  const t = blogData[language] || blogData.fr;

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/api/posts`)
      .then(response => response.json())
      .then(data => setPosts(data))
      .catch(error => console.error('Error fetching posts:', error));
  }, []);

  return (
    <section id="blog" className="py-20 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(180deg,_#07111f_0%,_#0f2747_100%)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <FaBookOpen />
              {t.badge}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-white">{t.title}</h2>
            <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-white/75">{t.desc}</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => {
            const postLang = post[language] || post.en;
            return (
              <FadeIn key={post.id} delay={i * 100}>
                <Link to={`/blog/${post.id}`} className="block group">
                  <article className="h-full flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-cyan-400/10">
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={assetUrl(post.cover)}
                        alt={postLang.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col flex-grow p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{postLang.title}</h3>
                      <p className="text-sm leading-6 text-white/75 flex-grow">{postLang.summary}</p>
                      <div className="mt-4 text-xs text-cyan-300/70">
                        <span>{new Date(post.date).toLocaleDateString(language)}</span> &bull; <span>{post.author}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              </FadeIn>
            );
          })}
        </div>
        
        {posts.length > 3 && (
          <FadeIn>
            <div className="mt-12 text-center">
              <Link to="/blog" className="inline-block rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-blue-950 transition hover:bg-cyan-300">
                {t.viewAll}
              </Link>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}