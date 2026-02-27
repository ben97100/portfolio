import React from 'react';

const projects = [
  {
    title: 'Portfolio React',
    description: 'Un site portfolio moderne réalisé avec React et Vite.',
    image: '/assets/hero-avatar.png',
    link: 'https://github.com/benoitmaillot/portfolio-react',
  },
  {
    title: 'Application météo',
    description: 'Application météo responsive utilisant une API externe.',
    image: '/assets/avatar.jpg',
    link: 'https://github.com/benoitmaillot/meteo-app',
  },
  {
    title: 'Blog Next.js',
    description: 'Blog personnel avec Next.js, articles techniques et tutoriels.',
    image: '/assets/hero-avatar.png',
    link: 'https://github.com/benoitmaillot/blog-nextjs',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div style={{maxWidth: 1000, margin: '0 auto'}}>
        <h2 style={{textAlign: 'center'}}>Projets</h2>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center', marginTop: '2rem'}}>
          {projects.map((p, i) => (
            <div key={i} className="project-card">
              <img src={p.image} alt={p.title} style={{width:'100%',borderRadius:8,marginBottom:'1rem'}} />
              <h3>{p.title}</h3>
              <p style={{color:'#555',fontSize:'1rem'}}>{p.description}</p>
              <a href={p.link} target="_blank" rel="noopener noreferrer" style={{color:'#1976d2',fontWeight:600,textDecoration:'underline',marginTop:'0.7rem',display:'inline-block'}}>Voir le projet</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
