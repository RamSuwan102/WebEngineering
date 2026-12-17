import { beforeAll, afterAll, beforeEach } from 'vitest';
import { createPool } from '../src/db/pool.js';
import { migrate } from '../src/db/migrate.js';

export const pool = createPool(process.env.TEST_DATABASE_URL);

beforeAll(async () => {
  await migrate(pool);
});

beforeEach(async () => {
  await pool.query('TRUNCATE TABLE users CASCADE');
});

afterAll(async () => {
  await pool.end();
});