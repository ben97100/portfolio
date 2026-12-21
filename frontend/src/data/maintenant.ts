// Page « En ce moment » : ce sur quoi je travaille. À mettre à jour à la main (date comprise).
import type { Langue } from '../types';

export const MIS_A_JOUR = '2026-12-21';

export const EN_CE_MOMENT: Record<Langue, { titre: string; texte: string; lien?: string }[]> = {
  fr: [
    {
      titre: 'Aegis : casser deux promesses',
      texte: 'Je mesure jusqu’où le watermark TrustMark résiste (premiers résultats sur 200 images dans le dossier), et l’équipe démarre la partie 2 : comprendre le sceau « infalsifiable » du ministère fictif pour écrire notre propre sealer.',
      lien: '/project/aegis',
    },
    {
      titre: 'Ma recherche de stage',
      texte: 'Je cherche un stage de quatre mois, du 5 avril au 31 juillet 2027, en cybersécurité (défense ou attaque) ou en développement.',
      lien: '/#contact',
    },
    {
      titre: 'Ce portfolio',
      texte: 'Je le traite comme un vrai projet de sécurité : salle d’entraînement XSS, replay d’attaque avec matrice MITRE ATT&CK, et un audit Lighthouse qui bloque la fusion si l’accessibilité baisse.',
      lien: '/rapport/securite-de-ce-portfolio',
    },
  ],
  en: [
    {
      titre: 'Aegis: breaking two promises',
      texte: 'I am measuring how far the TrustMark watermark holds up (first results on 200 images in the case file), and the team is starting part 2: understanding the fictional ministry’s “tamper-proof” seal to write our own sealer.',
      lien: '/project/aegis',
    },
    {
      titre: 'My internship search',
      texte: 'I am looking for a four-month internship, from 5 April to 31 July 2027, in cybersecurity (defence or offence) or development.',
      lien: '/#contact',
    },
    {
      titre: 'This portfolio',
      texte: 'I treat it as a real security project: an XSS training room, an attack replay with a MITRE ATT&CK matrix, and a Lighthouse audit that blocks the merge if accessibility drops.',
      lien: '/rapport/securite-de-ce-portfolio',
    },
  ],
};
