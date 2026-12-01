const CHARACTER_GROUPS = Object.freeze({
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?',
});
const MAX_JSON_LENGTH = 500_000;

export function formatJson(source, mode = 'pretty') {
  if (typeof source !== 'string' || !source.trim()) {
    throw new Error('Enter JSON to format.');
  }
  if (source.length > MAX_JSON_LENGTH) {
    throw new RangeError('JSON input must be 500,000 characters or less.');
  }

  const parsed = JSON.parse(source);
  return JSON.stringify(parsed, null, mode === 'minify' ? 0 : 2);
}

function secureRandomInt(maxExclusive, cryptoApi) {
  const range = 0x1_0000_0000;
  const limit = Math.floor(range / maxExclusive) * maxExclusive;
  const values = new Uint32Array(1);

  do {
    cryptoApi.getRandomValues(values);
  } while (values[0] >= limit);

  return values[0] % maxExclusive;
}

export function generateSecurePassword({ length, groups }, cryptoApi = globalThis.window?.crypto) {
  if (!Number.isInteger(length) || length < 8 || length > 64) {
    throw new RangeError('Password length must be between 8 and 64 characters.');
  }
  if (!groups || typeof groups !== 'object') {
    throw new Error('Choose at least one character group.');
  }

  const selectedGroups = Object.entries(CHARACTER_GROUPS)
    .filter(([key]) => groups[key])
    .map(([, characters]) => characters);

  if (!selectedGroups.length) {
    throw new Error('Choose at least one character group.');
  }
  if (!cryptoApi || typeof cryptoApi.getRandomValues !== 'function') {
    throw new Error('Secure random generation is unavailable in this browser.');
  }

  const pool = selectedGroups.join('');
  const passwordCharacters = selectedGroups.map((characters) =>
    characters[secureRandomInt(characters.length, cryptoApi)],
  );

  while (passwordCharacters.length < length) {
    passwordCharacters.push(pool[secureRandomInt(pool.length, cryptoApi)]);
  }

  for (let index = passwordCharacters.length - 1; index > 0; index -= 1) {
    const otherIndex = secureRandomInt(index + 1, cryptoApi);
    [passwordCharacters[index], passwordCharacters[otherIndex]] = [
      passwordCharacters[otherIndex],
      passwordCharacters[index],
    ];
  }

  return passwordCharacters.join('');
}

export function estimatePasswordStrength(length, groups) {
  if (!Number.isInteger(length) || !groups || typeof groups !== 'object') {
    return { level: 0, label: 'Unavailable' };
  }

  const poolSize = Object.entries(CHARACTER_GROUPS)
    .filter(([key]) => groups[key])
    .reduce((total, [, characters]) => total + characters.length, 0);
  if (poolSize === 0) return { level: 0, label: 'Unavailable' };
  const entropy = length * Math.log2(poolSize);
  if (entropy < 35) return { level: 1, label: 'Basic' };
  if (entropy < 60) return { level: 2, label: 'Moderate' };
  if (entropy < 90) return { level: 3, label: 'Strong' };
  return { level: 4, label: 'Very strong' };
}

export function countText(text) {
  const value = typeof text === 'string' ? text : '';
  const trimmed = value.trim();
  const words = trimmed.match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu) ?? [];
  const sentences = trimmed.match(/[^.!?]+(?:[.!?]+|$)/gu)?.filter((part) => part.trim()) ?? [];
  const characters = typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)).length
    : Array.from(value).length;

  return {
    words: words.length,
    characters,
    sentences: sentences.length,
    readingMinutes: words.length === 0 ? 0 : Math.ceil(words.length / 200),
  };
}
