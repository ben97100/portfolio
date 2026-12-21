/** Adresse d'un fichier de public/, en tenant compte du chemin de base (/portfolio/ sur GitHub Pages). */
export function assetUrl(path?: string): string {
  if (!path) return '';

  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
