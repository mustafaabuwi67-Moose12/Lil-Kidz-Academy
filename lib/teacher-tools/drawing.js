/**
 * Drawing revision: how worksheet pages are drawn and which questions a seed gives.
 *
 * Published worksheets are locked, so a correction to the drawing must never
 * change one by itself. A record that pins its pictures (options.assets) but has
 * no options.drawing was made with revision 1 and keeps it. The live tools pin
 * nothing and always use the newest revision. To reissue a published worksheet
 * with the corrections, set options.drawing on its record (with a new version
 * and a dated note, as for any correction).
 *
 *   1  the first edition
 *   2  2026-12: stroke numbers and arrows in the taught order, room between teen
 *      numbers, one right answer for squares, C and K and pictures with two
 *      names, every chosen letter on the page, room to write after tracing
 *
 * Keep this file free of imports: the library checks load it on its own.
 */
export const DRAWINGS = [1, 2]
export const DRAWING = DRAWINGS[DRAWINGS.length - 1]

/** The revision for a set of options. */
export const drawingOf = (o) => (DRAWINGS.includes(o.drawing) ? o.drawing : o.assets ? 1 : DRAWING)
