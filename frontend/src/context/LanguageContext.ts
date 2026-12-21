import { createContext } from 'react';
import type { Langue } from '../types';

export interface ContexteLangue {
  language: Langue;
  setLanguage: (langue: Langue) => void;
}

// Langue du site ('fr' ou 'en') et son setter, partagés par toutes les pages.
export const LanguageContext = createContext<ContexteLangue>({ language: 'fr', setLanguage: () => {} });
