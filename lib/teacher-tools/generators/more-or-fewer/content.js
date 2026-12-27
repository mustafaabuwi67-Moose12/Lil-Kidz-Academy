/** More or Fewer content. */
export const GROUP_RANGES = {
  '1-5': { label: '1 to 5', min: 1, max: 5, minDiff: 2 },
  '1-10': { label: '1 to 10', min: 1, max: 10, minDiff: 1 },
}
export const NUMBER_RANGES = {
  '0-10': { label: '0 to 10', min: 0, max: 10 },
  '1-20': { label: '1 to 20', min: 1, max: 20 },
}
/** For numbers to 20. "mixed" is the original page and leaves its settings unchanged. */
export const NUMBER_LEVELS = {
  mixed: { label: 'Mixed', note: 'Small and big numbers together.' },
  challenge: { label: 'Challenge', note: 'Mostly two two-digit numbers, some close together.' },
}

export const ACTIVITIES = {
  'circle-more': { label: 'Circle the group with more', note: 'Two groups of pictures: circle the one with more.', title: 'Which Has More?', subtitle: 'Count each group. Circle the group with more.', groups: true },
  'circle-fewer': { label: 'Circle the group with fewer', note: 'Two groups of pictures: circle the one with fewer.', title: 'Which Has Fewer?', subtitle: 'Count each group. Circle the group with fewer.', groups: true },
  'find-same': { label: 'Find the same number', note: 'Circle the group that has the same number as the first one.', title: 'Find the Same', subtitle: 'Count the first group. Circle the group with the same number.', groups: true },
  'number-more': { label: 'Circle the bigger number', note: 'Two numbers: circle the one that is more.', title: 'Which Number Is More?', subtitle: 'Read both numbers. Circle the number that is more.', groups: false },
  'number-less': { label: 'Circle the smaller number', note: 'Two numbers: circle the one that is less.', title: 'Which Number Is Less?', subtitle: 'Read both numbers. Circle the number that is less.', groups: false },
}
