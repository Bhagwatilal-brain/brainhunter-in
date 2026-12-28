# Legacy URL cleanup — 28 December 2026

Follow-up to the deployed blog retirement. These changes are prepared on the dev branch and must pass staging before any production merge. The approved list is in `seo-legacy-urls-2026-12-28.json`: 28 distinct URLs, all previously returned genuine 404 on the canonical production host.

- **8 permanent 301 redirects:** obsolete aliases of current pages and three service URLs with relevant replacement content on /services. On production, the rules point directly to the final HTTPS non-www URL. On other hosts, they point to a path on the request host. Query strings are retained.
- **17 direct HTTP 410 Gone responses:** retired articles, one category and two retired job paths. They are not redirects. The rules match only the exact paths, with optional trailing slashes; the server provides its ordinary 410 response.
- **3 genuine HTTP 404 responses:** encoded literal asterisk URLs. No wildcard rules are introduced. Missing URLs remain governed by the existing 404 handler.

All other server rules, the archived blog data, sitemap and UI are unchanged. The new block precedes the canonical host/scheme rules, so where requests reach these rules directly a 410 is immediate and redirects do not create a second hop. Hosting/CDN redirects are separate and need real HTTP testing.

## Stage and verify before merging

1. Pull dev, run `npm ci`, `npm run build`, and `node scripts/verify-seo.mjs`. The verification checks the exact rule block against the approved manifest, active-route collisions, existing prerendered SEO safeguards and build output.
2. Back up the staging site's current document-root .htaccess. Update only staging with the new build (or its .htaccess file if the current staging build matches the preceding release). Preserve the staging-only global `X-Robots-Tag: noindex, nofollow` header. Never put that global header in production source. Verify that the previously deployed internal 404 document is still present.
3. Run `node scripts/verify-legacy-http.mjs https://devoted-lightgreen-finch-81.hostingersite.com` locally from the repository. It sends GET and HEAD tests without following redirects, checks code/Location, verifies staging noindex, and includes active pages, both public 404 paths, protected internal error document, missing assets and near misses. Check that each intended destination returns 200. A staging redirect must not leave the staging origin.
4. Review the results with the SEO manager. A successful Vite build or local static verification does not prove LiteSpeed's HTTP behavior. If the preview proxy alters a status or a redirect, investigate before merging.
5. Only after separate approval, back up the production server configuration, merge and deploy using the normal production workflow. Run the same HTTP suite on `https://brainhunter.in`, separately verify the HTTP/www variants (including query strings) have at most one 301 where appropriate, and confirm the production noindex header is not global. No new sitemap URLs are introduced. Let Google recrawl the retired URLs; removal is not instant.

The approved 410 list supersedes the prior generic 404 handling only for those exact 17 paths. Other removed articles continue to return 404. New blog URLs will require their own published content and deliberate route rules.
