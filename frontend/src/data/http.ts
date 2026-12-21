// Appel HTTP commun à l'API, avec délai maximal : un serveur endormi ne bloque jamais le site.
const API = import.meta.env.VITE_API_URL ?? '';
const DELAI_MS = 8000;

/** Erreur de l'API, avec son code HTTP (400, 429…) pour adapter le message. */
export class ErreurApi extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'ErreurApi';
  }
}

export async function appeler<T>(
  chemin: string,
  { delai = DELAI_MS, ...options }: { method?: string; body?: string; delai?: number } = {},
): Promise<T> {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), delai);
  try {
    const reponse = await fetch(`${API}${chemin}`, {
      ...options,
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
      signal: controleur.signal,
    });
    const texte = await reponse.text();
    const donnees: unknown = texte ? JSON.parse(texte) : null;
    if (!reponse.ok) {
      const message = (donnees as { error?: string } | null)?.error ?? String(reponse.status);
      throw new ErreurApi(message, reponse.status);
    }
    return donnees as T;
  } finally {
    clearTimeout(minuteur);
  }
}

/** Code HTTP d'une erreur, ou undefined si ce n'est pas une réponse de l'API (réseau, délai). */
export const statut = (err: unknown): number | undefined => (err instanceof ErreurApi ? err.status : undefined);
