/**
 * Picture queries for worksheet tools, over the shared learning-asset library
 * (lib/learning-assets, built from learning-assets/manifest.json). Tools ask
 * for pictures by learning purpose ("beginning-sound", "counting"...), so new
 * illustrations show up in every tool as soon as they are added.
 *
 * Library versions: a worksheet can pin a version (options.assets, e.g. "0.2.0").
 * It then sees exactly the pictures and metadata that version had: assets added
 * later are left out, and earlier metadata (each asset's "history") is restored.
 * Published worksheets are pinned, so new illustrations never change them.
 */
import { NOT_ONE_THING } from './picture-names'
import { ASSET_LIBRARY_VERSION, ASSET_VERSIONS, assets } from '@/lib/learning-assets/illustrations.generated'

export { ASSET_LIBRARY_VERSION, ASSET_VERSIONS }

const usable = (a) => a.status !== 'rejected' && a.status !== 'retired'
const vnum = (v) => v.split('.').reduce((n, p) => n * 1000 + Number(p), 0)

/** Assets a tool may use: anything not marked rejected or retired. */
export const libraryAssets = assets.filter(usable)

const cache = new Map()
/** The library as it was at a version (the current library when no version is given). */
export function assetsAt(version) {
  if (!version || version === ASSET_LIBRARY_VERSION || !ASSET_VERSIONS.includes(version)) return libraryAssets
  if (cache.has(version)) return cache.get(version)
  const v = vnum(version)
  const list = assets
    .filter((a) => vnum(a.added) <= v)
    .map((a) => {
      // Apply every history entry that was still in force at this version, latest first, so the earliest wins.
      const past = (a.history || []).filter((h) => vnum(h.until) > v).sort((x, y) => vnum(y.until) - vnum(x.until))
      if (!past.length) return a
      const out = { ...a }
      for (const { until, note, ...fields } of past) Object.assign(out, fields)
      return out
    })
    .filter(usable)
  cache.set(version, list)
  return list
}

export const usableFor = (use, version) => assetsAt(version).filter((a) => a.usableFor.includes(use))
export const getAsset = (id) => libraryAssets.find((a) => a.id === id) || null

/** Pictures a child can count one by one. The first edition also used pictures that show two things. */
export const countable = (list, drawing) => (drawing < 2 ? list : list.filter((a) => !NOT_ONE_THING.includes(a.id)))

/** Pictures for a theme, falling back to the everyday set when a theme has too few. */
export function themedPictures(use, themeId, min = 3, version) {
  const all = usableFor(use, version)
  const themed = all.filter((a) => a.themes.includes(themeId))
  return themed.length >= min ? themed : all.filter((a) => a.themes.includes('classic') || themed.includes(a))
}
