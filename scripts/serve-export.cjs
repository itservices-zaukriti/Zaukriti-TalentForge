const { createServer } = require('node:http')
const { createReadStream, existsSync, statSync } = require('node:fs')
const { extname, resolve, sep } = require('node:path')

const root = resolve(__dirname, '..', 'out')
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}
const port = Number(process.env.ZAUKRITI_PREVIEW_PORT || 4173)

function isFile(path) {
  return path.startsWith(root + sep) && existsSync(path) && statSync(path).isFile()
}

createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  let path
  try {
    path = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname)
  } catch {
    response.writeHead(400).end()
    return
  }

  const localPath = resolve(root, '.' + path)
  const file = [localPath, localPath + '.html', resolve(localPath, 'index.html')].find(isFile)
  const page = file || resolve(root, '404.html')
  if (!isFile(page)) {
    response.writeHead(404).end()
    return
  }

  response.writeHead(file ? 200 : 404, {
    'Content-Type': mimeTypes[extname(page)] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  })
  if (request.method === 'HEAD') response.end()
  else createReadStream(page).pipe(response)
}).listen(port, '127.0.0.1', () => console.log(`Static preview at http://127.0.0.1:${port}`))
