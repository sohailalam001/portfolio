const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
let value = 1;
for (let index = 0; index < 255; index += 1) {
  EXP[index] = value;
  LOG[value] = index;
  value <<= 1;
  if (value & 0x100) value ^= 0x11d;
}
for (let index = 255; index < 512; index += 1) EXP[index] = EXP[index - 255];

function multiply(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }

const qrVersions = [
  { data: 19, ecc: 7, align: [] },
  { data: 34, ecc: 10, align: [6, 18] },
  { data: 55, ecc: 15, align: [6, 22] },
  { data: 80, ecc: 20, align: [6, 26] },
  { data: 108, ecc: 26, align: [6, 30] },
];

function getCodewords(bytes, dataLength, eccLength) {
  const bits = [];
  const append = (number, length) => {
    for (let bit = length - 1; bit >= 0; bit -= 1) bits.push((number >>> bit) & 1);
  };
  append(0b0100, 4);
  append(bytes.length, 8);
  bytes.forEach((byte) => append(byte, 8));
  for (let index = 0; index < Math.min(4, dataLength * 8 - bits.length); index += 1) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let index = 0; index < bits.length; index += 8) data.push(bits.slice(index, index + 8).reduce((total, bit) => (total << 1) | bit, 0));
  for (let pad = 0; data.length < dataLength; pad += 1) data.push(pad % 2 ? 0x11 : 0xec);

  const divisor = [1];
  for (let root = 0; root < eccLength; root += 1) {
    const next = Array(divisor.length + 1).fill(0);
    divisor.forEach((coefficient, index) => {
      next[index] ^= coefficient;
      next[index + 1] ^= multiply(coefficient, EXP[root]);
    });
    divisor.splice(0, divisor.length, ...next);
  }
  const remainder = [...data, ...Array(eccLength).fill(0)];
  data.forEach((_, index) => {
    const factor = remainder[index];
    if (factor) divisor.forEach((coefficient, offset) => { remainder[index + offset] ^= multiply(coefficient, factor); });
  });
  return [...data, ...remainder.slice(dataLength)];
}

export function createQrMatrix(input) {
  const bytes = Array.from(new TextEncoder().encode(input));
  if (!bytes.length) throw new Error('Enter text or a URL to make a QR code.');
  const version = qrVersions.find((candidate) => bytes.length <= Math.floor((candidate.data * 8 - 12) / 8));
  if (!version) throw new Error('QR content must be 106 UTF-8 bytes or fewer.');
  const versionIndex = qrVersions.indexOf(version);
  const size = 21 + versionIndex * 4;
  const matrix = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));
  const set = (x, y, dark) => { if (x >= 0 && x < size && y >= 0 && y < size) { matrix[y][x] = dark; reserved[y][x] = true; } };

  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let dy = -4; dy <= 4; dy += 1) for (let dx = -4; dx <= 4; dx += 1) {
      const distance = Math.max(Math.abs(dx), Math.abs(dy));
      set(cx + dx, cy + dy, distance !== 2 && distance !== 4);
    }
  }
  for (let index = 8; index < size - 8; index += 1) {
    set(index, 6, index % 2 === 0);
    set(6, index, index % 2 === 0);
  }

  for (const cy of version.align) for (const cx of version.align) {
    if ((cx === 6 && cy === 6) || (cx === size - 7 && cy === 6) || (cx === 6 && cy === size - 7)) continue;
    for (let dy = -2; dy <= 2; dy += 1) for (let dx = -2; dx <= 2; dx += 1) {
      set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }

  const formatData = 0b01000;
  let remainder = formatData << 10;
  for (let bit = 14; bit >= 10; bit -= 1) if ((remainder >>> bit) & 1) remainder ^= 0x537 << (bit - 10);
  const format = ((formatData << 10) | remainder) ^ 0x5412;
  const firstFormat = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  const secondFormat = Array.from({ length: 8 }, (_, index) => [size - 1 - index, 8])
    .concat(Array.from({ length: 7 }, (_, index) => [8, size - 7 + index]));
  firstFormat.forEach(([x, y], index) => set(x, y, ((format >>> index) & 1) !== 0));
  secondFormat.forEach(([x, y], index) => set(x, y, ((format >>> index) & 1) !== 0));
  set(8, size - 8, true);

  const stream = getCodewords(bytes, version.data, version.ecc).flatMap((byte) => Array.from({ length: 8 }, (_, bit) => (byte >>> (7 - bit)) & 1));
  let bitIndex = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right -= 1;
    for (let step = 0; step < size; step += 1) {
      const y = upward ? size - 1 - step : step;
      for (let offset = 0; offset < 2; offset += 1) {
        const x = right - offset;
        if (!reserved[y][x]) {
          const bit = stream[bitIndex++] ?? 0;
          matrix[y][x] = Boolean(bit ^ ((x + y) % 2 === 0 ? 1 : 0));
        }
      }
    }
    upward = !upward;
  }
  return matrix;
}
