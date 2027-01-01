// Drop-in reference snippet for Next.js App Router: app/not-found.tsx
// Prevents Next.js from emitting contradictory `noindex` + `index, follow` tags.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: "The requested page could not be found on Prince Boateng Asare's portfolio.",
  robots: { index: false, follow: false },
};
