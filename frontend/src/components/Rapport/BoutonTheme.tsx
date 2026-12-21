import { useEffect, useState } from 'react';
import type { Langue } from '../../types';
import { appliquerTheme, themeActuel, type Theme } from '../../utils/theme';

/** Bascule jour / nuit, synchronisée avec la palette de commandes. */
export default function BoutonTheme({ language }: { language: Langue }) {
  const [theme, setTheme] = useState<Theme>(themeActuel);

  useEffect(() => {
    const suivre = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener('theme', suivre);
    return () => window.removeEventListener('theme', suivre);
  }, []);

  const nuit = theme === 'nuit';
  const libelle = language === 'en' ? 'Night mode' : 'Mode nuit';
  return (
    <button type="button" className="r-theme" aria-pressed={nuit} onClick={() => appliquerTheme(nuit ? 'jour' : 'nuit')} title={libelle}>
      <span aria-hidden="true">{nuit ? '☾' : '☀'}</span>
      <span className="sr-only">{libelle}</span>
    </button>
  );
}
