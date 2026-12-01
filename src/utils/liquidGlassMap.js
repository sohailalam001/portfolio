const NEUTRAL_CHANNEL = 128;
const CHANNEL_RADIUS = 127;

function getRefractionAtPoint(x, y, width, radius, bezel, refractiveIndex, thickness) {
  const centerX = width / 2;
  const centerY = radius;
  const qx = Math.abs(x) - (centerX - radius);
  const qy = Math.abs(y) - (centerY - radius);
  const outsideX = Math.max(qx, 0);
  const outsideY = Math.max(qy, 0);
  const distanceFromEdge = radius
    - (Math.hypot(outsideX, outsideY) + Math.min(Math.max(qx, qy), 0));

  if (distanceFromEdge < 0 || distanceFromEdge >= bezel) return null;

  const depth = distanceFromEdge / bezel;
  const inverseSlope = 1 - depth;
  const slope = Math.min(
    inverseSlope / Math.sqrt(Math.max(1 - inverseSlope ** 2, 1e-4)),
    12,
  );
  const incidenceAngle = Math.atan(slope);
  const refractedAngle = Math.asin(
    Math.min(1, Math.sin(incidenceAngle) / refractiveIndex),
  );
  const magnitude = Math.tan(incidenceAngle - refractedAngle) * thickness;

  let normalX = 0;
  let normalY = 0;
  if (qx > 0 && qy > 0) {
    const cornerLength = Math.hypot(qx, qy);
    normalX = (Math.sign(x) * qx) / cornerLength;
    normalY = (Math.sign(y) * qy) / cornerLength;
  } else if (qx > qy) {
    normalX = Math.sign(x);
  } else {
    normalY = Math.sign(y);
  }

  return { magnitude, normalX, normalY };
}

export function createLiquidGlassPixels(
  requestedWidth,
  requestedHeight,
  { bezel = 20, refractiveIndex = 1.5, thickness = 40, strength = 0.78 } = {},
) {
  const width = Math.floor(requestedWidth);
  const height = Math.floor(requestedHeight);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    throw new RangeError('Liquid glass map dimensions must be positive integers.');
  }
  if (!Number.isFinite(bezel) || bezel <= 0) {
    throw new RangeError('Liquid glass bezel width must be a positive number.');
  }
  if (!Number.isFinite(refractiveIndex) || refractiveIndex <= 1) {
    throw new RangeError('Refractive index must be greater than 1.');
  }
  if (!Number.isFinite(thickness) || thickness < 0) {
    throw new RangeError('Glass thickness must be a non-negative number.');
  }
  if (!Number.isFinite(strength) || strength < 0 || strength > 1) {
    throw new RangeError('Refraction strength must be between 0 and 1.');
  }

  const radius = height / 2;
  const bevelWidth = Math.min(bezel, radius);
  const pixelCount = width * height;
  const magnitudes = new Float32Array(pixelCount);
  const normalsX = new Float32Array(pixelCount);
  const normalsY = new Float32Array(pixelCount);
  const pixels = new Uint8ClampedArray(pixelCount * 4);
  let maximumMagnitude = 0;

  for (let row = 0; row < height; row += 1) {
    for (let column = 0; column < width; column += 1) {
      const x = column + 0.5 - width / 2;
      const y = row + 0.5 - height / 2;
      const refraction = getRefractionAtPoint(
        x,
        y,
        width,
        radius,
        bevelWidth,
        refractiveIndex,
        thickness,
      );

      if (!refraction) continue;

      const index = row * width + column;
      magnitudes[index] = refraction.magnitude;
      normalsX[index] = refraction.normalX;
      normalsY[index] = refraction.normalY;
      maximumMagnitude = Math.max(maximumMagnitude, refraction.magnitude);
    }
  }

  for (let index = 0; index < pixelCount; index += 1) {
    const magnitude = maximumMagnitude > 0
      ? (magnitudes[index] / maximumMagnitude) * strength
      : 0;
    const offset = index * 4;
    pixels[offset] = NEUTRAL_CHANNEL + CHANNEL_RADIUS * magnitude * normalsX[index];
    pixels[offset + 1] = NEUTRAL_CHANNEL + CHANNEL_RADIUS * magnitude * normalsY[index];
    pixels[offset + 2] = NEUTRAL_CHANNEL;
    pixels[offset + 3] = 255;
  }

  return pixels;
}

export function createLiquidGlassDataUrl(width, height, options) {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return null;

  const image = context.createImageData(width, height);
  image.data.set(createLiquidGlassPixels(width, height, options));
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}
