/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderShapes } from './render'

export const generator = {
  id: 'shapes',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['activity', 'shapeSet', 'pages', 'answerKey'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    return normalize({ ...options, [id]: value })
  },
  render: renderShapes,
  fileName: (o) => `shapes-${o.activity}-${o.shapeSet}-${fileSuffix(o)}.pdf`,
  documentTitle: () => 'Shapes Worksheet',
}
