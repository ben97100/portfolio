import React, { useEffect, useRef, useState } from 'react';
import './FadeIn.css';

// Fait apparaître une section quand elle entre à l'écran. Le contenu reste visible si
// l'animation est désactivée (mouvement réduit) ou si le navigateur ne sait pas l'observer.
export default function FadeIn({ children, delay = 0 }) {
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
  const ref = useRef(null);

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    let minuteur;
    const observateur = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) {
        minuteur = setTimeout(() => setVisible(true), delay);
        observateur.disconnect();
      }
    }, { threshold: 0.08 });
    observateur.observe(ref.current);
    return () => {
      observateur.disconnect();
      clearTimeout(minuteur);
    };
  }, [delay, visible]);

  return <div ref={ref} className={`fade-in-section${visible ? ' is-visible' : ''}`}>{children}</div>;
}
