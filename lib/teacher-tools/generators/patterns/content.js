/** Patterns content. A pattern is a repeating unit written as letters: AB, AAB, ABB, ABC, AABB. */
export const UNITS = {
  AB: [0, 1],
  AAB: [0, 0, 1],
  ABB: [0, 1, 1],
  ABC: [0, 1, 2],
  AABB: [0, 0, 1, 1],
}

export const LEVELS = {
  ab: { label: 'AB only', units: ['AB'] },
  three: { label: 'AB, AAB and ABB', units: ['AB', 'AAB', 'ABB'] },
  all: { label: 'All: AB, AAB, ABB, ABC and AABB', units: ['AB', 'AAB', 'ABB', 'ABC', 'AABB'] },
}

/** Shapes that look clearly different from each other (no square/rectangle or circle/oval pairs). */
export const PATTERN_SHAPES = ['circle', 'square', 'triangle', 'star', 'heart', 'diamond']

export const ITEMS = {
  shapes: { label: 'Shapes' },
  pictures: { label: 'Pictures (by theme)' },
}

export const ACTIVITIES = {
  'what-next': { label: 'What comes next?', note: 'Circle the picture that comes next in the pattern.', title: 'What Comes Next?', subtitle: 'Say the pattern. Circle what comes next.' },
  missing: { label: 'What is missing?', note: 'One picture is missing. Circle the one that fits.', title: 'What Is Missing?', subtitle: 'Say the pattern. Circle the one that is missing.' },
  'name-pattern': { label: 'Name the pattern', note: 'Is it AB, AAB, ABB, ABC or AABB? Circle the pattern name.', title: 'Name the Pattern', subtitle: 'Say the pattern. Circle its letters.' },
}
