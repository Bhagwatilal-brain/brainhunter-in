import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { SEO_ROUTES } from '../src/data/seoRoutes.js'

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
    fs.writeFileSync(path.join(DIST, r.file), html, 'utf-8')
    console.log(`Prerendered ${r.route} -> dist/${r.file} (${appHtml.length} chars)`)
  }
} finally {
  fs.rmSync(SSR_OUT, { recursive: true, force: true })
}
