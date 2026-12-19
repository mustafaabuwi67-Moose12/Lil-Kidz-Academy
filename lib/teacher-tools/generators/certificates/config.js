/**
 * Certificates & Reward Charts: options, defaults and presets.
 *
 * PRIVACY: a child's name is optional. It is typed into the page and kept only
 * in the browser's memory while the page is open, like Name Tracing. It is never
 * put in the address bar, file names, PDF document details, page titles or
 * anything sent over the network. Left empty, the certificate has a line to write on.
 *
 * MEMBERSHIP: choices with a `tier` (custom award text, exclusive borders) are
 * planned for Teacher Pro. They are hidden, and normalize() refuses them while
 * paid access is off, so no address or setting can switch them on.
 */
import { COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, themeOption } from '@/lib/teacher-tools/common-options'
import { isLiveTier, tierOf } from '@/lib/teacher-tools/membership'
import { FONT_METRICS } from '@/lib/teacher-tools/render/font-metrics.generated'
import { AWARDS, BORDERS, DAY_SETS, GOALS, KINDS, MAX_NAME_LENGTH, MAX_WEEKLY_GOALS, SPACES, WRITE_IN } from './content'

const live = (table) => Object.keys(table).filter((id) => isLiveTier(tierOf(table[id])))
const choices = (table) => Object.entries(table).map(([value, t]) => ({ value, label: t.label, note: t.note, ...(t.tier ? { tier: t.tier } : {}) }))
const GOAL_LABELS = Object.values(GOALS).map((g) => g.label)

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  answerKey: false,
  kind: 'certificate',
  award: 'star-student',
  childName: '',
  perPage: 1,
  border: 'stars',
  signLines: true,
  goal: 'reading',
  spaces: 10,
  rewardBox: true,
  weeklyGoals: ['I listened carefully', 'I was kind', 'I tidied up'],
  days: 'school',
}

const isCert = (v) => v.kind === 'certificate'

export const OPTIONS = [
  { id: 'kind', label: 'Make a', type: 'choice', style: 'stack', choices: choices(KINDS) },
  { id: 'award', label: 'Award', type: 'choice', style: 'select', choices: choices(AWARDS), showIf: isCert },
  {
    id: 'childName',
    label: 'Name (optional)',
    type: 'names',
    placeholder: 'Leave empty for a line to write on',
    help: 'One first name. It stays on this device, is not saved and never appears in the file name.',
    showIf: isCert,
  },
  { id: 'perPage', label: 'Certificates on a page', type: 'choice', style: 'segmented', choices: [{ value: 1, label: '1 (tall)' }, { value: 2, label: '2 (wide, cut in half)' }], showIf: isCert },
  { id: 'border', label: 'Border', type: 'choice', style: 'segmented', choices: choices(BORDERS), showIf: isCert },
  { id: 'goal', label: 'Goal', type: 'choice', style: 'select', choices: [...choices(GOALS), { value: WRITE_IN, label: 'A line to write your own goal' }], showIf: (v) => v.kind === 'sticker-chart' },
  { id: 'spaces', label: 'Sticker spaces', type: 'choice', style: 'segmented', choices: SPACES.map((n) => ({ value: n, label: String(n) })), showIf: (v) => v.kind === 'sticker-chart' },
  {
    id: 'weeklyGoals',
    label: 'Goals',
    type: 'letters',
    wide: true,
    max: MAX_WEEKLY_GOALS,
    itemLabel: 'Goal',
    unit: 'goal',
    choices: GOAL_LABELS,
    showIf: (v) => v.kind === 'weekly-chart',
    help: `Pick up to ${MAX_WEEKLY_GOALS}. One extra row is left blank to write your own goal.`,
  },
  { id: 'days', label: 'Days', type: 'choice', style: 'segmented', choices: choices(DAY_SETS), showIf: (v) => v.kind === 'weekly-chart' },
  themeOption,
  modeOption,
  paperOption,
  { ...nameLineOption, label: 'Name and date lines on charts', showIf: (v) => !isCert(v) },
  { id: 'rewardBox', label: '"When I finish, I get…" box', type: 'toggle', showIf: (v) => !isCert(v) },
  { id: 'signLines', label: 'Signature and date lines', type: 'toggle', showIf: isCert },
]

/** Keep letters, spaces, hyphens, apostrophes and periods the title font can draw; one line only. */
export function cleanName(raw) {
  const first = String(raw || '').split(/\r?\n/).map((l) => l.trim()).find(Boolean) || ''
  const font = FONT_METRICS.Fredoka['600'].advance
  const kept = [...first.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’‘`]/g, "'")]
    .filter((ch) => /[\p{L} '.-]/u.test(ch) && font[ch] !== undefined)
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
  return kept.slice(0, MAX_NAME_LENGTH).trim()
}

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  const goals = Array.isArray(o.weeklyGoals) ? GOAL_LABELS.filter((g) => o.weeklyGoals.includes(g)).slice(0, MAX_WEEKLY_GOALS) : DEFAULTS.weeklyGoals
  return {
    ...normalizeCommon(o),
    answerKey: false,
    kind: pick(o.kind, Object.keys(KINDS), DEFAULTS.kind),
    award: pick(o.award, live(AWARDS), DEFAULTS.award),
    childName: String(o.childName ?? '').slice(0, 200),
    perPage: o.perPage === 2 || o.perPage === '2' ? 2 : 1,
    border: pick(o.border, live(BORDERS), DEFAULTS.border),
    signLines: o.signLines !== false,
    goal: pick(o.goal, [...Object.keys(GOALS), WRITE_IN], DEFAULTS.goal),
    spaces: SPACES.includes(Number(o.spaces)) ? Number(o.spaces) : DEFAULTS.spaces,
    rewardBox: o.rewardBox !== false,
    weeklyGoals: goals.length ? goals : DEFAULTS.weeklyGoals,
    days: pick(o.days, Object.keys(DAY_SETS), DEFAULTS.days),
  }
}

export const PRESETS = [
  { id: 'star-student', title: 'Star Student certificate', description: 'A bright award for any day. Type a name or leave a line to write it.', options: { kind: 'certificate', award: 'star-student', perPage: 1 } },
  { id: 'graduation', title: 'Kindergarten graduation', description: 'Two wide certificates on a page: print a class set and cut in half.', options: { kind: 'certificate', award: 'kindergarten-graduate', perPage: 2 } },
  { id: 'sticker-chart', title: 'Reading sticker chart', description: 'Ten spaces for stickers, with a reward to work toward.', options: { kind: 'sticker-chart', goal: 'reading', spaces: 10 } },
  { id: 'weekly-chart', title: 'Weekly behavior chart', description: 'Three classroom goals from Monday to Friday.', options: { kind: 'weekly-chart', days: 'school' } },
]
