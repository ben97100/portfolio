import React from 'react';

export default function Contact() {
  const [status, setStatus] = React.useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Envoi en cours...');
    // Simuler un envoi (remplacer par une vraie API plus tard)
    setTimeout(() => {
      setStatus('Message envoyé !');
    }, 1500);
  };
  return (
    <section id="contact" className="contact-section" aria-label="Section contact">
      <div style={{maxWidth: 700, margin: '0 auto', textAlign: 'center'}}>
        <h2 tabIndex={0} style={{color:'#1a237e'}}>Contact</h2>
        <form
          action="https://formspree.io/f/xjgellre"
          method="POST"
          style={{display:'flex',flexDirection:'column',gap:'1.2rem',maxWidth:400,margin:'2rem auto'}}>
          <label htmlFor="name" style={{textAlign:'left',color:'#1a237e',fontWeight:600}}>Nom</label>
          <input id="name" type="text" name="name" placeholder="Votre nom" required aria-label="Votre nom" style={{padding:'0.7rem',borderRadius:'6px',border:'2px solid #1a237e',fontSize:'1rem',background:'#fff',color:'#1a237e'}} />
          <label htmlFor="email" style={{textAlign:'left',color:'#1a237e',fontWeight:600}}>Email</label>
          <input id="email" type="email" name="email" placeholder="Votre email" required aria-label="Votre email" style={{padding:'0.7rem',borderRadius:'6px',border:'2px solid #1a237e',fontSize:'1rem',background:'#fff',color:'#1a237e'}} />
          <label htmlFor="message" style={{textAlign:'left',color:'#1a237e',fontWeight:600}}>Message</label>
          <textarea id="message" name="message" placeholder="Votre message" required rows={5} aria-label="Votre message" style={{padding:'0.7rem',borderRadius:'6px',border:'2px solid #1a237e',fontSize:'1rem',background:'#fff',color:'#1a237e'}} />
          <button type="submit" style={{background:'#111',color:'#fff',padding:'0.9rem 2rem',borderRadius:'8px',fontWeight:600,fontSize:'1.1rem',border:'none',cursor:'pointer',transition:'background 0.2s, color 0.2s'}}>Envoyer</button>
        </form>
        {status && <div style={{marginTop:'1rem',color:'#1976d2',fontWeight:500}}>{status}</div>}
        <div style={{marginTop:'1rem',color:'#888',fontSize:'0.95rem'}}>Ce formulaire utilise Formspree pour l’envoi sécurisé.</div>
      </div>
    </section>
  );
}
