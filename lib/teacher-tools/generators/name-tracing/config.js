/**
 * Name Tracing: options, defaults, age presets and name cleaning.
 *
 * PRIVACY: names are typed into the page and kept only in the browser's memory
 * while the page is open. They are never put in the address bar, file names,
 * PDF document details, page titles or anything sent over the network.
 */
import { DEFAULT_STYLE, letterList, STYLES, supports } from '@/lib/teacher-tools/handwriting'
import { COMMON_DEFAULTS, modeOption, nameLineOption, normalizeCommon, paperOption, pick, themeOption } from '@/lib/teacher-tools/common-options'

export const MAX_NAMES = 40
export const MAX_NAME_LENGTH = 24
const MAX_TEXT = 4000
export const EXAMPLE_NAME = 'Sam'

export const SIZES = {
  auto: { label: 'Best fit', cap: null, hint: 'As big as fits' },
  xl: { label: 'Extra large', cap: 72, hint: '1 inch letters' },
  lg: { label: 'Large', cap: 54, hint: '¾ inch letters' },
  md: { label: 'Medium', cap: 40, hint: '½ inch letters' },
  sm: { label: 'Small', cap: 29, hint: '⅜ inch letters' },
}

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { size: 'auto', difficulty: 'trace', puzzle: true } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { size: 'auto', difficulty: 'fade', puzzle: true } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { size: 'md', difficulty: 'fade', puzzle: false } },
  'age-6-7': { label: 'Ages 6–7', note: '1st grade', set: { size: 'sm', difficulty: 'write', puzzle: false } },
}

export const DIFFICULTIES = {
  trace: { label: 'Trace', hint: 'Every row is dotted, with green start dots.' },
  fade: { label: 'Trace, then write', hint: 'Dotted, then lighter, then only a start dot.' },
  write: { label: 'Copy and write', hint: 'A model to copy, then a row to write on your own.' },
}

export const DEFAULTS = {
  ...COMMON_DEFAULTS,
  age: 'age-4-5',
  names: '',
  letterCase: 'typed',
  difficulty: 'fade',
  size: 'auto',
  rows: 'auto',
  puzzle: true,
  countLetters: true,
  handwriting: DEFAULT_STYLE,
}

export const OPTIONS = [
  {
    id: 'names',
    label: 'Name',
    type: 'names',
    placeholder: 'Type a first name',
    help: `For a whole class, put one name on each line (up to ${MAX_NAMES}); each name gets its own page. Letters such as é, ñ, ü and ł are drawn as typed. Names stay on this device and are not saved.`,
  },
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Sets a good starting size and difficulty. You can still change everything.' },
  { id: 'letterCase', label: 'Letters', type: 'choice', style: 'segmented', choices: [{ value: 'typed', label: 'As typed' }, { value: 'capital', label: 'Sam' }, { value: 'upper', label: 'SAM' }], help: '"As typed" keeps the name exactly as you wrote it, for names like McKenzie or DeShawn.' },
  { id: 'difficulty', label: 'Difficulty', type: 'choice', style: 'stack', choices: Object.entries(DIFFICULTIES).map(([value, d]) => ({ value, label: d.label, note: d.hint })) },
  { id: 'size', label: 'Letter size', type: 'choice', style: 'select', choices: Object.entries(SIZES).map(([value, s]) => ({ value, label: `${s.label} (${s.hint})` })) },
  { id: 'rows', label: 'Practice rows', type: 'rows' },
  themeOption,
  modeOption,
  paperOption,
  { id: 'puzzle', label: 'Name puzzle (cut and glue letters)', type: 'toggle' },
  { id: 'countLetters', label: 'Count the letters', type: 'toggle' },
  nameLineOption,
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

const SCRIPTS = { Cyrillic: 'Cyrillic', Greek: 'Greek', Arabic: 'Arabic', Hebrew: 'Hebrew', Devanagari: 'Devanagari', Bengali: 'Bengali', Tamil: 'Tamil', Thai: 'Thai', Armenian: 'Armenian', Georgian: 'Georgian', Ethiopic: 'Ethiopic', Han: 'Chinese or Japanese', Hiragana: 'Japanese', Katakana: 'Japanese', Hangul: 'Korean' }
const scriptOf = (text) => Object.keys(SCRIPTS).find((k) => new RegExp(`\\p{Script=${k}}`, 'u').test(text))
const join = (list) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}` : list[0])

/**
 * Read the typed names. A child must never practice a misspelled name, so a
 * letter is either drawn as typed, marks included, or the whole name gets no page
 * and a note says which name and why. Only emoji and punctuation, which are not
 * letters of a name, are left out (with a note).
 * Returns { names, notes, refused } (refused: how many names have no page).
 */
export function cleanNames(raw, styleId = DEFAULT_STYLE) {
  const notes = new Set()
  const names = []
  let refused = 0
  const refuse = (note) => {
    refused++
    notes.add(note)
  }
  const lines = String(raw || '').split(/\r?\n/).map((l) => l.normalize('NFC').replace(/ĳ/g, 'ij').replace(/Ĳ/g, 'IJ').replace(/[’‘`ʼ´]/g, "'").replace(/[‐‑–—]/g, '-').replace(/\s+/g, ' ').trim()).filter(Boolean)
  for (const typed of lines) {
    if (names.length === MAX_NAMES) {
      notes.add(`Up to ${MAX_NAMES} names at a time.`)
      break
    }
    const letters = letterList(typed)
    const unknown = [...new Set(letters.filter((ch) => /[\p{L}\p{M}]/u.test(ch) && !supports(ch, styleId)))]
    if (unknown.length) {
      const script = scriptOf(typed)
      refuse(`No page was made for “${typed}”: ${script ? `we cannot draw ${SCRIPTS[script]} letters yet` : `we cannot draw ${join(unknown)} yet`}, and we never change the spelling of a name.`)
      continue
    }
    const kept = letters.filter((ch) => supports(ch, styleId)).join('').replace(/\s+/g, ' ').trim()
    if (kept !== typed) notes.add('Symbols that are not letters were left out.')
    if (!/\p{L}/u.test(kept)) continue
    if (letterList(kept).length > MAX_NAME_LENGTH) {
      refuse(`No page was made for “${kept}”: a name can have up to ${MAX_NAME_LENGTH} letters to fit on a line. Try the first name only.`)
      continue
    }
    names.push(kept)
  }
  return { names, notes: [...notes], refused }
}

