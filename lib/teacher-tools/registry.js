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
    teaches: 'Letter formation and handwriting (US ball-and-stick manuscript)',
    educationalLevel: ['Preschool', 'Pre-kindergarten', 'Kindergarten', 'Grade 1'],
    gamesHeading: 'Practice letters with a game',
    seoTitle: 'Free Alphabet Tracing Worksheet Generator (Printable PDF)',
    seoDescription:
      'Make free printable alphabet tracing worksheets for preschool, pre-K and kindergarten: ball-and-stick letters with stroke order, start dots, themes, US Letter or A4.',
  },
  {
    id: 'name-tracing',
    slug: 'name-tracing-worksheets',
    kind: 'generator',
    status: 'live',
    category: 'handwriting',
    title: 'Name Tracing Worksheets',
    shortTitle: 'Name Tracing',
    ages: 'Ages 3–7',
    summary: "Practice writing a child's own name, with a cut-and-glue name puzzle. Names stay on your device.",
    icon: 'heart',
    gameCategories: ['abc-phonics'],
    teaches: 'Writing one’s own first name in US ball-and-stick manuscript',
    educationalLevel: ['Preschool', 'Pre-kindergarten', 'Kindergarten', 'Grade 1'],
    gamesHeading: 'Practice letters with a game',
    seoTitle: 'Free Name Tracing Worksheet Generator (Printable PDF)',
    seoDescription:
      'Make free printable name tracing worksheets for preschool and kindergarten: trace, fade and write, letter counting and a name puzzle. Make a whole class set at once. Names never leave your device.',
  },
  {
    id: 'phonics',
    slug: 'phonics-worksheets',
    kind: 'generator',
    status: 'live',
    category: 'phonics',
    title: 'Phonics Worksheets',
    shortTitle: 'Phonics',
    ages: 'Ages 4–7',
    summary: 'Beginning and ending sounds, picture-letter matching and short-vowel words, with answer keys.',
    icon: 'sparkle',
    gameCategories: ['abc-phonics'],
    teaches: 'Phonemic awareness and letter-sound correspondence: beginning sounds, ending sounds and short vowels in CVC words',
    educationalLevel: ['Pre-kindergarten', 'Kindergarten', 'Grade 1'],
    gamesHeading: 'Practice sounds with a game',
    seoTitle: 'Free Phonics Worksheet Generator: Beginning Sounds & CVC (PDF)',
    seoDescription:
      'Make free printable phonics worksheets: circle the beginning sound, match pictures to letters, write the first sound, ending sounds and missing short vowels, with answer keys.',
  },
  {
    id: 'counting',
    slug: 'counting-worksheets',
    kind: 'generator',
    status: 'live',
    category: 'math',
    title: 'Counting & Numbers Worksheets',
    shortTitle: 'Counting & Numbers',
    ages: 'Ages 3–7',
    summary: 'Number practice pages, count and circle, count and write, and ten frames, with answer keys.',
    icon: 'star',
    gameCategories: ['counting-numbers'],
    teaches: 'Counting objects, number recognition, writing numerals 0–20 and ten-frame quantities',
    educationalLevel: ['Preschool', 'Pre-kindergarten', 'Kindergarten', 'Grade 1'],
    gamesHeading: 'Practice counting with a game',
    seoTitle: 'Free Counting & Number Worksheet Generator, 0–20 (Printable PDF)',
    seoDescription:
      'Make free printable counting worksheets for preschool and kindergarten: number tracing pages, count and circle, count and write, and ten frames to 20, with themed pictures and answer keys.',
  },
  {
    id: 'flashcards',
    slug: 'printable-flashcards',
    kind: 'generator',
    status: 'live',
    category: 'classroom',
    title: 'Printable Flashcards',
    shortTitle: 'Flashcards',
    ages: 'Ages 2–7',
    summary: 'Letter, number, picture word and sight word cards to print and cut, with optional backs.',
    icon: 'book',
    gameCategories: ['abc-phonics', 'counting-numbers'],
    teaches: 'Letter and number recognition, vocabulary and Dolch sight words',
    educationalLevel: ['Preschool', 'Pre-kindergarten', 'Kindergarten', 'Grade 1'],
    gamesHeading: 'Keep learning with a game',
    seoTitle: 'Free Printable Flashcard Maker: ABC, Numbers & Sight Words (PDF)',
    seoDescription:
      'Make free printable flashcards: alphabet cards with pictures, numbers 0–20 with ten frames, picture words and Dolch sight words. Cut lines and two-sided backs included.',
  },
]

export const liveTools = tools.filter((t) => t.status === 'live')
export const getToolBySlug = (slug) => liveTools.find((t) => t.slug === slug) || null
