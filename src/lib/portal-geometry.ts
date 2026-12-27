/**
 * Geometry of the arched doors in `portal-door.webp` (authored on a 756 × 1344 grid).
 * Each leaf is the full door photo clipped to its half of the opening, so the closed
 * doors are pixel-identical to the photograph and swing open around their own hinges.
 */
const W = 756;
const H = 1344;
const SEAM = 379;

const LEFT_OUTLINE: [number, number][] = [
  [SEAM, 206], [330, 222], [280, 247], [235, 282], [195, 327], [160, 385], [135, 450],
  [122, 520], [118, 590], [121, 640], [112, 690], [108, 760], [108, H],
];

const pct = ([x, y]: [number, number]) => `${((x / W) * 100).toFixed(2)}% ${((y / H) * 100).toFixed(2)}%`;

export const leftLeafClip = `polygon(${[...LEFT_OUTLINE, [SEAM + 0.8, H] as [number, number], [SEAM + 0.8, 206] as [number, number]].map(pct).join(", ")})`;

const mirrored = LEFT_OUTLINE.map(([x, y]): [number, number] => [2 * SEAM - x, y]);
export const rightLeafClip = `polygon(${[...mirrored, [SEAM - 0.8, H] as [number, number], [SEAM - 0.8, 206] as [number, number]].map(pct).join(", ")})`;

/** Hinge positions (as % of stage width) */
export const leftHinge = `${((108 / W) * 100).toFixed(2)}%`;
export const rightHinge = `${(((2 * SEAM - 108) / W) * 100).toFixed(2)}%`;
