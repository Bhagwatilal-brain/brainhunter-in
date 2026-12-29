// Build-time JSON-LD generator. Run only against a local prerender output directory.
// Normally invoked automatically by scripts/prerender.mjs.
// Manual repeat check: node scripts/seo.mjs dist
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { SEO_INDEXABLE_ROUTES } from '../src/data/seoRoutes.js'

const BASE = 'https://brainhunter.in'
const ORG = BASE + '/#organization'
const WEBSITE = BASE + '/#website'
const LOGO_PATH = '/assets/brainhunter-logo.png'
const PAGE_NAMES = {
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
const SERVICE_NAMES = [
  'Permanent Recruitment',
  'Contract Staffing',
  'Payroll Outsourcing',
  'Compliance Outsourcing',
  'Corporate Training',
  'Back-office Support',
]

function createGraph(route) {
  const url = route.canonical
  const graph = []
  // Keep one stable organization and website identity on the homepage.
  if (route.route === '/') {
    graph.push(
      {
        '@type': 'EmploymentAgency',
        '@id': ORG,
        name: 'Brainhunter',
        url,
        logo: BASE + LOGO_PATH,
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
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE,
        name: 'Brainhunter',
        url,
        publisher: { '@id': ORG },
      }
    )
  }

  const page = {
    '@type': route.route === '/contact' ? 'ContactPage'
      : route.route === '/about' ? 'AboutPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: PAGE_NAMES[route.route] || route.title,
    isPartOf: { '@id': WEBSITE },
  }

  if (route.route === '/services') {
    page.mainEntity = SERVICE_NAMES.map((name) => ({
      '@type': 'Service',
      name,
      provider: { '@id': ORG },
    }))
  }

  graph.push(page)
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function injectStructuredData(outputDirectory) {
  if (!outputDirectory) throw new Error('Supply the local prerender output directory')
  const root = path.resolve(outputDirectory)
  if (!fs.statSync(path.join(root, LOGO_PATH.slice(1)), { throwIfNoEntry: false })?.isFile()) {
    throw new Error('Missing built schema logo: ' + LOGO_PATH)
  }

  // Preflight every page before writing any. Only the generated, indexable routes
  // are eligible; the temporary noindex blog and error documents stay untouched.
  const queue = SEO_INDEXABLE_ROUTES.map((route) => {
    if (route.canonical !== BASE + route.route) {
      throw new Error('Unexpected canonical origin or route: ' + route.canonical)
    }
    const file = path.join(root, route.file)
    const original = fs.readFileSync(file, 'utf8')
    const managed = /<script id="bh-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>\r?\n?/gi
    const html = original.replace(managed, '')
    // Never remove an unrelated schema script or silently add duplicate graphs.
    if (/\bid\s*=\s*["']bh-jsonld["']/i.test(html) ||
        /<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["']/i.test(html)) {
      throw new Error('Unexpected existing structured data in ' + file)
    }

    const heads = [...html.matchAll(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/gi)]
    const tags = [...html.matchAll(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi)]
    if (heads.length !== 1 || tags.length !== 1 ||
        !heads[0][0].includes(tags[0][0]) ||
        !tags[0][0].includes('href="' + route.canonical + '"') ||
        /<meta\b[^>]*\bname=["']robots["'][^>]*\bnoindex\b/i.test(heads[0][0])) {
      throw new Error('Check canonical, head or indexability in ' + file)
    }

    // Escape HTML-sensitive characters so JSON values cannot close the script tag.
    const json = JSON.stringify(createGraph(route))
      .replaceAll('<', '\\u003c')
      .replaceAll('>', '\\u003e')
      .replaceAll('&', '\\u0026')
    const script = '<script id="bh-jsonld" type="application/ld+json">' + json + '</script>\n'
    return [file, html.replace(/<\/head>/i, (tag) => script + tag)]
  })

  for (const [file, html] of queue) fs.writeFileSync(file, html, 'utf8')
  console.log('Structured data generated for ' + queue.length + ' indexable pages.')
  return queue.length
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  injectStructuredData(process.argv[2])
}
