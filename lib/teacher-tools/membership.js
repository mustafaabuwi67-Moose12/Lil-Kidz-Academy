/**
 * MEMBERSHIP CLASSIFICATIONS (metadata only)
 * ---------------------------------------------------------------------------
 * Every Teacher Tool, and every feature inside one, is classified as Free,
 * Teacher Pro or School Pro, so a future subscription can switch features on
 * without redesigning the tools. PAID ACCESS IS NOT ACTIVE: there are no
 * accounts or payments, nothing is locked, and anything classified Teacher Pro
 * or School Pro is not shown or offered on the website yet.
 *
 * Plan (owner decision 2026-12-19): basic resources stay free for families,
 * teachers and search; advanced customization, exclusive themes and bulk
 * generation are reserved for Teacher Pro and School Pro.
 *
 *   tool.membership = {
 *     free:        what everyone gets (live)
 *     teacherPro:  planned features (not live)
 *     schoolPro:   planned features (not live)
 *   }
 *   option choices may carry `tier: 'teacher-pro' | 'school-pro'`; visibleChoices()
 *   keeps only the tiers that are live (today: free only).
 */
export const TIERS = [
  { id: 'free', label: 'Free', live: true },
  { id: 'teacher-pro', label: 'Teacher Pro', live: false },
  { id: 'school-pro', label: 'School Pro', live: false },
]

/** Switched on only when sign-in, payments and private file storage exist (owner approval needed). */
export const PAID_ACCESS_ENABLED = false

export const tierOf = (item) => item?.tier || 'free'
export const isLiveTier = (tier) => tier === 'free' || (PAID_ACCESS_ENABLED && TIERS.some((t) => t.id === tier && t.live))

/** Choices a visitor may use today. */
export const visibleChoices = (choices) => choices.filter((c) => isLiveTier(tierOf(c)))

/** Features planned for every tool's paid tiers (shared wording; tools may add their own). */
export const COMMON_PLANS = {
  teacherPro: ['Advanced customization (your own word lists, numbers and layouts)', 'Exclusive themes', 'Bulk generation: many different versions at once'],
  schoolPro: ['Everything in Teacher Pro for every teacher in a school', 'Class sets and shared school templates', 'Bulk generation for whole grade levels'],
}
