const assert = require('node:assert/strict')
const { existsSync, readFileSync } = require('node:fs')
const { join } = require('node:path')

const routes = [
  '/', '/vision', '/yufern', '/vuhalo', '/phalavista', '/gaalume', '/os', '/zaukriti-os',
  '/enterprise-ai', '/research', '/leadership', '/partnerships', '/demo',
  '/pilot', '/careers', '/contact', '/privacy', '/terms', '/trust',
]
const enquiryRoutes = new Set(['/partnerships', '/demo', '/pilot', '/careers', '/contact'])
const origin = 'https://zaukriti.ai'
const exportDirectory = join(__dirname, '..', 'out')
const read = (file) => readFileSync(join(exportDirectory, file), 'utf8')
const filename = (route) => route === '/' ? 'index.html' : `${route.slice(1)}.html`
const pages = new Map(routes.map((route) => [route, read(filename(route))]))

for (const [route, html] of pages) {
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${route} must have one h1`)
  assert.match(html, /<html lang="en"/)
  assert.match(html, /id="main-content"/)
  assert.match(html, /<img[^>]+src="\/logo\.png"/)
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  const canonicalRoute = route === '/zaukriti-os' ? '/os' : route
  assert.equal(new URL(canonical).href, new URL(canonicalRoute, origin).href, `${route} canonical URL`)

  if (enquiryRoutes.has(route)) {
    assert.ok(!html.includes('<form'), `${route} must not expose a pre-hydration form`)
    assert.ok(html.includes('href="mailto:hello@zaukriti.ai"'), `${route} direct email fallback`)
  }

  for (const [, target] of html.matchAll(/\b(?:href|src)="(\/[^"\s]*)"/g)) {
    const url = new URL(target, origin)
    assert.equal(url.origin, origin)
    const linkedPage = pages.get(url.pathname)
    if (linkedPage) {
      if (url.hash) {
        assert.ok(linkedPage.includes(`id="${url.hash.slice(1)}"`), `${route} links to missing ${target}`)
      }
    } else {
      const asset = decodeURIComponent(url.pathname.slice(1))
      assert.ok(existsSync(join(exportDirectory, asset)), `${route} links to missing ${target}`)
    }
  }
}

assert.ok(read('robots.txt').includes(`${origin}/sitemap.xml`))
const sitemap = read('sitemap.xml')
assert.equal([...sitemap.matchAll(/<loc>/g)].length, routes.length - 1)
assert.ok(sitemap.includes(origin + '/os'))
assert.ok(!sitemap.includes(origin + '/zaukriti-os'))
assert.ok(read('404.html'))
assert.ok(pages.get('/').includes('/brand/intelligence-without-boundaries.webp'))
console.log(`Verified ${routes.length} static pages, local links and assets, sitemap, robots and enquiry fallbacks.`)
