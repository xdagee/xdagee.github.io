# Next.js Source Synchronization Guide

The original Next.js source repository is not present locally under `D:\Documents\GitHub\` or `D:\Documents\`. Because `xdagee.github.io` holds only the compiled static export, copy these changes into your Next.js source repo before the next `next build` so future exports preserve the promoted SEO fixes:

1. **Copy static assets** into `public/`:
   - `images/og/*.png` (all 6 tailored `1200×630` cards)
   - `apple-touch-icon.png`
   - `site.webmanifest`
   - `robots.txt` (from `preview/seo-staging/robots.txt`, containing `Disallow: /preview/`)
2. **Merge metadata snippets:**
   - `app/layout.tsx` ← `app-layout-metadata.ts` (removes deprecated `keywords`, adds `twitter.site`/`creator`, `og:image:type`/`alt`, `apple-touch-icon`, `manifest`).
   - `app/not-found.tsx` ← `app-not-found-metadata.ts` (ensures single `noindex, nofollow` robots tag).
   - `app/sitemap.ts` ← `app-sitemap.ts` (verified per-route `lastModified`, drops ignored `changeFrequency`/`priority`).
3. **Per-route metadata rules:**
   - Add `openGraph.url` matching `alternates.canonical` on every route.
   - `app/insights/[slug]/page.tsx`: set `openGraph.type = 'article'`, `publishedTime`, `authors`, `section`, and emit `TechArticle` JSON-LD.
   - `app/projects/identity-design-lab/page.tsx`: either remove the route from `generateStaticParams()` or set `robots: { index: false, follow: true }` with `canonical: '/design-lab'`.
   - `app/page.tsx`: keep space before `<br />` in `Prince Boateng <br />Asare` and render `homeJsonLd`.
4. **Optional visual polish:** When regenerating `images/og/*.png`, bump `.stat-lbl` / `.meta` font size by `+2–3px` for extra clarity inside `320px` WhatsApp/Slack thumbnails.
