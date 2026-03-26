/* eslint-disable no-underscore-dangle */
import { TextDecoder, TextEncoder } from 'util';
import { createMocks } from 'node-mocks-http';
import healthcheck from '../pages/api/healthcheck';
import readiness from '../pages/api/readiness';
import chat from '../pages/api/chat';

(global as NodeJS.Global & { TextDecoder?: unknown }).TextDecoder = TextDecoder;
(global as NodeJS.Global & { TextEncoder?: unknown }).TextEncoder = TextEncoder;

const makeStream = (chunks: string[]) => {
  let i = 0;
  return {
    getReader: () => ({
      read: jest.fn().mockImplementation(async () => {
        if (i < chunks.length) {
          const chunk = chunks[i];
          i += 1;
          return { done: false, value: new TextEncoder().encode(chunk) };
        }
        return { done: true, value: undefined };
      }),
    }),
  };
};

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

describe('chat', () => {
  afterEach(() => {
    delete (global as NodeJS.Global & { fetch?: unknown }).fetch;
  });

  it('returns 405 for non-POST requests', async () => {
    const { req, res } = createMocks({ method: 'GET' });
    await chat(req, res);
    expect(res._getStatusCode()).toBe(405);
  });

  it('returns 500 when API key is missing', async () => {
    const originalKey = process.env.RAKUTEN_AI_GATEWAY_KEY;
    delete process.env.RAKUTEN_AI_GATEWAY_KEY;
    const { req, res } = createMocks({ method: 'POST', body: { messages: [] } });
    await chat(req, res);
    expect(res._getStatusCode()).toBe(500);
    process.env.RAKUTEN_AI_GATEWAY_KEY = originalKey;
  });

  it('returns upstream error status', async () => {
    process.env.RAKUTEN_AI_GATEWAY_KEY = 'test-key';
    (global as NodeJS.Global & { fetch?: unknown }).fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 401,
      text: async () => 'Unauthorized',
    });
    const { req, res } = createMocks({ method: 'POST', body: { messages: [] } });
    await chat(req, res);
    expect(res._getStatusCode()).toBe(401);
  });

  it('handles missing response body', async () => {
    process.env.RAKUTEN_AI_GATEWAY_KEY = 'test-key';
    (global as NodeJS.Global & { fetch?: unknown }).fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      body: null,
    });
    const { req, res } = createMocks({ method: 'POST', body: { messages: [] } });
    await chat(req, res);
    expect(res._isEndCalled()).toBe(true);
  });

  it('streams SSE content blocks', async () => {
    process.env.RAKUTEN_AI_GATEWAY_KEY = 'test-key';
    const sseData = [
      'data: {"type":"content_block_delta","delta":{"text":"Hello"}}\n\ndata: [DONE]\n\n',
    ];
    (global as NodeJS.Global & { fetch?: unknown }).fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      body: makeStream(sseData),
    });
    const { req, res } = createMocks({ method: 'POST', body: { messages: [] } });
    await chat(req, res);
    expect(res._isEndCalled()).toBe(true);
  });

  it('handles invalid JSON in stream gracefully', async () => {
    process.env.RAKUTEN_AI_GATEWAY_KEY = 'test-key';
    const sseData = ['data: not-valid-json\n\ndata: [DONE]\n\n'];
    (global as NodeJS.Global & { fetch?: unknown }).fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      body: makeStream(sseData),
    });
    const { req, res } = createMocks({ method: 'POST', body: { messages: [] } });
    await chat(req, res);
    expect(res._isEndCalled()).toBe(true);
  });
});
