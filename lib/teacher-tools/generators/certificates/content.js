/**
 * Certificates & Reward Charts content. Written for preschool to first grade:
 * short, positive, about effort and kindness. No child is ever named here.
 *
 * `tier` marks choices planned for Teacher Pro / School Pro (lib/teacher-tools/membership.js).
 * They are not shown and normalize() refuses them while paid access is off.
 */
export const KINDS = {
  certificate: { label: 'Certificate', note: 'An award to give a child, one or two to a page.' },
  'sticker-chart': { label: 'Sticker chart', note: 'One goal, 10 to 30 spaces for stickers or stamps.' },
  'weekly-chart': { label: 'Weekly reward chart', note: 'Up to 6 goals across the days of the week.' },
}

export const AWARDS = {
  'star-student': { label: 'Star Student', reason: 'for shining bright at school every day' },
  'great-job': { label: 'Great Job!', reason: 'for great work and a great attitude' },
  'super-reader': { label: 'Super Reader', reason: 'for reading and loving books' },
  'alphabet-champion': { label: 'Alphabet Champion', reason: 'for learning the letters from A to Z' },
  'sight-word-star': { label: 'Sight Word Superstar', reason: 'for reading so many sight words' },
  'counting-star': { label: 'Counting Star', reason: 'for great counting and number work' },
  'handwriting-hero': { label: 'Handwriting Hero', reason: 'for careful, neat letters' },
  'hard-worker': { label: 'Hard Worker', reason: 'for trying your best and never giving up' },
  kindness: { label: 'Kindness Award', reason: 'for being kind and caring to others' },
  'good-friend': { label: 'Good Friend Award', reason: 'for sharing, taking turns and playing fair' },
  'great-listener': { label: 'Great Listener', reason: 'for listening carefully and following directions' },
  'super-helper': { label: 'Super Helper', reason: 'for always lending a helping hand' },
  'perfect-attendance': { label: 'Perfect Attendance', reason: 'for coming to school every day' },
  '100-days': { label: '100 Days of School', reason: 'for learning and growing for 100 days' },
  'preschool-graduate': { label: 'Preschool Graduate', reason: 'for finishing preschool. Hooray!' },
  'pre-k-graduate': { label: 'Pre-K Graduate', reason: 'for finishing pre-K. Hooray!' },
  'kindergarten-graduate': { label: 'Kindergarten Graduate', reason: 'for finishing kindergarten. Hooray!' },
  // Planned for Teacher Pro (hidden while paid access is off).
  custom: { label: 'Write your own award', reason: '', tier: 'teacher-pro' },
}

export const GOALS = {
  reading: { label: 'I read a book' },
  teeth: { label: 'I brushed my teeth' },
  listening: { label: 'I listened carefully' },
  tidy: { label: 'I tidied up' },
  practice: { label: 'I did my practice' },
  kind: { label: 'I was kind' },
  dressed: { label: 'I got dressed' },
  bedtime: { label: 'I went to bed on time' },
  'new-food': { label: 'I tried a new food' },
  potty: { label: 'I used the potty' },
  helping: { label: 'I helped' },
  'hands-washed': { label: 'I washed my hands' },
}
/** Goal id meaning "an empty line to write your own goal by hand". */
export const WRITE_IN = 'write-in'

export const SPACES = [10, 15, 20, 30]

export const DAY_SETS = {
  school: { label: 'Monday to Friday', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  week: { label: 'All 7 days', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
}

/** Certificate borders. Exclusive borders are planned for Teacher Pro. */
export const BORDERS = {
  stars: { label: 'Stars' },
  ribbon: { label: 'Ribbon and theme' },
  gold: { label: 'Gold seal (exclusive)', tier: 'teacher-pro' },
}

export const MAX_WEEKLY_GOALS = 6
export const MAX_NAME_LENGTH = 24
