/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { ACTIVITIES } from './content'
import { renderMoreOrFewer } from './render'

export const generator = {
  id: 'more-or-fewer',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'groupRange', 'numberRange', 'numberLevel', 'pages', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    return normalize({ ...options, [id]: value })
  },
  render: renderMoreOrFewer,
  fileName: (o) => `more-or-fewer-${o.activity}-${ACTIVITIES[o.activity].groups ? o.groupRange : o.numberRange}${o.numberLevel === 'challenge' ? '-challenge' : ''}-${fileSuffix(o)}.pdf`,
  documentTitle: () => 'More or Fewer Worksheet',
}
