'use client';
import { Analytics } from '@vercel/analytics/next';

/** Cookie-free visit counts (Vercel Web Analytics). Admin pages are not counted. */
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => (new URL(event.url).pathname.startsWith('/admin') ? null : event)}
    />
  );
}
