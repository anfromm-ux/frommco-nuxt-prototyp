// Zeigt den statischen Build aus .output/public lokal an, komprimiert wie bei üblichem Hosting.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const root = fileURLToPath(new URL('../.output/public', import.meta.url))
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.wasm': 'application/wasm' }
const port = Number(process.env.PORT) || 3100

createServer(async (req, res) => {
  let path
  try { path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)) } catch { res.writeHead(400).end(); return }
  let file = join(root, path)
  if (!file.startsWith(root + sep)) { res.writeHead(403).end(); return }
  if (!extname(file)) file = join(file, 'index.html')
  let status = 200
  let body = await readFile(file).catch(() => null)
  if (!body) { status = 404; file = join(root, '404.html'); body = await readFile(file) }
  const type = types[extname(file)] ?? 'application/octet-stream'
  const zip = /text|json|svg|javascript/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '')
  res.writeHead(status, { 'content-type': type, ...(zip && { 'content-encoding': 'gzip' }) })
  res.end(zip ? gzipSync(body) : body)
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`))
