import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app.js';

describe('GET /health', () => {
  test('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('POST /compare', () => {
  test('valid body returns 200 with MatchResult', async () => {
    const res = await request(app)
      .post('/compare')
      .send({ source: 'hello world', candidate: 'hello world' });
    expect(res.status).toBe(200);
    expect(res.body.score).toBe(1.0);
    expect(res.body).toHaveProperty('strategies');
    expect(res.body).toHaveProperty('matchedTokens');
    expect(res.body).toHaveProperty('processingMs');
  });

  test('missing source returns 400', async () => {
    const res = await request(app).post('/compare').send({ candidate: 'hi' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('missing candidate returns 400', async () => {
    const res = await request(app).post('/compare').send({ source: 'hi' });
    expect(res.status).toBe(400);
  });

  test('empty body returns 400', async () => {
    const res = await request(app).post('/compare').send({});
    expect(res.status).toBe(400);
  });
});

describe('404', () => {
  test('unknown route returns 404', async () => {
    const res = await request(app).get('/unknown');
    expect(res.status).toBe(404);
  });
});
