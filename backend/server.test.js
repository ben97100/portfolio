const request = require('supertest');
const app = require('./server');
const mongoose = require('mongoose');

describe('API Endpoints', () => {

  describe('GET /api/projects', () => {
    it('should return a list of projects', async () => {
      const res = await request(app).get('/api/projects');
      expect(res.statusCode).toEqual(200);
      expect(res.headers['content-type']).toMatch(/json/);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/projects/:id', () => {
    it('should return a single project', async () => {
      const res = await request(app).get('/api/projects/portfolio-react');
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('id', 'portfolio-react');
    });

    it('should return 404 for a non-existent project', async () => {
      const res = await request(app).get('/api/projects/non-existent-id');
      expect(res.statusCode).toEqual(404);
    });
  });

  describe('GET /api/skills', () => {
    it('should return a list of skills', async () => {
      const res = await request(app).get('/api/skills');
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/posts', () => {
    it('should return a list of posts', async () => {
      const res = await request(app).get('/api/posts');
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  // We won't test the contact form endpoint in this example
  // because it sends a real email and would require mocking nodemailer.

});

afterAll(async () => {
  // Close Mongoose connection to allow Jest to exit cleanly in CI
  try {
    await mongoose.connection.close();
  } catch (err) {
    // ignore errors during shutdown
  }
});
