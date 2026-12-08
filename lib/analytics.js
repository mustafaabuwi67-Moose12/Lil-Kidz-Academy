/**
 * Google Analytics 4 — prepared, NOT active.
 * ---------------------------------------------------------------------------
 * Collection is OFF. Two independent switches must BOTH be on before the
 * Google tag can load:
 *   1. PRIVACY_REVIEW_APPROVED below (code) — set to true only after the privacy /
 *      COPPA review approves analytics on this site and the Privacy Policy is updated.
 *   2. NEXT_PUBLIC_GA_ENABLED=true (environment variable on the host).
 *
 * Even when enabled, the consent defaults in GoogleAnalyticsScripts deny all
 * storage (including analytics_storage), and Google Signals and ad
 * personalization are disabled. Granting analytics storage requires a separate,
 * reviewed consent decision — this codebase never grants it.
 *
 * Only three allow-listed events exist, with sanitized parameters:
 *   page_view      { page_path, page_location }
 *   social_click   { network }
 *   product_click  { product_id }
 * Never send names, emails, user IDs, free text or query strings.
 * Nothing is sent from the Kids Games section (/games), even when enabled;
 * see isChildDirectedPath below. Gameplay is never tracked.
 */

export const GA_MEASUREMENT_ID = 'G-V3V4MQXWTZ'

/** Keep false until the privacy review is complete. */
const PRIVACY_REVIEW_APPROVED = false

export const ANALYTICS_ENABLED =
  PRIVACY_REVIEW_APPROVED && process.env.NEXT_PUBLIC_GA_ENABLED === 'true'

const ALLOWED_PARAMS = {
  page_view: ['page_path', 'page_location'],
  social_click: ['network'],
  product_click: ['product_id'],
}

const SITE_ORIGIN = 'https://littlekidzacademy.com'
const SAFE_TOKEN = /^[a-z0-9][a-z0-9_-]{0,63}$/
const SAFE_PATH = /^\/[a-z0-9/_-]{0,200}$/i

function toToken(value) {
  return String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
}

export function cleanPagePath(pathname) {
  if (typeof pathname !== 'string') return '/'
  const path = pathname.split(/[?#]/)[0] || '/'
  return SAFE_PATH.test(path) ? path : '/'
}

function sanitizeParams(eventName, params = {}) {
  const out = {}
  for (const key of ALLOWED_PARAMS[eventName] || []) {
    const raw = params[key]
    if (typeof raw !== 'string' && typeof raw !== 'number') continue
    if (key === 'page_path') {
      out.page_path = cleanPagePath(String(raw))
    } else if (key === 'page_location') {
      out.page_location = `${SITE_ORIGIN}${cleanPagePath(String(params.page_path))}`
    } else {
      const token = toToken(raw)
      if (SAFE_TOKEN.test(token)) out[key] = token
    }
  }
  return out
}

/**
 * The Kids Games section is designed for children. Nothing is ever sent from
 * those pages, even if analytics is enabled for the rest of the site.
 */
export function isChildDirectedPath(pathname) {
  return /^\/games(\/|$)/.test(pathname || '')
}

function trackEvent(eventName, params) {
  if (!ANALYTICS_ENABLED) return
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  if (isChildDirectedPath(window.location.pathname)) return
  if (!ALLOWED_PARAMS[eventName]) return
  window.gtag('event', eventName, sanitizeParams(eventName, params))
}

export function trackPageView(pathname) {
  const page_path = cleanPagePath(pathname)
  trackEvent('page_view', { page_path, page_location: page_path })
}

export function trackSocialClick(network) {
  trackEvent('social_click', { network })
}

export function trackProductClick(productId) {
  trackEvent('product_click', { product_id: productId })
}
