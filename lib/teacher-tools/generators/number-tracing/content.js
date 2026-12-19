/** Number Tracing & Number Lines content. */
export const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
export const NUMBERS = NUMBER_WORDS.map((_, i) => String(i))

export const RANGES = {
  '0-10': { label: '0 to 10', min: 0, max: 10 },
  '0-20': { label: '0 to 20', min: 0, max: 20 },
}

export const ACTIVITIES = {
  'trace-numbers': { label: 'Trace the numbers', note: 'A row for each number: a model with stroke order, then trace and write.', title: 'Trace the Numbers', subtitle: 'Follow the numbered strokes. Trace, then write on your own.' },
  'missing-numbers': { label: 'Missing numbers', note: 'Count along the row and write the missing numbers.', title: 'Missing Numbers', subtitle: 'Count along. Write the missing numbers.' },
  'before-after': { label: 'Before and after', note: 'Write the number that comes just before and just after.', title: 'Before and After', subtitle: 'Write the number that comes before and the number that comes after.' },
  'number-line': { label: 'Number lines', note: 'Fill in the missing numbers on each number line.', title: 'Number Lines', subtitle: 'Count along the number line. Write the missing numbers.' },
}
