import React, { useState } from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import Rapport from '../components/Rapport/Rapport';
import { FLAG } from '../components/Rapport/contact';
import projets from '../../../backend/data/projects.json';

function AvecLangue({ children, langue = 'fr' }) {
  const [language, setLanguage] = useState(langue);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <MemoryRouter>{children}</MemoryRouter>
    </LanguageContext.Provider>
  );
}

const rendre = () => render(<AvecLangue><Rapport /></AvecLangue>);

function taper(commande) {
  const champ = screen.getByLabelText('Commande du terminal');
  fireEvent.change(champ, { target: { value: commande } });
  fireEvent.keyDown(champ, { key: 'Enter' });
}

describe('Page « Rapport d’intrusion »', () => {
  beforeEach(() => {
    // L'API est injoignable : la page doit quand même afficher tous les dossiers (copie de secours).
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('hors ligne'))));
  });

  it('affiche le nom, le statut de stage et tous les dossiers sans attendre l’API', () => {
    rendre();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Benoît\s*Maillot/);
    expect(screen.getAllByText(/du 5 avril au 31 juillet 2027/i).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('article')).toHaveLength(projets.length);
  });

  it('filtre les dossiers par type', () => {
    rendre();
    fireEvent.click(screen.getByRole('button', { name: 'Attaque' }));
    const attaques = projets.filter((p) => p.kind === 'attack');
    expect(screen.getAllByRole('article')).toHaveLength(attaques.length);
    expect(screen.getByRole('button', { name: 'Attaque' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('ne propose pas le CV tant qu’il n’est pas prêt', () => {
    rendre();
    expect(screen.queryByText(/Télécharger le CV/i)).not.toBeInTheDocument();
  });

  it('bascule en anglais', () => {
    rendre();
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getAllByText(/April 5 to July 31, 2027/).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'Case files' })).toBeInTheDocument();
  });

  it('le terminal liste et lit les dossiers', () => {
    rendre();
    const journal = screen.getByRole('log');
    taper('ls');
    expect(journal).toHaveTextContent('sentinel-x');
    taper('cat sentinel-x');
    expect(within(journal).getByText('== SENTINEL X ==')).toBeInTheDocument();
    taper('cat inexistant');
    expect(journal).toHaveTextContent('dossier introuvable : inexistant');
  });

  it('le terminal valide uniquement le bon flag', () => {
    rendre();
    const journal = screen.getByRole('log');
    taper('submit flag{faux}');
    expect(journal).toHaveTextContent('Flag invalide');
    taper(`submit ${FLAG}`);
    expect(journal).toHaveTextContent('Flag validé');
  });

  it('n’expose pas l’adresse e-mail en clair dans le code source du contact', async () => {
    const source = await import('../components/Rapport/contact.js?raw');
    expect(source.default).not.toMatch(/benoit\.maillot@epitech\.eu/);
  });
});
