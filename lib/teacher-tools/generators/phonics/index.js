/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderPhonics } from './render'

export const generator = {
  id: 'phonics',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'pages', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    return normalize({ ...options, [id]: value })
  },
  render: renderPhonics,
  fileName: (o) => `phonics-${o.activity}-${fileSuffix(o)}.pdf`,
  documentTitle: () => 'Phonics Worksheet',
}
