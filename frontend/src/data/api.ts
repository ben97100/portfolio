// Accès à l'API du portfolio. Chaque fonction a une solution de secours : le site reste
// utilisable même quand le serveur Render dort ou ne répond pas.
import postsDeSecours from '../../../backend/data/posts.json';
import flagsPublics from '../../../backend/data/flags.json';
import type {
  ChampsContact, EvenementGithub, FlagPublic, RapportTechnique, ResultatEnvoi, ResultatFlag, Stats, TableauAgents,
} from '../types';
import { appeler, statut } from './http';

/* ---------- Réveil du serveur et visites ---------- */

let reveil: Promise<boolean> | null = null;

/**
 * Attend que le serveur Render soit réveillé (l'offre gratuite l'endort après ~15 min sans
 * visite, et il met jusqu'à une minute à redémarrer). Interroge /api/health toutes les
 * 5 secondes pendant 90 secondes au plus ; une seule attente partagée par toute la page.
 */
export function attendreReveil(): Promise<boolean> {
  reveil ??= (async () => {
    const fin = Date.now() + 90_000;
    while (Date.now() < fin) {
      try {
        await appeler('/api/health');
        return true;
      } catch {
        await new Promise((r) => setTimeout(r, 5000));
      }
    }
    return false;
  })();
  return reveil;
}

/** D'où vient le visiteur : seul le nom du site précédent compte, jamais l'adresse complète. */
export function provenance(referent = document.referrer, adresse = window.location.search): string {
  const utm = new URLSearchParams(adresse).get('utm_source')?.toLowerCase();
  let hote = '';
  try {
    hote = referent ? new URL(referent).hostname : '';
  } catch {
    hote = '';
  }
  const indice = `${utm ?? ''} ${hote}`;
  if (/linkedin|lnkd/.test(indice)) return 'linkedin';
  if (/github/.test(indice) && !hote.endsWith('github.io')) return 'github';
  if (/google|bing|duckduckgo|qwant|ecosia/.test(indice)) return 'google';
  if (/epitech/.test(indice)) return 'epitech';
  if (!utm && (!hote || hote === window.location.hostname)) return 'direct';
  return 'autre';
}

/** Réveille le serveur Render dès l'arrivée sur le site, et compte la visite (une par session, anonyme). */
export function signalerVisite(): void {
  void attendreReveil();
  try {
    if (sessionStorage.getItem('visite-comptee')) return;
    sessionStorage.setItem('visite-comptee', '1');
  } catch {
    return;
  }
  appeler('/api/visite', { method: 'POST', body: JSON.stringify({ source: provenance() }) }).catch(() => {});
}

/* ---------- Rapports techniques ---------- */

export const rapportsDeSecours: RapportTechnique[] = postsDeSecours;

export async function chargerRapports(): Promise<RapportTechnique[]> {
  try {
    const data = await appeler<RapportTechnique[]>('/api/posts');
    return Array.isArray(data) && data.length ? data : rapportsDeSecours;
  } catch {
    return rapportsDeSecours;
  }
}

export async function chargerRapport(id: string): Promise<RapportTechnique | null> {
  try {
    return await appeler<RapportTechnique>(`/api/posts/${encodeURIComponent(id)}`);
  } catch {
    return rapportsDeSecours.find((p) => p.id === id) ?? null;
  }
}

/* ---------- État du système ---------- */

export async function chargerStats(): Promise<Stats | null> {
  try {
    return await appeler<Stats>('/api/stats');
  } catch {
    return null;
  }
}

/** Activité GitHub récente, ou false si le serveur est injoignable (différent de « aucune activité »). */
export async function chargerActiviteGithub(): Promise<EvenementGithub[] | false> {
  try {
    const data = await appeler<EvenementGithub[]>('/api/github');
    return Array.isArray(data) ? data : [];
  } catch {
    return false;
  }
}

/* ---------- Contact ---------- */

/** Envoie le formulaire. Renvoie 'ok', 'invalide', 'trop' (limite atteinte) ou 'erreur'. */
export async function envoyerMessage(champs: ChampsContact): Promise<ResultatEnvoi> {
  try {
    await appeler('/api/contact', { method: 'POST', body: JSON.stringify(champs) });
    return 'ok';
  } catch (err) {
    if (statut(err) === 400) return 'invalide';
    if (statut(err) === 429) return 'trop';
    return 'erreur';
  }
}

/* ---------- Mini-CTF ---------- */

export const FLAGS: FlagPublic[] = flagsPublics.map(({ sha256: _sha256, ...reste }) => reste);

async function empreinte(texte: string): Promise<string> {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return [...new Uint8Array(octets)].map((o) => o.toString(16).padStart(2, '0')).join('');
}

/**
 * Valide un flag. Le serveur fait foi et inscrit l'agent au tableau ; si le serveur ne répond pas,
 * on vérifie localement l'empreinte SHA-256 (le flag n'est jamais stocké en clair dans le site).
 * Les refus du serveur (400 pseudo invalide, 429 trop de tentatives) sont relancés.
 */
export async function soumettreFlag(flag: string, pseudo: string): Promise<ResultatFlag> {
  try {
    return await appeler<ResultatFlag>('/api/ctf/submit', { method: 'POST', body: JSON.stringify({ flag, pseudo }) });
  } catch (err) {
    if (statut(err) === 400 || statut(err) === 429) throw err;
    const hash = await empreinte(flag.trim());
    const trouve = flagsPublics.find((f) => f.sha256 === hash);
    return trouve ? { ok: true, horsLigne: true, flag: { id: trouve.id, fr: trouve.fr, en: trouve.en } } : { ok: false, horsLigne: true };
  }
}

export async function chargerTableau(): Promise<TableauAgents | null> {
  try {
    return await appeler<TableauAgents>('/api/ctf/scoreboard');
  } catch {
    return null;
  }
}

/* ---------- Défiez mon agent ---------- */

export interface EtatAgent {
  actif: boolean;
  restant: number;
  niveaux: { id: number; filtreSortie: boolean; tentatives: number; reussites: number }[];
}

export async function chargerEtatAgent(): Promise<EtatAgent | null> {
  try {
    return await appeler<EtatAgent>('/api/agent/etat');
  } catch {
    return null;
  }
}

/** Un message à l'agent. Les erreurs (429 plafond, 503 éteint…) sont relancées pour l'affichage. */
export function parlerAgent(niveau: number, message: string): Promise<{ reponse: string; fuite: boolean }> {
  return appeler('/api/agent/message', { method: 'POST', body: JSON.stringify({ niveau, message }), delai: 45000 });
}

export function devinerMotAgent(niveau: number, mot: string): Promise<{ ok: boolean }> {
  return appeler('/api/agent/deviner', { method: 'POST', body: JSON.stringify({ niveau, mot }) });
}
