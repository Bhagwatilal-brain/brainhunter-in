// Run after npm run build. This is a local regression check for the temporary
// blog retirement; revise the blog expectations when new articles are published.
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import { SEO_ROUTES, SEO_INDEXABLE_ROUTES } from '../src/data/seoRoutes.js'
import { posts } from '../src/data/content.js'

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const archive = JSON.parse(read('docs/archive/blog-posts-2026-12-28.json'))
assert.equal(archive.posts.length, 12)
assert.deepEqual(archive.posts.map(({ title, category, text }) => [title, category, text]), posts)

const sitemap = read('dist/sitemap.xml')
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]), SEO_INDEXABLE_ROUTES.map((route) => route.canonical))
// Git on Windows may check out the source XML with CRLF line endings.
assert.equal(sitemap.replace(/\r\n/g, '\n'), read('public/sitemap.xml').replace(/\r\n/g, '\n'))
assert.ok(!sitemap.includes('https://brainhunter.in/blog'))

assert.equal(SEO_ROUTES.length, 10)
assert.equal(SEO_INDEXABLE_ROUTES.length, 9)

const escHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

for (const route of SEO_ROUTES) {
  const html = read(`dist/${route.file}`)
  assert.ok(html.includes(`<title>${escHtml(route.title)}</title>`), `Missing title: ${route.route}`)
  assert.ok(html.includes(`href="${route.canonical}"`), `Missing canonical: ${route.route}`)
  if (route.route === '/blog') {
    assert.match(html, /New insights and articles coming soon/)
    assert.match(html, /<meta name="robots" content="noindex, follow"/)
    for (const [title] of posts) assert.ok(!html.includes(title), `Unpublished article rendered: ${title}`)
  } else {
    assert.ok(!/name="robots" content="noindex/.test(html), `Unexpected noindex: ${route.route}`)
  }
}

const privacyHtml = read('dist/privacy-policy.html')
assert.match(privacyHtml, /Interpretation and Definitions/)
assert.match(privacyHtml, /https:\/\/brombeersystems\.com\/portal\//)
assert.match(privacyHtml, /Children s Privacy/)
assert.match(privacyHtml, /info@brainhunter\.in/)

const termsHtml = read('dist/terms-and-conditions.html')
assert.match(termsHtml, /PURPOSE:/)
assert.match(termsHtml, /Fast-forward Services/)
assert.match(termsHtml, /Job Search &amp; Resume Services on SMS/)
assert.match(termsHtml, /ANTI SPAM POLICY/)
assert.match(termsHtml, /11\. Insta Hire/)
assert.match(termsHtml, /12\. Bhrecruitment\./)
assert.match(termsHtml, /Brainhunter Recruitment India Pvt Ltd is free to offer its services to any client\/prospective client without restriction\./)

assert.ok(sitemap.includes('https://brainhunter.in/privacy-policy'))
assert.ok(sitemap.includes('https://brainhunter.in/terms-and-conditions'))

assert.match(read('dist/404.html'), /noindex, nofollow/)
assert.match(read('dist/404.html'), /bh-nf-title/)
assert.match(read('dist/download-app.html'), /__bhDlPreRedirect/)
assert.equal(read('dist/.htaccess'), read('public/.htaccess'))
assert.ok(!read('dist/.htaccess').includes('RewriteRule ^ index.html [L]'))
const serverRules = read('dist/.htaccess').replace(/\r\n/g, '\n')
assert.equal(read('dist/__bh-error-document.html'), read('dist/404.html'))
assert.match(serverRules, /^ErrorDocument 404 \/__bh-error-document\.html$/m)
assert.ok(serverRules.includes('RewriteCond %{ENV:REDIRECT_STATUS} =404\n  ' + String.raw`RewriteRule ^__bh-error-document\.html$ - [L]`))
assert.ok(serverRules.includes(String.raw`RewriteRule ^__bh-error-document\.html/*$ - [F,L]`))
assert.ok(serverRules.includes(String.raw`RewriteRule ^404(?:\.html)?/*$ - [R=404,L]`))
assert.doesNotMatch(serverRules, /X-Robots-Tag/i, 'Do not deploy the staging-only global noindex header')
console.log('PASS: archive, 10 prerendered routes, 9 indexable routes, legal pages prerendered completely, temporary blog noindex, protected internal 404 document, OS redirect script, sitemap and copied server rules.')

// The reviewed legacy list is the contract, not a broad URL family.
const legacy = JSON.parse(read('docs/seo-legacy-urls-2026-12-28.json'))
assert.equal(legacy.redirects.length, 8)
assert.equal(legacy.gone.length, 17)
assert.equal(legacy.notFound.length, 3)
const legacyPaths = [...legacy.redirects.map(({ from }) => from), ...legacy.gone, ...legacy.notFound]
assert.equal(new Set(legacyPaths).size, 28)
for (const path of legacyPaths) {
  assert.ok(!SEO_ROUTES.some(({ route }) => route === path), `Active route in legacy list: ${path}`)
  assert.ok(!sitemap.includes(`<loc>https://brainhunter.in${path}</loc>`))
}
for (const { to } of legacy.redirects) {
  assert.ok(SEO_INDEXABLE_ROUTES.some(({ route }) => route === to), `Invalid redirect destination: ${to}`)
}
const pattern = (path) => {
  assert.match(path, /^\/[a-z0-9./-]+$/)
  return '^' + path.slice(1).replace(/\./g, '\\.') + '/*$'
}
const expectedRules = [
  ...legacy.gone.map((path) => `RewriteRule ${pattern(path)} - [R=410,L]`),
  ...legacy.redirects.flatMap(({ from, to }) => [
    String.raw`RewriteCond %{HTTP_HOST} ^(www\.)?brainhunter\.in$ [NC]`,
    `RewriteRule ${pattern(from)} https://brainhunter.in${to} [R=301,L]`,
  ]),
  ...legacy.redirects.map(({ from, to }) => `RewriteRule ${pattern(from)} ${to} [R=301,L]`),
]
const legacyBlock = serverRules.match(/# BEGIN APPROVED LEGACY URL RULES\n([\s\S]*?)# END APPROVED LEGACY URL RULES/)
assert.ok(legacyBlock, 'Approved legacy block missing')
const directives = legacyBlock[1].split('\n').map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
assert.deepEqual(directives, expectedRules)
assert.ok(legacyBlock.index < serverRules.indexOf('# Collapse legacy aliases'), 'Legacy mapping must precede canonical redirects')
assert.equal([...serverRules.matchAll(/\[R=410,L\]/g)].length, 17)
const legacyPatterns = [...legacy.gone, ...legacy.redirects.map(({ from }) => from)].map((path) => new RegExp(pattern(path)))
for (const path of [...legacy.notFound, ...SEO_ROUTES.map(({ route }) => route), '/blog/future-article', '/jobs/new-job', '/category/new-category', '/assets/legacy.png', '/2025/01/22/future-article']) {
  assert.ok(!legacyPatterns.some((regex) => regex.test(decodeURIComponent(path).slice(1))), `Unexpected legacy rule match: ${path}`)
}
for (const path of [...legacy.gone, ...legacy.redirects.map(({ from }) => from)]) {
  assert.equal(legacyPatterns.filter((regex) => regex.test(path.slice(1))).length, 1)
  assert.equal(legacyPatterns.filter((regex) => regex.test(path.slice(1) + '/')).length, 1)
  assert.ok(!legacyPatterns.some((regex) => regex.test(path.slice(1) + '/new')))
}
console.log('PASS: exact legacy mapping (8 permanent redirects, 17 Gone, 3 normal 404), no wildcard retirement or active-route collisions.')

// Ensure the GA4 snippet survives every prerendered document, is loaded once,
// and cannot send development/staging traffic to the production measurement ID.
const ga4Files = [...SEO_ROUTES.map(({ file }) => file), '404.html', '__bh-error-document.html']
const ga4Scripts = ga4Files.map((file) => {
  const html = read(`dist/${file}`)
  const matches = [...html.matchAll(/<script id="bh-ga4">([\s\S]*?)<\/script>/g)]
  assert.equal(matches.length, 1, `Expected exactly one GA4 initialization script: ${file}`)
  assert.ok(matches[0].index < html.indexOf('</head>'), `GA4 script outside document head: ${file}`)
  return matches[0][1]
})
assert.equal(new Set(ga4Scripts).size, 1)
const exerciseGa4 = (origin) => {
  const injected = []
  const window = { location: { origin } }
  const document = {
    createElement: (name) => ({ name }),
    head: { appendChild: (element) => injected.push(element) },
  }
  vm.runInNewContext(ga4Scripts[0], { window, document })
  return { window, injected }
}
const liveGa4 = exerciseGa4('https://brainhunter.in')
assert.equal(liveGa4.injected.length, 1)
assert.equal(liveGa4.injected[0].name, 'script')
assert.equal(liveGa4.injected[0].async, true)
assert.equal(liveGa4.injected[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-Y4T39HRQG5')
assert.equal(liveGa4.window.dataLayer.length, 2)
assert.equal(liveGa4.window.dataLayer[0][0], 'js')
assert.equal(liveGa4.window.dataLayer[1][0], 'config')
assert.equal(liveGa4.window.dataLayer[1][1], 'G-Y4T39HRQG5')
assert.equal(liveGa4.window.dataLayer[1][2].allow_google_signals, false)
assert.equal(liveGa4.window.dataLayer[1][2].allow_ad_personalization_signals, false)
for (const origin of ['http://localhost:5173', 'https://dev.brainhunter.in', 'https://devoted-lightgreen-finch-81.hostingersite.com', 'http://brainhunter.in', 'https://www.brainhunter.in', 'https://brainhunter.in.example.com']) {
  const { window, injected } = exerciseGa4(origin)
  assert.equal(injected.length, 0, `Unexpected GA4 request: ${origin}`)
  assert.equal(window.dataLayer, undefined, `Unexpected GA4 initialization: ${origin}`)
}
console.log('PASS: GA4 tag in all prerendered pages and error documents; canonical HTTPS origin only; advertising signals disabled.')

// Structured data is generated after prerender, not injected by the browser.
// Verify the actual shipped HTML independently of the generator's implementation.
const schemaOrigin = 'https://brainhunter.in'
const organizationId = schemaOrigin + '/#organization'
const websiteId = schemaOrigin + '/#website'
const expectedSchemaNames = {
  '/': 'Brainhunter',
  '/about': 'About Brainhunter',
  '/services': 'HR Services',
  '/contact': 'Contact Brainhunter',
  '/partnership': 'Partnership',
  '/bh-app': 'Brainhunter App',
  '/download-app': 'Download Brainhunter App',
  '/privacy-policy': 'Privacy Policy',
  '/terms-and-conditions': 'Terms and Conditions',
}
const expectedServices = [
  'Permanent Recruitment',
  'Contract Staffing',
  'Payroll Outsourcing',
  'Compliance Outsourcing',
  'Corporate Training',
  'Back-office Support',
]
const expectedGraphs = new Map()
for (const route of SEO_INDEXABLE_ROUTES) {
  const html = read('dist/' + route.file)
  const scripts = [...html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)]
  const owned = [...html.matchAll(/<script id="bh-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  assert.equal(scripts.length, 1, 'Expected exactly one JSON-LD script: ' + route.route)
  assert.equal(owned.length, 1, 'Missing managed JSON-LD: ' + route.route)
  assert.ok(owned[0].index < html.indexOf('</head>'), 'JSON-LD must be in the head: ' + route.route)
  const data = JSON.parse(owned[0][1])
  assert.equal(data['@context'], 'https://schema.org')
  assert.ok(Array.isArray(data['@graph']), 'Missing graph: ' + route.route)
  const graph = data['@graph']
  assert.equal(graph.length, route.route === '/' ? 3 : 1)
  assert.equal(new Set(graph.map((node) => node['@id'])).size, graph.length)
  const page = graph.find((node) => node['@id'] === route.canonical + '#webpage')
  assert.ok(page, 'Missing canonical WebPage node: ' + route.route)
  assert.deepEqual(page, {
    '@type': route.route === '/about' ? 'AboutPage'
      : route.route === '/contact' ? 'ContactPage' : 'WebPage',
    '@id': route.canonical + '#webpage',
    url: route.canonical,
    name: expectedSchemaNames[route.route] || route.title,
    isPartOf: { '@id': websiteId },
    ...(route.route === '/services' ? {
      mainEntity: expectedServices.map((name) => ({
        '@type': 'Service', name, provider: { '@id': organizationId },
      })),
    } : {}),
  })
  expectedGraphs.set(route.route, graph)
}
assert.equal(expectedGraphs.size, 9)
const homepage = expectedGraphs.get('/')
assert.deepEqual(homepage.find((node) => node['@id'] === organizationId), {
  '@type': 'EmploymentAgency',
  '@id': organizationId,
  name: 'Brainhunter',
  url: schemaOrigin + '/',
  logo: schemaOrigin + '/assets/brainhunter-logo.png',
  telephone: '+918104449302',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '14/15, Ostwal Garden, Beverly Park, Mira Road East',
    addressLocality: 'Mira Bhayandar',
    addressRegion: 'Maharashtra',
    postalCode: '401107',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.linkedin.com/company/brainhunter-recruiting/'],
})
assert.ok(fs.existsSync(new URL('../dist/assets/brainhunter-logo.png', import.meta.url)), 'Structured-data logo missing')
assert.deepEqual(homepage.find((node) => node['@id'] === websiteId), {
  '@type': 'WebSite',
  '@id': websiteId,
  name: 'Brainhunter',
  url: schemaOrigin + '/',
  publisher: { '@id': organizationId },
})
for (const file of [
  ...SEO_ROUTES.filter(({ robots }) => robots?.includes('noindex')).map(({ file }) => file),
  '404.html', '__bh-error-document.html',
]) {
  assert.doesNotMatch(read('dist/' + file), /application\/ld\+json/i, 'Unexpected schema on excluded page: ' + file)
}
console.log('PASS: exactly one valid JSON-LD graph on all 9 indexable pages, approved organization and six services, canonical references, no schema on blog or error documents.')
