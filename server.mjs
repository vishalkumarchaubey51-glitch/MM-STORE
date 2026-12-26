import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname);
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".zip": "application/zip"
};

function getLanAddresses() {
  const nets = os.networkInterfaces();
  const addrs = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        addrs.push(net.address);
      }
    }
  }
  return addrs;
}

function sendError(res, code, message) {
  res.writeHead(code, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer((req, res) => {
  const method = req.method || "GET";
  if (method !== "GET" && method !== "HEAD") {
    return sendError(res, 405, "Method Not Allowed");
  }

  let reqPath;
  try {
    reqPath = decodeURIComponent(new URL(req.url || "/", "http://localhost").pathname);
  } catch {
    return sendError(res, 400, "Bad Request");
  }

  if (reqPath === "/") {
    reqPath = "/index.html";
  }

  const target = path.resolve(ROOT, "." + reqPath);
  if (!target.startsWith(ROOT + path.sep)) {
    return sendError(res, 403, "Forbidden");
  }

  // Only expose intended web files and the ZIP archive (hide server scripts)
  const baseName = path.basename(target).toLowerCase();
  if (baseName === "server.mjs" || baseName === "start-server.bat") {
    return sendError(res, 404, "Not Found");
  }

  fs.stat(target, (err, stat) => {
    if (err || !stat.isFile()) {
      return sendError(res, 404, "Not Found");
    }

    const ext = path.extname(target).toLowerCase();
    const contentType = MIME[ext] || "application/octet-stream";
    const total = stat.size;

    const headers = {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Cache-Control": ext === ".zip" ? "no-cache" : "public, max-age=60"
    };

    if (ext === ".zip") {
      headers["Content-Disposition"] = `attachment; filename="${path.basename(target)}"`;
    }

    const range = req.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) {
        res.writeHead(416, { "Content-Range": `bytes */${total}` });
        return res.end();
      }

      let start = match[1] ? Number(match[1]) : 0;
      let end = match[2] ? Number(match[2]) : total - 1;

      if (!match[1] && match[2]) {
        const suffix = Number(match[2]);
        start = Math.max(total - suffix, 0);
        end = total - 1;
      }

      if (start >= total || end >= total || start > end || Number.isNaN(start) || Number.isNaN(end)) {
        res.writeHead(416, { "Content-Range": `bytes */${total}` });
        return res.end();
      }

      headers["Content-Range"] = `bytes ${start}-${end}/${total}`;
      headers["Content-Length"] = String(end - start + 1);
      res.writeHead(206, headers);

      if (method === "HEAD") {
        return res.end();
      }

      const stream = fs.createReadStream(target, { start, end });
      stream.on("error", () => res.destroy());
      return stream.pipe(res);
    }

    headers["Content-Length"] = String(total);
    res.writeHead(200, headers);

    if (method === "HEAD") {
      return res.end();
    }

    const stream = fs.createReadStream(target);
    stream.on("error", () => res.destroy());
    stream.pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  MM STORE local download server is running:");
  console.log(`  Local:   http://localhost:${PORT}`);
  for (const ip of getLanAddresses()) {
    console.log(`  Network: http://${ip}:${PORT}`);
  }
  console.log("");
  console.log("  Press Ctrl+C to stop the server.");
});
