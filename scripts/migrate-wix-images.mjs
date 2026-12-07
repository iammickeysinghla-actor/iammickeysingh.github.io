// One-time migration: download the site's photos off Wix's media CDN
// (static.wixstatic.com), resize/recompress them to sizes appropriate for
// how they're actually displayed, and self-host them under public/images/.
// Run via the "Migrate Wix Images" GitHub Actions workflow (workflow_dispatch),
// whose runner has normal internet access (this repo's dev sandbox doesn't).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = 'public/images';
const CONTENT_FILE = 'src/data/content.ts';

// Each Wix asset used on the site, the local filename to save it as, and a
// target width matching its largest real on-screen use (hero is a full-bleed
// background; everything else is a constrained card/box, so 1200px covers
// retina display at its actual rendered size with headroom).
const ASSETS = [
  { id: '3ac143_93c70562e358407696de2242af984657', file: 'hero.jpg', width: 2400 },
  { id: '3ac143_06976ca24bea44db87db4df57976dbf1', file: 'about.jpg', width: 1200 },
  { id: '3ac143_090535fdb9104392b2edc44477caf9e6', file: 'gallery-02.jpg', width: 1200 },
  { id: '3ac143_cbe6fe5a2d95488bb3270a213a2ab286', file: 'gallery-03.jpg', width: 1200 },
  { id: '3ac143_c2a2b83c413e42269e0e97fb164cfc8e', file: 'gallery-04.jpg', width: 1200 },
  { id: '3ac143_9c8259fbcee042d799418743710b230e', file: 'gallery-05.jpg', width: 1200 },
  { id: '3ac143_bb5aada6198644ad8d2519d62cd8b80a', file: 'gallery-06.jpg', width: 1200 },
  { id: '12dbc3_d7583fbfa94d4ca4ab52dff6c3444655', file: 'gallery-07.jpg', width: 1200 },
  { id: '3ac143_e16170111afb426db2257e3013d71278', file: 'gallery-08.jpg', width: 1200 },
  { id: '3ac143_6640a54172b846b0a8db803f026c99ff', file: 'gallery-09.jpg', width: 1200 },
  { id: '3ac143_0cbbec74ca434ee3ab52b588cd0ad631', file: 'gallery-10.jpg', width: 1200 },
  { id: '3ac143_21282b33dd034e25aa7fbd5f820a7574', file: 'gallery-11.jpg', width: 1200 },
  { id: '3ac143_398d379c1e61463c9aeb32402ccc400d', file: 'gallery-12.jpg', width: 1200 },
];

async function downloadAndResize({ id, file, width }) {
  const url = `https://static.wixstatic.com/media/${id}~mv2.jpg`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(OUT_DIR, file);
  await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);
  const originalKB = Math.round(buffer.byteLength / 1024);
  const { size: resizedBytes } = await import('node:fs').then((fs) => fs.promises.stat(outPath));
  console.log(`${file}: ${originalKB}KB -> ${Math.round(resizedBytes / 1024)}KB`);
  return { id, url, file };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const results = [];
  for (const asset of ASSETS) {
    results.push(await downloadAndResize(asset));
  }

  let content = await readFile(CONTENT_FILE, 'utf8');
  for (const { url, file } of results) {
    // Swap every occurrence of the bare Wix URL (both quote styles) for the
    // new self-hosted path. content.ts references each image URL verbatim
    // in one or more places (heroImg/aboutImg exports, galleryImages array).
    content = content.split(`'${url}~mv2.jpg'`).join(`'/images/${file}'`);
  }
  await writeFile(CONTENT_FILE, content);

  console.log(`\nMigrated ${results.length} images. Updated ${CONTENT_FILE}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
