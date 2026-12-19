/** Everything the Teacher Tools pages need from this generator (loaded on demand in the browser). */
import { fileSuffix } from '@/lib/teacher-tools/common-options'
import { DEFAULTS, normalize, OPTIONS, PRESETS } from './config'
import { renderCertificates } from './render'

export const generator = {
  id: 'certificates',
  options: OPTIONS,
  defaults: DEFAULTS,
  normalize,
  presets: PRESETS,
  ages: {},
  resetPageOn: ['kind'],
  onChange(options, id, value) {
    return normalize({ ...options, [id]: value })
  },
  render: renderCertificates,
  /** File name and PDF title describe the settings only: never a child's name. */
  fileName(o) {
    const what = o.kind === 'certificate' ? `certificate-${o.award}${o.perPage === 2 ? '-2-per-page' : ''}` : o.kind === 'sticker-chart' ? `sticker-chart-${o.spaces}` : `weekly-reward-chart-${o.days === 'week' ? '7-days' : '5-days'}`
    return `${what}-${fileSuffix(o)}.pdf`
  },
  documentTitle: (o) => (o.kind === 'certificate' ? 'Certificate' : 'Reward Chart'),
}
