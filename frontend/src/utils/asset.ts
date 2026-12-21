/** Adresse d'un fichier de public/, en tenant compte du chemin de base (/portfolio/ sur GitHub Pages). */
export function assetUrl(path?: string): string {
  if (!path) return '';

  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

/** Largeur des copies réduites des captures (fichier « nom-800.webp » à côté de l'original). */
const REDUITE = 800;

/** Adresse de la copie réduite d'une capture, ou de l'original s'il est déjà petit. */
export function captureReduite(c: { src: string; largeur: number }): string {
  return assetUrl(c.largeur > REDUITE ? c.src.replace(/\.webp$/, `-${REDUITE}.webp`) : c.src);
}

/** srcset d'une capture : le navigateur choisit la copie réduite sur petit écran. */
export function srcsetCapture(c: { src: string; largeur: number }): string | undefined {
  return c.largeur > REDUITE ? `${captureReduite(c)} ${REDUITE}w, ${assetUrl(c.src)} ${c.largeur}w` : undefined;
}
