import { describe, it, expect } from '@jest/globals';
import request from 'supertest';
import { createApp } from '../src/app.js';

const app = createApp();

describe('POST /api/v1/auth/signup validation', () => {
  it('rejects invalid email', async () => {
    const res = await request(app).post('/api/v1/auth/signup').send({
      email: 'not-an-email',
      password: 'short',
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });
});
