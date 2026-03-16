// Feature: uni-do-task-app, Property 14: Unauthenticated and unauthorized API requests are rejected
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { signToken } = require('../utils/jwt');
const authenticate = require('./authenticate');

// Helper: create mock req/res/next for Express middleware testing
function makeReqResNext(authHeader) {
  const req = { headers: authHeader !== undefined ? { authorization: authHeader } : {} };
  let statusCode = null;
  let body = null;
  let nextCalled = false;

  const res = {
    status(code) {
      statusCode = code;
      return res;
    },
    json(data) {
      body = data;
      return res;
    },
  };

  const next = () => { nextCalled = true; };

  return { req, res, next, getStatus: () => statusCode, getBody: () => body, wasNextCalled: () => nextCalled };
}

describe('Property 14: Unauthenticated and unauthorized API requests are rejected', () => {

  it('P14a: missing Authorization header always returns 401', () => {
    fc.assert(
      fc.property(fc.constant(undefined), (_) => {
        const { req, res, next, getStatus, wasNextCalled } = makeReqResNext(undefined);
        authenticate(req, res, next);
        expect(getStatus()).toBe(401);
        expect(wasNextCalled()).toBe(false);
      }),
      { numRuns: 100 }
    );
  });

  it('P14b: arbitrary non-Bearer header values always return 401', () => {
    fc.assert(
      fc.property(
        fc.string().filter(s => !s.startsWith('Bearer ')),
        (header) => {
          const { req, res, next, getStatus, wasNextCalled } = makeReqResNext(header);
          authenticate(req, res, next);
          expect(getStatus()).toBe(401);
          expect(wasNextCalled()).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('P14c: valid JWT always passes middleware and attaches user payload', () => {
    fc.assert(
      fc.property(
        fc.record({
          id: fc.integer({ min: 1, max: 10000 }),
          username: fc.string({ minLength: 1, maxLength: 30 }),
        }),
        (payload) => {
          const token = signToken(payload);
          const { req, res, next, getStatus, wasNextCalled } = makeReqResNext(`Bearer ${token}`);
          authenticate(req, res, next);
          expect(wasNextCalled()).toBe(true);
          expect(getStatus()).toBeNull();
          expect(req.user).toBeDefined();
          expect(req.user.id).toBe(payload.id);
          expect(req.user.username).toBe(payload.username);
        }
      ),
      { numRuns: 100 }
    );
  });

});
