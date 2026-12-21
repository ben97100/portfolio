import { useEffect, useState } from 'react';
import type { Langue } from '../../types';

// Bouton « retour en haut » (ancien BackToTop), dans le style du rapport.
export default function Haut({ language }: { language: Langue }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const surDefilement = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  const monter = () => {
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: doux ? 'smooth' : 'auto' });
  };

  return (
    <button type="button" className={`r-haut${visible ? ' r-haut--visible' : ''}`} onClick={monter} tabIndex={visible ? 0 : -1}>
      ↑ {language === 'en' ? 'Top' : 'Haut'}
    </button>
  );
}
