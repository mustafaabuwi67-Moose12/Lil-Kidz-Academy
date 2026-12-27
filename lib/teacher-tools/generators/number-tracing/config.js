/** Number Tracing & Number Lines: options, defaults, age presets. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { answerKeyOption, clampInt, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { ACTIVITIES, NUMBERS, RANGES } from './content'

const upTo = (a, b) => NUMBERS.slice(a, b + 1)

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { activity: 'trace-numbers', numbers: upTo(1, 5), range: '0-10' } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { numbers: upTo(0, 10), range: '0-10' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { numbers: upTo(11, 20), range: '0-20' } },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  activity: 'trace-numbers',
  numbers: upTo(0, 10),
  range: '0-10',
  pages: 1,
  handwriting: DEFAULT_STYLE,
}

const isTrace = (v) => v.activity === 'trace-numbers'

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks suitable numbers. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'numbers', label: 'Numbers to trace', type: 'letters', choices: NUMBERS, itemLabel: 'Number', unit: 'number', allLabel: 'All 0–20', help: 'One row per number, six rows per page.', showIf: isTrace },
  { id: 'range', label: 'Numbers', type: 'choice', style: 'segmented', choices: Object.entries(RANGES).map(([value, r]) => ({ value, label: r.label })), showIf: (v) => !isTrace(v) },
  { id: 'pages', label: 'Worksheets', type: 'choice', style: 'segmented', choices: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })), showIf: (v) => !isTrace(v) },
  { ...seedOption, button: 'Mix up the numbers', help: 'Shuffles the numbers for a new version of the same worksheet.' },
  { ...themeOption, help: 'Changes the decorations.' },
  modeOption,
  paperOption,
  answerKeyOption,
  nameLineOption,
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  const numbers = Array.isArray(o.numbers) ? NUMBERS.filter((n) => o.numbers.map(String).includes(n)) : []
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    activity: pick(o.activity, Object.keys(ACTIVITIES), DEFAULTS.activity),
    numbers: numbers.length ? numbers : DEFAULTS.numbers,
    range: pick(o.range, Object.keys(RANGES), DEFAULTS.range),
    pages: clampInt(o.pages, 1, 4, 1),
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}) })
}

export const PRESETS = [
  { id: 'trace-1-5', title: 'Preschool: trace 1 to 5', description: 'A row for each number with stroke order, then trace and write.', options: { age: 'age-3-4', activity: 'trace-numbers', numbers: upTo(1, 5) } },
  { id: 'before-after-10', title: 'Pre-K: before and after to 10', description: 'Write the numbers that come just before and just after.', options: { age: 'age-4-5', activity: 'before-after', range: '0-10' } },
  { id: 'number-lines-20', title: 'Kindergarten: number lines to 20', description: 'Fill in the missing numbers on lines of eleven numbers, such as 7 to 17.', options: { age: 'age-5-6', activity: 'number-line', range: '0-20' } },
]
