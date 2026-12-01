import { describe, expect, it } from 'vitest';
import { createLiquidGlassPixels } from '../utils/liquidGlassMap.js';

function channelAt(pixels, width, x, y, channel) {
  return pixels[(y * width + x) * 4 + channel];
}

describe('liquid glass displacement map', () => {
  it('keeps the pill center neutral and opaque', () => {
    const width = 120;
    const height = 46;
    const pixels = createLiquidGlassPixels(width, height, { bezel: 19.32 });

    expect(channelAt(pixels, width, 60, 23, 0)).toBe(128);
    expect(channelAt(pixels, width, 60, 23, 1)).toBe(128);
    expect(channelAt(pixels, width, 60, 23, 3)).toBe(255);
  });

  it('bends the top and bottom edges in opposite vertical directions', () => {
    const width = 120;
    const height = 46;
    const pixels = createLiquidGlassPixels(width, height, { bezel: 19.32 });

    expect(channelAt(pixels, width, 60, 0, 0)).toBe(128);
    expect(channelAt(pixels, width, 60, 0, 1)).toBeLessThan(128);
    expect(channelAt(pixels, width, 60, height - 1, 0)).toBe(128);
    expect(channelAt(pixels, width, 60, height - 1, 1)).toBeGreaterThan(128);
  });

  it('rejects invalid dimensions and optical parameters', () => {
    expect(() => createLiquidGlassPixels(0, 46)).toThrow(RangeError);
    expect(() => createLiquidGlassPixels(120, 46, { refractiveIndex: 1 })).toThrow(
      RangeError,
    );
  });
});
