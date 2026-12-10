/**
 * Minimal ISO/IEC 18004 QR Code matrix generator (Byte mode, Versions 1-6, ECC Level L/M).
 * Generates a 2D boolean matrix (`true` = dark module) for crisp inline SVG rendering.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(eccCount) {
  let poly = [1];
  for (let i = 0; i < eccCount; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, eccCount) {
  const gen = rsGeneratorPoly(eccCount);
  const work = new Uint8Array(data.length + eccCount);
  work.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = work[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        work[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return work.slice(data.length);
}

// Version specs for Byte mode (Versions 1..6): [dataCodewords, eccPerBlock, numBlocks]
const VERSION_SPECS = {
  L: [
    null,
    [19, 7, 1],
    [34, 10, 1],
    [55, 15, 1],
    [80, 20, 1],
    [108, 26, 1],
    [136, 18, 2],
  ],
  M: [
    null,
    [16, 10, 1],
    [28, 16, 1],
    [44, 26, 1],
    [64, 18, 2],
    [86, 24, 2],
    [108, 16, 4],
  ],
};

const ALIGNMENT_CENTERS = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];

const MASKS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function computeFormatBits(ecLevel, maskId) {
  const ecBits = ecLevel === "L" ? 0b01 : 0b00;
  const data = (ecBits << 3) | maskId;
  let rem = data << 10;
  const poly = 0b10100110111;
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) rem ^= poly << (i - 10);
  }
  return ((data << 10) | rem) ^ 0b101010000010010;
}

function buildMatrixSkeleton(version) {
  const size = version * 4 + 17;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (top, left) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[rr][cc] = inOuter && (isBorder || isCore);
        reserved[rr][cc] = true;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    const dark = i % 2 === 0;
    grid[6][i] = dark;
    reserved[6][i] = true;
    grid[i][6] = dark;
    reserved[i][6] = true;
  }

  // Alignment patterns
  const centers = ALIGNMENT_CENTERS[version];
  for (const cr of centers) {
    for (const cc of centers) {
      if (reserved[cr][cc]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const isEdge = Math.abs(dr) === 2 || Math.abs(dc) === 2;
          const isCenter = dr === 0 && dc === 0;
          grid[cr + dr][cc + dc] = isEdge || isCenter;
          reserved[cr + dr][cc + dc] = true;
        }
      }
    }
  }

  // Reserve format info strips + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      reserved[8][i] = true;
      reserved[i][8] = true;
    }
  }
  for (let i = size - 8; i < size; i++) {
    reserved[8][i] = true;
  }
  for (let i = size - 7; i < size; i++) {
    reserved[i][8] = true;
  }
  grid[4 * version + 9][8] = true;
  reserved[4 * version + 9][8] = true;

  return { size, grid, reserved };
}

function applyFormatInfo(grid, size, ecLevel, maskId) {
  const bits = computeFormatBits(ecLevel, maskId);
  const bitAt = (idx) => Boolean((bits >> idx) & 1);

  for (let i = 0; i <= 5; i++) {
    grid[8][i] = bitAt(14 - i);
    grid[i][8] = bitAt(i);
  }
  grid[8][7] = bitAt(8);
  grid[8][8] = bitAt(7);
  grid[7][8] = bitAt(6);

  for (let i = 0; i < 7; i++) {
    grid[size - 1 - i][8] = bitAt(14 - i);
  }
  for (let i = 0; i < 8; i++) {
    grid[8][size - 8 + i] = bitAt(7 - i);
  }
}

function evaluatePenalty(grid, size) {
  let penalty = 0;

  // Rule 1: 5+ consecutive same-color modules in row or col
  for (let r = 0; r < size; r++) {
    let rowRun = 1;
    let colRun = 1;
    for (let c = 1; c < size; c++) {
      if (grid[r][c] === grid[r][c - 1]) rowRun++;
      else {
        if (rowRun >= 5) penalty += 3 + (rowRun - 5);
        rowRun = 1;
      }
      if (grid[c][r] === grid[c - 1][r]) colRun++;
      else {
        if (colRun >= 5) penalty += 3 + (colRun - 5);
        colRun = 1;
      }
    }
    if (rowRun >= 5) penalty += 3 + (rowRun - 5);
    if (colRun >= 5) penalty += 3 + (colRun - 5);
  }

  // Rule 2: 2x2 blocks
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = grid[r][c];
      if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule 3: finder-like 1:1:3:1:1 patterns
  const matchPattern = (arr, start, pat) => {
    for (let k = 0; k < pat.length; k++) {
      if (arr[start + k] !== pat[k]) return false;
    }
    return true;
  };
  const pat1 = [true, false, true, true, true, false, true, false, false, false, false];
  const pat2 = [false, false, false, false, true, false, true, true, true, false, true];
  for (let r = 0; r < size; r++) {
    const row = grid[r];
    const col = grid.map((rw) => rw[r]);
    for (let i = 0; i <= size - 11; i++) {
      if (matchPattern(row, i, pat1) || matchPattern(row, i, pat2)) penalty += 40;
      if (matchPattern(col, i, pat1) || matchPattern(col, i, pat2)) penalty += 40;
    }
  }

  // Rule 4: dark ratio deviation from 50%
  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c]) dark++;
    }
  }
  const pct = (dark * 100) / (size * size);
  const k = Math.min(Math.abs(Math.floor(pct / 5) * 5 - 50), Math.abs(Math.ceil(pct / 5) * 5 - 50));
  penalty += (k / 5) * 10;

  return penalty;
}

export function generateQrMatrix(text, ecLevel = "M") {
  const bytes = new TextEncoder().encode(text);
  const specs = VERSION_SPECS[ecLevel] || VERSION_SPECS.M;

  let version = -1;
  for (let v = 1; v < specs.length; v++) {
    const [dataCap] = specs[v];
    if (4 + 8 + bytes.length * 8 <= dataCap * 8) {
      version = v;
      break;
    }
  }
  if (version === -1) {
    throw new Error(`QR payload (${bytes.length} bytes) exceeds Version 6 capacity for level ${ecLevel}.`);
  }

  const [dataCodewords, eccPerBlock, numBlocks] = specs[version];

  // Encode bits: mode 0100 + 8-bit length + UTF-8 bytes + terminator + padding
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  const maxBits = dataCodewords * 8;
  pushBits(0, Math.min(4, maxBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (codewords.length < dataCodewords) {
    codewords.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  // Split into RS blocks & interleave (handles uneven group split per ISO 18004)
  const shortBlockLen = Math.floor(dataCodewords / numBlocks);
  const longBlocks = dataCodewords % numBlocks;
  const shortBlocks = numBlocks - longBlocks;

  const dataBlocks = [];
  const eccBlocks = [];
  let offset = 0;
  for (let b = 0; b < numBlocks; b++) {
    const len = b < shortBlocks ? shortBlockLen : shortBlockLen + 1;
    const block = Uint8Array.from(codewords.slice(offset, offset + len));
    offset += len;
    dataBlocks.push(block);
    eccBlocks.push(rsEncode(block, eccPerBlock));
  }

  const finalBytes = [];
  const maxDataLen = shortBlockLen + (longBlocks > 0 ? 1 : 0);
  for (let i = 0; i < maxDataLen; i++) {
    for (let b = 0; b < numBlocks; b++) {
      if (i < dataBlocks[b].length) finalBytes.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < eccPerBlock; i++) {
    for (let b = 0; b < numBlocks; b++) {
      finalBytes.push(eccBlocks[b][i]);
    }
  }

  const finalBits = [];
  for (const b of finalBytes) {
    for (let i = 7; i >= 0; i--) finalBits.push((b >> i) & 1);
  }

  // Evaluate all 8 masks and pick the lowest penalty
  let bestGrid = null;
  let bestPenalty = Infinity;

  for (let maskId = 0; maskId < MASKS.length; maskId++) {
    const { size, grid, reserved } = buildMatrixSkeleton(version);
    const maskFn = MASKS[maskId];

    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = dir === -1 ? size - 1 - step : step;
        for (const c of [col, col - 1]) {
          if (reserved[r][c]) continue;
          const rawBit = bitIdx < finalBits.length ? Boolean(finalBits[bitIdx++]) : false;
          grid[r][c] = maskFn(r, c) ? !rawBit : rawBit;
        }
      }
      dir *= -1;
    }

    applyFormatInfo(grid, size, ecLevel, maskId);
    const penalty = evaluatePenalty(grid, size);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestGrid = grid;
    }
  }

  return bestGrid;
}

