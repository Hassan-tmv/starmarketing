/**
 * Verifies every text/background token pair against WCAG AA (4.5:1).
 * Reads the live values out of tokens.css so it can never drift from the
 * stylesheet. Run with: node scripts/check-contrast.mjs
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
  ['navy-900', 'navy-700', 'gold', 'gold-ink', 'gold-soft', 'teal',
   'cream', 'cream-2', 'white', 'ink', 'body', 'muted', 'on-dark', 'on-dark-muted']
    .map((n) => [n, token(n)]),
);

const LIGHT = ['cream', 'cream-2', 'white'];
const pairs = [];

// Every text colour used on light must clear AA on every light band, because
// sections alternate grounds and the same class is reused across them.
for (const fg of ['ink', 'body', 'muted', 'gold-ink', 'teal']) {
  for (const bg of LIGHT) pairs.push([`${fg} on ${bg}`, T[fg], T[bg]]);
}
pairs.push(
  ['on-dark on navy-900', T['on-dark'], T['navy-900']],
  ['on-dark-muted on navy-900', T['on-dark-muted'], T['navy-900']],
  ['gold on navy-900', T['gold'], T['navy-900']],
  ['navy-900 on gold (gold button)', T['navy-900'], T['gold']],
  ['navy-900 on gold-soft (gold button hover)', T['navy-900'], T['gold-soft']],
  ['on-dark on navy-700 (navy button hover)', T['on-dark'], T['navy-700']],
);

let failed = 0;
for (const [label, fg, bg] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= 4.5;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(6)}  ${label}`);
}

console.log(
  failed
    ? `\n${failed} of ${pairs.length} pairs fail WCAG AA`
    : `\nAll ${pairs.length} pairs pass WCAG AA (4.5:1)`,
);
process.exit(failed ? 1 : 0);
