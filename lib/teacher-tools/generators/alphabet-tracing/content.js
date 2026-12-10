/**
 * Educational content for Alphabet Tracing.
 *
 * Example words were chosen so the letter's most common beginning sound is
 * the first sound of the word: short vowels for A E I O U (apple, egg, igloo,
 * octopus, umbrella), hard C and G (cat, goat), and no words that start with a
 * blend, a digraph or a silent letter (no "ship", "knee", "whale", "giraffe",
 * "xylophone"). X appears at the END of common words, so its words are
 * ending-sound words. Q is taught with its partner U (/kw/).
 */
export const LETTER_WORDS = {
  A: ['apple', 'ant', 'alligator'],
  B: ['bus', 'ball', 'bear'],
  C: ['carrot', 'cat', 'cup'],
  D: ['dinosaur', 'dog', 'duck'],
  E: ['elephant', 'egg', 'elbow'],
  F: ['fish', 'fox', 'fan'],
  G: ['goat', 'gift', 'gum'],
  H: ['hat', 'horse', 'hand'],
  I: ['igloo', 'insect', 'inch'],
  J: ['jam', 'jet', 'jellyfish'],
  K: ['kite', 'key', 'kangaroo'],
  L: ['lion', 'leaf', 'lamp'],
  M: ['moon', 'mouse', 'mitten'],
  N: ['nest', 'nose', 'net'],
  O: ['octopus', 'otter', 'olive'],
  P: ['pencil', 'pumpkin', 'pig'],
  Q: ['queen', 'quilt', 'quack'],
  R: ['rocket', 'rabbit', 'ring'],
  S: ['sun', 'sock', 'seal'],
  T: ['tiger', 'turtle', 'table'],
  U: ['umbrella', 'up', 'under'],
  V: ['van', 'vest', 'violin'],
  W: ['wagon', 'web', 'worm'],
  X: ['box', 'fox', 'six'],
  Y: ['yarn', 'yo-yo', 'yak'],
  Z: ['zebra', 'zipper', 'zoo'],
}

/** Letters whose example words show the sound somewhere other than the start. */
export const ENDING_SOUND_LETTERS = new Set(['X'])

export const ALPHABET = Object.keys(LETTER_WORDS)
