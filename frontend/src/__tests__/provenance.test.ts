import { describe, expect, it } from 'vitest';
import { provenance } from '../data/api';

describe('provenance des visites', () => {
  it('reconnaît les sites d’origine sans garder l’adresse', () => {
    expect(provenance('https://www.linkedin.com/feed/', '')).toBe('linkedin');
    expect(provenance('https://lnkd.in/abc', '')).toBe('linkedin');
    expect(provenance('https://github.com/ben97100', '')).toBe('github');
    expect(provenance('https://www.google.com/', '')).toBe('google');
    expect(provenance('', '')).toBe('direct');
    expect(provenance('', '?utm_source=linkedin')).toBe('linkedin');
    expect(provenance('https://exemple.org/page', '')).toBe('autre');
  });
});
