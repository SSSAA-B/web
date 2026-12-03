import { GLYPHS, TILE_COLORS, PALETTE } from '../lib/tiles';

export default function Tile({ cell, delay = 0 }) {
  if (!cell) return <div />;
  return (
    <svg className="tile tile-in" style={{ animationDelay: `${delay}ms` }} viewBox="0 0 34 34" aria-hidden="true">
      <rect width="34" height="34" fill={TILE_COLORS[cell.c]} />
      <g fill={PALETTE.bg} dangerouslySetInnerHTML={{ __html: GLYPHS[cell.g] }} />
    </svg>
  );
}
