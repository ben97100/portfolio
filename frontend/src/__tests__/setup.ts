import '@testing-library/jest-dom/vitest';

// jsdom ne connaît pas ces API du navigateur : on les simule pour les composants qui s'en servent.
class ObservateurFactice {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): [] {
    return [];
  }
}
globalThis.IntersectionObserver = ObservateurFactice as unknown as typeof IntersectionObserver;
globalThis.ResizeObserver = ObservateurFactice as unknown as typeof ResizeObserver;

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

window.scrollTo = () => {};

// Stockage en mémoire : les versions récentes de Node masquent le localStorage de jsdom.
function stockageMemoire(): Storage {
  let donnees: Record<string, string> = {};
  return {
    getItem: (k) => (k in donnees ? donnees[k]! : null),
    setItem: (k, v) => {
      donnees[k] = String(v);
    },
    removeItem: (k) => {
      delete donnees[k];
    },
    clear: () => {
      donnees = {};
    },
    key: (i) => Object.keys(donnees)[i] ?? null,
    get length() {
      return Object.keys(donnees).length;
    },
  };
}
for (const nom of ['localStorage', 'sessionStorage'] as const) {
  Object.defineProperty(globalThis, nom, { value: stockageMemoire(), configurable: true, writable: true });
  Object.defineProperty(window, nom, { value: globalThis[nom], configurable: true, writable: true });
}
