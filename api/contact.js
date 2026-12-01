import { createHash } from 'node:crypto';
import { sanitizeContactInput } from '../src/utils/sanitize.js';

const MAX_BODY_BYTES = 8_192;
const RATE_LIMIT = 3;
const RATE_WINDOW_SECONDS = 3_600;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_PATTERN_FORMAT = /^[^\r\n]+$/;

function send(response, status, body, extraHeaders = {}) {
  for (const [key, value] of Object.entries({
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  })) {
    response.setHeader(key, value);
  }
  response.status(status).json(body);
}

function originIsAllowed(request) {
  const configuredOrigin = process.env.SITE_ORIGIN;
  const requestOrigin = request.headers.origin;
  if (!configuredOrigin || !requestOrigin) return false;

  try {
    const expected = new URL(configuredOrigin);
    const actual = new URL(requestOrigin);
    return expected.protocol === 'https:' && actual.origin === expected.origin;
  } catch {
    return false;
  }
}

function parseBody(request) {
  if (typeof request.body === 'object' && request.body !== null) {
    return request.body;
  }
  if (typeof request.body === 'string') {
    return JSON.parse(request.body);
  }
  return null;
}

async function allowRequest(ip) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('Rate limiter unavailable');

  const key = `portfolio-contact:${createHash('sha256').update(ip).digest('hex')}`;
  const script = "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]); end; local ttl=redis.call('TTL',KEYS[1]); return {n,ttl}";
  const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([['EVAL', script, '1', key, String(RATE_WINDOW_SECONDS)]]),
  });
  if (!response.ok) throw new Error('Rate limiter unavailable');

  const result = await response.json();
  const values = result?.[0]?.result;
  if (!Array.isArray(values) || result[0].error) {
    throw new Error('Rate limiter unavailable');
  }

  return {
    allowed: Number(values[0]) <= RATE_LIMIT,
    retryAfter: Math.max(1, Number(values[1]) || RATE_WINDOW_SECONDS),
  };
}

async function deliverMessage(contact) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const recipient = process.env.CONTACT_RECIPIENT;
  if (!apiKey || !from || !recipient) throw new Error('Contact delivery unavailable');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      reply_to: contact.email,
      subject: `Portfolio inquiry: ${contact.inquiryType}`,
      text: [
        `Name: ${contact.name}`,
        `Email: ${contact.email}`,
        `Inquiry type: ${contact.inquiryType}`,
        '',
        contact.message,
      ].join('\n'),
    }),
  });
  if (!response.ok) throw new Error('Contact delivery failed');
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return send(response, 405, { error: 'Method not allowed.' });
  }

  if (!originIsAllowed(request)) {
    return send(response, 403, { error: 'Request could not be accepted.' });
  }

  if (!String(request.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    return send(response, 415, { error: 'Request could not be accepted.' });
  }

  const declaredLength = Number(request.headers['content-length']);
  if (declaredLength > MAX_BODY_BYTES) {
    return send(response, 413, { error: 'Request could not be accepted.' });
  }

  let parsed;
  try {
    parsed = parseBody(request);
  } catch {
    return send(response, 400, { error: 'Request could not be accepted.' });
  }

  if (!parsed || Buffer.byteLength(JSON.stringify(parsed), 'utf8') > MAX_BODY_BYTES) {
    return send(response, 413, { error: 'Request could not be accepted.' });
  }

  const contact = sanitizeContactInput(parsed);
  if (
    !contact ||
    !contact.name ||
    contact.name.length > 80 ||
    contact.email.length > 254 ||
    !EMAIL_PATTERN.test(contact.email) ||
    !EMAIL_PATTERN_FORMAT.test(contact.email) ||
    !contact.message ||
    !parsed.inquiryType
  ) {
    return send(response, 400, { error: 'Check the required fields and try again.' });
  }

  if (contact.website) {
    return send(response, 202, { ok: true });
  }

  const ip = request.headers['x-real-ip'];
  if (typeof ip !== 'string' || !ip.trim()) {
    return send(response, 503, { error: 'Contact service is temporarily unavailable.' });
  }

  let limit;
  try {
    limit = await allowRequest(ip.trim());
  } catch {
    return send(response, 503, { error: 'Contact service is temporarily unavailable.' });
  }
  if (!limit.allowed) {
    return send(response, 429, { error: 'Please wait before sending another message.' }, {
      'Retry-After': String(limit.retryAfter),
    });
  }

  try {
    await deliverMessage(contact);
  } catch {
    return send(response, 502, { error: 'Your message could not be delivered. Please try again.' });
  }

  return send(response, 200, { ok: true });
}
