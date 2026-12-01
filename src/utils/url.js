function hasControlCharacters(value) {
  for (const character of value) {
    const code = character.codePointAt(0);
    if (code <= 0x1f || code === 0x7f) {
      return true;
    }
  }

  return false;
}

/** Return an HTTPS URL or a safe root-relative path, otherwise null. */
export function sanitizeUrl(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const candidate = value.trim();
  if (!candidate || hasControlCharacters(candidate) || candidate.includes('\\')) {
    return null;
  }

  if (candidate.startsWith('/')) {
    return candidate.startsWith('//') ? null : candidate;
  }

  try {
    const parsed = new URL(candidate);
    if (
      parsed.protocol !== 'https:' ||
      !parsed.hostname ||
      parsed.username ||
      parsed.password
    ) {
      return null;
    }

    return parsed.href;
  } catch {
    return null;
  }
}

/** Link attributes for safe URLs; external HTTPS links always open safely. */
export function getSafeLinkProps(value) {
  const href = sanitizeUrl(value);
  if (!href) {
    return null;
  }

  if (href.startsWith('/')) {
    return { href };
  }

  return {
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}
