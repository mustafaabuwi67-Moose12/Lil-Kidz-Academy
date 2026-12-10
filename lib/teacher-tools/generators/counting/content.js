/** Counting & Numbers content. */
export const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
export const NUMBERS = NUMBER_WORDS.map((_, i) => String(i))

export const RANGES = {
  '1-5': { label: '1 to 5', min: 1, max: 5 },
  '1-10': { label: '1 to 10', min: 1, max: 10 },
  '0-10': { label: '0 to 10', min: 0, max: 10 },
  '11-20': { label: '11 to 20', min: 11, max: 20 },
  '1-20': { label: '1 to 20', min: 1, max: 20 },
}

export const ACTIVITIES = {
  'number-practice': { label: 'Number practice pages', note: 'One page per number: trace it, count it, color the ten frame.', title: 'Number', subtitle: 'Trace the number. Count and color.' },
  'count-circle': { label: 'Count and circle', note: 'Count the pictures and circle the right number.', title: 'Count and Circle', subtitle: 'Count the pictures. Circle the number.' },
  'count-write': { label: 'Count and write', note: 'Count the pictures and write how many.', title: 'Count and Write', subtitle: 'Count the pictures. Write the number.' },
  'ten-frames': { label: 'Ten frames: how many?', note: 'Count the dots in each ten frame and write the number.', title: 'How Many?', subtitle: 'Count the dots in the ten frame. Write the number.' },
}
