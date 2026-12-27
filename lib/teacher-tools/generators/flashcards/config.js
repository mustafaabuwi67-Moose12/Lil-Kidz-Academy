/** Flashcards: options and defaults. */
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { COMMON_DEFAULTS, modeOption, normalizeCommon, paperOption, pick, themeOption } from '@/lib/teacher-tools/common-options'
import { ALPHABET, NUMBERS, SETS, SIGHT_WORDS } from './content'

export const LAYOUTS = {
  4: { cols: 2, rows: 2, label: '4 big cards' },
  6: { cols: 2, rows: 3, label: '6 cards' },
  8: { cols: 2, rows: 4, label: '8 small cards' },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  nameLine: false,
  set: 'letters',
  letters: ALPHABET,
  numbers: NUMBERS.slice(0, 11),
  wordList: 'pre-primer',
  perPage: 6,
  backs: false,
  handwriting: DEFAULT_STYLE,
}

const isLetters = (v) => ['letters', 'uppercase', 'lowercase'].includes(v.set)
const hasBacks = (v) => ['letters', 'numbers', 'pictures'].includes(v.set)

export const OPTIONS = [
  { id: 'set', label: 'Cards', type: 'choice', style: 'stack', choices: Object.entries(SETS).map(([value, s]) => ({ value, label: s.label, note: s.note })) },
  { id: 'letters', label: 'Letters', type: 'letters', choices: ALPHABET, allLabel: 'All 26 letters', showIf: isLetters },
  { id: 'numbers', label: 'Numbers', type: 'letters', choices: NUMBERS, itemLabel: 'Number', unit: 'number', allLabel: 'All 0–20', showIf: (v) => v.set === 'numbers' },
  { id: 'wordList', label: 'Word list', type: 'choice', style: 'select', choices: Object.entries(SIGHT_WORDS).map(([value, l]) => ({ value, label: l.label })), showIf: (v) => v.set === 'sight-words' },
  { id: 'perPage', label: 'Cards per page', type: 'choice', style: 'segmented', choices: Object.entries(LAYOUTS).map(([value, l]) => ({ value: Number(value), label: String(value), note: l.label })) },
  { id: 'backs', label: 'Backs for two-sided printing', type: 'toggle', showIf: hasBacks },
  { ...themeOption, help: 'Changes the card colors and, for picture words, which pictures are used.' },
  modeOption,
  paperOption,
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  const letters = Array.isArray(o.letters) ? ALPHABET.filter((l) => o.letters.includes(l)) : []
  const numbers = Array.isArray(o.numbers) ? NUMBERS.filter((n) => o.numbers.map(String).includes(n)) : []
  return {
    ...normalizeCommon(o),
    nameLine: false,
    set: pick(o.set, Object.keys(SETS), DEFAULTS.set),
    letters: letters.length ? letters : DEFAULTS.letters,
    numbers: numbers.length ? numbers : DEFAULTS.numbers,
    wordList: pick(o.wordList, Object.keys(SIGHT_WORDS), DEFAULTS.wordList),
    perPage: pick(Number(o.perPage), [4, 6, 8], DEFAULTS.perPage),
    backs: hasBacks(o) && o.backs === true,
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export const PRESETS = [
  { id: 'abc-cards', title: 'ABC picture cards', description: 'Aa to Zz, with a picture and word on every card.', options: { set: 'letters', perPage: 6 } },
  { id: 'number-cards', title: 'Number cards 0–10', description: 'Numerals on the front, number words and ten frames on the back.', options: { set: 'numbers', numbers: NUMBERS.slice(0, 11), perPage: 6, backs: true } },
  { id: 'sight-words', title: 'Sight words: pre-primer', description: 'All 40 Dolch pre-primer words, 8 cards a page.', options: { set: 'sight-words', wordList: 'pre-primer', perPage: 8 } },
]
