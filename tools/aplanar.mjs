// Aplana dist/ a un index.html autocontenido: CSS y JS inline, imágenes como data URI.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const DIST = resolve(process.argv[2]);
const OUT = resolve(process.argv[3]);
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4" };
const cache = new Map();
const dataUri = (file) => {
  if (!cache.has(file)) {
    const ext = file.slice(file.lastIndexOf("."));
    cache.set(file, `data:${MIME[ext] || "application/octet-stream"};base64,${readFileSync(file).toString("base64")}`);
  }
  return cache.get(file);
};
const safe = (js) => js.replace(/<\/script/gi, "<\\/script");

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let h = readFileSync(join(DIST, "index.html"), "utf8");

// Hoja de estilos: inline <style>
h = h.replace(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/g, (m, name) => {
  return `<style>${readFileSync(join(DIST, "assets", name), "utf8")}</style>`;
});
// JS del bundle: inline <script type="module"> al final del body
const scripts = [];
h = h.replace(/<script type="module"[^>]*src="\/assets\/([^"]+\.js)"[^>]*><\/script>/g, (m, name) => {
  scripts.push(`<script type="module">${safe(readFileSync(join(DIST, "assets", name), "utf8"))}</script>`);
  return "";
});
if (scripts.length) h = h.replace("</body>", () => scripts.join("\n") + "\n</body>");
// Imágenes restantes (src, poster, srcset, og:image) como data URI
h = h.replace(/(href|src|poster|content)="\/assets\/([^"]+\.(?:webp|png|jpg|svg|mp4))"/g, (m, a, name) => `${a}="${dataUri(join(DIST, "assets", name))}"`);
h = h.replace(/(src|poster)="(assets\/[^"]+\.(?:webp|png|jpg|svg|mp4))"/g, (m, a, u) => `${a}="${dataUri(join(DIST, u))}"`);
writeFileSync(join(OUT, "index.html"), h);
console.log("OK", OUT, "scripts:", scripts.length);
