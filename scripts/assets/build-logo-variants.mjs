/**
 * Builds the served variants of the site emblem from the master artwork.
 *
 * The master (assets/icon-master.png, 984x930, ~1.7MB) is what an export tool
 * produced: a full-quality, unquantised PNG with an alpha channel. It was also
 * what every page shipped — components/ui/Logo.tsx renders it at 132px in the
 * hero with `priority`, i.e. preloaded at the highest priority, above the fold,
 * on every route, and at 28-64px everywhere else. A 1.7MB download for a 132px
 * circle was the single largest item on the page and the reason First
 * Contentful Paint sat above three seconds.
 *
 * Nothing about the artwork changes here; only its encoding and its pixel
 * dimensions. The aspect ratio is preserved because Logo draws the image with
 * `object-cover` into a circular mask, and squaring it here would shift which
 * part of the monogram survives that crop.
 *
 * Run with `node scripts/assets/build-logo-variants.mjs` after replacing the
 * master. The outputs are committed, so this is not part of `next build` — the
 * build must not depend on a native module that is not in `dependencies`.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const MASTER = "assets/icon-master.png";

/**
 * Sized to the marks components/ui/Logo.tsx actually draws, at a 2x device
 * pixel ratio, because `variantFor` picks the first variant that covers the
 * request and anything it overshoots by is wasted bytes.
 *
 * The call sites are 28, 38, 40 and 64px (header, footer, search overlay,
 * brand divider) and 128-132px (the hero emblem and the 404 scene). 128 covers
 * the first group. The second needs 264, which is why the obvious 256 is not
 * here: it falls eight pixels short and every hero emblem on the site would
 * step up to 512 instead — 90KB where 30KB does, on the one image that loads
 * with `priority`. 288 covers it with room to spare.
 *
 * 512 is the ceiling for anything larger that gets added later, and is also
 * the size app/manifest.ts declares for the PWA icon.
 */
const WIDTHS = [128, 288, 512];

await mkdir("public", { recursive: true });

for (const width of WIDTHS) {
  const pipeline = sharp(MASTER).resize({ width, withoutEnlargement: true });

  // WebP is what every browser the site supports can decode, and at these
  // dimensions it lands far below what an equivalent PNG would.
  const webp = await pipeline
    .clone()
    .webp({ quality: 82, effort: 6 })
    .toFile(`public/icon-${width}.webp`);
  console.log(`public/icon-${width}.webp  ${webp.width}x${webp.height}  ${webp.size} bytes`);
}

/**
 * /icon.png stays a real PNG: app/manifest.ts lists it as the 512x512 PWA
 * icon and lib/seo/entity.ts publishes it as the Organization logo in
 * JSON-LD, and neither is a place to discover that a consumer does not read
 * WebP. It is now quantised to a palette rather than shipped as 32-bit RGBA.
 */
const png = await sharp(MASTER)
  .resize({ width: 512, withoutEnlargement: true })
  .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
  .toFile("public/icon.png");
console.log(`public/icon.png          ${png.width}x${png.height}  ${png.size} bytes`);

/**
 * The maskable PWA icon, which app/manifest.ts declares as 512x512.
 *
 * The master is 984x930, so every "512x512" the manifest ever advertised was
 * untrue. A maskable icon is also cropped to whatever shape the platform
 * prefers — a circle on Android, a squircle on iOS — so the mark is inset to
 * the 80% safe zone and the remaining margin is filled with the page
 * background rather than left transparent, which is what stops the monogram
 * being clipped on a round launcher.
 */
const SAFE = 410; // 80% of 512
const maskable = await sharp({
  create: {
    width: 512,
    height: 512,
    channels: 4,
    background: { r: 0x0d, g: 0x0d, b: 0x0d, alpha: 1 },
  },
})
  .composite([
    {
      input: await sharp(MASTER)
        .resize({ width: SAFE, height: SAFE, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .toBuffer(),
      gravity: "centre",
    },
  ])
  .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
  .toFile("public/icon-maskable.png");
console.log(`public/icon-maskable.png ${maskable.width}x${maskable.height}  ${maskable.size} bytes`);
