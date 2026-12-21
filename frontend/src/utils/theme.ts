// Thème du site : « jour » (papier crème, par défaut) ou « nuit » (dossier lu à la lampe).
// Il est posé sur <html> avant le premier rendu, pour éviter un flash de la mauvaise couleur.
export type Theme = 'jour' | 'nuit';

const CLE = 'theme';

export function themeInitial(): Theme {
  try {
    const enregistre = localStorage.getItem(CLE);
    if (enregistre === 'jour' || enregistre === 'nuit') return enregistre;
  } catch {
    /* stockage indisponible : on suit le système */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'nuit' : 'jour';
}

export function appliquerTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'nuit' ? '#141414' : '#efeadf');
  try {
    localStorage.setItem(CLE, theme);
  } catch {
    /* navigation privée : le choix ne sera pas mémorisé */
  }
  window.dispatchEvent(new CustomEvent<Theme>('theme', { detail: theme }));
}

export const themeActuel = (): Theme => (document.documentElement.dataset.theme === 'nuit' ? 'nuit' : 'jour');
