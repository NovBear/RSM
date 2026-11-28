#!/usr/bin/env node
/**
 * Tiny production server for the built site.
 * - serves /dist with long-lived caching for hashed assets
 * - resolves clean URLs to the pre-rendered index.html files
 * - falls back to /404.html with a 404 status
 * - adds security headers and gzip/brotli is left to the host
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = Number(process.env.PORT || 4173);
const DIST = new URL("../dist/", import.meta.url).pathname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

async function tryFile(path) {
  try {
    const s = await stat(path);
    if (s.isFile()) return s;
  } catch {
    /* not found */
  }
  return null;
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.includes("..")) {
      res.writeHead(400).end("Bad request");
      return;
    }

    const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    let filePath = join(DIST, safe);

    let found = await tryFile(filePath);
    if (!found && !extname(filePath)) {
      // clean URL → pre-rendered index
      found = await tryFile(join(filePath, "index.html"));
      if (found) filePath = join(filePath, "index.html");
    }
    if (!found) {
      found = await tryFile(join(filePath, "index.html"));
      if (found) filePath = join(filePath, "index.html");
    }

    if (!found) {
      const body = await readFile(join(DIST, "404.html")).catch(() => "Not found");
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" }).end(body);
      return;
    }

    const ext = extname(filePath).toLowerCase();
    const immutable = /\.[a-f0-9]{8,}\.(js|css|woff2|webp|jpg|png)$/i.test(filePath);

    /*
     * HTML must never be cached by the browser during review. It used to be
     * served with max-age=3600, so a rebuilt page kept showing the previous
     * markup for an hour after a change. Documents are now no-store; only the
     * content-hashed assets and fonts are cached for a year.
     */
    const isDocument = ext === ".html" || ext === "";
    const cacheControl = isDocument
      ? "no-store, must-revalidate"
      : immutable
        ? "public, max-age=31536000, immutable"
        : "public, max-age=3600";

    const body = await readFile(filePath);

    res.writeHead(200, {
      "Content-Type": MIME[ext] ?? "application/octet-stream",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "SAMEORIGIN",
    });
    res.end(body);
  } catch (err) {
    res.writeHead(500).end(`Server error: ${String(err)}`);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`R.S.M. Roofing preview server running on http://0.0.0.0:${PORT}`);
});
