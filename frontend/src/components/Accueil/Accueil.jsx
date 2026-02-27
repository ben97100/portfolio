import React, { useState } from 'react';

export default function Accueil() {
  const [fontSize, setFontSize] = useState(1);
  // Animation smooth
  const [slide, setSlide] = useState(0);
  const slides = [
    'Bienvenue sur mon portfolio',
    'Explorez mes projets',
    'Découvrez mes compétences',
    'Contactez-moi pour collaborer',
  ];
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setSlide(s => (s + 1) % slides.length);
    }, 2600);
    return () => clearTimeout(timer);
  }, [slide, slides.length]);

  return (
    <section id="accueil" className="accueil accueil-fond"
      aria-label="Accueil - Présentation de Benoit Maillot"
      tabIndex={0}
      style={{
        background: '#1976d2',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 1s',
        fontSize: `${fontSize}em`,
        opacity: 0,
        transform: 'translateY(40px)',
        animation: 'fadeSlideIn 1.2s cubic-bezier(.4,1.4,.6,1) 0.1s forwards',
      }}
    >
      {/* Badge nouveauté */}
      <span style={{position:'absolute',top:18,left:18,background:'#ff9800',color:'#fff',padding:'0.4rem 1rem',borderRadius:'20px',fontWeight:600,fontSize:'1rem',boxShadow:'0 2px 8px #0001',letterSpacing:'0.02em',zIndex:2}}>
        Nouveau projet en ligne !
      </span>
      {/* Contrôle accessibilité taille du texte */}
      <div style={{position:'absolute',top:18,right:18,zIndex:2,display:'flex',gap:'0.5rem'}}>
        <button aria-label="Texte plus petit" style={{fontSize:'1.2rem',padding:'0.2rem 0.7rem',borderRadius:'6px',border:'1px solid #4caf50',background:'#fff',color:'#4caf50',cursor:'pointer',transition:'background 0.2s'}} onClick={()=>setFontSize(f=>Math.max(0.8,f-0.1))}>A-</button>
        <button aria-label="Texte plus grand" style={{fontSize:'1.2rem',padding:'0.2rem 0.7rem',borderRadius:'6px',border:'1px solid #4caf50',background:'#fff',color:'#4caf50',cursor:'pointer',transition:'background 0.2s'}} onClick={()=>setFontSize(f=>Math.min(1.4,f+0.1))}>A+</button>
      </div>
      <span style={{position:'absolute',top:10,left:0,right:0,textAlign:'center',fontSize:'0.95rem',color:'#388e3c',letterSpacing:'0.02em',opacity:0.85}}>
        Appuyez sur <b>Tab</b> pour naviguer
      </span>
      {/* Layout split gauche/droite */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',width:'100%',maxWidth:1100}}>
        {/* Gauche : animation smooth */}
        <div style={{flex:1,minWidth:260,display:'flex',flexDirection:'column',alignItems:'flex-start',justifyContent:'center',height:'320px',position:'relative'}}>
          <div style={{fontSize:'3.2rem',fontWeight:800,color:'#fff',marginBottom:'1.2rem',minHeight:'2.2em',letterSpacing:'0.02em',lineHeight:'1.1',transition:'opacity 0.7s, transform 0.7s',position:'relative',overflow:'hidden',height:'3.5em',display:'flex',alignItems:'center'}}>
            {slides.map((text, idx) => (
              <span
                key={idx}
                style={{
                  position:'absolute',
                  left:0,
                  top:0,
                  width:'100%',
                  opacity: slide === idx ? 1 : 0,
                  transform: slide === idx ? 'translateY(0)' : 'translateY(40px)',
                  transition:'opacity 0.7s, transform 0.7s',
                  filter:'drop-shadow(0 2px 12px #1a237e22)',
                }}
              >{text}</span>
            ))}
          </div>
        </div>
        {/* Droite : photo et scroll */}
        <div style={{flex:1,minWidth:260,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'320px'}}>
          <img
            src="/assets/avatar.jpg"
            alt="Portrait de Benoit Maillot"
            className="accueil-avatar"
            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1.5rem', boxShadow: '0 2px 24px #4caf5040', opacity: 0, animation: 'fadeIn 1s forwards' }}
          />
          <h1 style={{ fontWeight: 700, fontSize: '2.2rem', marginBottom: '0.2rem', color:'#fff', opacity: 0, animation: 'fadeIn 1s 0.2s forwards' }}>
            Benoit Maillot
          </h1>
          <div style={{marginTop:'2.5rem',opacity:0,animation:'fadeIn 1s 1s forwards',display:'flex',flexDirection:'column',alignItems:'center'}}>
            <span style={{color:'#388e3c',fontWeight:600,marginBottom:'0.3rem',fontSize:'1.05rem'}}>Faire défiler</span>
            <span
              aria-label="Indicateur de scroll"
              style={{display:'inline-block',animation:'bounce 1.2s infinite',fontSize:'2.2rem',color:'#4caf50',userSelect:'none'}}>
              ↓
            </span>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(12px); }
        }
        @keyframes fadeSlideIn {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
