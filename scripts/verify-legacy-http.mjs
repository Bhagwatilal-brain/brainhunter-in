// Run against an externally served staging build, not the Vite dev server.
// Usage: node scripts/verify-legacy-http.mjs https://your-staging-host
import fs from 'node:fs'
import { SEO_ROUTES } from '../src/data/seoRoutes.js'

const mapping = JSON.parse(fs.readFileSync(new URL('../docs/seo-legacy-urls-2026-12-28.json', import.meta.url), 'utf8'))
const base = new URL(process.argv[2] || 'about:blank')
if (!['http:', 'https:'].includes(base.protocol) || base.pathname !== '/' || base.search || base.hash || base.username || base.password) {
  console.error('Provide an explicit HTTP(S) site origin, without a path or credentials.')
  process.exit(2)
}
const production = ['brainhunter.in', 'www.brainhunter.in'].includes(base.hostname)
if (production && base.origin !== 'https://brainhunter.in') {
  console.error('Use https://brainhunter.in for the full production suite.')
  process.exit(2)
}
const origin = base.origin
const tests = []
const add = (path, status, location = null, body = null) => {
  for (const method of ['GET', 'HEAD']) tests.push({ path, method, status, location, body })
}
for (const { from, to } of mapping.redirects) {
  add(from, 301, to)
  add(from + '/', 301, to)
  add(from + '?utm_source=seo-test', 301, to + '?utm_source=seo-test')
}
for (const path of mapping.gone) {
  add(path, 410)
  add(path + '/', 410)
}
for (const path of mapping.notFound) add(path, 404, null, /bh-nf-title/)
for (const { route, canonical } of SEO_ROUTES) {
  // A staging deployment intentionally retains production canonical tags.
  add(route, 200, null, route === '/blog' ? /New insights and articles coming soon/ : canonical)
}
if (production) {
  for (const route of ['/privacy-policy', '/terms-and-conditions']) {
    add(`${route}/`, 301, route)
    add(`${route}.html`, 301, route)
    add(`${route}/?utm_source=seo-test`, 301, `${route}?utm_source=seo-test`)
  }
}
add('/404', 404, null, /bh-nf-title/)
add('/404.html', 404, null, /bh-nf-title/)
add('/__bh-error-document.html', 403)
add('/blog/unknown-legacy-test', 404, null, /bh-nf-title/)
add('/jobs/job/new-test', 404, null, /bh-nf-title/)
add('/category/unknown-legacy-test', 404, null, /bh-nf-title/)
add('/2025/01/22/unknown-legacy-test', 404, null, /bh-nf-title/)
add('/assets/nonexistent-legacy-test.css', 404)
add('/random-legacy-test-page', 404, null, /bh-nf-title/)
add('/robots.txt', 200)
add('/sitemap.xml', 200, null, /<urlset/)

let failures = 0
let next = 0
const counts = {}
async function worker() {
  while (next < tests.length) {
    const test = tests[next++]
    const url = new URL(test.path, origin)
    try {
      const response = await fetch(url, {
        method: test.method,
        redirect: 'manual',
        signal: AbortSignal.timeout(20000),
        headers: { 'User-Agent': 'Brainhunter-SEO-Verification/1.0', 'Cache-Control': 'no-cache' },
      })
      const location = response.headers.get('location')
      const body = test.method === 'GET' ? await response.text() : ''
      const errors = []
      if (response.status !== test.status) errors.push(`expected ${test.status}, received ${response.status}`)
      const expectedLocation = test.location && new URL(test.location, origin).href
      const actualLocation = location && new URL(location, url).href
      if (actualLocation !== expectedLocation) errors.push(`expected Location ${expectedLocation}, received ${actualLocation}`)
      if (!production && !/\bnoindex\b/i.test(response.headers.get('x-robots-tag') || '')) errors.push('missing staging X-Robots-Tag: noindex')
      if (production && test.status === 200 && test.path !== '/blog' && /\bnoindex\b/i.test(response.headers.get('x-robots-tag') || '')) errors.push('unexpected production noindex header')
      if (test.method === 'GET' && test.body) {
        const matches = typeof test.body === 'string' ? body.includes(test.body) : test.body.test(body)
        if (!matches) errors.push('expected response body marker missing')
      }
      if (errors.length) throw new Error(errors.join('; '))
      counts[test.status] = (counts[test.status] || 0) + 1
      console.log(`PASS ${test.method} ${test.path}: ${response.status}${location ? ' -> ' + location : ''}`)
    } catch (error) {
      failures++
      console.error(`FAIL ${test.method} ${test.path}: ${error.message}`)
    }
  }
}
console.log(`Testing ${origin} (${production ? 'production' : 'staging; noindex required'}) without following redirects.`)
await Promise.all(Array.from({ length: 3 }, worker))
console.log(`\n${tests.length - failures}/${tests.length} checks passed; status counts: ${JSON.stringify(counts)}.`)
if (failures) process.exitCode = 1
