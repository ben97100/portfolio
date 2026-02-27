import React from 'react';

const skills = [
  { name: 'React', icon: '⚛️' },
  { name: 'JavaScript', icon: '🟨' },
  { name: 'CSS', icon: '🎨' },
  { name: 'Node.js', icon: '🟩' },
  { name: 'Git', icon: '🔧' },
  { name: 'TypeScript', icon: '🔷' },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div style={{maxWidth: 900, margin: '0 auto'}}>
        <h2 style={{textAlign: 'center'}}>Compétences</h2>
        <div style={{display:'flex',flexWrap:'wrap',gap:'1.5rem',justifyContent:'center',marginTop:'2rem'}}>
          {skills.map((s, i) => (
            <span key={i} style={{background:'#283593',color:'#fff',padding:'1rem 2rem',borderRadius:'10px',fontSize:'1.2rem',boxShadow:'0 2px 8px #0001',display:'flex',alignItems:'center',gap:'1rem',minWidth:'160px'}}>
              <span style={{fontSize:'2rem'}}>{s.icon}</span>
              <span>{s.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
