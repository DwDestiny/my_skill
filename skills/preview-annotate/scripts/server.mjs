// 预览服务：静态托管构建目录（SPA 回退），向 HTML 注入批注层，批注存本地 JSON
// 用法：node server.mjs --dir <构建目录> --store <annotations.json> [--port 4192] [--proxy /api=https://后端,/x=...]
// --proxy：把这些路径前缀的请求原样转发到后端（前端用同源接口时，预览页也能登录、取数据）；前缀结尾的 / 自动去掉；写错的项跳过并提示，其余照常生效
// Input: 构建目录、批注文件路径、端口；同目录的 annot.js
// Output: 127.0.0.1:<端口> 上的 HTTP 服务；/__annot 接口读写批注文件
// Pos: preview.sh 启动的服务进程，Cloudflare 隧道把公开链接转发到这里
import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2), args = {};
for (let i = 0; i < argv.length; i += 2) args[argv[i].replace(/^--/, '')] = argv[i + 1];
const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(args.dir || 'dist');
const store = path.resolve(args.store || 'annotations.json');
const port = Number(args.port || 4192);
const proxies = String(args.proxy || '').split(',').filter(Boolean).flatMap((s) => {
  const i = s.indexOf('=');
  if (i < 0) { console.error(`--proxy 跳过 "${s}"：缺少 "="，写法 /api=https://后端`); return []; }
  const prefix = s.slice(0, i).replace(/\/+$/, '');
  if (!s.startsWith('/')) { console.error(`--proxy 跳过 "${s}"：前缀要以 / 开头`); return []; }
  if (!prefix) { console.error(`--proxy 跳过 "${s}"：前缀是 / 会把批注层也转走`); return []; }
  try { return [{ prefix, target: new URL(s.slice(i + 1)) }]; }
  catch { console.error(`--proxy 跳过 "${s}"：后端地址不是合法 URL`); return []; }
});
if (!fs.existsSync(path.join(dist, 'index.html'))) { console.error(`缺少 ${dist}/index.html，先构建`); process.exit(1); }

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ico': 'image/x-icon', '.txt': 'text/plain', '.mp4': 'video/mp4', '.webm': 'video/webm', '.wasm': 'application/wasm',
};

const load = () => { try { return JSON.parse(fs.readFileSync(store, 'utf8')); } catch { return []; } };
const save = (list) => fs.writeFileSync(store, JSON.stringify(list, null, 2));
const send = (res, code, body, type = 'application/json') => {
  res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > 64 * 1024) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });
}

function forward(req, res, target) {
  const lib = target.protocol === 'https:' ? https : http;
  const headers = { ...req.headers, host: target.host };
  delete headers['cf-connecting-ip']; delete headers['x-forwarded-for']; delete headers['x-forwarded-proto'];
  const up = lib.request({ protocol: target.protocol, hostname: target.hostname, port: target.port || undefined,
    method: req.method, path: req.url, headers }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  up.on('error', () => { if (!res.headersSent) send(res, 502, { error: 'upstream' }); else res.destroy(); });
  req.pipe(up);
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://x');
  const px = proxies.find((p) => url.pathname === p.prefix || url.pathname.startsWith(p.prefix + '/'));
  if (px) return forward(req, res, px.target);
  // 每次请求重新读取批注层，改脚本后刷新页面即生效
  if (url.pathname === '/__annot.js') return send(res, 200, fs.readFileSync(path.join(here, 'annot.js')), 'text/javascript');
  if (url.pathname === '/__annot') {
    if (req.method === 'GET') return send(res, 200, load());
    try {
      const body = JSON.parse(await readBody(req));
      // 读完请求体再读文件，并发保存时不会用旧列表覆盖别人的批注
      const list = load();
      if (req.method === 'POST') {
        if (list.length >= 2000 || !String(body.comment || '').trim()) return send(res, 400, { error: 'bad' });
        const item = { ...body, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ts: new Date().toISOString() };
        list.push(item); save(list); return send(res, 200, item);
      }
      if (req.method === 'DELETE') { save(list.filter((a) => a.id !== body.id)); return send(res, 200, { ok: true }); }
    } catch { return send(res, 400, { error: 'bad' }); }
    return send(res, 405, { error: 'method' });
  }
  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'bad request', 'text/plain'); }
  let file = path.join(dist, rel);
  // 只允许构建目录内的文件；同前缀的兄弟目录（dist-x）也拒绝
  if (file !== dist && !file.startsWith(dist + path.sep)) return send(res, 403, 'forbidden', 'text/plain');
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) {
    if (path.extname(url.pathname)) return send(res, 404, 'not found', 'text/plain');
    file = path.join(dist, 'index.html');
  }
  if (file.endsWith('.html')) {
    const html = fs.readFileSync(file, 'utf8');
    const tag = '<script src="/__annot.js" defer></script>';
    // 插在最后一个 </body> 前：页面内联脚本的字符串里也可能有 </body>（2026-11-12 独立站预览，生成器模板被截断成空白页）
    const end = html.lastIndexOf('</body>');
    return send(res, 200, end >= 0 ? html.slice(0, end) + tag + html.slice(end) : html + tag, types['.html']);
  }
  const cache = file.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache';
  const head = { 'content-type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': cache,
    'accept-ranges': 'bytes' };
  // 支持单段 Range（2026-11-14）：没有 206 时 Chrome 不能给 <video> 设 currentTime，滚动拖动视频的页面停在第 0 帧
  const size = fs.statSync(file).size;
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  let start = 0, end = size - 1, code = 200;
  if (m && (m[1] || m[2])) {
    start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start > end || start >= size) {
      res.writeHead(416, { 'content-range': `bytes */${size}` }); return res.end();
    }
    code = 206; head['content-range'] = `bytes ${start}-${end}/${size}`;
  }
  head['content-length'] = end - start + 1;
  res.writeHead(code, head);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file, { start, end }).on('error', () => res.destroy()).pipe(res);
}

// 闲置自动退出（2026-11-09）：PREVIEW_IDLE_HOURS 小时（默认 24，0 表示不退出）没有请求时，
// 先停掉同一工作目录里 tunnel.pid 记录的隧道，删掉 pid 文件，再退出。批注文件保留。
const idleMs = Number(process.env.PREVIEW_IDLE_HOURS ?? 24) * 3600 * 1000;
let lastHit = Date.now();
if (idleMs > 0) setInterval(() => {
  if (Date.now() - lastHit < idleMs) return;
  const work = path.dirname(store);
  try { process.kill(Number(fs.readFileSync(path.join(work, 'tunnel.pid'), 'utf8')), 'SIGTERM'); } catch {}
  for (const f of ['tunnel.pid', 'server.pid']) { try { fs.unlinkSync(path.join(work, f)); } catch {} }
  console.log(`闲置 ${idleMs / 3600000} 小时，自动退出`);
  process.exit(0);
}, Math.min(10 * 60 * 1000, Math.max(1000, idleMs / 2))).unref();

// 单个请求出错只返回 500，不让公开链接上的异常请求打垮服务
http.createServer((req, res) => { lastHit = Date.now(); return handle(req, res).catch(() => {
  if (res.headersSent) res.destroy(); else send(res, 500, { error: 'server' });
}); }).on('error', (e) => { console.error(`服务启动失败：${e.message}`); process.exit(1); })
  .listen(port, '127.0.0.1', () => console.log(`preview on http://127.0.0.1:${port}  dist=${dist}  store=${store}`));
