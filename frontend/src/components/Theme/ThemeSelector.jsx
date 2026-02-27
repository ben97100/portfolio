import React from 'react';
import './Theme.css';

const themes = [
  { name: 'Bleu', color: '#1976d2', bg: '#fff' },
  { name: 'Vert', color: '#388e3c', bg: '#fff' },
  { name: 'Orange', color: '#ff9800', bg: '#fff' },
  { name: 'Dark', color: '#fff', bg: '#222' },
];

export default function ThemeSelector({ theme, setTheme }) {
  return (
    <section className="theme-section" style={{padding:'2rem 0',textAlign:'center'}}>
      <h2 style={{marginBottom:'1.2rem'}}>Choisir un thème</h2>
      <div style={{display:'flex',justifyContent:'center',gap:'1.5rem'}}>
        {themes.map((t, i) => (
          <button
            key={i}
            className="theme-btn"
            style={{background:t.bg,color:t.color,border:'2px solid '+t.color,padding:'0.8rem 2rem',borderRadius:'8px',fontWeight:600,fontSize:'1.1rem',cursor:'pointer',boxShadow:'0 2px 8px #0002'}}
            onClick={()=>setTheme(t)}
          >
            {t.name}
          </button>
        ))}
      </div>
    </section>
  );
}
