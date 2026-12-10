/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { AGE_PRESETS, applyAge, DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderAlphabetTracing } from './render'

export const generator = {
  id: 'alphabet-tracing',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: AGE_PRESETS,
  onChange(options, id, value) {
    if (id === 'age') return applyAge(options, value)
    const next = normalize({ ...options, [id]: value })
    if (id === 'size' || id === 'letterCase' || id === 'wordRow' || id === 'paper' || id === 'nameLine') next.rows = 'auto'
    return next
  },
  render: renderAlphabetTracing,
  /** File name only describes the settings (never personal information). */
  fileName(o) {
    const letters = o.letters.length === 26 ? 'A-Z' : o.letters.length > 3 ? `${o.letters.length}-letters` : o.letters.join('')
    return `alphabet-tracing-${letters}-${o.paper === 'a4' ? 'A4' : 'letter'}${o.mode === 'bw' ? '-bw' : ''}.pdf`
  },
  documentTitle: (o) => `Alphabet Tracing Worksheet${o.letters.length > 1 ? 's' : ''}`,
}
