/**
 * Alphabet Tracing: options, defaults and age presets.
 * The options panel is built from OPTIONS, so adding an option here adds it
 * to the page. Every option is a plain value (no personal information), which
 * keeps generation fully in the browser and lets saved presets, premade
 * worksheets and a future Worksheet Factory describe a worksheet as data.
 */
import { ASSET_VERSIONS } from '@/lib/learning-assets/illustrations.generated'
import { drawingOf } from '@/lib/teacher-tools/drawing'
import { DEFAULT_STYLE, STYLES } from '@/lib/teacher-tools/handwriting'
import { PAPER } from '@/lib/teacher-tools/paper'
import { THEMES } from '@/lib/teacher-tools/themes'
import { ALPHABET } from './content'

export const SIZES = {
  xl: { label: 'Extra large', cap: 72, hint: '1 inch letters' },
  lg: { label: 'Large', cap: 54, hint: '¾ inch letters' },
  md: { label: 'Medium', cap: 40, hint: '½ inch letters' },
  sm: { label: 'Small', cap: 29, hint: '⅜ inch letters' },
}

export const AGE_PRESETS = {
  'age-3-4': { label: 'Ages 3–4', note: 'Preschool', set: { size: 'xl', difficulty: 'trace', letterCase: 'upper', wordRow: false } },
  'age-4-5': { label: 'Ages 4–5', note: 'Pre-K', set: { size: 'lg', difficulty: 'fade', letterCase: 'both', wordRow: true } },
  'age-5-6': { label: 'Ages 5–6', note: 'Kindergarten', set: { size: 'md', difficulty: 'fade', letterCase: 'both', wordRow: true } },
  'age-6-7': { label: 'Ages 6–7', note: '1st grade', set: { size: 'sm', difficulty: 'write', letterCase: 'both', wordRow: true } },
}

export const DIFFICULTIES = {
  trace: { label: 'Trace', hint: 'Every letter is dotted, with a start dot.' },
  fade: { label: 'Trace, then write', hint: 'Dotted letters fade away, then children write on their own.' },
  write: { label: 'Write on my own', hint: 'One model letter per row, then space to write.' },
}

export const DEFAULTS = {
  age: 'age-4-5',
  letters: ['A'],
  letterCase: 'both',
  difficulty: 'fade',
  size: 'lg',
  rows: 'auto',
  theme: 'classic',
  mode: 'color',
  paper: 'letter',
  showArrows: true,
  showPicture: true,
  wordRow: true,
  nameLine: true,
  handwriting: DEFAULT_STYLE,
}

export const OPTIONS = [
  { id: 'age', label: 'Age group', type: 'choice', style: 'chips', choices: Object.entries(AGE_PRESETS).map(([value, p]) => ({ value, label: p.label, note: p.note })), help: 'Sets a good starting size and difficulty. You can still change everything.' },
  { id: 'letters', label: 'Letters', type: 'letters', choices: ALPHABET, onePagePer: true, allLabel: 'All 26 letters', help: 'One page per letter. Choose one, several or all 26.' },
  { id: 'letterCase', label: 'Uppercase and lowercase', type: 'choice', style: 'segmented', choices: [{ value: 'upper', label: 'A B C' }, { value: 'lower', label: 'a b c' }, { value: 'both', label: 'Aa Bb' }] },
  { id: 'difficulty', label: 'Difficulty', type: 'choice', style: 'stack', choices: Object.entries(DIFFICULTIES).map(([value, d]) => ({ value, label: d.label, note: d.hint })) },
  { id: 'size', label: 'Letter size', type: 'choice', style: 'segmented', choices: Object.entries(SIZES).map(([value, s]) => ({ value, label: s.label, note: s.hint })) },
  { id: 'rows', label: 'Practice rows', type: 'rows' },
  { id: 'theme', label: 'Theme', type: 'theme', choices: THEMES.map((t) => ({ value: t.id, label: t.name, group: t.group })) },
  { id: 'mode', label: 'Printing', type: 'choice', style: 'segmented', choices: [{ value: 'color', label: 'Color' }, { value: 'bw', label: 'Black & white' }] },
  { id: 'paper', label: 'Paper size', type: 'choice', style: 'segmented', choices: Object.values(PAPER).map((p) => ({ value: p.id, label: p.label, note: p.note })) },
  { id: 'showArrows', label: 'Stroke order numbers and arrows', type: 'toggle' },
  { id: 'showPicture', label: 'Picture and example word', type: 'toggle' },
  { id: 'wordRow', label: 'Word tracing row', type: 'toggle', help: 'A last row to trace a word that starts with the letter.' },
  { id: 'nameLine', label: 'Name and date lines', type: 'toggle' },
  { id: 'handwriting', label: 'Handwriting style', type: 'choice', style: 'select', choices: Object.values(STYLES).map((s) => ({ value: s.id, label: s.name })), hideIfSingle: true },
]

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback)

