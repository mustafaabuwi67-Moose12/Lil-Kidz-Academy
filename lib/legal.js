/**
 * Legal page settings.
 *
 * effectiveDate: set this to the actual publication date ('YYYY-MM-DD') when the
 * website is approved and published, e.g. '2027-01-15'. While it is null, the
 * Privacy Policy and Terms of Use show no date line (there is no placeholder on
 * the public site) and the build prints a reminder.
 *
 * Internal review notes for the legal pages live in docs/legal-review-notes.md
 * and are never shown on the website.
 */
export const legal = {
  effectiveDate: '2026-12-08',
  // The Privacy Policy was updated for Teacher Tools; the Terms of Use keep effectiveDate.
  privacyEffectiveDate: '2026-12-10',
}

if (!legal.effectiveDate) {
  console.warn('[legal] Effective date not set: add it in lib/legal.js before publishing.')
}

export function formatLegalDate(isoDate) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