/** The name in the chosen capitals. ß has its own capital letter (ẞ), and Turkish i keeps its dot (İ). */
export function applyCase(name, letterCase) {
  const locale = /[ığİĞ]/.test(name) ? 'tr' : 'en'
  const upper = (t) => t.replace(/ß/g, 'ẞ').toLocaleUpperCase(locale)
  if (letterCase === 'upper') return upper(name).normalize('NFC')
  if (letterCase === 'capital') return name.toLocaleLowerCase(locale).normalize('NFC').replace(/(^|[\s'.-])(\p{L})/gu, (m, a, b) => a + upper(b)).normalize('NFC')
  return name
}

/** Very long input is cut between names, never inside one. */
const clip = (text) => (text.length <= MAX_TEXT ? text : text.slice(0, Math.max(0, text.lastIndexOf('\n', MAX_TEXT))))

export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  return {
    ...normalizeCommon(o),
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    names: clip(String(o.names ?? '')),
    letterCase: pick(o.letterCase, ['typed', 'capital', 'upper'], DEFAULTS.letterCase),
    difficulty: pick(o.difficulty, Object.keys(DIFFICULTIES), DEFAULTS.difficulty),
    size: pick(o.size, Object.keys(SIZES), DEFAULTS.size),
    rows: o.rows === 'auto' ? 'auto' : Math.max(1, Math.min(12, Number.parseInt(o.rows, 10) || 1)),
    puzzle: o.puzzle !== false,
    countLetters: o.countLetters !== false,
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
  }
}

export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}), rows: 'auto' })
}

export const PRESETS = [
  { id: 'first-name-tracing', title: 'Preschool: trace my name', description: 'Big dotted letters with start dots and a cut-and-glue name puzzle.', options: { age: 'age-3-4', size: 'auto', difficulty: 'trace', puzzle: true } },
  { id: 'name-practice', title: 'Pre-K: trace, then write', description: 'Tracing fades away row by row until children write on their own.', options: { age: 'age-4-5', difficulty: 'fade', puzzle: true } },
  { id: 'class-set', title: 'Teachers: a page for every child', description: 'Type your class list, one name per line, and print every page at once.', options: { age: 'age-4-5', difficulty: 'fade', puzzle: false }, focus: 'names' },
]
