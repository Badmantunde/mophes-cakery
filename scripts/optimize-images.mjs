import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/images");
const IMAGE_RE = /\.(png|jpe?g|webp)$/i;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (IMAGE_RE.test(entry.name) && !entry.name.startsWith(".")) {
      files.push(full);
    }
  }
  return files;
}

async function optimize(file) {
  const ext = path.extname(file);
  const out = file.replace(IMAGE_RE, ".webp");
  const isHero = path.basename(file).toLowerCase().includes("hero");
  const isPng = ext.toLowerCase() === ".png";
  const before = (await fs.stat(file)).size;

  await sharp(file)
    .rotate()
    .resize({
      width: isHero ? 1920 : 1400,
      height: isHero ? 1280 : 1400,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      quality: isHero ? 82 : isPng ? 80 : 75,
      effort: 6,
      alphaQuality: 80,
    })
    .toFile(out + ".tmp");

  await fs.rename(out + ".tmp", out);
  const after = (await fs.stat(out)).size;

  if (path.resolve(file) !== path.resolve(out)) {
    await fs.unlink(file);
  }

  return { file, out, before, after };
}

const files = await walk(ROOT);
let beforeTotal = 0;
let afterTotal = 0;

for (const file of files) {
  const result = await optimize(file);
  beforeTotal += result.before;
  afterTotal += result.after;
  const name = path.relative(ROOT, result.out);
  const saved = Math.round((1 - result.after / result.before) * 100);
  console.log(
    `${Math.round(result.before / 1024)}kb → ${Math.round(result.after / 1024)}kb (${saved}%)  ${name}`
  );
}

console.log(
  `\nTotal: ${Math.round(beforeTotal / 1024 / 1024)}MB → ${Math.round(afterTotal / 1024 / 1024)}MB`
);
