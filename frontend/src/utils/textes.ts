import type { Langue, Traduit } from '../types';

/** Version d'un contenu dans la langue demandée, avec repli sur l'anglais puis le français. */
export function traduire<T>(objet: Partial<Traduit<T>>, langue: Langue): T {
  return (objet[langue] ?? objet.en ?? objet.fr) as T;
}
