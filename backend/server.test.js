// Tests de l'API avec le lanceur intégré à Node (node --test).
// Jest n'est plus utilisé : son bac à sable casse la sérialisation BSON du pilote MongoDB
// (« Missing required sub-document 'driver' »), ce qui faisait échouer la CI.
const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('./server');
const Message = require('./models/Message');
const Solve = require('./models/Solve');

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

    it('renvoie les rapports sans leur contenu complet, puis un rapport entier', async () => {
      const liste = await request(app).get('/api/posts');
      assert.equal(liste.statusCode, 200);
      assert.ok(liste.body.length > 0);
      assert.equal(liste.body[0].fr.content, undefined);
      const un = await request(app).get(`/api/posts/${liste.body[0].id}`);
      assert.ok(un.body.fr.content.length > 100);
    });

    it('aucun rapport publié ne contient de flag Exegol', async () => {
      const posts = require('./data/posts.json');
      assert.doesNotMatch(JSON.stringify(posts), /EPI\{/);
    });
  });

  describe('Mini-CTF', () => {
    const pseudo = `test_${Date.now() % 100000}`;

    it('liste les flags sans jamais les révéler', async () => {
      const res = await request(app).get('/api/ctf/flags');
      assert.equal(res.statusCode, 200);
      assert.ok(res.body.length >= 4);
      assert.doesNotMatch(JSON.stringify(res.body), /flag\{|sha256/);
    });

    it('refuse un mauvais flag et un pseudo invalide', async () => {
      const faux = await request(app).post('/api/ctf/submit').send({ flag: 'flag{faux}', pseudo });
      assert.deepEqual(faux.body, { ok: false });
      const pseudoKo = await request(app).post('/api/ctf/submit').send({ flag: 'x', pseudo: '<script>' });
      assert.equal(pseudoKo.statusCode, 400);
    });

    it('valide un bon flag une seule fois et met à jour le tableau des agents', async () => {
      const ok = await request(app).post('/api/ctf/submit').send({ flag: 'flag{tu_as_lu_jusqu_au_bout}', pseudo });
      assert.equal(ok.body.ok, true);
      assert.equal(ok.body.nouveau, true);
      const encore = await request(app).post('/api/ctf/submit').send({ flag: 'flag{tu_as_lu_jusqu_au_bout}', pseudo });
      assert.equal(encore.body.nouveau, false);
      const tableau = await request(app).get('/api/ctf/scoreboard');
      assert.ok(tableau.body.agents.some((a) => a.pseudo === pseudo && a.flags === 1));
    });

    it('cache un flag dans les en-têtes de l’API', async () => {
      const res = await request(app).get('/api/health');
      assert.match(res.headers['x-rapport-flag'], /^flag\{/);
    });

    after(() => Solve.deleteMany({ pseudo }));
  });

  describe('Contact et admin', () => {
    it('enregistre un message valide même sans e-mail configuré', async () => {
      const res = await request(app).post('/api/contact')
        .send({ name: 'Recruteur Test', email: 'rh@example.com', message: 'Bonjour, parlons de votre stage.' });
      assert.equal(res.statusCode, 201);
      assert.ok(await Message.findOne({ email: 'rh@example.com' }));
    });

    it('envoie le message par l’API Resend quand une clé est configurée', async () => {
      const vrai = global.fetch;
      const appels = [];
      global.fetch = async (url, options) => {
        appels.push({ url, corps: JSON.parse(options.body), auth: options.headers.Authorization });
        return new Response('{"id":"test"}', { status: 200 });
      };
      process.env.RESEND_API_KEY = 're_test';
      process.env.CONTACT_EMAIL = 'moi@example.com';
      try {
        const res = await request(app).post('/api/contact')
          .send({ name: 'Recruteuse', email: 'rh2@example.com', message: 'Votre profil nous intéresse beaucoup.' });
        assert.equal(res.statusCode, 201);
        assert.equal(appels.length, 1);
        assert.equal(appels[0].url, 'https://api.resend.com/emails');
        assert.equal(appels[0].auth, 'Bearer re_test');
        assert.deepEqual(appels[0].corps.to, ['moi@example.com']);
        assert.equal(appels[0].corps.reply_to, 'rh2@example.com');
        assert.equal((await Message.findOne({ email: 'rh2@example.com' })).emailEnvoye, true);
      } finally {
        global.fetch = vrai;
        delete process.env.RESEND_API_KEY;
        delete process.env.CONTACT_EMAIL;
      }
    });

    it('protège la boîte de réception par jeton', async () => {
      process.env.ADMIN_TOKEN = 'x'.repeat(40);
      const sans = await request(app).get('/api/admin/messages');
      assert.equal(sans.statusCode, 401);
      const faux = await request(app).get('/api/admin/messages').set('Authorization', 'Bearer mauvais');
      assert.equal(faux.statusCode, 401);
      const bon = await request(app).get('/api/admin/messages').set('Authorization', `Bearer ${'x'.repeat(40)}`);
      assert.equal(bon.statusCode, 200);
      assert.ok(bon.body.some((m) => m.email === 'rh@example.com'));
    });

    it('désactive l’admin si le jeton est absent ou trop court', async () => {
      process.env.ADMIN_TOKEN = 'court';
      const res = await request(app).get('/api/admin/messages').set('Authorization', 'Bearer court');
      assert.equal(res.statusCode, 404);
    });

    after(async () => {
      await Message.deleteMany({ email: 'rh@example.com' });
      await Message.deleteMany({ email: 'rh2@example.com' });
    });
  });

  describe('Statistiques et GitHub', () => {
    it('compte une visite de façon anonyme', async () => {
      const avant = (await request(app).get('/api/stats')).body.visites;
      assert.equal((await request(app).post('/api/visite')).statusCode, 204);
      const apres = await request(app).get('/api/stats');
      assert.equal(apres.body.visites, avant + 1);
      assert.ok(apres.body.projets > 0);
    });

    it('relaie l’activité GitHub et la garde en cache', async () => {
      require('./routes/stats')._viderCacheGithub();
      const vrai = global.fetch;
      let appels = 0;
      global.fetch = async () => {
        appels += 1;
        return { ok: true, json: async () => [{ type: 'PushEvent', repo: { name: 'ben97100/portfolio' }, payload: { size: 3 }, created_at: '2026-12-20T10:00:00Z' }, { type: 'WatchEvent' }] };
      };
      try {
        const a = await request(app).get('/api/github');
        const b = await request(app).get('/api/github');
        assert.deepEqual(a.body, [{ type: 'push', depot: 'ben97100/portfolio', commits: 3, date: '2026-12-20T10:00:00Z' }]);
        assert.deepEqual(b.body, a.body);
        assert.equal(appels, 1);
      } finally {
        global.fetch = vrai;
      }
    });
  });

  // Pas d'envoi réel d'e-mail ici : on ne teste que les refus (aucun ne contacte de service d'e-mail).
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
      const origine = 'https://ben97100.github.io';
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
