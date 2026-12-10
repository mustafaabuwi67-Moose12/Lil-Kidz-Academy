/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderCounting } from './render'

export const generator = {
  id: 'counting',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'numbers', 'pages', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    return normalize({ ...options, [id]: value })
  },
  render: renderCounting,
  fileName(o) {
    if (o.activity === 'number-practice') {
      const n = o.numbers
      const label = n.length === 1 ? n[0] : n.length === 21 ? '0-20' : `${n.length}-numbers`
      return `number-practice-${label}-${fileSuffix(o)}.pdf`
    }
    return `counting-${o.activity}-${o.range}-${fileSuffix(o)}.pdf`
  },
  documentTitle: (o) => (o.activity === 'number-practice' ? 'Number Practice Worksheet' : 'Counting Worksheet'),
}
