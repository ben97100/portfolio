import '@testing-library/jest-dom';

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() { return null; }
  unobserve() { return null; }
  disconnect() { return null; }
};

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  observe() { return null; }
  unobserve() { return null; }
  disconnect() { return null; }
};

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// Mock scrollTo
window.scrollTo = () => {};

// Stockage en mémoire : les versions récentes de Node masquent le localStorage de jsdom.
function stockageMemoire() {
  let donnees = {};
  return {
    getItem: (k) => (k in donnees ? donnees[k] : null),
    setItem: (k, v) => { donnees[k] = String(v); },
    removeItem: (k) => { delete donnees[k]; },
    clear: () => { donnees = {}; },
    key: (i) => Object.keys(donnees)[i] ?? null,
    get length() { return Object.keys(donnees).length; },
  };
}
for (const nom of ['localStorage', 'sessionStorage']) {
  Object.defineProperty(globalThis, nom, { value: stockageMemoire(), configurable: true, writable: true });
  Object.defineProperty(window, nom, { value: globalThis[nom], configurable: true, writable: true });
}
