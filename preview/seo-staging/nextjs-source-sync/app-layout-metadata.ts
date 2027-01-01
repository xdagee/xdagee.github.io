// Drop-in reference snippet for Next.js App Router: app/layout.tsx
import type { Metadata } from 'next';

const SITE_URL = 'https://xdagee.github.io';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Prince Boateng Asare | Creative Directing Reformer',
    template: '%s | Prince Boateng Asare',
  },
  description:
    'Portfolio of Prince Boateng Asare — AI Technical Fellow, CEO of STEMAIDE Africa, and 3x founder organizing chaos into logical systems.',
  authors: [{ name: 'Prince Boateng Asare', url: SITE_URL }],
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Prince Boateng Asare',
    title: 'Prince Boateng Asare | Creative Directing Reformer',
    description:
      'Portfolio of Prince Boateng Asare — AI Technical Fellow, CEO of STEMAIDE Africa, and 3x founder organizing chaos into logical systems.',
    images: [
      {
        url: '/images/og/home.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Prince Boateng Asare — Creative Directing Reformer, 7+ years ICT and UX, 500+ youth trained, AAA+ accessibility craft',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@iamprinceba',
    creator: '@iamprinceba',
    title: 'Prince Boateng Asare | Creative Directing Reformer',
    description:
      'Portfolio of Prince Boateng Asare — AI Technical Fellow, CEO of STEMAIDE Africa, and 3x founder organizing chaos into logical systems.',
    images: [
      {
        url: '/images/og/home.png',
        alt: 'Prince Boateng Asare — Creative Directing Reformer, 7+ years ICT and UX, 500+ youth trained, AAA+ accessibility craft',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '256x256', type: 'image/x-icon' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

// Homepage JSON-LD @graph (inject in app/page.tsx <script type="application/ld+json">)
export const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Prince Boateng Asare',
      url: `${SITE_URL}/`,
      email: 'mailto:maprincegee@gmail.com',
      image: `${SITE_URL}/images/og/home.png`,
      jobTitle: 'AI Technical Fellow & UI/UX Specialist',
      worksFor: { '@type': 'Organization', name: 'STEMAIDE Africa' },
      sameAs: [
        'https://github.com/xdagee',
        'https://www.linkedin.com/in/prince-boateng-asare',
        'https://x.com/iamprinceba',
        'https://www.instagram.com/iamprinceba',
        'https://www.facebook.com/iamprinceba',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Prince Boateng Asare',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
};
