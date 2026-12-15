// 本地静态服务器：把 http://localhost:4173/lyric-grid/ 映射到 out/
// 只用 Node 内置模块，不依赖 node_modules。
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'out');
const port = Number(process.env.PORT || 4173);
const base = '/lyric-grid/';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.gz': 'application/gzip',
  '.dat': 'application/octet-stream',
  '.wasm': 'application/wasm',
};

function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  if (p === base.slice(0, -1) || p === base) p = '/';
  else if (p.startsWith(base)) p = p.slice(base.length - 1);
  const candidate = join(outDir, normalize(p));
  if (!candidate.startsWith(outDir + sep) && candidate !== outDir) return null;
  return candidate;
}

const indexPath = join(outDir, 'index.html');
if (!(await stat(indexPath).catch(() => null))) {
  console.error('ERROR: out/index.html is missing. Run "npm run build:static" first.');
  process.exit(1);
}

const server = createServer(async (req, res) => {
  let file = resolveFile(req.url || '/');
  if (!file) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const info = await stat(file).catch(() => null);
    if (info?.isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, {
      'content-type': types[extname(file).toLowerCase()] || 'application/octet-stream',
      'cache-control': 'no-cache',
    });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found: ' + (req.url || ''));
  }
});

server.listen(port, () => {
  console.log('lyric-grid static build is running at http://localhost:' + port + base);
  console.log('Close this window to stop the server.');
});
