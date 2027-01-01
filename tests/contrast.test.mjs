// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import tokens from '../packages/core/tokens.json' with { type: 'json' };
const luminance = (h) =>
  h
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) =>
  (Math.max(luminance(a), luminance(b)) + 0.05) / (Math.min(luminance(a), luminance(b)) + 0.05);
for (const [mode, c] of Object.entries(tokens.colors)) {
  const check = (a, b, min) =>
    test(`${mode}: ${a} / ${b} >= ${min}`, () =>
      assert.ok(
        contrast(c[a], c[b]) >= min,
        `${contrast(c[a], c[b]).toFixed(3)}:1 (${c[a]} / ${c[b]})`,
      ));
  for (const surface of ['canvas', 'surface', 'surface-muted', 'surface-elevated']) {
    for (const a of ['text', 'heading']) check(a, surface, 7);
    for (const a of ['text-secondary', 'text-muted', 'accent', 'accent-hover', 'accent-active'])
      check(a, surface, 4.5);
    for (const a of ['border-functional', 'focus']) check(a, surface, 3);
  }
  for (const a of ['accent', 'accent-hover', 'accent-active']) check('on-accent', a, 4.5);
  check('disabled-text', 'disabled-bg', 4.5);
  check('on-accent-subtle', 'accent-subtle', 4.5);
  check('heading', 'accent-subtle', 4.5);
  check('accent', 'accent-subtle', 3);
  for (const k of ['info', 'success', 'warning', 'danger', 'note']) {
    check(k + '-fg', k + '-bg', 4.5);
    check('text', k + '-bg', 7);
    check('focus', k + '-bg', 3);
  }
  for (const k of [
    'plain',
    'keyword',
    'string',
    'number',
    'function',
    'type',
    'comment',
    'operator',
  ])
    check('code-' + k, 'code-bg', 4.5);
}
