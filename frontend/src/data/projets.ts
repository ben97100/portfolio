// Copie de secours des projets, intégrée au build : le site reste complet même si l'API
// (Render) dort, met du temps à démarrer ou tombe en panne.
import secours from '../../../backend/data/projects.json';
import type { Projet } from '../types';
import { appeler } from './http';

export const projetsDeSecours: Projet[] = secours;

/** Liste des projets à jour depuis l'API, ou la copie de secours si l'API ne répond pas. */
export async function chargerProjets(): Promise<Projet[]> {
  try {
    const data = await appeler<Projet[]>('/api/projects');
    return Array.isArray(data) && data.length ? data : projetsDeSecours;
  } catch {
    return projetsDeSecours;
  }
}

/** Un projet par identifiant, ou null s'il n'existe nulle part. */
export async function chargerProjet(id: string): Promise<Projet | null> {
  try {
    return await appeler<Projet>(`/api/projects/${encodeURIComponent(id)}`);
  } catch {
    return projetsDeSecours.find((p) => p.id === id) ?? null;
  }
}
