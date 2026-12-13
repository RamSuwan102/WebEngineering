import { describe, it, expect, vi } from 'vitest';
import { requireJson } from '../../src/middleware/require-json.js';
import { validateIdParam } from '../../src/middleware/validate-id.js';

describe('requireJson middleware', () => {
  it('allows GET requests without JSON content type', () => {
    const next = vi.fn();
    requireJson({ method: 'GET', is: () => null }, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('allows POST with application/json', () => {
    const next = vi.fn();
    requireJson({ method: 'POST', is: () => 'application/json' }, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('allows PUT with application/json', () => {
    const next = vi.fn();
    requireJson({ method: 'PUT', is: () => 'application/json' }, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('allows PATCH with application/json', () => {
    const next = vi.fn();
    requireJson({ method: 'PATCH', is: () => 'application/json' }, {}, next);
    expect(next).toHaveBeenCalledWith();
  });

  it('rejects POST without JSON content type with 415', () => {
    const next = vi.fn();
    requireJson({ method: 'POST', is: () => null }, {}, next);
    expect(next.mock.calls[0][0].status).toBe(415);
  });

  it('rejects POST with text/plain with 415', () => {
    const next = vi.fn();
    requireJson({ method: 'POST', is: () => false }, {}, next);
    expect(next.mock.calls[0][0].status).toBe(415);
  });
});

describe('validateIdParam middleware', () => {
  it('allows a valid UUID', () => {
    const next = vi.fn();
    validateIdParam({}, {}, next, '550e8400-e29b-41d4-a716-446655440000');
    expect(next).toHaveBeenCalledWith();
  });

  it('rejects an invalid ID with 400', () => {
    const next = vi.fn();
    validateIdParam({}, {}, next, 'not-a-uuid');
    expect(next.mock.calls[0][0].status).toBe(400);
  });

  it('rejects an empty ID with 400', () => {
    const next = vi.fn();
    validateIdParam({}, {}, next, '');
    expect(next.mock.calls[0][0].status).toBe(400);
  });
});
