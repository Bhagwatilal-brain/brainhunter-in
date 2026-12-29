import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { injectStructuredData } from './seo.mjs'
import { SEO_ROUTES, SEO_INDEXABLE_ROUTES } from '../src/data/seoRoutes.js'
import { PLAY_STORE_URL, APP_STORE_URL } from '../src/config/appLinks.js'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const SSR_OUT = path.join(ROOT, 'dist-ssr')

// 1) Build standard client bundle into dist/
await build({
  root: ROOT,
  build: { outDir: 'dist', emptyOutDir: true },
})

// 2) Build SSR entry bundle into dist-ssr/
await build({
  root: ROOT,
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
})

try {
  const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8')
  const serverEntry = await import(pathToFileURL(path.join(SSR_OUT, 'entry-server.js')).href)

  const escHtml = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')

  for (const r of SEO_ROUTES) {
    const appHtml = serverEntry.render(r.route)
    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(r.title)}</title>`)
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escHtml(r.description)}"/>`
    )
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escHtml(r.canonical)}"/>`
    )
    if (r.robots) {
      html = html.replace('</head>', `<meta name="robots" content="${escHtml(r.robots)}"/></head>`)
    }
    if (r.route === '/download-app') {
      const earlyRedirectScript = `<script>(function(){try{var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(nav&&nav.type==='back_forward')return;var ua=navigator.userAgent||'';var p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';var t=Number(navigator.maxTouchPoints||0);var isAndroid=/^android$/i.test(p)||/android/i.test(ua);var isIos=/^ios$/i.test(p)||/iphone|ipad|ipod/i.test(ua);var isWin=/^windows$/i.test(p)||/windows|win32|win64|wow64/i.test(ua);var isMac=/^macos$/i.test(p)||/^macintel$/i.test(p)||/macintosh|mac os x/i.test(ua);var isIpadOs=!isWin&&isMac&&(t>1||(t>0&&('ontouchend' in document||'ontouchstart' in navigator)));var target=isAndroid?${JSON.stringify(PLAY_STORE_URL)}:(isIos||isIpadOs)?${JSON.stringify(APP_STORE_URL)}:'';if(target){document.documentElement.setAttribute('data-bh-redirect',isAndroid?'android':'ios');window.__bhDlPreRedirect=window.setTimeout(function(){window.location.replace(target);},200);}}catch(e){}})();</script>`
      html = html.replace('</head>', `${earlyRedirectScript}</head>`)
    }
    fs.writeFileSync(path.join(DIST, r.file), html, 'utf-8')
    console.log(`Prerendered ${r.route} -> dist/${r.file} (${appHtml.length} chars)`)
  }

  // Keep the deployed sitemap in sync with the route metadata.
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...SEO_INDEXABLE_ROUTES.flatMap((r) => ['  <url>', `    <loc>${escHtml(r.canonical)}</loc>`, '  </url>']),
    '</urlset>',
    '',
  ].join('\n')
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf-8')

  // Prerender 404.html (excluded from SEO_ROUTES / sitemap.xml, tagged noindex)
  const nfAppHtml = serverEntry.render('/404')
  let nfHtml = template.replace('<div id="root"></div>', `<div id="root">${nfAppHtml}</div>`)
  nfHtml = nfHtml.replace(/<title>[\s\S]*?<\/title>/i, '<title>404 - Page Not Found | Brainhunter</title>')
  nfHtml = nfHtml.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    '<meta name="description" content="The page you are looking for could not be found on Brainhunter."/>'
  )
  nfHtml = nfHtml.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    '<meta name="robots" content="noindex, nofollow"/><link rel="canonical" href="https://brainhunter.in/404"/>'
  )
  fs.writeFileSync(path.join(DIST, '404.html'), nfHtml, 'utf-8')
  // LiteSpeed cannot use /404.html as its own error-handler target without
  // risking recursion for direct requests to that URL. Keep a separate,
  // byte-identical internal document, protected by public/.htaccess.
  fs.copyFileSync(path.join(DIST, '404.html'), path.join(DIST, '__bh-error-document.html'))
  console.log(`Prerendered /404 -> dist/404.html and dist/__bh-error-document.html (${nfAppHtml.length} chars)`)

  // Add JSON-LD to the finished, canonical indexable HTML before deployment.
  injectStructuredData(DIST)
} finally {
  fs.rmSync(SSR_OUT, { recursive: true, force: true })
}
