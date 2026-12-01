import { describe, expect, it, vi } from 'vitest';
import {
  countText,
  estimatePasswordStrength,
  formatJson,
  generateSecurePassword,
} from '../utils/browserTools.js';

describe('browser utility functions', () => {
  it('formats and minifies valid JSON and rejects invalid input', () => {
    expect(formatJson('{"answer":42}')).toBe('{\n  "answer": 42\n}');
    expect(formatJson('{"answer":42}', 'minify')).toBe('{"answer":42}');
    expect(() => formatJson('{answer:42}')).toThrow();
    expect(() => formatJson(' ')).toThrow('Enter JSON to format.');
    expect(() => formatJson('x'.repeat(500_001))).toThrow('500,000 characters or less');
  });

  it('generates configured passwords with every selected character group', () => {
    const cryptoApi = {
      getRandomValues: vi.fn((values) => {
        values[0] = 0;
        return values;
      }),
    };
    const groups = { uppercase: true, lowercase: true, numbers: true, symbols: true };
    const password = generateSecurePassword({ length: 32, groups }, cryptoApi);

    expect(password).toHaveLength(32);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[0-9]/);
    expect([...password].some((character) => '!@#$%^&*()-_=+[]{};:,.?'.includes(character)))
      .toBe(true);
    expect(cryptoApi.getRandomValues).toHaveBeenCalled();
  });

  it('rejects invalid password settings and samples without modulo bias', () => {
    const cryptoApi = {
      getRandomValues: vi.fn((values) => {
        values[0] = cryptoApi.getRandomValues.mock.calls.length === 1
          ? 0xffff_ffff
          : 0;
        return values;
      }),
    };

    expect(() => generateSecurePassword({ length: 7, groups: { uppercase: true } }, cryptoApi))
      .toThrow('between 8 and 64');
    expect(() => generateSecurePassword({ length: 8, groups: {} }, cryptoApi))
      .toThrow('Choose at least one');
    expect(() => generateSecurePassword({ length: 8, groups: { uppercase: true } }, cryptoApi))
      .not.toThrow();
    expect(cryptoApi.getRandomValues.mock.calls.length).toBeGreaterThan(8);
    expect(() => generateSecurePassword({ length: 8, groups: { uppercase: true } }, null))
      .toThrow('Secure random generation is unavailable');
  });

  it('counts Unicode characters, words, sentences, and estimated reading time', () => {
    expect(countText('Hello, world! One more sentence.')).toEqual({
      words: 5,
      characters: 32,
      sentences: 2,
      readingMinutes: 1,
    });
    expect(countText('Hi \u{1F44B}')).toEqual({
      words: 1,
      characters: 4,
      sentences: 1,
      readingMinutes: 1,
    });
    expect(countText('\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}\u{200D}\u{1F466}').characters)
      .toBe(1);
    expect(countText('')).toEqual({ words: 0, characters: 0, sentences: 0, readingMinutes: 0 });
  });

  it('estimates password strength from the selected character pool', () => {
    expect(estimatePasswordStrength(20, { uppercase: true, lowercase: true, numbers: true, symbols: true }).label)
      .toBe('Very strong');
    expect(estimatePasswordStrength(8, {}).label).toBe('Unavailable');
  });
});
