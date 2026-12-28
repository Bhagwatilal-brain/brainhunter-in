// Run after npm run build. This is a local regression check for the temporary
// blog retirement; revise the blog expectations when new articles are published.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { SEO_ROUTES, SEO_INDEXABLE_ROUTES } from '../src/data/seoRoutes.js'
import { posts } from '../src/data/content.js'

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const archive = JSON.parse(read('docs/archive/blog-posts-2026-12-28.json'))
assert.equal(archive.posts.length, 12)
assert.deepEqual(archive.posts.map(({ title, category, text }) => [title, category, text]), posts)

const sitemap = read('dist/sitemap.xml')
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]), SEO_INDEXABLE_ROUTES.map((route) => route.canonical))
assert.equal(sitemap, read('public/sitemap.xml'))
assert.ok(!sitemap.includes('https://brainhunter.in/blog'))

for (const route of SEO_ROUTES) {
  const html = read(`dist/${route.file}`)
  assert.ok(html.includes(`href="${route.canonical}"`), `Missing canonical: ${route.route}`)
  if (route.route === '/blog') {
    assert.match(html, /New insights and articles coming soon/)
    assert.match(html, /<meta name="robots" content="noindex, follow"/)
    for (const [title] of posts) assert.ok(!html.includes(title), `Unpublished article rendered: ${title}`)
  } else {
    assert.ok(!/name="robots" content="noindex/.test(html), `Unexpected noindex: ${route.route}`)
  }
}
assert.match(read('dist/404.html'), /noindex, nofollow/)
assert.match(read('dist/404.html'), /bh-nf-title/)
assert.match(read('dist/download-app.html'), /__bhDlPreRedirect/)
assert.equal(read('dist/.htaccess'), read('public/.htaccess'))
assert.ok(!read('dist/.htaccess').includes('RewriteRule ^ index.html [L]'))
assert.match(read('dist/.htaccess'), /ErrorDocument 404 \/404\.html/)
console.log('PASS: archive, 8 prerendered routes, 7 indexable routes, temporary blog noindex, 404 UI, OS redirect script, sitemap and copied server rules.')
