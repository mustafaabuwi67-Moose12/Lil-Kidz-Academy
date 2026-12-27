/** Page count, page size in points and embedded pictures of a PDF made by Chrome. */
import zlib from 'node:zlib'

export function pdfInfo(buffer) {
  let text = buffer.toString('latin1')
  // Page objects can sit in compressed object streams.
  for (const m of text.matchAll(/\/Type\s*\/ObjStm[\s\S]*?stream\r?\n/g)) {
    const from = m.index + m[0].length
    try { text += zlib.inflateSync(buffer.subarray(from, buffer.indexOf('endstream', from)), { finishFlush: zlib.constants.Z_SYNC_FLUSH }).toString('latin1') } catch { /* not compressed */ }
  }
  const box = text.match(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/)
  return {
    pages: (text.match(/\/Type\s*\/Page\b(?!s)/g) || []).length,
    width: box ? Number(box[3]) : 0,
    height: box ? Number(box[4]) : 0,
    pictures: (text.match(/\/Subtype\s*\/Image\b/g) || []).length,
    title: text.match(/\/Title\s*\(([^)]*)\)/)?.[1] || null,
  }
}
