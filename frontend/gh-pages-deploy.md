# Déployer le portfolio sur GitHub Pages

1. Build le projet :
   ```bash
   npm run build
   ```
   Le dossier `dist` sera créé.

2. Installe le package gh-pages :
   ```bash
   npm install --save-dev gh-pages
   ```

3. Ajoute le script dans `package.json` :
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. Déploie :
   ```bash
   npm run deploy
   ```

5. Configure le repo GitHub :
   - Va dans Settings > Pages
   - Sélectionne la branche `gh-pages` et le dossier `/` (root)

6. Accède à ton portfolio :
   - https://<ton-utilisateur>.github.io/<nom-du-repo>

**Astuce** : Pour un nom de domaine personnalisé, configure le fichier CNAME dans `dist`.
