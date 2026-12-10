/** Paper sizes in PDF points (1/72 inch). Every worksheet is laid out for the chosen size. */
export const PAPER = {
  letter: { id: 'letter', label: 'US Letter', note: '8.5 × 11 in', width: 612, height: 792 },
  a4: { id: 'a4', label: 'A4', note: '210 × 297 mm', width: 595.28, height: 841.89 },
}
export const DEFAULT_PAPER = 'letter'
export const getPaper = (id) => PAPER[id] || PAPER[DEFAULT_PAPER]
