import { describe, expect, it } from 'vitest';
import { getSafeLinkProps, sanitizeUrl } from '../utils/url.js';

describe('sanitizeUrl', () => {
  it('accepts HTTPS URLs and normalizes them', () => {
    expect(sanitizeUrl(' https://example.com/path ')).toBe(
      'https://example.com/path',
    );
  });

  it('accepts safe root-relative paths', () => {
    expect(sanitizeUrl('/resume.pdf')).toBe('/resume.pdf');
    expect(sanitizeUrl('/work#featured')).toBe('/work#featured');
  });

  it.each([
    'http://example.com',
    'javascript:alert(1)',
    'data:text/html,hello',
    'mailto:hello@example.com',
    'ftp://example.com/file',
    '//example.com/path',
    '/\\\\example.com/path',
    '/path\\\\to/file',
    'https://user:password@example.com',
    'https://example.com\n@evil.example',
    'not a URL',
    '',
    null,
    undefined,
  ])('rejects unsafe or malformed input: %s', (value) => {
    expect(sanitizeUrl(value)).toBeNull();
  });

  it('adds opener protection to external links and leaves local links same-tab', () => {
    expect(getSafeLinkProps('https://example.com')).toEqual({
      href: 'https://example.com/',
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(getSafeLinkProps('/resume.pdf')).toEqual({ href: '/resume.pdf' });
    expect(getSafeLinkProps('javascript:alert(1)')).toBeNull();
  });
});
