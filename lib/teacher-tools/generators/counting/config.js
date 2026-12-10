/** Counting & Numbers: options, defaults, age presets. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { answerKeyOption, clampInt, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { ACTIVITIES, NUMBERS, RANGES } from './content'

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { range: '1-5', perPage: 'fewer' } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { range: '1-10', perPage: 'fewer' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { range: '1-20', perPage: 'more' } },
  'age-6-7': { label: 'Ages 6–7', note: '1st grade', set: { range: '11-20', perPage: 'more' } },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  activity: 'number-practice',
  numbers: ['1'],
  range: '1-10',
  perPage: 'fewer',
  pages: 1,
  handwriting: DEFAULT_STYLE,
}

const isPractice = (v) => v.activity === 'number-practice'

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks suitable numbers and layout. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'numbers', label: 'Numbers', type: 'letters', choices: NUMBERS, itemLabel: 'Number', unit: 'number', allLabel: 'All 0–20', onePagePer: true, help: 'One page per number.', showIf: isPractice },
  { id: 'range', label: 'Numbers to count', type: 'choice', style: 'select', choices: Object.entries(RANGES).map(([value, r]) => ({ value, label: r.label })), showIf: (v) => !isPractice(v) },
  { id: 'perPage', label: 'Questions per page', type: 'choice', style: 'segmented', choices: [{ value: 'fewer', label: 'Fewer, bigger' }, { value: 'more', label: 'More practice' }], showIf: (v) => !isPractice(v) },
  { id: 'pages', label: 'Worksheets', type: 'choice', style: 'segmented', choices: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })), showIf: (v) => !isPractice(v) },
  { ...seedOption, help: 'Shuffles the pictures and numbers for a new version of the same worksheet.' },
  { ...themeOption, help: 'Changes the decorations and the pictures to count.' },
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
    perPage: pick(o.perPage, ['fewer', 'more'], DEFAULTS.perPage),
    pages: clampInt(o.pages, 1, 4, 1),
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}) })
}

export const PRESETS = [
  { id: 'numbers-1-10', title: 'Pre-K: numbers 1 to 10', description: 'A practice page for each number: trace, count and color.', options: { age: 'age-4-5', activity: 'number-practice', numbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] } },
  { id: 'count-to-10', title: 'Count and circle to 10', description: 'Count the themed pictures and circle the number, with an answer key.', options: { age: 'age-4-5', activity: 'count-circle', range: '1-10', perPage: 'fewer' } },
  { id: 'ten-frames-20', title: 'Kindergarten: ten frames to 20', description: 'Count dots in ten frames and write the number.', options: { age: 'age-5-6', activity: 'ten-frames', range: '1-20', perPage: 'more' } },
]
