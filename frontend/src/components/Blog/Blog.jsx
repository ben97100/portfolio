import { useState } from 'react';
import { useLanguage } from '../../hooks';
import './Blog.css';

const BLOG_POSTS = [
  {
    id: 1,
    slug: 'creer-portfolio-react',
    titleFR: 'Comment créer un portfolio React moderne',
    titleEN: 'How to create a modern React portfolio',
    excerptFR: 'Guide complet pour construire un portfolio impressionnant avec React, Vite et des animations fluides.',
    excerptEN: 'Complete guide to build an impressive portfolio with React, Vite and smooth animations.',
    category: 'Dev',
    date: '2026-01-15',
    readTime: 8,
    image: '💻',
  },
  {
    id: 2,
    slug: 'mixage-dj-debutant',
    titleFR: 'Les bases du mixage DJ pour débutants',
    titleEN: 'DJ mixing basics for beginners',
    excerptFR: 'Apprends les techniques fondamentales du beatmatching et des transitions harmoniques.',
    excerptEN: 'Learn fundamental beatmatching and harmonic transition techniques.',
    category: 'DJ',
    date: '2026-01-08',
    readTime: 6,
    image: '🎧',
  },
  {
    id: 3,
    slug: 'react-hooks-avances',
    titleFR: 'Hooks React avancés que tu dois connaître',
    titleEN: 'Advanced React Hooks you should know',
    excerptFR: 'useReducer, useContext, useMemo... Maîtrise ces hooks pour des apps performantes.',
    excerptEN: 'useReducer, useContext, useMemo... Master these hooks for performant apps.',
    category: 'Dev',
    date: '2025-12-20',
    readTime: 10,
    image: '⚛️',
  },
  {
    id: 4,
    slug: 'organiser-soiree-dj',
    titleFR: 'Comment organiser une soirée DJ réussie',
    titleEN: 'How to organize a successful DJ party',
    excerptFR: 'De la playlist au matériel : tout ce qu\'il faut savoir pour faire danser les gens.',
    excerptEN: 'From playlist to gear: everything you need to make people dance.',
    category: 'DJ',
    date: '2025-12-10',
    readTime: 7,
    image: '🎉',
  },
];

const CATEGORIES = ['Tout', 'Dev', 'DJ'];

/**
 * Section Blog avec articles
 */
const Blog = ({ className = '' }) => {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('Tout');

  const t = {
    FR: {
      eyebrow: 'Blog',
      title: 'Articles & Tutoriels',
      subtitle: 'Mes réflexions sur le dev et la musique',
      readMore: 'Lire l\'article',
      minRead: 'min de lecture',
      all: 'Tout',
    },
    EN: {
      eyebrow: 'Blog',
      title: 'Articles & Tutorials',
      subtitle: 'My thoughts on dev and music',
      readMore: 'Read more',
      minRead: 'min read',
      all: 'All',
    },
  };

  const content = t[lang] || t.FR;

  const filteredPosts = activeCategory === 'Tout' || activeCategory === 'All'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(lang === 'FR' ? 'fr-FR' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section id="blog" className={`blog ${className}`}>
      <div className="blog__container">
        <div className="blog__header">
          <span className="blog__eyebrow">{content.eyebrow}</span>
          <h2 className="blog__title">{content.title}</h2>
          <p className="blog__subtitle">{content.subtitle}</p>
        </div>

        <div className="blog__filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`blog__filter ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'Tout' && lang === 'EN' ? content.all : cat}
            </button>
          ))}
        </div>

        <div className="blog__grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-card__image">
                <span className="blog-card__emoji">{post.image}</span>
                <span className="blog-card__category">{post.category}</span>
              </div>
              <div className="blog-card__content">
                <div className="blog-card__meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>•</span>
                  <span>{post.readTime} {content.minRead}</span>
                </div>
                <h3 className="blog-card__title">
                  {lang === 'EN' ? post.titleEN : post.titleFR}
                </h3>
                <p className="blog-card__excerpt">
                  {lang === 'EN' ? post.excerptEN : post.excerptFR}
                </p>
                <a href={`#blog/${post.slug}`} className="blog-card__link">
                  {content.readMore}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
