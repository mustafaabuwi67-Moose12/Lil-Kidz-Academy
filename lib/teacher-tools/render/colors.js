/** Ink and guide-line colors for color and black-and-white printing. */
export function colorsFor(mode, theme) {
  if (mode === 'bw') {
    return {
      mode,
      ink: '#111111',
      soft: '#555555',
      accent: '#111111',
      tint: null,
      line: '#444444',
      midline: '#BDBDBD',
      trace: '#5E5E5E',
      faint: '#B0B0B0',
      start: '#111111',
      arrow: '#111111',
      badge: '#FFFFFF',
      badgeText: '#111111',
      frame: '#111111',
      motif: ['#FFFFFF'],
      motifStroke: '#111111',
    }
  }
  return {
    mode,
    ink: '#1B2559',
    soft: '#4A5378',
    accent: theme.palette.accent,
    tint: theme.palette.tint,
    line: '#6F7BA6',
    midline: '#C9D0E4',
    trace: '#5D6890',
    faint: '#B9C1DA',
    start: '#1FA463',
    arrow: '#E5484D',
    badge: theme.palette.accent,
    badgeText: '#FFFFFF',
    frame: theme.palette.accent,
    motif: theme.palette.motif,
    motifStroke: '#1B2559',
  }
}
