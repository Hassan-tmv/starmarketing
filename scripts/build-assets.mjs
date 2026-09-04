/**
 * Asset pipeline: web-sized WebP photos + a high-resolution transparent logo.
 *
 * Re-run with: npm run assets  (pass the raw-download folder as argv[2] to
 * rebuild the photos; omit it to rebuild the logo only).
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = process.argv[2];
const OUT = 'src/assets/img';
const LOGO_IN = 'Logo.png';

if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

if (SRC) {
  const photos = [
    ['teamwork.jpg',       'hero-bg',        1920, 1080],
    ['people-2557396.jpg', 'split-business', 1200, 900],
    ['desk-3076954.jpg',   'split-authors',  1200, 900],
  ];
  for (const [file, name, w, h] of photos) {
    const from = join(SRC, file);
    if (!existsSync(from)) { console.warn(`skip ${file} (not found)`); continue; }
    await sharp(from)
      .resize(w, h, { fit: 'cover', position: 'attention' })
      .webp({ quality: 78 })
      .toFile(join(OUT, `${name}.webp`));
    console.log(`${name}.webp  ${w}x${h}`);
  }
}

/* ---- Logo -------------------------------------------------------------
   The supplied Logo.png is a 2048px square with a wide white margin. Trim the
   surround, key the white to transparent, then emit at 512px tall.

   512 (not 160, which is what shipped before) is the point: the header shows
   the mark at up to 76px on a 2x display = 152 real pixels, and any upscaling
   past the source height is what made it look soft. */
if (existsSync(LOGO_IN)) {
  const trimmed = await sharp(LOGO_IN)
    .flatten({ background: '#ffffff' })
    .trim({ background: '#ffffff', threshold: 12 })
    .toBuffer();

  const { data, info } = await sharp(trimmed)
    .resize({ height: 512, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Key the flat white surround out. Feather the edge so the mark does not
  // get a hard white fringe when it sits on a dark header.
  for (let i = 0; i < data.length; i += info.channels) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const min = Math.min(r, g, b);
    if (min > 246) data[i + 3] = 0;
    else if (min > 232) data[i + 3] = Math.round(((246 - min) / 14) * 255);
  }

  const keyed = sharp(data, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  });
  await keyed.clone().png({ compressionLevel: 9 }).toFile(join(OUT, 'logo.png'));
  await keyed.clone().webp({ quality: 95 }).toFile(join(OUT, 'logo.webp'));
  console.log(`logo.png / logo.webp  ${info.width}x${info.height}`);
}

console.log('done');
