/**
 * Worksheet themes. A theme changes the look (colors, decorations) and, when
 * the asset library has them, the pictures used, while the learning objective
 * stays the same. Add a theme by adding an entry: tools pick it up automatically.
 *
 *   palette.accent   titles, stroke-number badges
 *   palette.tint     header banner background (color printing only)
 *   palette.motif    decoration colors
 *   motif            decoration drawn in the header (see render/motifs.jsx)
 *   assetTheme       asset library theme tag preferred when choosing pictures
 */
export const THEMES = [
  { id: 'classic', name: 'Classic Rainbow', group: 'Everyday', motif: 'confetti', palette: { accent: '#2B7FE0', tint: '#EEF6FF', motif: ['#FF5A5F', '#FFD84D', '#4CC46A', '#2B7FE0', '#9B6BFF'] } },
  { id: 'dinosaurs', name: 'Dinosaurs', group: 'Animals', motif: 'footprints', palette: { accent: '#2F9E58', tint: '#ECF9EF', motif: ['#5CCB72', '#3FAE5A', '#FFB443'] } },
  { id: 'farm', name: 'Farm Animals', group: 'Animals', motif: 'flowers', palette: { accent: '#D9603B', tint: '#FFF4EC', motif: ['#FF8FB1', '#FFD84D', '#4CC46A'] } },
  { id: 'jungle', name: 'Jungle Animals', group: 'Animals', motif: 'leaves', palette: { accent: '#23915A', tint: '#EDF9F1', motif: ['#4CC46A', '#2FA35A', '#FFC857'] } },
  { id: 'ocean', name: 'Ocean Animals', group: 'Animals', motif: 'bubbles', palette: { accent: '#1F7FC7', tint: '#EAF6FD', motif: ['#7CC4FF', '#2B7FE0', '#5FD3C4'] } },
  { id: 'space', name: 'Space Adventure', group: 'Adventures', motif: 'stars', palette: { accent: '#5B4BD6', tint: '#F1EFFF', motif: ['#FFD84D', '#9B6BFF', '#7CC4FF'] } },
  { id: 'fruits-vegetables', name: 'Fruits & Vegetables', group: 'Everyday', motif: 'leaves', palette: { accent: '#E2533B', tint: '#FFF2EE', motif: ['#4CC46A', '#FF8A3D', '#FF5A5F'] } },
  { id: 'transportation', name: 'Transportation', group: 'Adventures', motif: 'confetti', palette: { accent: '#E08A00', tint: '#FFF7E6', motif: ['#FFC93C', '#2B7FE0', '#FF5A5F'] } },
  { id: 'fall', name: 'Fall', group: 'Seasons & holidays', motif: 'autumn', palette: { accent: '#C8551E', tint: '#FFF3EA', motif: ['#F2791F', '#D9461E', '#E8B030'] } },
  { id: 'halloween', name: 'Halloween', group: 'Seasons & holidays', motif: 'moons', palette: { accent: '#7A45C9', tint: '#F6EFFF', motif: ['#FF9433', '#9B6BFF', '#FFD84D'] } },
  { id: 'thanksgiving', name: 'Thanksgiving', group: 'Seasons & holidays', motif: 'autumn', palette: { accent: '#A85A1E', tint: '#FFF4E8', motif: ['#E8892B', '#C8551E', '#E8B030'] } },
  { id: 'christmas', name: 'Christmas & Winter', group: 'Seasons & holidays', motif: 'snowflakes', palette: { accent: '#C93A3A', tint: '#FFF0F0', motif: ['#7CC4FF', '#4CC46A', '#FF5A5F'] } },
]
export const DEFAULT_THEME = 'classic'
export const getTheme = (id) => THEMES.find((t) => t.id === id) || THEMES[0]
