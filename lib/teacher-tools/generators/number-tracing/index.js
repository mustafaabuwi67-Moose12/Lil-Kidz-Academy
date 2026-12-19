/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderNumberTracing } from './render'

export const generator = {
  id: 'number-tracing',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'numbers', 'range', 'pages', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    return normalize({ ...options, [id]: value })
  },
  render: renderNumberTracing,
  fileName(o) {
    if (o.activity === 'trace-numbers') {
      const n = o.numbers
      const label = n.length === 1 ? n[0] : n.length === 21 ? '0-20' : `${n[0]}-${n[n.length - 1]}`
      return `number-tracing-${label}-${fileSuffix(o)}.pdf`
    }
    return `numbers-${o.activity}-${o.range}-${fileSuffix(o)}.pdf`
  },
  documentTitle: (o) => (o.activity === 'trace-numbers' ? 'Number Tracing Worksheet' : 'Number Order Worksheet'),
}
