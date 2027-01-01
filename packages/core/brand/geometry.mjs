// SPDX-License-Identifier: MIT
import tokens from '../tokens.json' with { type: 'json' };
export const patterns = Object.freeze(tokens.patterns);
export const slideGeometry = Object.freeze(tokens.slide);
const safeId = (id) => String(id).replace(/[^a-zA-Z0-9_-]/g, '');
export function validPattern(p) {
  if (
    !Array.isArray(p) ||
    ![9, 25].includes(p.length) ||
    p.some((x) => x !== 0 && x !== 1) ||
    !p.some(Boolean)
  )
    throw new TypeError('Expected nine or twenty-five binary cells and at least one active cell');
  return p;
}
export function markRects(pattern = patterns.mosaic, cell, x = 0, y = 0, opacity = 1) {
  const p = validPattern(pattern),
    side = Math.sqrt(p.length),
    unit = cell ?? 100 / side;
  return p
    .map((v, i) =>
      v
        ? `<rect x="${x + (i % side) * unit}" y="${y + Math.floor(i / side) * unit}" width="${unit}" height="${unit}" fill="currentColor" opacity="${opacity}"/>`
        : '',
    )
    .join('');
}
export function headerGrid(id = 'header') {
  id = safeId(id);
  const lines = [];
  for (let x = 0; x <= 1120; x += 20) lines.push(`M${x} 0V140`);
  for (let y = 0; y <= 140; y += 20) lines.push(`M0 ${y}H1120`);
  return `<defs><linearGradient id="${id}-fade"><stop offset="0" stop-color="white"/><stop offset=".24" stop-color="white" stop-opacity=".4"/><stop offset=".65" stop-color="white" stop-opacity="0"/></linearGradient><mask id="${id}-mask"><rect width="1120" height="140" fill="url(#${id}-fade)"/></mask></defs><path d="${lines.join(' ')}" stroke="currentColor" stroke-width=".65" opacity=".25" fill="none" mask="url(#${id}-mask)"/>`;
}
export function slideDecoration({ id = 'slide', pattern = patterns.mosaic, showMark = true } = {}) {
  id = safeId(id);
  const g = slideGeometry,
    { width: w, height: h, cell: u } = g;
  const markSize = Math.sqrt(validPattern(pattern).length);
  function corner(name, n, reverse) {
    const scale = n / g.topCells,
      d = g.distance * scale,
      f = g.fade * scale,
      r = d - (n * u) / Math.SQRT2,
      cx = reverse ? d / Math.SQRT2 : w - d / Math.SQRT2,
      cy = reverse ? h - d / Math.SQRT2 : d / Math.SQRT2;
    const path = Array.from({ length: n + 1 }, (_, i) =>
      reverse
        ? `M${i * u} ${h}V${h - (n - i) * u} M0 ${h - i * u}H${(n - i) * u}`
        : `M${w - i * u} 0V${(n - i) * u} M${w} ${i * u}H${w - (n - i) * u}`,
    ).join(' ');
    return `<defs><radialGradient id="${id}-${name}-gradient" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r + f}"><stop offset="${r / (r + f)}" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white"/></radialGradient><mask id="${id}-${name}" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#${id}-${name}-gradient)"/></mask></defs><path d="${path}" fill="none" stroke="currentColor" stroke-width=".7" opacity="${g.gridOpacity}" mask="url(#${id}-${name})"/>`;
  }
  return (
    corner('top', g.topCells, false) +
    corner('bottom', g.bottomCells, true) +
    (showMark
      ? markRects(pattern, u, w - (g.markMargin + markSize) * u, g.markMargin * u, g.markOpacity)
      : '')
  );
}
export function nextGeneration(cells) {
  const counts = new Map(),
    live = new Set(cells.map((p) => p.join(',')));
  for (const [x, y] of cells)
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++)
        if (dx || dy) {
          const k = `${x + dx},${y + dy}`;
          counts.set(k, (counts.get(k) || 0) + 1);
        }
  return [...counts]
    .filter(([k, n]) => n === 3 || (n === 2 && live.has(k)))
    .map(([k]) => k.split(',').map(Number));
}
export function nextGenerationOnTorus(cells, width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 3 || height < 3)
    throw new TypeError('Expected integer torus dimensions of at least three cells');
  const wrap = (value, size) => ((value % size) + size) % size;
  const live = new Set(cells.map(([x, y]) => `${wrap(x, width)},${wrap(y, height)}`));
  const counts = new Map();
  for (const key of live) {
    const [x, y] = key.split(',').map(Number);
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++)
        if (dx || dy) {
          const neighbor = `${wrap(x + dx, width)},${wrap(y + dy, height)}`;
          counts.set(neighbor, (counts.get(neighbor) || 0) + 1);
        }
  }
  return [...counts]
    .filter(([key, count]) => count === 3 || (count === 2 && live.has(key)))
    .map(([key]) => key.split(',').map(Number));
}
export const gliderCells = patterns.glider.flatMap((v, i) =>
  v ? [[(i % 5) - 1, Math.floor(i / 5) - 1]] : [],
);
