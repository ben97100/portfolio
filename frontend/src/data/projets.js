// Copie de secours des projets, intégrée au build : le site reste complet même si l'API
// (Render) dort, met du temps à démarrer ou tombe en panne.
import secours from '../../../backend/data/projects.json';

const API = import.meta.env.VITE_API_URL;
const DELAI_MS = 8000;

export const projetsDeSecours = secours;

async function lireJson(chemin) {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), DELAI_MS);
  try {
    const reponse = await fetch(`${API}${chemin}`, { signal: controleur.signal });
    if (!reponse.ok) throw new Error(String(reponse.status));
    return await reponse.json();
  } finally {
    clearTimeout(minuteur);
  }
}

/** Liste des projets à jour depuis l'API, ou la copie de secours si l'API ne répond pas. */
export async function chargerProjets() {
  try {
    const data = await lireJson('/api/projects');
    return Array.isArray(data) && data.length ? data : secours;
  } catch {
    return secours;
  }
}

/** Un projet par identifiant, ou null s'il n'existe nulle part. */
export async function chargerProjet(id) {
  try {
    return await lireJson(`/api/projects/${encodeURIComponent(id)}`);
  } catch {
    return secours.find((p) => p.id === id) || null;
  }
}
