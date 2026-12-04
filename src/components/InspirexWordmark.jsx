import React from 'react';

/**
 * Shared Devanagari-fusion calligraphy ("india" reference aesthetic) paths
 * for the "inspirex" wordmark — continuous shirorekha top bar, angled
 * matra accents on both "i"s, and tapered chisel-cut strokes.
 */
export const INSPIREX_BAR = 'M 22 46 L 618 46 L 612 56 L 16 56 Z';

export const INSPIREX_GLYPHS = [
  {
    id: 'i1',
    d: 'M 28 15 L 45 20 L 56 38 L 39 33 Z M 40 54 L 58 54 L 58 117 L 40 125 Z',
  },
  {
    id: 'n',
    d: 'M 78 54 L 95 54 L 95 117 L 78 125 Z M 91 74 C 110 55, 148 58, 155 83 C 160 100, 152 115, 136 125 L 122 118 C 135 109, 140 97, 137 86 C 133 72, 110 70, 91 87 Z',
  },
  {
    id: 's',
    d: 'M 232 54 L 232 70 C 216 63, 195 64, 195 74 C 195 83, 238 85, 238 104 C 238 121, 212 127, 176 121 L 181 107 C 202 113, 221 112, 221 103 C 221 94, 178 92, 178 74 C 178 58, 202 54, 232 54 Z',
  },
  {
    id: 'p',
    d: 'M 260 54 L 277 54 L 277 143 L 260 151 Z M 273 66 C 304 56, 336 67, 336 92 C 336 116, 306 125, 273 118 L 273 105 C 299 110, 318 104, 318 92 C 318 78, 299 71, 273 79 Z',
  },
  {
    id: 'i2',
    d: 'M 344 15 L 361 20 L 372 38 L 355 33 Z M 356 54 L 374 54 L 374 117 L 356 125 Z',
  },
  {
    id: 'r',
    d: 'M 396 54 L 413 54 L 413 117 L 396 125 Z M 409 76 C 421 58, 443 58, 454 69 L 444 83 C 436 74, 422 74, 409 90 Z',
  },
  {
    id: 'e',
    fillRule: 'evenodd',
    d: 'M 530 95 L 486 95 C 488 108, 504 114, 528 108 L 524 121 C 493 128, 468 114, 468 92 C 468 65, 486 55, 510 55 C 527 56, 536 72, 536 90 C 536 92, 533 95, 530 95 Z M 486 85 L 520 85 C 519 72, 510 67, 502 68 C 492 69, 487 76, 486 85 Z',
  },
  {
    id: 'x',
    d: 'M 548 54 L 566 54 L 608 121 L 590 125 Z M 592 54 L 609 54 L 565 125 L 548 121 Z',
  },
];

export const INSPIREX_EXTRUSION_LAYERS = [
  { dx: 8, dy: 8, color: '#02081e' },
  { dx: 7, dy: 7, color: '#040e32' },
  { dx: 6, dy: 6, color: '#071952' },
  { dx: 5, dy: 5, color: '#0c287a' },
  { dx: 4, dy: 4, color: '#1239a3' },
  { dx: 3, dy: 3, color: '#1c4fd0' },
  { dx: 2, dy: 2, color: '#2b66f5' },
  { dx: 1, dy: 1, color: '#7aa6ff' },
];

export default function InspirexWordmark({ idPrefix = 'hero', className = 'hero-wordmark-svg' }) {
  const defId = `ix-word-${idPrefix}`;

  return (
    <svg
      viewBox="0 0 640 165"
      className={className}
      role="img"
      aria-label="InspireX"
    >
      <defs>
        <g id={defId}>
          <path d={INSPIREX_BAR} />
          {INSPIREX_GLYPHS.map((glyph) => (
            <path
              key={glyph.id}
              d={glyph.d}
              fillRule={glyph.fillRule}
            />
          ))}
        </g>
      </defs>

      {INSPIREX_EXTRUSION_LAYERS.map((layer) => (
        <use
          key={layer.dx}
          href={`#${defId}`}
          x={layer.dx}
          y={layer.dy}
          fill={layer.color}
        />
      ))}

      <use href={`#${defId}`} fill="#f7f9ff" />
    </svg>
  );
}
