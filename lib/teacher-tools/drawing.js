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
 *   2  2026-12: room between teen numbers, one right answer for squares, C and K
 *      and pictures with two names, every chosen letter on the page, room to
 *      write after tracing
 *
 * WAITING, NOT RELEASED: revision 3, new places for the stroke numbers and arrows
 * (render/stroke-guide.jsx). It may be added to DRAWINGS only after a teacher or
 * handwriting specialist has confirmed the stroke order of every letter and digit.
 *
 * Keep this file free of imports: the library checks load it on its own.
 */
export const DRAWINGS = [1, 2]
export const DRAWING = DRAWINGS[DRAWINGS.length - 1]

/** True once the page uses the new stroke numbers (see "waiting" above). */
export const newStrokeNumbers = (drawing) => drawing >= 3

/** The revision for a set of options. */
export const drawingOf = (o) => (DRAWINGS.includes(o.drawing) ? o.drawing : o.assets ? 1 : DRAWING)
