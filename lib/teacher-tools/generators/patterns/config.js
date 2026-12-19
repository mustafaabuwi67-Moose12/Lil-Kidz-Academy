/** Patterns: options, defaults, age presets. */
import { answerKeyOption, clampInt, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { ACTIVITIES, ITEMS, LEVELS } from './content'

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { level: 'ab', activity: 'what-next' } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { level: 'three' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { level: 'all' } },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  activity: 'what-next',
  level: 'three',
  items: 'shapes',
  pages: 1,
}

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks suitable patterns. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'level', label: 'Patterns', type: 'choice', style: 'stack', choices: Object.entries(LEVELS).map(([value, l]) => ({ value, label: l.label })) },
  { id: 'items', label: 'Patterns made of', type: 'choice', style: 'segmented', choices: Object.entries(ITEMS).map(([value, i]) => ({ value, label: i.label })) },
  { id: 'pages', label: 'Worksheets', type: 'choice', style: 'segmented', choices: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })) },
  { ...seedOption, button: 'Mix up the patterns', help: 'Shuffles the patterns and answers for a new version of the same worksheet.' },
  { ...themeOption, help: 'Changes the decorations and, with pictures, the pictures used.' },
  modeOption,
  paperOption,
  answerKeyOption,
  nameLineOption,
]

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    activity: pick(o.activity, Object.keys(ACTIVITIES), DEFAULTS.activity),
    level: pick(o.level, Object.keys(LEVELS), DEFAULTS.level),
    items: pick(o.items, Object.keys(ITEMS), DEFAULTS.items),
    pages: clampInt(o.pages, 1, 4, 1),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}) })
}

export const PRESETS = [
  { id: 'ab-shapes', title: 'Preschool: AB patterns', description: 'Circle, square, circle, square... circle what comes next.', options: { age: 'age-3-4', activity: 'what-next', level: 'ab', items: 'shapes' } },
  { id: 'pictures-next', title: 'Pre-K: picture patterns', description: 'AB, AAB and ABB patterns with themed pictures.', options: { age: 'age-4-5', activity: 'what-next', level: 'three', items: 'pictures' } },
  { id: 'name-pattern', title: 'Kindergarten: name the pattern', description: 'Is it AB, AAB, ABB, ABC or AABB? Circle the pattern name.', options: { age: 'age-5-6', activity: 'name-pattern', level: 'all', items: 'shapes' } },
]
