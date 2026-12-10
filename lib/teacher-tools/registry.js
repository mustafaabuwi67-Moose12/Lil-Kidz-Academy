/**
 * TEACHER TOOLS CATALOG
 * ---------------------------------------------------------------------------
 * Every tool (interactive generator) and, later, every premade worksheet
 * collection is listed here. Pages, the hub, navigation, the sitemap and
 * internal links all read from this file.
 *
 *   status   'live'     page exists, listed in the sitemap
 *            'planned'  shown on the hub as "Coming soon", no page
 *   kind     'generator' (customise and print) | 'collection' (premade
 *            ready-to-print worksheets, planned)
 *   gameCategories   Kids Games categories to link to (published games only)
 *
 * Adding a generator: create lib/teacher-tools/generators/<id>/ with
 * config.js, content.js, render.jsx and seo.js, register its loader in
 * components/teacher-tools/generators.js, and add an entry here.
 */
export const toolCategories = [
  { id: 'handwriting', label: 'Handwriting' },
  { id: 'phonics', label: 'Phonics & reading' },
  { id: 'math', label: 'Numbers & math' },
  { id: 'classroom', label: 'Classroom printables' },
]

export const tools = [
  {
    id: 'alphabet-tracing',
    slug: 'alphabet-tracing-worksheets',
    kind: 'generator',
    status: 'live',
    category: 'handwriting',
    title: 'Alphabet Tracing Worksheets',
    shortTitle: 'Alphabet Tracing',
    ages: 'Ages 3–7',
    summary: 'Uppercase and lowercase letter tracing with stroke order, start dots and themed pictures.',
    icon: 'pencil',
    gameCategories: ['abc-phonics'],
    seoTitle: 'Free Alphabet Tracing Worksheet Generator (Printable PDF)',
    seoDescription:
      'Make free printable alphabet tracing worksheets for preschool, pre-K and kindergarten: ball-and-stick letters with stroke order, start dots, themes, US Letter or A4.',
  },
  { id: 'name-tracing', slug: 'name-tracing-worksheets', kind: 'generator', status: 'planned', category: 'handwriting', title: 'Name Tracing Worksheets', shortTitle: 'Name Tracing', ages: 'Ages 3–6', summary: "Practice writing a child's own name. Typed names stay on your device.", icon: 'heart', gameCategories: ['abc-phonics'] },
  { id: 'phonics', slug: 'phonics-worksheets', kind: 'generator', status: 'planned', category: 'phonics', title: 'Phonics Worksheets', shortTitle: 'Phonics', ages: 'Ages 4–7', summary: 'Beginning sounds, letter-sound matching and more, with answer keys.', icon: 'sparkle', gameCategories: ['abc-phonics'] },
  { id: 'counting', slug: 'counting-worksheets', kind: 'generator', status: 'planned', category: 'math', title: 'Counting & Numbers Worksheets', shortTitle: 'Counting & Numbers', ages: 'Ages 3–6', summary: 'Count the pictures, trace numbers and match amounts, with answer keys.', icon: 'star', gameCategories: ['counting-numbers'] },
  { id: 'flashcards', slug: 'printable-flashcards', kind: 'generator', status: 'planned', category: 'classroom', title: 'Printable Flashcards', shortTitle: 'Flashcards', ages: 'Ages 2–7', summary: 'Letter, number, word and picture cards to print and cut.', icon: 'book', gameCategories: [] },
]

export const liveTools = tools.filter((t) => t.status === 'live')
export const getToolBySlug = (slug) => liveTools.find((t) => t.slug === slug) || null
