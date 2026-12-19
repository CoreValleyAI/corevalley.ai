// A tiny static server for the export in out/, under the site's base path,
// the way GitHub Pages serves it: /base/path/ → out/path/index.html, and
// 404.html for anything missing. For audits in CI and local checks only.
//   node scripts/serve-out.mjs [port]
import http from "node:http";
import { createReadStream, readdirSync } from "node:fs";
import { extname, join, posix } from "node:path";

const port = Number(process.argv[2] ?? 4173);
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const root = join(process.cwd(), "out");
// Every file in out/, keyed by its URL path ("/pricing/index.html"), listed once at start.
// A request only ever picks a path from this list; nothing it sends reaches the file system.
const FILES = new Map(
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => {
      const abs = join(d.parentPath, d.name);
      return ["/" + abs.slice(root.length + 1).split("\\").join("/"), abs];
    }),
);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".webmanifest": "application/manifest+json",
};

http
  .createServer((req, res) => {
    let path;
    try {
      path = decodeURIComponent((req.url ?? "/").split("?")[0]);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (base && path.startsWith(base)) path = path.slice(base.length) || "/";
    const key = posix.normalize(path);
    let file = FILES.get(key) ?? FILES.get(posix.join(key, "index.html"));
    let status = 200;
    if (!file) {
      file = FILES.get("/404.html");
      status = 404;
    }
    res.writeHead(status, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  })
  .listen(port, "127.0.0.1", () => console.log(`serving out/ at http://127.0.0.1:${port}${base}/`));
