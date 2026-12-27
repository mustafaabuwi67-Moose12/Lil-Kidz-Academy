/**
 * WORKSHEET LIBRARY TAXONOMY
 * ---------------------------------------------------------------------------
 * The fixed vocabulary every library worksheet is described with. The
 * library's filters are built from it, but a filter or value is only shown
 * when at least one published worksheet uses it: nothing empty or unfinished
 * ever appears on the website.
 *
 * Subjects cover the planned range (alphabet to early math). A subject with
 * no generator yet simply has no worksheets, so it stays hidden until one
 * is built and its first worksheets are approved.
 */
export const SUBJECTS = [
  { id: 'alphabet', label: 'Alphabet', area: 'Literacy' },
  { id: 'handwriting', label: 'Handwriting', area: 'Literacy' },
  { id: 'phonics', label: 'Phonics', area: 'Literacy' },
  { id: 'sight-words', label: 'Sight Words', area: 'Literacy' },
  { id: 'reading', label: 'Reading', area: 'Literacy' },
  { id: 'counting', label: 'Counting & Numbers', area: 'Math' },
  { id: 'shapes', label: 'Shapes', area: 'Math' },
  { id: 'patterns', label: 'Patterns', area: 'Math' },
  { id: 'early-math', label: 'Early Math', area: 'Math' },
  { id: 'coloring', label: 'Coloring', area: 'Art & fine motor' },
  { id: 'classroom', label: 'Classroom & Rewards', area: 'Classroom' },
]

export const OBJECTIVES = [
  { id: 'letter-recognition', subject: 'alphabet', label: 'Recognize uppercase and lowercase letters' },
  { id: 'letter-formation', subject: 'handwriting', label: 'Form letters with the correct strokes' },
  { id: 'number-formation', subject: 'handwriting', label: 'Write numerals with the correct strokes' },
  { id: 'beginning-sounds', subject: 'phonics', label: 'Hear and match beginning sounds' },
  { id: 'ending-sounds', subject: 'phonics', label: 'Hear and match ending sounds' },
  { id: 'short-vowels', subject: 'phonics', label: 'Identify short vowels in CVC words' },
  { id: 'letter-sound-match', subject: 'phonics', label: 'Connect letters with their sounds' },
  { id: 'sight-word-recognition', subject: 'sight-words', label: 'Read high-frequency sight words' },
  { id: 'read-cvc-words', subject: 'reading', label: 'Read short consonant-vowel-consonant words' },
  { id: 'count-objects', subject: 'counting', label: 'Count objects one by one' },
  { id: 'number-recognition', subject: 'counting', label: 'Recognize numerals and number words' },
  { id: 'ten-frames', subject: 'counting', label: 'Show and read amounts in ten frames' },
  { id: 'number-order', subject: 'counting', label: 'Put numbers in order: before, after, missing numbers' },
  { id: 'identify-shapes', subject: 'shapes', label: 'Name and identify shapes' },
  { id: 'complete-patterns', subject: 'patterns', label: 'Copy, extend and complete patterns' },
  { id: 'compare-quantities', subject: 'early-math', label: 'Compare amounts: more, fewer, same' },
  { id: 'fine-motor', subject: 'coloring', label: 'Build fine motor control' },
  { id: 'celebrate-progress', subject: 'classroom', label: 'Celebrate effort, kindness and milestones' },
  { id: 'build-routines', subject: 'classroom', label: 'Build routines and positive habits' },
]

export const AGES = [
  { id: '3-4', label: 'Ages 3–4' },
  { id: '4-5', label: 'Ages 4–5' },
  { id: '5-6', label: 'Ages 5–6' },
  { id: '6-7', label: 'Ages 6–7' },
]

export const GRADES = [
  { id: 'preschool', label: 'Preschool', schema: 'Preschool' },
  { id: 'pre-k', label: 'Pre-K', schema: 'Pre-kindergarten' },
  { id: 'kindergarten', label: 'Kindergarten', schema: 'Kindergarten' },
  { id: 'grade-1', label: '1st grade', schema: 'Grade 1' },
]

export const DIFFICULTIES = [
  { id: 'beginner', label: 'Getting started' },
  { id: 'developing', label: 'Practicing' },
  { id: 'confident', label: 'Ready for more' },
]

export const SEASONS = [
  { id: 'back-to-school', label: 'Back to school' },
  { id: 'fall', label: 'Fall' },
  { id: 'halloween', label: 'Halloween' },
  { id: 'thanksgiving', label: 'Thanksgiving' },
  { id: 'winter', label: 'Winter' },
  { id: 'christmas', label: 'Christmas' },
  { id: 'valentines-day', label: "Valentine's Day" },
  { id: 'spring', label: 'Spring' },
  { id: 'summer', label: 'Summer' },
]

export const FORMATS = [
  { id: 'worksheet', label: 'Worksheet' },
  { id: 'practice-pack', label: 'Practice pack' },
  { id: 'flashcards', label: 'Flashcards' },
]

export const PRINT_MODES = [
  { id: 'color', label: 'Color' },
  { id: 'bw', label: 'Black & white' },
]

/**
 * Worksheet makers whose worksheets the library accepts, and what families can change in each
 * (shown on the worksheet's page). The release check refuses every other maker, and the private
 * Worksheet Factory plans only these. Add a maker here only when its worksheets have been tested
 * from planning to the published page. Name Tracing never belongs here: names stay on the
 * family's device.
 */
export const LIBRARY_TOOLS = [
  { id: 'alphabet-tracing', customize: 'any letters' },
  { id: 'phonics', customize: 'different letters and activities' },
  { id: 'counting', customize: 'different numbers and activities' },
  { id: 'flashcards', customize: 'other letters, numbers or word lists' },
  { id: 'sight-words', customize: 'other sight words and activities' },
  { id: 'more-or-fewer', customize: 'different amounts and activities' },
  { id: 'shapes', customize: 'other shapes and activities' },
  { id: 'patterns', customize: 'other patterns, shapes and pictures' },
  { id: 'number-tracing', customize: 'other numbers, number lines and activities' },
]

/**
 * Membership tiers (metadata only: there are no accounts or payments yet).
 * Every worksheet names the tier it belongs to. Only `free` worksheets can be
 * published, because the files in public/ can be downloaded by anyone.
 * Teacher Pro and School Pro worksheets will need sign-in and private file
 * storage first; see docs/worksheets/architecture.md ("Memberships").
 */
export const ACCESS_TIERS = [
  { id: 'free', label: 'Free', public: true },
  { id: 'teacher-pro', label: 'Teacher Pro', public: false },
  { id: 'school-pro', label: 'School Pro', public: false },
]

const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]))
export const TAXONOMY = {
  subject: byId(SUBJECTS),
  objective: byId(OBJECTIVES),
  age: byId(AGES),
  grade: byId(GRADES),
  difficulty: byId(DIFFICULTIES),
  season: byId(SEASONS),
  format: byId(FORMATS),
  print: byId(PRINT_MODES),
  access: byId(ACCESS_TIERS),
}
export const label = (kind, id) => TAXONOMY[kind]?.[id]?.label || id
