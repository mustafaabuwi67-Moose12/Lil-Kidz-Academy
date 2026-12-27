/** Phonics: options, defaults, age presets. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { answerKeyOption, clampInt, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { ACTIVITIES, ALPHABET } from './content'

export const AGE_PRESETS = {
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { activity: 'circle-beginning', perPage: 'fewer', letterCase: 'upper' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { activity: 'write-beginning', perPage: 'more', letterCase: 'lower' } },
  'age-6-7': { label: 'Ages 6–7', note: '1st grade', set: { activity: 'cvc-vowel', perPage: 'more', letterCase: 'lower' } },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  activity: 'circle-beginning',
  letters: ALPHABET,
  letterCase: 'lower',
  perPage: 'more',
  pages: 1,
  handwriting: DEFAULT_STYLE,
}

const usesLetters = (v) => v.activity !== 'cvc-vowel'
const usesCase = (v) => v.activity === 'circle-beginning' || v.activity === 'match-beginning' || v.activity === 'circle-ending'

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks a suitable activity and layout. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'letters', label: 'Letters to practice', type: 'letters', choices: ALPHABET, allLabel: 'All letters', help: 'Pictures are chosen from words for these letters. Choose at least three for variety.', showIf: usesLetters },
  { id: 'letterCase', label: 'Answer letters', type: 'choice', style: 'segmented', choices: [{ value: 'lower', label: 'a b c' }, { value: 'upper', label: 'A B C' }], showIf: usesCase },
  { id: 'perPage', label: 'Pictures per page', type: 'choice', style: 'segmented', choices: [{ value: 'fewer', label: 'Fewer, bigger' }, { value: 'more', label: 'More practice' }] },
  { id: 'pages', label: 'Worksheets', type: 'choice', style: 'segmented', choices: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })), help: 'Each worksheet uses different pictures while there are enough.' },
  seedOption,
  themeOption,
  modeOption,
  paperOption,
  answerKeyOption,
  nameLineOption,
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  const letters = Array.isArray(o.letters) ? ALPHABET.filter((l) => o.letters.includes(l)) : []
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    activity: pick(o.activity, Object.keys(ACTIVITIES), DEFAULTS.activity),
    letters: letters.length ? letters : DEFAULTS.letters,
    letterCase: pick(o.letterCase, ['lower', 'upper'], DEFAULTS.letterCase),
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
  { id: 'beginning-sounds', title: 'Pre-K: beginning sounds', description: 'Big pictures. Circle the capital letter each word starts with.', options: { age: 'age-4-5', activity: 'circle-beginning', perPage: 'fewer', letterCase: 'upper' } },
  { id: 'letter-sound-match', title: 'Kindergarten: match the sounds', description: 'Draw a line from each picture to the letter it starts with. Two pages.', options: { age: 'age-5-6', activity: 'match-beginning', letterCase: 'lower', pages: 2 } },
  { id: 'cvc-short-vowels', title: 'Short vowels: c_t, b_d, p_g', description: 'Fill in the missing vowel in three-letter words, with an answer key.', options: { age: 'age-6-7', activity: 'cvc-vowel', perPage: 'more' } },
]
