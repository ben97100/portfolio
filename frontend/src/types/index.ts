// Types partagés du portfolio : ils décrivent les données de backend/data/*.json et les réponses de l'API.

export type Langue = 'fr' | 'en';

/** Un texte disponible en français et en anglais. */
export type Traduit<T> = Record<Langue, T>;

export interface TexteProjet {
  title: string;
  description: string;
}

export interface DetailsProjet {
  contexte?: string;
  role?: string;
  realisations?: string[];
  resultats?: string[];
}

/** Capture d'écran réelle d'un projet, servie depuis public/. */
export interface Capture extends Traduit<string> {
  /** Image (ou affiche de la vidéo). */
  src: string;
  /** Vidéo MP4 facultative : src sert alors d'affiche. */
  video?: string;
  largeur: number;
  hauteur: number;
}

export interface BarreMesure extends Traduit<string> {
  /** Longueur de la barre, de 0 à 100. */
  valeur: number;
  /** Valeur affichée telle quelle (ex. « 14/15 », « 85 % »). */
  texte: string;
  /** Résultat mis en avant (couleur d'alerte). */
  bon?: boolean;
}

export interface Mesures extends Traduit<{ titre: string; note: string }> {
  barres: BarreMesure[];
}

export interface Projet extends Traduit<TexteProjet> {
  id: string;
  kind: string;
  category?: string;
  team?: number;
  tags?: string[];
  cover?: string;
  link?: string;
  github?: string;
  details?: Partial<Traduit<DetailsProjet>>;
  captures?: Capture[];
  mesures?: Mesures;
  entreprise?: boolean;
}

export interface TexteRapport {
  title: string;
  summary: string;
  content: string;
}

export interface RapportTechnique extends Traduit<TexteRapport> {
  id: string;
  date: string;
  author: string;
  cover?: string;
  tags?: string[];
}

export interface FlagPublic {
  id: string;
  fr: string;
  en: string;
  indiceFr: string;
  indiceEn: string;
}

export interface ResultatFlag {
  ok: boolean;
  flag?: Pick<FlagPublic, 'id' | 'fr' | 'en'>;
  nouveau?: boolean;
  total?: number;
  sur?: number;
  horsLigne?: boolean;
}

export interface TableauAgents {
  agents: { pseudo: string; flags: number }[];
  sur: number;
}

export interface Stats {
  visites30j?: number;
  agents?: number;
  flagsTrouves?: number;
  projets?: number;
  rapports?: number;
}

export interface EvenementGithub {
  type: string;
  depot: string;
  date: string;
  commits?: number;
}

export type ResultatEnvoi = 'ok' | 'invalide' | 'trop' | 'erreur';

export interface ChampsContact {
  name: string;
  email: string;
  message: string;
  website: string;
}
