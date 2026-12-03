// Brand palette and pixel-tile glyphs, in the style of the Amplify console.
export const PALETTE = {
  bg: '#14110f',
  ink: '#f2efe8',
  orange: '#f26b2a',
  pink: '#f4a6c0',
  yellow: '#e8c340',
  blue: '#3b7bf0',
  olive: '#8a7a2a',
  navy: '#0b1640',
  plum: '#2a0f4a',
  maroon: '#3a0a14',
};

export const TILE_COLORS = [PALETTE.orange, PALETTE.pink, PALETTE.yellow, PALETTE.blue, PALETTE.olive];

// Each glyph is an SVG path drawn on a 34x34 tile in the background color.
export const GLYPHS = [
  '<circle cx="17" cy="17" r="8"/>',
  '<path d="M17 4a13 13 0 0 1 0 26z"/>',
  '<circle cx="11" cy="11" r="5"/><circle cx="23" cy="11" r="5"/><circle cx="11" cy="23" r="5"/><circle cx="23" cy="23" r="5"/>',
  '<path d="M4 30A26 26 0 0 1 30 4v10A16 16 0 0 0 14 30z"/>',
  '<path d="M6 6h22l-8 11 8 11H6l8-11z"/>',
  '<path d="M17 3l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>',
];

// Small deterministic PRNG so the server can make a unique, repeatable pattern from a seed.
export function rng(seedText) {
  let h = 2166136261;
  for (const ch of String(seedText)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A 6x6 "staircase" of tiles, like the console hero art. null = empty cell.
export function makePattern(seedText, size = 6) {
  const r = rng(seedText);
  const cells = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const onStair = x + y >= size - 1;
      cells.push(onStair && r() > 0.22 ? { c: Math.floor(r() * TILE_COLORS.length), g: Math.floor(r() * GLYPHS.length) } : null);
    }
  }
  return cells;
}
