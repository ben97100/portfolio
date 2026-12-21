import { test, expect, type Page } from '@playwright/test';

// Le serveur Render peut dormir : on coupe l'API pour vérifier que le site tient seul.
test.beforeEach(async ({ page }) => {
  await page.route(/\/api\//, (route) => route.abort());
});

function surveillerErreurs(page: Page): string[] {
  const erreurs: string[] = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  page.on('console', (m) => {
    // Les appels à l'API coupée sont attendus ; tout le reste (CSP, React) est une vraie erreur.
    if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text())) erreurs.push(m.text());
  });
  return erreurs;
}

test('la page d’accueil s’affiche sans erreur et respecte la CSP', async ({ page }) => {
  const erreurs = surveillerErreurs(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Maillot');
  await expect(page.locator('.r-case')).toHaveCount(12);
  await expect(page.getByText('1er de La Réunion · Exegol')).toBeVisible();
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
  expect(erreurs).toEqual([]);
});

test('le CV public se télécharge et ne contient pas le téléphone', async ({ page, request }) => {
  await page.goto('/');
  const lien = page.getByRole('link', { name: /Télécharger le CV/i });
  await expect(lien).toBeVisible();
  const reponse = await request.get((await lien.getAttribute('href')) ?? '');
  expect(reponse.ok()).toBeTruthy();
  expect(reponse.headers()['content-type']).toContain('application/pdf');
  const octets = (await reponse.body()).toString('latin1');
  expect(octets.startsWith('%PDF')).toBeTruthy();
  expect(octets).not.toMatch(/0692/);
});

test('aucun débordement horizontal', async ({ page }) => {
  await page.goto('/');
  const largeur = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(largeur).toBeLessThanOrEqual(0);
});

test('une fiche projet détaille le rôle et les résultats', async ({ page }) => {
  await page.goto('/');
  await page.locator('.r-case').first().getByRole('link').click();
  await expect(page).toHaveURL(/\/project\/sentinel-x$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Sentinel');
  await expect(page.getByRole('heading', { name: 'MON RÔLE' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'RÉSULTATS' })).toBeVisible();
});

test('un rapport technique s’ouvre et l’ancienne adresse /blog redirige', async ({ page }) => {
  await page.goto('/blog/bilan-exegol');
  await expect(page).toHaveURL(/\/rapport\/bilan-exegol$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Exegol');
  await expect(page.locator('.r-prose h2').first()).toBeVisible();
});

test('une adresse inconnue affiche la page 404 du rapport', async ({ page }) => {
  await page.goto('/nimporte-quoi');
  await expect(page.getByText(/introuvable/i).first()).toBeVisible();
});

test('mini-CTF : le flag de la console se valide dans le terminal', async ({ page }) => {
  const messages: string[] = [];
  page.on('console', (m) => messages.push(m.text()));
  await page.goto('/');
  const indice = messages.find((m) => m.includes('Pièce à conviction'));
  const base64 = indice?.match(/[A-Za-z0-9+/]{20,}={0,2}/)?.[0] ?? '';
  const flag = Buffer.from(base64, 'base64').toString();

  const champ = page.getByLabel('Commande du terminal');
  await champ.fill('agent e2e_bot');
  await champ.press('Enter');
  await champ.fill(`submit ${flag}`);
  await champ.press('Enter');
  await expect(page.getByRole('log')).toContainText('Flag validé');
});

test('le formulaire de contact refuse un envoi vide et ne plante pas hors ligne', async ({ page }) => {
  await page.goto('/#transmission');
  const bouton = page.getByRole('button', { name: 'Transmettre le message' });
  await bouton.click();
  // Validation native du navigateur : rien n'est envoyé.
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.getByLabel('Nom').fill('Recruteur');
  await page.getByLabel('E-mail').fill('rh@exemple.fr');
  await page.getByLabel('Message').fill('Bonjour, une offre de stage pour vous.');
  await bouton.click();
  await expect(page.getByRole('alert')).toContainText('Le serveur ne répond pas');
});

test('menu mobile', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu burger réservé au mobile');
  await page.goto('/');
  const menu = page.getByRole('button', { name: /Menu/ });
  await menu.click();
  await page.getByRole('link', { name: 'Rapports' }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#rapports')).toBeInViewport();
});
