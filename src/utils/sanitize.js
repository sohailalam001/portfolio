const MAX_LENGTHS = Object.freeze({
  name: 80,
  email: 254,
  inquiryType: 40,
  message: 5000,
  website: 200,
});

const ALLOWED_INQUIRY_TYPES = new Set([
  'Job / Internship',
  'Freelance Project',
  'Collaboration',
  'Full-Stack App',
  'Frontend UI',
  'Backend API',
  'UI/UX Design',
]);

function stripTags(value) {
  return value.replace(/<[^>]*>/g, '');
}

function stripControls(value) {
  return value.replace(/\p{Cc}/gu, '');
}

export function sanitizeText(value, maxLength) {
  if (typeof value !== 'string' || !Number.isInteger(maxLength) || maxLength < 0) {
    return '';
  }

  return stripControls(stripTags(value)).trim().slice(0, maxLength);
}

export function sanitizeContactInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return null;
  }

  const sanitized = {
    name: sanitizeText(input.name, MAX_LENGTHS.name),
    email: sanitizeText(input.email, MAX_LENGTHS.email).toLowerCase(),
    inquiryType: sanitizeText(input.inquiryType, MAX_LENGTHS.inquiryType),
    message: sanitizeText(input.message, MAX_LENGTHS.message),
    website: sanitizeText(input.website, MAX_LENGTHS.website),
  };

  if (!ALLOWED_INQUIRY_TYPES.has(sanitized.inquiryType)) {
    return null;
  }

  return sanitized;
}

export const contactInputLimits = MAX_LENGTHS;
export const inquiryTypes = [...ALLOWED_INQUIRY_TYPES];
