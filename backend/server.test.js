// Tests de l'API avec le lanceur intégré à Node (node --test).
// Jest n'est plus utilisé : son bac à sable casse la sérialisation BSON du pilote MongoDB
// (« Missing required sub-document 'driver' »), ce qui faisait échouer la CI.
const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('./server');

describe('API', () => {
  describe('GET /api/projects', () => {
    it('renvoie la liste des projets en JSON', async () => {
      const res = await request(app).get('/api/projects');
      assert.equal(res.statusCode, 200);
      assert.match(res.headers['content-type'], /json/);
      assert.ok(Array.isArray(res.body));
      assert.ok(res.body.length > 0);
    });

    it('garde l’ordre du fichier projects.json', async () => {
      const attendu = require('./data/projects.json').map((p) => p.id);
      const res = await request(app).get('/api/projects');
      assert.deepEqual(res.body.map((p) => p.id), attendu);
    });
  });

  describe('GET /api/projects/:id', () => {
    it('renvoie un projet', async () => {
      const res = await request(app).get('/api/projects/portfolio-react');
      assert.equal(res.statusCode, 200);
      assert.equal(res.body.id, 'portfolio-react');
    });

    it('renvoie 404 pour un projet inexistant', async () => {
      const res = await request(app).get('/api/projects/non-existent-id');
      assert.equal(res.statusCode, 404);
    });
  });

  describe('GET /api/skills et /api/posts', () => {
    it('renvoie les compétences', async () => {
      const res = await request(app).get('/api/skills');
      assert.equal(res.statusCode, 200);
      assert.ok(res.body.length > 0);
    });

    it('renvoie les articles', async () => {
      const res = await request(app).get('/api/posts');
      assert.equal(res.statusCode, 200);
      assert.ok(res.body.length > 0);
    });
  });

  // Pas d'envoi réel d'e-mail ici : on ne teste que les refus (aucun ne contacte Gmail).
  describe('Sécurité', () => {
    it('envoie les en-têtes de sécurité et masque la techno du serveur', async () => {
      const res = await request(app).get('/api/projects');
      assert.equal(res.headers['x-powered-by'], undefined);
      assert.equal(res.headers['x-content-type-options'], 'nosniff');
      assert.ok(res.headers['strict-transport-security']);
    });

    it('refuse le CORS aux sites inconnus', async () => {
      const res = await request(app).get('/api/projects').set('Origin', 'https://site-pirate.example');
      assert.equal(res.headers['access-control-allow-origin'], undefined);
    });

    it('autorise le CORS au site du portfolio', async () => {
      const origine = 'https://friendly-umbrella-92v9jz6.pages.github.io';
      const res = await request(app).get('/api/projects').set('Origin', origine);
      assert.equal(res.headers['access-control-allow-origin'], origine);
    });

    it('rejette un identifiant de projet suspect (injection)', async () => {
      const res = await request(app).get('/api/projects/%7B%22%24ne%22%3A1%7D');
      assert.equal(res.statusCode, 404);
    });

    it('rejette un formulaire de contact invalide ou piégé', async () => {
      const injection = await request(app).post('/api/contact')
        .send({ name: 'a\nBcc: victime@example.com', email: 'a@b.co', message: 'x' });
      assert.equal(injection.statusCode, 400);
      const objet = await request(app).post('/api/contact')
        .send({ name: 'a', email: { $ne: 1 }, message: 'x' });
      assert.equal(objet.statusCode, 400);
    });

    it('rejette les corps de requête trop gros', async () => {
      const res = await request(app).post('/api/contact')
        .send({ name: 'a', email: 'a@b.co', message: 'x'.repeat(20000) });
      assert.equal(res.statusCode, 413);
    });

    it('répond 404 en JSON sans détail interne sur une route inconnue', async () => {
      const res = await request(app).get('/admin');
      assert.equal(res.statusCode, 404);
      assert.deepEqual(res.body, { error: 'Not found' });
    });
  });
});

// Ferme la connexion pour que le processus de test se termine.
after(() => mongoose.connection.close());
