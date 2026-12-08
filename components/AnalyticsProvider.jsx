'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import {
  ANALYTICS_ENABLED,
  trackPageView,
  trackProductClick,
  trackSocialClick,
} from '@/lib/analytics'

/**
 * Sends allow-listed GA4 events when (and only when) analytics is enabled.
 * Links opt in with data attributes:
 *   data-analytics="social"  data-analytics-id="youtube"
 *   data-analytics="product" data-analytics-id="abc-coloring-book"
 */
function handleClick(event) {
  const target = event.target instanceof Element ? event.target.closest('[data-analytics]') : null
  if (!target) return
  const id = target.getAttribute('data-analytics-id')
  const type = target.getAttribute('data-analytics')
  if (type === 'social' && id) trackSocialClick(id)
  if (type === 'product' && id) trackProductClick(id)
}

export default function AnalyticsProvider() {
  const pathname = usePathname()
  const lastPath = useRef('')

  useEffect(() => {
    if (!ANALYTICS_ENABLED) return undefined
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  useEffect(() => {
    if (!ANALYTICS_ENABLED || !pathname || lastPath.current === pathname) return
    lastPath.current = pathname
    trackPageView(pathname)
  }, [pathname])

  return null
}
