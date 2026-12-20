import React from 'react';

// Langue du site ('fr' ou 'en') et son setter, partagés par toutes les pages.
export const LanguageContext = React.createContext({ language: 'fr', setLanguage: () => {} });
