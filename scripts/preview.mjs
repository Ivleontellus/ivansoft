// Viser det ferdige bygget (mappen out/) lokalt, omtrent slik GitHub Pages gjør:
// /sti/ → /sti/index.html, og 404.html for adresser som ikke finnes.
// Bruk: npm run build && npm run preview
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const ROOT = "out";
const PORT = Number(process.env.PORT) || 3000;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2", ".jpg": "image/jpeg", ".webp": "image/webp",
};

async function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[\/])+/, "");
  let file = join(ROOT, clean);
  try {
    const s = await stat(file);
    if (s.isDirectory()) file = join(file, "index.html");
    await stat(file);
    return { file, status: 200 };
  } catch {
    return { file: join(ROOT, "404.html"), status: 404 };
  }
}

createServer(async (req, res) => {
  const { file, status } = await resolve(req.url ?? "/");
  res.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Forhåndsvisning: http://localhost:${PORT}`));
