// Drop-in reference snippet for Next.js App Router: app/sitemap.ts
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = 'https://xdagee.github.io';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/about`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/projects`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/projects/rawsrc-commodities-marketplace`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/projects/payall-payment-app`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/projects/wenotek-training-platform`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/projects/aiti-kace-rd`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/design-lab`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/insights`, lastModified: '2026-12-26' },
    { url: `${SITE_URL}/insights/architecture-of-dual-personality`, lastModified: '2026-02-06' },
    { url: `${SITE_URL}/contact`, lastModified: '2026-12-26' },
  ];
}
