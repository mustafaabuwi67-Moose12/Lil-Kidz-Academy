/**
 * Picture queries for worksheet tools, over the shared learning-asset library
 * (lib/learning-assets, built from learning-assets/manifest.json). Tools ask
 * for pictures by learning purpose ("beginning-sound", "counting"...), so new
 * illustrations show up in every tool as soon as they are added.
 */
import { assets } from '@/lib/learning-assets/illustrations.generated'

/** Assets a tool may use: anything not marked rejected or retired. */
export const libraryAssets = assets.filter((a) => a.status !== 'rejected' && a.status !== 'retired')

export const usableFor = (use) => libraryAssets.filter((a) => a.usableFor.includes(use))
export const getAsset = (id) => libraryAssets.find((a) => a.id === id) || null

/** Pictures for a theme, falling back to the everyday set when a theme has too few. */
export function themedPictures(use, themeId, min = 3) {
  const all = usableFor(use)
  const themed = all.filter((a) => a.themes.includes(themeId))
  return themed.length >= min ? themed : all.filter((a) => a.themes.includes('classic') || themed.includes(a))
}
