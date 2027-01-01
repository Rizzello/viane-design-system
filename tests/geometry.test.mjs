import test from 'node:test';
import assert from 'node:assert/strict';
import {
  patterns,
  markRects,
  slideGeometry,
  slideDecoration,
  nextGeneration,
  nextGenerationOnTorus,
  gliderCells,
  validPattern,
} from '../packages/core/brand/geometry.mjs';
test('mosaic is exactly five full cells', () => {
  assert.equal(patterns.mosaic.filter(Boolean).length, 5);
  assert.equal(markRects().match(/<rect/g).length, 5);
  assert.match(markRects(), /width="20" height="20"/);
});
test('invalid pattern rejected', () => assert.throws(() => validPattern([1, 0])));
test('glider repeats after four generations shifted one cell', () => {
  let p = gliderCells;
  for (let i = 0; i < 4; i++) p = nextGeneration(p);
  assert.deepEqual(
    p.map((x) => x.join(',')).sort(),
    gliderCells.map(([x, y]) => `${x + 1},${y + 1}`).sort(),
  );
});
test('glider completes one diagonal lap on the 56-cell torus and returns to its mark', () => {
  const size = 56;
  const initial = gliderCells.map(([x, y]) => [x + 1, y + 1]);
  let cells = initial;
  const visible = () => cells.some(([, y]) => y < 7);
  assert.equal(visible(), true);
  for (let generation = 1; generation <= 224; generation++) {
    cells = nextGenerationOnTorus(cells, size, size);
    if (generation === 20) assert.equal(visible(), true);
    if (generation === 21 || generation === 208) assert.equal(visible(), false);
    if (generation === 209) assert.equal(visible(), true);
  }
  assert.deepEqual(
    cells.map((cell) => cell.join(',')).sort(),
    initial.map((cell) => cell.join(',')).sort(),
  );
});
test('slide geometry and margin', () => {
  assert.equal(slideGeometry.cell, 14);
  assert.match(
    slideDecoration({ pattern: patterns.glider }),
    /x="890" y="42" width="14" height="14"/,
  );
  assert.match(slideDecoration(), /mask="url\(#slide-top\)"/);
});
