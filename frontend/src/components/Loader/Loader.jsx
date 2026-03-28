import React from 'react';
import './Loader.css';

export default function Loader() {
  return (
    <div className="loader-overlay">
      <div className="loader-content">
        <div className="loader-circle"></div>
        <div className="loader-logo">BM</div>
        <div className="loader-text">Initialisation...</div>
      </div>
    </div>
  );
}