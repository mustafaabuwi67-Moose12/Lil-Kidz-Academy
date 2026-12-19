/** Sight Words: options, defaults, age presets. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { answerKeyOption, COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, seedOption, themeOption } from '@/lib/teacher-tools/common-options'
import { DOLCH } from '@/lib/teacher-tools/dolch'
import { ACTIVITIES } from './content'

export const AGE_PRESETS = {
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { wordList: 'pre-primer' } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { wordList: 'primer' } },
  'age-6-7': { label: 'Ages 6–7', note: '1st grade', set: { wordList: 'first-grade' } },
}

const firstWords = (list, n = 6) => DOLCH[list].words.slice(0, n)

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-5-6',
  activity: 'trace-write',
  wordList: 'pre-primer',
  words: firstWords('pre-primer'),
  handwriting: DEFAULT_STYLE,
}

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Picks a suitable Dolch list. You can still change everything.' },
  { id: 'activity', label: 'Activity', type: 'choice', style: 'stack', choices: Object.entries(ACTIVITIES).map(([value, a]) => ({ value, label: a.label, note: a.note })) },
  { id: 'wordList', label: 'Word list', type: 'choice', style: 'select', choices: Object.entries(DOLCH).map(([value, l]) => ({ value, label: l.label })) },
  { id: 'words', label: 'Words', type: 'letters', wide: true, itemLabel: 'Word', unit: 'word', allLabel: 'All words on the list', help: 'Choose the words to practice.', choicesFor: (v) => DOLCH[v.wordList].words },
  { ...seedOption, button: 'Mix up the words', help: 'Shuffles the words and answers for a new version of the same worksheet.' },
  { ...themeOption, help: 'Changes the decorations.' },
  modeOption,
  paperOption,
  answerKeyOption,
  nameLineOption,
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  const wordList = pick(o.wordList, Object.keys(DOLCH), DEFAULTS.wordList)
  const list = DOLCH[wordList].words
  const words = Array.isArray(o.words) ? list.filter((w) => o.words.includes(w)) : []
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    activity: pick(o.activity, Object.keys(ACTIVITIES), DEFAULTS.activity),
    wordList,
    words: words.length ? words : firstWords(wordList),
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  const wordList = preset ? preset.set.wordList : options.wordList
  return normalize({ ...options, age, wordList, words: wordList === options.wordList ? options.words : firstWords(wordList) })
}

export const PRESETS = [
  { id: 'pre-primer-start', title: 'Pre-K: first sight words', description: 'Read, trace and write a, and, the, I, can and see.', options: { age: 'age-4-5', activity: 'trace-write', wordList: 'pre-primer', words: ['a', 'and', 'can', 'I', 'see', 'the'] } },
  { id: 'primer-find', title: 'Kindergarten: find and circle', description: 'Find and circle primer words such as like, she, they and was.', options: { age: 'age-5-6', activity: 'find-circle', wordList: 'primer', words: ['like', 'she', 'they', 'was'] } },
  { id: 'first-grade-sentences', title: 'First grade: missing words', description: 'Read short sentences and write the missing first grade sight word.', options: { age: 'age-6-7', activity: 'sentences', wordList: 'first-grade', words: ['after', 'again', 'could', 'from', 'going', 'know', 'once', 'some', 'them', 'when'] } },
]
