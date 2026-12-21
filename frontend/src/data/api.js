// Accès à l'API du portfolio. Chaque fonction a une solution de secours : le site reste
// utilisable même quand le serveur Fly.io dort ou ne répond pas.
import postsDeSecours from '../../../backend/data/posts.json';
import flagsPublics from '../../../backend/data/flags.json';

const API = import.meta.env.VITE_API_URL;
const DELAI_MS = 8000;

async function appeler(chemin, options = {}) {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), DELAI_MS);
  try {
    const reponse = await fetch(`${API}${chemin}`, {
      ...options,
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
      signal: controleur.signal,
    });
    const texte = await reponse.text();
    const donnees = texte ? JSON.parse(texte) : null;
    if (!reponse.ok) {
      const erreur = new Error(donnees?.error || String(reponse.status));
      erreur.status = reponse.status;
      throw erreur;
    }
    return donnees;
  } finally {
    clearTimeout(minuteur);
  }
}

/* ---------- Réveil du serveur et visites ---------- */

/** Réveille le serveur Fly.io dès l'arrivée sur le site, et compte la visite (une par session, anonyme). */
export function signalerVisite() {
  appeler('/api/health').catch(() => {});
  try {
    if (sessionStorage.getItem('visite-comptee')) return;
    sessionStorage.setItem('visite-comptee', '1');
  } catch {
    return;
  }
  appeler('/api/visite', { method: 'POST' }).catch(() => {});
}

/* ---------- Rapports techniques ---------- */

export const rapportsDeSecours = postsDeSecours;

export async function chargerRapports() {
  try {
    const data = await appeler('/api/posts');
    return Array.isArray(data) && data.length ? data : postsDeSecours;
  } catch {
    return postsDeSecours;
  }
}

export async function chargerRapport(id) {
  try {
    return await appeler(`/api/posts/${encodeURIComponent(id)}`);
  } catch {
    return postsDeSecours.find((p) => p.id === id) || null;
  }
}

/* ---------- État du système ---------- */

export async function chargerStats() {
  try {
    return await appeler('/api/stats');
  } catch {
    return null;
  }
}

export async function chargerActiviteGithub() {
  try {
    const data = await appeler('/api/github');
    return Array.isArray(data) ? data : [];
  } catch {
    return false; // serveur injoignable (différent de « aucune activité »)
  }
}

/* ---------- Contact ---------- */

/** Envoie le formulaire. Renvoie 'ok', 'invalide', 'trop' (limite atteinte) ou 'erreur'. */
export async function envoyerMessage(champs) {
  try {
    await appeler('/api/contact', { method: 'POST', body: JSON.stringify(champs) });
    return 'ok';
  } catch (err) {
    if (err.status === 400) return 'invalide';
    if (err.status === 429) return 'trop';
    return 'erreur';
  }
}

/* ---------- Mini-CTF ---------- */

export const FLAGS = flagsPublics.map(({ sha256, ...reste }) => reste);

async function empreinte(texte) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return [...new Uint8Array(octets)].map((o) => o.toString(16).padStart(2, '0')).join('');
}

/**
 * Valide un flag. Le serveur fait foi et inscrit l'agent au tableau ; si le serveur ne répond pas,
 * on vérifie localement l'empreinte SHA-256 (le flag n'est jamais stocké en clair dans le site).
 * Renvoie { ok, flag?, nouveau?, total?, sur?, horsLigne? }.
 */
export async function soumettreFlag(flag, pseudo) {
  try {
    return await appeler('/api/ctf/submit', { method: 'POST', body: JSON.stringify({ flag, pseudo }) });
  } catch (err) {
    if (err.status === 400 || err.status === 429) throw err;
    const hash = await empreinte(flag.trim());
    const trouve = flagsPublics.find((f) => f.sha256 === hash);
    return trouve ? { ok: true, horsLigne: true, flag: { id: trouve.id, fr: trouve.fr, en: trouve.en } } : { ok: false, horsLigne: true };
  }
}

export async function chargerTableau() {
  try {
    return await appeler('/api/ctf/scoreboard');
  } catch {
    return null;
  }
}
