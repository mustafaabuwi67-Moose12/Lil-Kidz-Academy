/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderFlashcards } from './render'

export const generator = {
  id: 'flashcards',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  resetPageOn: ['set', 'letters', 'numbers', 'wordList', 'perPage', 'backs'],
  onChange: (options, id, value) => normalize({ ...options, [id]: value }),
  render: renderFlashcards,
  fileName: (o) => `flashcards-${o.set === 'sight-words' ? o.wordList : o.set}${o.backs ? '-two-sided' : ''}-${fileSuffix(o)}.pdf`,
  documentTitle: () => 'Printable Flashcards',
}
