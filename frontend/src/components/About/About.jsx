import React from 'react';

export default function About() {
  return (
    <section id="about" className="about-section" style={{background:'#1976d2',padding:'4rem 0'}}>
      <div style={{maxWidth: 800, margin: '0 auto', textAlign: 'left', background: 'transparent', borderRadius: '16px', boxShadow: '0 4px 24px #1a237e22', padding: '3rem 2rem'}}>
        <h2 style={{color: '#fff', textAlign: 'center'}}>À propos</h2>
        <div style={{display:'flex',alignItems:'center',gap:'2rem',flexWrap:'wrap'}}>
          <img src="/assets/avatar.jpg" alt="Portrait" style={{width:'140px',height:'140px',borderRadius:'50%',objectFit:'cover',boxShadow:'0 2px 12px #1a237e33'}} />
          <div>
            <p style={{fontSize: '1.15rem', color: '#fff', marginTop: '1.5rem'}}>
              Passionné par le développement web, je conçois des applications modernes et performantes.<br />
              Mon parcours m’a permis d’acquérir des compétences solides en React, JavaScript, et bien d’autres technologies.<br />
              J’aime relever des défis, apprendre en continu et partager mes connaissances.
            </p>
            <button style={{marginTop:'2rem'}}>Télécharger mon CV</button>
          </div>
        </div>
      </div>
    </section>
  );
}
