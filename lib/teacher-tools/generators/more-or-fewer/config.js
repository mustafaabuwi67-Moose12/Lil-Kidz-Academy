/** More or Fewer: options, defaults, age presets. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { answerKeyOption, clampInt, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { ACTIVITIES, GROUP_RANGES, NUMBER_LEVELS, NUMBER_RANGES } from './content'

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { activity: 'circle-more', groupRange: '1-5' } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { groupRange: '1-10' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { groupRange: '1-10', numberRange: '0-10' } },
  'age-6-7': { label: 'Ages 6–7', note: '1st grade', set: { numberRange: '1-20' } },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  activity: 'circle-more',
  groupRange: '1-10',
  numberRange: '0-10',
  numberLevel: 'mixed',
  pages: 1,
  handwriting: DEFAULT_STYLE,
}

const groups = (v) => ACTIVITIES[v.activity]?.groups

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks suitable numbers. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'groupRange', label: 'Pictures in a group', type: 'choice', style: 'segmented', choices: Object.entries(GROUP_RANGES).map(([value, r]) => ({ value, label: r.label })), showIf: groups, help: 'With 1 to 5, groups always differ by at least 2.' },
  { id: 'numberRange', label: 'Numbers', type: 'choice', style: 'segmented', choices: Object.entries(NUMBER_RANGES).map(([value, r]) => ({ value, label: r.label })), showIf: (v) => !groups(v) },
  { id: 'numberLevel', label: 'Level', type: 'choice', style: 'segmented', choices: Object.entries(NUMBER_LEVELS).map(([value, l]) => ({ value, label: l.label, note: l.note })), showIf: (v) => !groups(v) && v.numberRange === '1-20', help: 'Challenge compares mostly two-digit numbers, some of them close together.' },
  { id: 'pages', label: 'Worksheets', type: 'choice', style: 'segmented', choices: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })) },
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
  const challenge = o.numberLevel === 'challenge' && o.numberRange === '1-20' && !ACTIVITIES[o.activity]?.groups
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    activity: pick(o.activity, Object.keys(ACTIVITIES), DEFAULTS.activity),
    groupRange: pick(o.groupRange, Object.keys(GROUP_RANGES), DEFAULTS.groupRange),
    numberRange: pick(o.numberRange, Object.keys(NUMBER_RANGES), DEFAULTS.numberRange),
    numberLevel: challenge ? 'challenge' : 'mixed',
    pages: clampInt(o.pages, 1, 4, 1),
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}) })
}

export const PRESETS = [
  { id: 'more-to-5', title: 'Preschool: which has more?', description: 'Two groups of up to 5 pictures that differ by at least 2. Circle the group with more.', options: { age: 'age-3-4', activity: 'circle-more', groupRange: '1-5' } },
  { id: 'fewer-to-10', title: 'Pre-K: which has fewer?', description: 'Count two groups of up to 10 pictures and circle the group with fewer.', options: { age: 'age-4-5', activity: 'circle-fewer', groupRange: '1-10' } },
  { id: 'compare-to-20', title: 'First grade: compare numbers to 20', description: 'Circle the number that is more, from 1 to 20.', options: { age: 'age-6-7', activity: 'number-more', numberRange: '1-20' } },
]
