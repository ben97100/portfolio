import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { LanguageContext } from '../../main.jsx';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { assetUrl } from '../../utils/asset.js';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const { language } = useContext(LanguageContext);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL;
    fetch(`${apiUrl}/api/projects/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Project not found');
        }
        return response.json();
      })
      .then(data => {
        setProject(data);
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

  if (!project) {
    return null;
  }

  const t = project[language] || project.en;

  return (
    <section className="project-detail-page py-20 bg-[#07111f] text-white">
      <div className="max-w-4xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8">
          <FaArrowLeft />
          {language === 'fr' ? 'Retour aux projets' : 'Back to projects'}
        </Link>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">{t.title}</h1>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">{tag}</span>
          ))}
        </div>

        {project.cover && (
          <img src={assetUrl(project.cover)} alt={t.title} className="w-full rounded-2xl mb-8 shadow-lg" />
        )}

        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-white/75">{t.description}</p>
          {/* You can add more detailed content here, maybe from the backend */}
          <p>More detailed information about the project, the challenges, the technologies used, and the outcomes can be added here. This content could also be fetched from the backend for a fully dynamic page.</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-base font-semibold text-white transition hover:bg-white/15">
            <FaGithub />
            GitHub
          </a>
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-base font-semibold text-blue-950 transition hover:bg-cyan-300">
            <FaExternalLinkAlt />
            Live Demo
          </a>
        </div>
      </div>
    </section>
  );
}
