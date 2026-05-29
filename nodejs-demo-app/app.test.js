const request = require('supertest');
const { app, server } = require('./app');

afterAll((done) => {
  server.close(done);
});

describe('GET /', () => {
  it('should return 200 and HTML content', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hello from Node.js Demo App');
  });
});

describe('GET /health', () => {
  it('should return status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
