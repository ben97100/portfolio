import React from 'react';

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div style={{maxWidth:900,margin:'0 auto',textAlign:'center',padding:'1.2rem 0'}}>
        <div style={{marginBottom:'0.7rem',display:'flex',justifyContent:'center',gap:'1.2rem'}}>
          <a href="https://github.com/benoitmaillot" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{fontSize:'1.5rem'}}>🐙</a>
          <a href="https://linkedin.com/in/benoitmaillot" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{fontSize:'1.5rem'}}>💼</a>
          <a href="mailto:benoit.maillot@email.com" aria-label="Email" style={{fontSize:'1.5rem'}}>✉️</a>
        </div>
        <div style={{fontSize:'1rem',color:'#e0e0e0'}}>© {new Date().getFullYear()} Benoit Maillot. Tous droits réservés.</div>
              <div style={{marginTop:'0.7rem'}}>
                <a href="/mentions-legales.md" target="_blank" rel="noopener noreferrer" style={{color:'#4caf50',fontSize:'0.95rem',textDecoration:'underline'}}>Mentions légales & RGPD</a>
              </div>
      </div>
    </footer>
  );
}
