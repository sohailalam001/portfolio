import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import handler from '../../api/contact.js';

function makeResponse() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

function makeRequest(overrides = {}) {
  return {
    method: 'POST',
    headers: {
      origin: 'https://portfolio.example',
      'content-type': 'application/json',
      'content-length': '180',
      'x-real-ip': '203.0.113.12',
    },
    body: {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      inquiryType: 'Collaboration',
      message: 'A short project inquiry.',
      website: '',
    },
    ...overrides,
  };
}

function limiterResponse(count = 1, ttl = 3600) {
  return new Response(JSON.stringify([{ result: [count, ttl] }]), { status: 200 });
}

describe('contact API spam and security controls', () => {
  beforeEach(() => {
    vi.stubEnv('SITE_ORIGIN', 'https://portfolio.example');
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example');
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'test-token');
    vi.stubEnv('RESEND_API_KEY', 'test-mail-token');
    vi.stubEnv('CONTACT_FROM', 'Portfolio <portfolio@example.com>');
    vi.stubEnv('CONTACT_RECIPIENT', 'sohailaalam9310@gmail.com');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('rejects non-POST, bad origin, invalid content type, and oversized requests', async () => {
    const methodResponse = makeResponse();
    await handler(makeRequest({ method: 'GET' }), methodResponse);
    expect(methodResponse.statusCode).toBe(405);

    const originResponse = makeResponse();
    await handler(makeRequest({ headers: { ...makeRequest().headers, origin: 'https://evil.example' } }), originResponse);
    expect(originResponse.statusCode).toBe(403);

    const contentResponse = makeResponse();
    await handler(makeRequest({ headers: { ...makeRequest().headers, 'content-type': 'text/plain' } }), contentResponse);
    expect(contentResponse.statusCode).toBe(415);

    const sizeResponse = makeResponse();
    await handler(makeRequest({ headers: { ...makeRequest().headers, 'content-length': '9000' } }), sizeResponse);
    expect(sizeResponse.statusCode).toBe(413);
  });

  it('rejects invalid fields and accepts honeypot submissions without delivery', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const invalidResponse = makeResponse();
    await handler(makeRequest({ body: { ...makeRequest().body, inquiryType: 'unknown' } }), invalidResponse);
    expect(invalidResponse.statusCode).toBe(400);

    const honeypotResponse = makeResponse();
    await handler(makeRequest({ body: { ...makeRequest().body, website: 'filled' } }), honeypotResponse);
    expect(honeypotResponse.statusCode).toBe(202);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('fails closed when the persistent rate limiter is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const response = makeResponse();
    await handler(makeRequest(), response);
    expect(response.statusCode).toBe(503);
  });

  it('returns Retry-After when the persistent rate limit is exceeded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(limiterResponse(4, 42)));
    const response = makeResponse();
    await handler(makeRequest(), response);
    expect(response.statusCode).toBe(429);
    expect(response.headers['Retry-After']).toBe('42');
  });

  it('delivers a valid message as plain text after rate limiting', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(limiterResponse(1, 3600))
      .mockResolvedValueOnce(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const response = makeResponse();

    await handler(makeRequest({
      body: { ...makeRequest().body, message: '<script>alert(1)</script> A short project inquiry.' },
    }), response);

    expect(response.statusCode).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toBe('https://api.resend.com/emails');
    const delivery = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(delivery.text).toContain('alert(1) A short project inquiry.');
    expect(delivery.text).not.toContain('<script>');
    expect(delivery).not.toHaveProperty('html');
    expect(response.body).not.toHaveProperty('apiKey');
  });
});
