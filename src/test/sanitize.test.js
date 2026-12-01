import { describe, expect, it } from 'vitest';
import { sanitizeContactInput, sanitizeText } from '../utils/sanitize.js';

describe('contact input sanitization', () => {
  it('strips HTML tags and control characters without interpreting markup', () => {
    expect(sanitizeText(' <script>alert(1)</script>Ada\u0000\u0007 ', 80)).toBe(
      'alert(1)Ada',
    );
  });

  it('trims and enforces per-field length limits', () => {
    expect(sanitizeText(` ${'x'.repeat(100)} `, 8)).toBe('xxxxxxxx');
    expect(sanitizeText(4, 12)).toBe('');
    expect(sanitizeText('text', -1)).toBe('');
  });

  it('accepts only the allowed inquiry values and known fields', () => {
    expect(sanitizeContactInput({
      name: 'Ada',
      email: 'ADA@example.com',
      inquiryType: 'Job / Internship',
      message: 'Hello',
      unexpected: '<b>discard</b>',
    })).toEqual({
      name: 'Ada',
      email: 'ada@example.com',
      inquiryType: 'Job / Internship',
      message: 'Hello',
      website: '',
    });
    expect(sanitizeContactInput({ inquiryType: 'Admin' })).toBeNull();
    expect(sanitizeContactInput([])).toBeNull();
  });
});
