/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { AGE_PRESETS, applyAge, cleanNames, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderNameTracing } from './render'

export const generator = {
  id: 'name-tracing',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  resetPageOn: ['names'],
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    const next = normalize({ ...options, [id]: value })
    if (['size', 'paper', 'nameLine', 'puzzle', 'countLetters', 'names', 'letterCase'].includes(id)) next.rows = 'auto'
    return next
  },
  render: renderNameTracing,
  /** File name and PDF title describe the settings only: never a child's name. */
  fileName(o) {
    const n = cleanNames(o.names).names.length
    return `name-tracing${n > 1 ? `-${n}-names` : ''}-${fileSuffix(o)}.pdf`
  },
  documentTitle: () => 'Name Tracing Worksheet',
}
