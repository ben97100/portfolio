# Frontend du portfolio

React 19 + TypeScript (strict) + Vite 8. La documentation complète est dans le [README principal](../README.md).

```bash
npm install
npm run dev         # serveur de développement
npm run typecheck   # vérification des types
npm run lint        # ESLint + typescript-eslint
npm test            # Vitest
npm run test:e2e    # Playwright
npm run build       # types vérifiés, puis build de production
```

Les types partagés (projets, rapports, réponses de l'API) sont dans `src/types/`.