/** Return a complete, valid option set (unknown or missing values fall back to defaults). */
export function normalize(input = {}) {
  const o = { ...DEFAULTS, ...input }
  const letters = Array.isArray(o.letters) ? ALPHABET.filter((l) => o.letters.includes(l)) : []
  return {
    age: pick(o.age, Object.keys(AGE_PRESETS), DEFAULTS.age),
    letters: letters.length ? letters : DEFAULTS.letters,
    letterCase: pick(o.letterCase, ['upper', 'lower', 'both'], DEFAULTS.letterCase),
    difficulty: pick(o.difficulty, Object.keys(DIFFICULTIES), DEFAULTS.difficulty),
    size: pick(o.size, Object.keys(SIZES), DEFAULTS.size),
    rows: o.rows === 'auto' ? 'auto' : Math.max(1, Math.min(12, Number.parseInt(o.rows, 10) || 1)),
    theme: pick(o.theme, THEMES.map((t) => t.id), DEFAULTS.theme),
    mode: pick(o.mode, ['color', 'bw'], DEFAULTS.mode),
    paper: pick(o.paper, Object.keys(PAPER), DEFAULTS.paper),
    showArrows: o.showArrows !== false,
    showPicture: o.showPicture !== false,
    wordRow: o.wordRow !== false,
    nameLine: o.nameLine !== false,
    handwriting: pick(o.handwriting, Object.keys(STYLES), DEFAULTS.handwriting),
    // Picture library version (see lib/teacher-tools/assets.js); published worksheets pin one.
    ...(ASSET_VERSIONS.includes(o.assets) ? { assets: o.assets } : {}),
    drawing: drawingOf(o), // see lib/teacher-tools/drawing.js
  }
}

/** Applying an age preset changes the related options. */
export function applyAge(options, age) {
  const preset = AGE_PRESETS[age]
  return normalize({ ...options, age, ...(preset ? preset.set : {}), rows: 'auto' })
}

/** Ready-made starting points (also the model for future premade worksheets). */
export const PRESETS = [
  { id: 'preschool-uppercase', title: 'Preschool: uppercase A–Z', description: 'Big dotted capitals with start dots, one letter per page.', options: { age: 'age-3-4', letters: ALPHABET, letterCase: 'upper', difficulty: 'trace', size: 'xl', wordRow: false } },
  { id: 'prek-letter-of-the-week', title: 'Pre-K: letter of the week', description: 'Upper and lowercase with a picture and a word to trace.', options: { age: 'age-4-5', letters: ['A'], letterCase: 'both', difficulty: 'fade', size: 'lg' } },
  { id: 'kindergarten-review', title: 'Kindergarten: full alphabet review', description: 'Trace, then write on your own, for every letter.', options: { age: 'age-5-6', letters: ALPHABET, letterCase: 'both', difficulty: 'fade', size: 'md' } },
]
