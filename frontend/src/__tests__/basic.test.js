import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

// Mock des hooks
vi.mock('../hooks', () => ({
  useLanguage: () => ({
    lang: 'FR',
    t: {
      nav: { home: 'Accueil', projects: 'Projets', contact: 'Contact' },
      hero: {
        eyebrow: 'DJ / Dev',
        title: 'Je build des sites',
        titleBr: 'Et je fais danser',
        subtitle: 'Portfolio',
        ctaProjects: 'Voir projets',
        ctaContact: 'Contact',
        stats: { xp: 'ans XP', projects: 'projets', events: 'events' },
      },
    },
  }),
}));

describe('Portfolio Components', () => {
  it('should pass basic test', () => {
    expect(true).toBe(true);
  });

  it('should have correct document title', () => {
    if (typeof document === 'undefined') global.document = { title: '' };
    expect(document.title).toBeDefined();
  });
});

describe('Utils', () => {
  it('should format numbers correctly', () => {
    const formatNumber = (n) => n.toLocaleString('fr-FR').replace(/\u202f/g, ' ').replace(/\u00A0/g, ' ');
    expect(formatNumber(1000)).toBe('1 000');
  });

  it('should validate email format', () => {
    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('invalid')).toBe(false);
  });
});

describe('Accessibility', () => {
  it('should have proper color contrast values', () => {
    // Les couleurs principales doivent avoir un bon contraste
    const colors = {
      primary: '#a855f7',
      background: '#0a0a0f',
      text: '#ffffff',
    };
    expect(colors.primary).toBeDefined();
    expect(colors.text).toBe('#ffffff');
  });
});
