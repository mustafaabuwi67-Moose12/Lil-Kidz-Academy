/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { DOLCH } from '@/lib/teacher-tools/dolch'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderSightWords } from './render'

export const generator = {
  id: 'sight-words',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'wordList', 'words', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    // A new list starts with its first six words.
    if (id === 'wordList' && value !== options.wordList) return normalize({ ...options, wordList: value, words: DOLCH[value]?.words.slice(0, 6) })
    return normalize({ ...options, [id]: value })
  },
  render: renderSightWords,
  fileName(o) {
    const all = o.words.length === DOLCH[o.wordList].words.length
    const label = all ? 'all' : o.words.length === 1 ? o.words[0].toLowerCase() : `${o.words.length}-words`
    return `sight-words-${o.activity}-${o.wordList}-${label}-${fileSuffix(o)}.pdf`
  },
  documentTitle: () => 'Sight Word Worksheet',
}
