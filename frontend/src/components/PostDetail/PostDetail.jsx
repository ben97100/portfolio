import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LanguageContext } from '../../main.jsx';
import { FaArrowLeft, FaCalendarAlt, FaUser } from 'react-icons/fa';
import { assetUrl } from '../../utils/asset.js';
import './PostDetail.css';

export default function PostDetail() {
  const { id } = useParams();
  const { language } = useContext(LanguageContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/api/posts/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Post not found');
        }
        return response.json();
      })
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="w-full min-h-screen flex items-center justify-center bg-[#07111f] text-white">Loading...</div>;
  }

  if (error) {
    return <div className="w-full min-h-screen flex items-center justify-center bg-[#07111f] text-white">{error}</div>;
  }

  if (!post) {
    return null;
  }

  const t = post[language] || post.en;

  return (
    <section className="post-detail-page py-20 bg-[#07111f] text-white">
      <div className="max-w-3xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-12">
          <FaArrowLeft />
          {language === 'fr' ? 'Retour au blog' : 'Back to blog'}
        </Link>

        <article>
          <header className="mb-10">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">{t.title}</h1>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <FaCalendarAlt />
                <span>{new Date(post.date).toLocaleDateString(language)}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUser />
                <span>{post.author}</span>
              </div>
            </div>
          </header>

          <img src={assetUrl(post.cover)} alt={t.title} className="w-full rounded-2xl mb-10 shadow-lg" />

          <div className="prose prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {t.content}
            </ReactMarkdown>
          </div>
        </article>
      </div>
    </section>
  );
}
