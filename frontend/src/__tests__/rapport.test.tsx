import { useState, type ReactNode } from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import type { Langue } from '../types';
import Rapport from '../components/Rapport/Rapport';
import { FLAG } from '../components/Rapport/contact';
import projets from '../../../backend/data/projects.json';
import rapports from '../../../backend/data/posts.json';

function AvecLangue({ children, langue = 'fr' }: { children: ReactNode; langue?: Langue }) {
  const [language, setLanguage] = useState<Langue>(langue);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <MemoryRouter>{children}</MemoryRouter>
    </LanguageContext.Provider>
  );
}

const rendre = () => render(<AvecLangue><Rapport /></AvecLangue>);

function taper(commande: string) {
  const champ = screen.getByLabelText('Commande du terminal');
  fireEvent.change(champ, { target: { value: commande } });
  fireEvent.keyDown(champ, { key: 'Enter' });
}

describe('Page « Rapport d’intrusion »', () => {
  beforeEach(() => {
    // L'API est injoignable : la page doit quand même afficher tous les dossiers (copie de secours).
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('hors ligne'))));
    localStorage.clear();
  });

  it('affiche le nom, le statut de stage et tous les dossiers sans attendre l’API', () => {
    rendre();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Benoît\s*Maillot/);
    expect(screen.getAllByText(/du 5 avril au 31 juillet 2027/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'Dossiers' })).toBeInTheDocument();
    // Dossiers principaux en cartes, les autres dans la liste repliée : aucun ne manque.
    const total = document.querySelectorAll('.r-case').length + document.querySelectorAll('.r-archives li').length;
    expect(total).toBe(projets.length);
    expect(document.querySelectorAll('.r-case').length).toBeGreaterThan(0);
  });

  it('filtre les dossiers par type', () => {
    rendre();
    fireEvent.click(screen.getByRole('button', { name: 'Attaque' }));
    const attaques = projets.filter((p) => p.kind === 'attack');
    const affiches = document.querySelectorAll('.r-case').length + document.querySelectorAll('.r-archives li').length;
    expect(affiches).toBe(attaques.length);
    expect(screen.getByRole('button', { name: 'Attaque' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('propose le CV public en téléchargement', () => {
    rendre();
    const lien = screen.getAllByRole('link', { name: /Télécharger le CV/i })[0]!;
    expect(lien.getAttribute('href')).toMatch(/cv\.pdf$/);
    expect(lien).toHaveAttribute('download');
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
    expect(journal).toHaveTextContent('introuvable : inexistant');
  });

  it('le terminal demande un nom d’agent puis valide uniquement le bon flag (hors ligne)', async () => {
    rendre();
    const journal = screen.getByRole('log');
    taper(`submit ${FLAG}`);
    expect(journal).toHaveTextContent('Choisis d’abord ton nom d’agent');
    taper('agent a');
    expect(journal).toHaveTextContent('Nom d’agent invalide');
    taper('agent neo_42');
    expect(journal).toHaveTextContent('Agent enregistré : neo_42');
    taper('submit flag{faux}');
    await waitFor(() => expect(journal).toHaveTextContent('Flag invalide'));
    taper(`submit ${FLAG}`);
    await waitFor(() => expect(journal).toHaveTextContent('Flag validé'));
    expect(journal).toHaveTextContent('serveur injoignable');
    taper('flags');
    expect(journal).toHaveTextContent('[x]');
  });

  it('le terminal complète les commandes et les dossiers avec Tab', () => {
    rendre();
    const champ = screen.getByLabelText('Commande du terminal');
    fireEvent.change(champ, { target: { value: 'wh' } });
    fireEvent.keyDown(champ, { key: 'Tab' });
    expect(champ).toHaveValue('whoami ');
    fireEvent.change(champ, { target: { value: 'cat sent' } });
    fireEvent.keyDown(champ, { key: 'Tab' });
    expect(champ).toHaveValue('cat sentinel-x');
  });

  it('affiche la distinction Exegol et les rapports techniques', () => {
    rendre();
    expect(screen.getAllByText(/de La Réunion dans ma promo/).length).toBeGreaterThan(0);
    expect(screen.getByText('1er de La Réunion · Exegol')).toBeInTheDocument();
    for (const r of rapports) expect(screen.getAllByText(r.fr.title).length).toBeGreaterThan(0);
  });

  it('le formulaire de contact signale une panne du serveur et propose l’e-mail', async () => {
    rendre();
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Recruteur' } });
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'rh@exemple.fr' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Bonjour, une offre de stage pour vous.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Transmettre le message' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Le serveur ne répond pas'));
  });

  it('le menu mobile s’ouvre et se ferme', () => {
    rendre();
    const bouton = screen.getByRole('button', { name: /Menu/ });
    expect(bouton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(bouton);
    expect(bouton).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('link', { name: 'Rapports' }));
    expect(bouton).toHaveAttribute('aria-expanded', 'false');
  });

  it('n’expose pas l’adresse e-mail en clair dans le code source du contact', async () => {
    const source = await import('../components/Rapport/contact.js?raw');
    expect(source.default).not.toMatch(/benoit\.maillot@epitech\.eu/);
  });
});
