// Etter `next build` (statisk eksport for GitHub Pages):
// 1) Lager flate kopier av prefetch-filene for klientnavigasjon. Next legger dem
//    i undermapper (__next.produkter/__PAGE__.txt), men nettleseren ber om
//    __next.produkter.__PAGE__.txt.
// 2) Gir delebildene (Open Graph) filendelsen .png, slik at
// GitHub Pages sender dem med riktig filtype (image/png), og oppdaterer
// lenkene til dem i HTML- og navigasjonsfilene.
import { copyFile, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const OUT = "out";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

const files = await walk(OUT);
let renamed = 0;
for (const f of files) {
  if (f.endsWith("opengraph-image")) {
    await rename(f, `${f}.png`);
    renamed++;
  }
}

let patched = 0;
for (const f of files) {
  if (!/\.(html|txt)$/.test(f)) continue;
  const text = await readFile(f, "utf8");
  const next = text.replace(/\/opengraph-image\?[0-9a-z]+/g, "/opengraph-image.png");
  if (next !== text) {
    await writeFile(f, next);
    patched++;
  }
}
console.log(`Delebilder: ${renamed} omdøpt, ${patched} filer oppdatert.`);

let flattened = 0;
for (const f of files) {
  const rel = relative(OUT, f).split(sep);
  const i = rel.findIndex((part) => part.startsWith("__next."));
  if (i === -1 || i === rel.length - 1 || !f.endsWith(".txt")) continue;
  const flat = join(OUT, ...rel.slice(0, i), rel.slice(i).join("."));
  await copyFile(f, flat);
  flattened++;
}
console.log(`Prefetch-filer: ${flattened} flate kopier.`);
