/**
 * One-shot rename of the old navy/gold/cream token names to the new
 * charcoal/red identity tokens. Kept in the repo so the mapping is auditable
 * rather than being an invisible sed.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'src/styles/global.css';
let css = readFileSync(FILE, 'utf8');

// Order matters: longer names first so --navy-900 is not eaten by --navy.
const MAP = [
  // charcoal ramp
  ['--navy-900', '--mk-900'],
  ['--navy-800', '--mk-800'],
  ['--navy-700', '--mk-700'],
  ['--navy-600', '--mk-600'],
  ['--navy',     '--mk-900'],

  // Gold was the single accent; it is now the per-section identity accent.
  ['--gold-soft', '--pb-100'],
  ['--gold-ink',  '--accent'],
  ['--gold',      '--accent'],

  // Teal marked the publishing half; the red identity does that now.
  ['--teal', '--pb-600'],

  // surfaces
  ['--cream-2', '--surface-2'],
  ['--cream',   '--surface'],
];

for (const [from, to] of MAP) {
  css = css.split(`var(${from})`).join(`var(${to})`);
}

// Raw rgba()s that were mixed from the old navy/gold literals.
const RGBA = [
  ['rgba(11, 31, 58, 0.05)',  'rgba(13, 13, 13, 0.05)'],
  ['rgba(11, 31, 58, 0.08)',  'rgba(13, 13, 13, 0.09)'],
  ['rgba(11, 31, 58, 0.09)',  'rgba(13, 13, 13, 0.09)'],
  ['rgba(11, 31, 58, 0.12)',  'rgba(13, 13, 13, 0.14)'],
  ['rgba(11, 31, 58, 0.2)',   'rgba(13, 13, 13, 0.22)'],
  ['rgba(11, 31, 58, 0.22)',  'rgba(13, 13, 13, 0.24)'],
  ['rgba(227, 179, 65, 0.06)', 'var(--accent-tint)'],
  ['rgba(227, 179, 65, 0.08)', 'var(--accent-tint)'],
  ['rgba(227, 179, 65, 0.12)', 'var(--accent-tint)'],
  ['rgba(247, 244, 238, 0.03)', 'rgba(242, 242, 242, 0.04)'],
  ['rgba(250, 247, 241, 0.88)', 'rgba(255, 255, 255, 0.86)'],
  ['rgba(250, 247, 241, 0.96)', 'rgba(255, 255, 255, 0.96)'],
];
for (const [from, to] of RGBA) css = css.split(from).join(to);

writeFileSync(FILE, css);

const leftovers = [...css.matchAll(/--(?:navy|gold|cream|teal)[a-z0-9-]*/g)].map((m) => m[0]);
console.log(
  leftovers.length
    ? `LEFTOVER old tokens: ${[...new Set(leftovers)].join(', ')}`
    : 'no old token names remain',
);

const hexes = [...css.matchAll(/#[0-9A-Fa-f]{6}\b/g)].map((m) => m[0].toUpperCase());
console.log(hexes.length ? `raw hex still in global.css: ${[...new Set(hexes)].join(', ')}` : 'no raw hex');
