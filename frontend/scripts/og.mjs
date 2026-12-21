/* global document, console */
// Génère l'image d'aperçu de partage (1200 × 630) de chaque dossier et de chaque rapport,
// dans le style du site : public/og/project-<id>.png et public/og/rapport-<id>.png.
// À relancer après l'ajout d'un dossier ou d'un rapport : npm run og
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const ici = dirname(fileURLToPath(import.meta.url));
const lire = (f) => JSON.parse(readFileSync(resolve(ici, '../../backend/data', f), 'utf8'));
// Polices intégrées en base64 : la page générée n'a pas accès aux fichiers locaux.
const police = (f) => `data:font/woff2;base64,${readFileSync(resolve(ici, '../public/fonts', f)).toString('base64')}`;
const echapper = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const GENRES = { detection: 'Détection', attack: 'Attaque', 'ai-security': 'IA · Sécurité', ai: 'IA · Automatisation', web: 'Dev · Web', data: 'Dev · Data' };

const pages = [
  ...lire('projects.json').map((p) => ({
    fichier: `project-${p.id}`,
    kicker: `Dossier · ${GENRES[p.kind] ?? p.category ?? ''}`,
    titre: p.fr.title,
    texte: p.fr.description ?? '',
    pied: (p.tags ?? []).slice(0, 4).join(' · '),
  })),
  ...lire('posts.json').map((p) => ({
    fichier: `rapport-${p.id}`,
    kicker: `Rapport · ${new Date(p.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    titre: p.fr.title,
    texte: p.fr.summary ?? '',
    pied: (p.tags ?? []).slice(0, 4).join(' · '),
  })),
];

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Anton; src: url(${police('Anton-latin.woff2')}); }
@font-face { font-family: Anton; src: url(${police('Anton-latin-ext.woff2')}); unicode-range: U+0100-024F, U+1E00-1EFF; }
@font-face { font-family: Mono; src: url(${police('JetBrainsMono-latin.woff2')}); }
@font-face { font-family: Mono; src: url(${police('JetBrainsMono-latin-ext.woff2')}); unicode-range: U+0100-024F, U+1E00-1EFF; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #ede8de; color: #141414; font-family: Mono; display: flex; flex-direction: column; }
.barre, .pied { display: flex; justify-content: space-between; padding: 0 56px; font-size: 19px; letter-spacing: .14em; text-transform: uppercase; }
.barre { background: #141414; color: #ede8de; height: 52px; align-items: center; }
.barre b { color: #ff3b1f; font-weight: 400; }
main { flex: 1; padding: 40px 56px 0; display: flex; flex-direction: column; justify-content: center; }
.kicker { font-size: 21px; letter-spacing: .14em; text-transform: uppercase; color: #c42a12; }
h1 { font-family: Anton; font-weight: 400; text-transform: uppercase; line-height: 1.02; margin: 18px 0 22px; font-size: ${p.titre.length > 40 ? 64 : p.titre.length > 22 ? 84 : 110}px; max-width: 1000px; }
h1 em { font-style: normal; color: #ff3b1f; }
p { font-size: 27px; line-height: 1.5; max-width: 1040px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.pied { border-top: 3px solid #141414; height: 64px; align-items: center; }
.pied span:last-child { color: #c42a12; }
</style></head><body>
<div class="barre"><span>Rapport d'intrusion · Benoît Maillot</span><span>Classification : <b>Public</b></span></div>
<main><div class="kicker">${echapper(p.kicker)}</div><h1>${echapper(p.titre)}<em>.</em></h1><p>${echapper(p.texte)}</p></main>
<div class="pied"><span>${echapper(p.pied)}</span><span>Stage avril → juillet 2027</span></div>
</body></html>`;

const sortie = resolve(ici, '../public/og');
mkdirSync(sortie, { recursive: true });
const navigateur = await chromium.launch();
const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of pages) {
  await page.setContent(html(p), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(sortie, `${p.fichier}.png`) });
}
await navigateur.close();
console.log(`${pages.length} images générées dans public/og/`);
