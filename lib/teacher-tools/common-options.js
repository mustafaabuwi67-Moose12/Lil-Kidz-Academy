/**
 * Options shared by every worksheet tool (theme, printing, paper, name line,
 * answer key, "mix it up"). Tools add these to their own OPTIONS so the
 * controls look and behave the same everywhere.
 */
import { ASSET_VERSIONS } from '@/lib/learning-assets/illustrations.generated'
import { drawingOf } from './drawing'
import { PAPER } from './paper'
import { THEMES } from './themes'

export const themeOption = { id: 'theme', label: 'Theme', type: 'theme', choices: THEMES.map((t) => ({ value: t.id, label: t.name, group: t.group })) }
export const modeOption = { id: 'mode', label: 'Printing', type: 'choice', style: 'segmented', choices: [{ value: 'color', label: 'Color' }, { value: 'bw', label: 'Black & white' }] }
export const paperOption = { id: 'paper', label: 'Paper size', type: 'choice', style: 'segmented', choices: Object.values(PAPER).map((p) => ({ value: p.id, label: p.label, note: p.note })) }
export const nameLineOption = { id: 'nameLine', label: 'Name and date lines', type: 'toggle' }
export const answerKeyOption = { id: 'answerKey', label: 'Answer key page', type: 'toggle' }
export const seedOption = { id: 'seed', label: 'Mix it up', type: 'shuffle', help: 'Shuffles the pictures and answers for a new version of the same worksheet.' }

export const COMMON_DEFAULTS = { theme: 'classic', mode: 'color', paper: 'letter', nameLine: true, answerKey: true, seed: 1 }

export const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback)
export const clampInt = (value, min, max, fallback) => {
  const n = Number.parseInt(value, 10)
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback
}

/** Normalize the shared options. */
export function normalizeCommon(o) {
  return {
    theme: pick(o.theme, THEMES.map((t) => t.id), COMMON_DEFAULTS.theme),
    mode: pick(o.mode, ['color', 'bw'], COMMON_DEFAULTS.mode),
    paper: pick(o.paper, Object.keys(PAPER), COMMON_DEFAULTS.paper),
    nameLine: o.nameLine !== false,
    answerKey: o.answerKey !== false,
    seed: clampInt(o.seed, 1, 1e9, 1),
    // Picture library version. Published worksheets pin one so they always reproduce exactly;
    // left out, the newest pictures are used. There is no control for it in the options panel.
    ...(ASSET_VERSIONS.includes(o.assets) ? { assets: o.assets } : {}),
    // Drawing revision (drawing.js): published worksheets keep the one they were made with.
    drawing: drawingOf(o),
  }
}

/** File-name suffix describing paper and printing (never personal information). */
export const fileSuffix = (o) => `${o.paper === 'a4' ? 'A4' : 'letter'}${o.mode === 'bw' ? '-bw' : ''}`
