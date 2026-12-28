# Review-only SEO / blog retirement candidate — 28 December 2026

Base: `922f2c34619a2caad845f33f714a4426882d0527` (`main` of `Bhagwatilal-brain/brainhunter-in`). No remote changes or deployments are part of this candidate.

## Scope

- Keep `/blog` accessible with a branded temporary empty state and HTTP 200. Tag it `noindex, follow` in both prerendered HTML and client navigation, and omit it from the sitemap until new articles are ready.
- Preserve `src/data/content.js` exactly. `docs/archive/blog-posts-2026-12-28.json` duplicates the 12 existing title/category/text entries and records their verified legacy URLs. It contains only the content present in the React repository, not complete original WordPress articles. Obtain an original CMS export if full historical articles are needed.
- Serve true HTTP 404 for unknown URLs, retired blog/category/author URLs, missing assets, and direct error-page requests. Reuse `404.html` internally. No external redirect to `/404` and no catch-all rewrite to `index.html`.
- Preserve all 8 current public routes and the existing app download script and store targets; only the blog listing changes. Route matching uses canonical lowercase names.
- Combine canonical host, scheme, slash and known HTML/legacy aliases into one 301 when possible. The user-shared live Hostinger rules were compared and their domain guards, ordering, contact-us aliases, and cache headers were retained. Original query strings are retained. Preview hosts are not forced onto the production domain. The Hostinger Force HTTPS setting must not introduce independent redirect chains.
- Update the source and build-generated sitemap; clean the canonical references in llms.txt. Leave robots.txt, dependency manifests, existing pages, shared UI, policy content and external links otherwise unchanged. The policy pages still need approved copy; currently nonexistent legacy policy URLs will be genuine 404s rather than soft 404s.

## Before any commit or deployment

1. The user supplied the current live `public_html/.htaccess` on 28 December 2026. It matches the audited one-hop 302 behavior and has been reconciled with this candidate. Retain the separate rollback snapshot of the pasted file. Immediately before an authorized deployment, verify that the actual Hostinger file still matches that snapshot and download a fresh backup of the real file; merge any later changes, do not overwrite them blindly.
2. Confirm SSL stays enabled and the separate hPanel Force HTTPS redirect remains configured consistently with the intended one-hop canonical policy. Review any proxy/CDN TLS handling; the candidate assumes Apache/LiteSpeed sees `%{HTTPS}` correctly. Do not trust an arbitrary client-provided forwarded header.
3. Review patch against the exact base revision (or reconcile later changes). Validate on a non-deploying local branch/staging document root with the Hostinger LiteSpeed configuration. The local regression ran under Apache 2.4; matching LiteSpeed behavior must be confirmed separately.
4. Run `npm ci`, `npm run build`, `node scripts/verify-seo.mjs`. Use clean build artifacts and verify `.htaccess` is at the actual document root. Check for obsolete on-server files rather than deleting anything without approval. Do not use `vite preview` as proof of Apache HTTP status behavior.
5. In staging test canonical routes, all archive paths (with/without slash), `/blog/unknown`, `/404`, `/404.html`, missing assets, `http://www.../about/`, `/contact-us/`, explicit `.html` URLs, UTM links, direct refresh, navigation, and QR/mobile store redirects. Check first and final response, title, canonical and robots meta. All canonical active pages should return 200, retired paths 404, and no multi-hop redirects or 500. Test GET and HEAD. Use `curl.exe -sS -I` and `curl.exe -sS -I -L` against the staging domain/host override.
6. Obtain separate explicit approval before committing or pushing; the deployment may be triggered by a push. After approval and deployment, rerun production checks, clear relevant Hostinger caches, submit the sitemap, and request Google Search Console validation. Use server error logs if LiteSpeed returns a 500. Keep a rollback copy of the previously working deployment and live .htaccess. Do not commit/push/deploy merely by applying this patch.

## Publishing new blogs later

Keep the archive unpublished. Add approved article data/detail routes with stable unique slugs, actual article links, canonical and SEO metadata, and prerendered output. Update the explicit HTTP route rules in `public/.htaccess` for those new routes and test them. Remove the temporary `/blog` robots directive when substantial content is published; the build regenerates indexable sitemap URLs automatically. Update `public/sitemap.xml`, `llms.txt`, and the temporary-state assertions in `scripts/verify-seo.mjs` at that time. Only redirect an old article when the replacement is equivalent.
