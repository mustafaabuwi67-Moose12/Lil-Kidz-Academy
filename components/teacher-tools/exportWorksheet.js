/**
 * PDF download and printing, entirely in the browser.
 *
 * The PDF libraries (jsPDF + svg2pdf.js, MIT) are loaded only when someone
 * clicks "Download PDF". Fonts come from this website (/teacher-tools/fonts)
 * and are embedded in the PDF, so it prints the same everywhere. Nothing is
 * uploaded: the PDF is built in memory and saved straight to the device.
 */

const FONT_DIR = '/teacher-tools/fonts/'
// svg2pdf names font styles from the SVG weight: 400 -> normal, 700 -> bold, 600 -> "600normal".
const FONTS = [
  { file: 'Fredoka-SemiBold.ttf', family: 'Fredoka', styles: ['normal', 'bold', '600normal'] },
  { file: 'LKAClassroom-Regular.ttf', family: 'LKA Classroom', styles: ['normal'] },
  { file: 'LKAClassroom-Bold.ttf', family: 'LKA Classroom', styles: ['bold'] },
]

let fontData = null
async function loadFonts() {
  if (!fontData) {
    fontData = Promise.all(
      FONTS.map(async (f) => {
        const res = await fetch(FONT_DIR + f.file)
        if (!res.ok) throw new Error(`Font ${f.file} could not be loaded`)
        const bytes = new Uint8Array(await res.arrayBuffer())
        let binary = ''
        for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
        return { ...f, base64: btoa(binary) }
      }),
    ).catch((error) => {
      fontData = null
      throw error
    })
  }
  return fontData
}

/**
 * Build a PDF document from rendered page <svg> elements. Shared by the
 * "Download PDF" button and the Worksheet Library build (scripts/worksheets),
 * so library PDFs are made by exactly the same code as on the website.
 */
export async function buildPdf(svgs, paper, { title }) {
  const [{ jsPDF }, fonts] = await Promise.all([import('jspdf'), loadFonts(), import('svg2pdf.js')])
  const doc = new jsPDF({ unit: 'pt', format: [paper.width, paper.height], orientation: 'portrait', compress: true, putOnlyUsedFonts: true })
  for (const f of fonts) {
    doc.addFileToVFS(f.file, f.base64)
    for (const style of f.styles) doc.addFont(f.file, f.family, style)
  }
  // Metadata describes the worksheet only; it never contains anything typed by the user.
  doc.setProperties({ title, subject: 'Printable worksheet', author: 'Little Kidz Academy', creator: 'Little Kidz Academy Teacher Tools (littlekidzacademy.com)' })
  for (let i = 0; i < svgs.length; i++) {
    if (i > 0) doc.addPage([paper.width, paper.height], 'portrait')
    await doc.svg(svgs[i], { x: 0, y: 0, width: paper.width, height: paper.height })
  }
  return doc
}

/** Build a PDF from the rendered page <svg> elements and save it to the device. */
export async function savePdf(svgs, paper, { fileName, title }) {
  const doc = await buildPdf(svgs, paper, { title })
  doc.save(fileName)
}

/**
 * Print the pages at their exact size: the page size is set with @page and
 * everything else on the website is hidden while printing.
 */
export function printPages(root, paper) {
  return new Promise((resolve) => {
    const style = document.createElement('style')
    const [w, h] = paper.id === 'a4' ? ['210mm', '297mm'] : ['8.5in', '11in']
    style.textContent = `@page { size: ${w} ${h}; margin: 0; } .tt-print-root svg { width: ${w}; height: ${h}; }`
    document.head.appendChild(style)
    document.body.classList.add('tt-printing')
    let done = false
    const cleanup = () => {
      if (done) return
      done = true
      document.body.classList.remove('tt-printing')
      style.remove()
      window.removeEventListener('afterprint', cleanup)
      resolve()
    }
    window.addEventListener('afterprint', cleanup)
    // Let the browser lay out the print pages before the dialog opens. The pages
    // stay in place until printing has finished (the caller awaits this promise).
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        window.print()
        // Some browsers do not fire afterprint; clean up after the dialog returns.
        setTimeout(cleanup, 1500)
      }),
    )
  })
}
