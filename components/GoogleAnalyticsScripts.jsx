'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { ANALYTICS_ENABLED, GA_MEASUREMENT_ID, isChildDirectedPath } from '@/lib/analytics'

/**
 * Renders nothing while analytics is disabled (the current state).
 *
 * If enabled after the privacy review:
 * - All consent types default to "denied", including analytics_storage.
 *   This file never grants storage; that needs a separate, reviewed consent flow.
 * - Google Signals and ad personalization are disabled.
 * - Automatic page views are off; AnalyticsProvider sends sanitized page_view events.
 * - The Google tag is never loaded when a visit starts in the Kids Games section
 *   (/games), and lib/analytics.js blocks every event on those pages.
 */
export default function GoogleAnalyticsScripts() {
  const pathname = usePathname()
  if (!ANALYTICS_ENABLED || isChildDirectedPath(pathname)) return null

  // The init script queues consent defaults and config in dataLayer first;
  // gtag.js processes that queue in order once it loads.
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'denied'
});
gtag('set', {
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  ads_data_redaction: true,
  url_passthrough: false
});
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', {
  send_page_view: false,
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});
        `}
      </Script>
      <Script
        id="ga4-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
    </>
  )
}
