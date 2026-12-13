import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { createContainer } from '../../src/container.js';

describe('Users API integration', () => {
  let app;

  beforeEach(() => {
    const container = createContainer({
      hashPassword: async () => 'fake-password-hash',
    });
    app = createApp(container);
  });

  const newUser = {
    firstName: 'Ram',
    lastName: 'Suwan',
    email: 'ram@example.com',
    password: 'StrongPass123!',
    address: 'Butwal',
  };

  it('creates a user', async () => {
    const response = await request(app)
      .post('/api/v1/users')
      .send(newUser);

    expect(response.status).toBe(201);
    expect(response.body.data.email).toBe('ram@example.com');
    expect(response.body.data.passwordHash).toBeUndefined();
  });

  it('lists users', async () => {
    await request(app).post('/api/v1/users').send(newUser);

    const response = await request(app).get('/api/v1/users');

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.meta.total).toBe(1);
  });

  it('gets a user by ID', async () => {
    const created = await request(app)
      .post('/api/v1/users')
      .send(newUser);

    const response = await request(app)
      .get(`/api/v1/users/${created.body.data.id}`);

    expect(response.status).toBe(200);
    expect(response.body.data.email).toBe('ram@example.com');
  });

  it('updates a user', async () => {
    const created = await request(app)
      .post('/api/v1/users')
      .send(newUser);

    const response = await request(app)
      .patch(`/api/v1/users/${created.body.data.id}`)
      .send({ address: 'Kathmandu' });

    expect(response.status).toBe(200);
    expect(response.body.data.address).toBe('Kathmandu');
  });

  it('deletes a user', async () => {
    const created = await request(app)
      .post('/api/v1/users')
      .send(newUser);

    const response = await request(app)
      .delete(`/api/v1/users/${created.body.data.id}`);

    expect(response.status).toBe(204);
  });

  it('returns 404 for a valid but unknown UUID', async () => {
    const response = await request(app)
      .get('/api/v1/users/550e8400-e29b-41d4-a716-446655440000');

    expect(response.status).toBe(404);
  });

  it('returns 415 when POST does not use JSON', async () => {
    const response = await request(app)
      .post('/api/v1/users')
      .set('Content-Type', 'text/plain')
      .send('hello');

    expect(response.status).toBe(415);
  });

  it('returns 400 for an invalid UUID', async () => {
    const response = await request(app).get('/api/v1/users/invalid-id');

    expect(response.status).toBe(400);
  });

  it('returns 409 for duplicate email', async () => {
    await request(app).post('/api/v1/users').send(newUser);

    const response = await request(app)
      .post('/api/v1/users')
      .send(newUser);

    expect(response.status).toBe(409);
  });

  it('returns 400 for invalid user data', async () => {
    const response = await request(app)
      .post('/api/v1/users')
      .send({ firstName: 'Ram' });

    expect(response.status).toBe(400);
  });
});
