import React from 'react';
import './Map.css';

export default function Map() {
  return (
    <section id="map" className="map-section">
      <h2 style={{textAlign:'center',marginBottom:'2rem'}}>Localisation</h2>
      <div className="map-container">
        <iframe
          title="Carte Bordeaux"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-0.5805%2C44.8378%2C-0.5705%2C44.8478&layer=mapnik"
          style={{width:'100%',height:'350px',border:'2px solid #1976d2',borderRadius:'12px'}}
          allowFullScreen
        />
        <div style={{marginTop:'1rem',textAlign:'center',color:'#fff'}}>
          <span>Bordeaux, France</span>
        </div>
      </div>
    </section>
  );
}
