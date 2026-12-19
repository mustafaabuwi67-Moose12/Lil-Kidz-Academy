/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderPatterns } from './render'

export const generator = {
  id: 'patterns',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'level', 'items', 'pages', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    return normalize({ ...options, [id]: value })
  },
  render: renderPatterns,
  fileName: (o) => `patterns-${o.activity}-${o.level}-${o.items}-${fileSuffix(o)}.pdf`,
  documentTitle: () => 'Patterns Worksheet',
}
