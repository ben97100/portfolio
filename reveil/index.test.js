import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { reveiller } from './src/index.js';

/** Lance un serveur qui renvoie les statuts donnés dans l'ordre, puis le dernier en boucle. */
async function avecServeur(statuts, verifier) {
  let appels = 0;
  const serveur = createServer((_req, res) => {
    res.statusCode = statuts[Math.min(appels, statuts.length - 1)];
    appels += 1;
    res.end('{}');
  });
  await new Promise((r) => serveur.listen(0, '127.0.0.1', r));
  try {
    await verifier(`http://127.0.0.1:${serveur.address().port}/api/health`, () => appels);
  } finally {
    serveur.closeAllConnections();
    serveur.close();
  }
}

test('un seul appel quand l’API répond', () => avecServeur([200], async (url, appels) => {
  await reveiller(url, 1);
  assert.equal(appels(), 1);
}));

test('réessaie après un 502 passager', () => avecServeur([502, 200], async (url, appels) => {
  await reveiller(url, 1);
  assert.equal(appels(), 2);
}));

test('échoue après trois essais', () => avecServeur([502], async (url, appels) => {
  await assert.rejects(reveiller(url, 1), /injoignable après 3 essais/);
  assert.equal(appels(), 3);
}));
