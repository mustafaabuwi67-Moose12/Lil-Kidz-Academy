/** Shapes: options, defaults, age presets. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { answerKeyOption, clampInt, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { ACTIVITIES, SHAPE_SETS } from './content'

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { shapeSet: 'basic', activity: 'trace-shapes' } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { shapeSet: 'more' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { shapeSet: 'all' } },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  activity: 'trace-shapes',
  shapeSet: 'more',
  pages: 1,
  handwriting: DEFAULT_STYLE,
}

const usesPages = (v) => v.activity !== 'trace-shapes'

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks suitable shapes. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'shapeSet', label: 'Shapes', type: 'choice', style: 'stack', choices: Object.entries(SHAPE_SETS).map(([value, s]) => ({ value, label: s.label })), help: 'Counting sides and corners uses only shapes with straight sides.' },
  { id: 'pages', label: 'Worksheets', type: 'choice', style: 'segmented', choices: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })), showIf: usesPages },
  { ...seedOption, button: 'Mix up the shapes', help: 'Shuffles the shapes and answers for a new version of the same worksheet.' },
  { ...themeOption, help: 'Changes the decorations.' },
  modeOption,
  paperOption,
  answerKeyOption,
  nameLineOption,
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    activity: pick(o.activity, Object.keys(ACTIVITIES), DEFAULTS.activity),
    shapeSet: pick(o.shapeSet, Object.keys(SHAPE_SETS), DEFAULTS.shapeSet),
    pages: clampInt(o.pages, 1, 4, 1),
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}) })
}

export const PRESETS = [
  { id: 'trace-basic', title: 'Preschool: trace 4 basic shapes', description: 'Circle, square, triangle and rectangle: say the name and trace.', options: { age: 'age-3-4', activity: 'trace-shapes', shapeSet: 'basic' } },
  { id: 'find-color', title: 'Pre-K: find and color', description: 'Color every triangle (or circle, or star) and count them.', options: { age: 'age-4-5', activity: 'find-color', shapeSet: 'more', pages: 2 } },
  { id: 'sides-corners', title: 'Kindergarten: sides and corners', description: 'Count the sides and corners of triangles, squares, pentagons and hexagons.', options: { age: 'age-5-6', activity: 'sides-corners', shapeSet: 'all' } },
]
