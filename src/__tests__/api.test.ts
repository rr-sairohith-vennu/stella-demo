/* eslint-disable no-underscore-dangle */
import { createMocks } from 'node-mocks-http';
import healthcheck from '../pages/api/healthcheck';
import readiness from '../pages/api/readiness';

describe('healthcheck', () => {
  it('returns 200 OK', () => {
    const { req, res } = createMocks({ method: 'GET' });
    healthcheck(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(res._getData()).toBe('OK');
  });
});

describe('readiness', () => {
  it('returns 200 OK', () => {
    const { req, res } = createMocks({ method: 'GET' });
    readiness(req, res);
    expect(res._getStatusCode()).toBe(200);
    expect(res._getData()).toBe('OK');
  });
});
