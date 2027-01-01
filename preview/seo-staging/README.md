# Live-Site Technical SEO Staging Bundle

All root production files in `d:\Documents\GitHub\xdagee.github.io` remain **untouched** until you approve cutover.

## Contents
- `robots.txt` — adds `Disallow: /preview/` (defense-in-depth alongside `<meta name="robots" content="noindex, nofollow">` in `preview/index.html`).
- `sitemap.xml` — verified `<lastmod>` dates (drops ignored `<changefreq>` and `<priority>`). Note: `insights/architecture-of-dual-personality` uses its published date `2026-02-06`; remaining URLs reflect git commit `e19d12d` (`2026-12-26`).
- `site.webmanifest` — icon and theme-color manifest for promotion.
- `apply_live_seo.py` — **dry-run-by-default** migration script patching all 14 live HTML files:
  - Fixes conflicting `robots` directives on `404.html` and `_not-found.html` (`noindex, nofollow`).
  - Adds page-specific `og:url` matching each canonical.
  - Fixes `insights/architecture-of-dual-personality.html` to `og:type="article"` with `article:published_time`, `article:author`, `article:section`, and `TechArticle` JSON-LD.
  - Resolves duplicate `projects/identity-design-lab.html` via `noindex, follow` + meta-refresh to `/design-lab`.
  - Upgrades short titles & descriptions on `about.html`, `contact.html`, `rawsrc`, `payall`, and `dual-personality`.
  - Adds `og:image:type`, `og:image:alt`, `twitter:site`, `twitter:creator`, and tailored `images/og/*.png` cards (preserving `/images/og-image.png` as fallback).
  - Upgrades homepage `JSON-LD` to consolidated `@graph` (`Person` + `WebSite`) with full `sameAs` (`github`, `linkedin`, `x`, `instagram`, `facebook`).
  - Fixes `Prince Boateng<br/>Asare` spacing inside homepage `<h1>`.

## Dry-Run Review
```pwsh
python preview/seo-staging/apply_live_seo.py
```

## Promotion (only when ready)
```pwsh
python preview/seo-staging/apply_live_seo.py --apply
```

## Notes for Next.js Source Repo
Because the root repository is a compiled Next.js static export, mirror these changes in your Next.js source (`app/layout.tsx`, `app/not-found.tsx`, `app/insights/[slug]/page.tsx`, `app/projects/[slug]/page.tsx`, `public/robots.txt`, `app/sitemap.ts`) before the next build so future exports do not overwrite them.

## Post-Promotion Verification Checklist
1. Check `/404.html` has exactly one `robots` meta tag (`noindex, nofollow`).
2. Test URLs in LinkedIn Post Inspector, X Card Validator, Meta Sharing Debugger, and Google Rich Results Test.
3. Submit updated `https://xdagee.github.io/sitemap.xml` in Google Search Console.
4. Confirm `https://xdagee.github.io/preview/` returns `noindex, nofollow` (or delete `/preview/` after cutover).
