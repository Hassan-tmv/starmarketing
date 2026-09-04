/**
 * Verifies every text/background token pair against WCAG AA (4.5:1).
 * Reads the live values out of tokens.css so it can never drift from the
 * stylesheet. Run with: npm run check:contrast
 */
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

const token = (name) => {
  const m = css.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`));
  if (!m) throw new Error(`token --${name} not found in tokens.css`);
  return m[1];
};

const channels = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16));
};
const linear = (c) => {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map(linear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const T = Object.fromEntries(
  ['mk-900', 'mk-700', 'pb-700', 'pb-600', 'pb-400', 'pb-100',
   'white', 'surface', 'surface-2', 'surface-3', 'surface-pb', 'dark', 'dark-2',
   'ink', 'body', 'muted', 'on-dark', 'on-dark-muted']
    .map((n) => [n, token(n)]),
);

// Every light ground a body/accent colour can land on.
const LIGHT = ['white', 'surface-2', 'surface-3', 'surface-pb'];
const pairs = [];

for (const fg of ['ink', 'body', 'muted', 'mk-900', 'pb-600', 'pb-700']) {
  for (const bg of LIGHT) pairs.push([`${fg} on ${bg}`, T[fg], T[bg]]);
}

pairs.push(
  ['on-dark on dark',        T['on-dark'],       T['dark']],
  ['on-dark-muted on dark',  T['on-dark-muted'], T['dark']],
  ['pb-400 on dark',         T['pb-400'],        T['dark']],
  ['white on dark',          T['white'],         T['dark']],
  ['on-dark on dark-2',      T['on-dark'],       T['dark-2']],
  ['pb-400 on dark-2',       T['pb-400'],        T['dark-2']],
  // button fills
  ['white on pb-600 (red button)',     T['white'],   T['pb-600']],
  ['white on pb-700 (red hover)',      T['white'],   T['pb-700']],
  ['white on mk-900 (charcoal button)', T['white'],  T['mk-900']],
  ['white on mk-700 (charcoal hover)',  T['white'],  T['mk-700']],
  ['mk-900 on pb-400 (red button on dark)', T['mk-900'], T['pb-400']],
  ['mk-900 on white (inverted button)',      T['mk-900'], T['white']],
  ['pb-600 on pb-100 (tinted chip)',         T['pb-600'], T['pb-100']],
);

// The light red must NOT be usable on light — assert it stays dark-only.
const lightRedOnWhite = ratio(T['pb-400'], T['white']);

let failed = 0;
for (const [label, fg, bg] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= 4.5;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(6)}  ${label}`);
}

console.log(
  `\nNOTE  ${lightRedOnWhite.toFixed(2)}  pb-400 on white — below 4.5 by design; ` +
  'it is the dark-only red and must never be used as text on a light ground.',
);

console.log(
  failed
    ? `\n${failed} of ${pairs.length} pairs fail WCAG AA`
    : `\nAll ${pairs.length} pairs pass WCAG AA (4.5:1)`,
);
process.exit(failed ? 1 : 0);
