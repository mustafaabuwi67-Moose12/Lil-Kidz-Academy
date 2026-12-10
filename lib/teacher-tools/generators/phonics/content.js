/**
 * Phonics content rules. Pictures come from the learning-asset library and are
 * chosen by their recorded sounds (learning-assets/manifest.json), never by
 * spelling alone, so every task matches what children hear:
 *   - beginning sounds use only words that start with the letter's most common
 *     single sound (no blends such as st-, digraphs such as sh-, soft c or g,
 *     or long vowels);
 *   - ending sounds use only words whose last sound is one consonant spelled
 *     by the last letter (no x = /ks/, silent e or -ck);
 *   - missing-vowel tasks use consonant-vowel-consonant words with a short vowel.
 */
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
export const VOWELS = ['a', 'e', 'i', 'o', 'u']

/**
 * Letters that can spell the same first or last sound in early reading. They are
 * never offered together as answer choices, so each question has one right answer.
 */
export const SOUND_ALIKE = {
  c: ['k', 'q', 's'],
  k: ['c', 'q'],
  q: ['c', 'k'],
  s: ['c', 'z'],
  z: ['s'],
  g: ['j'],
  j: ['g'],
}

/** Letters never used as distractors (x rarely starts a word with its usual sound). */
export const NEVER_DISTRACT = ['x']

export const ACTIVITIES = {
  'circle-beginning': { label: 'Circle the beginning sound', note: 'Say the picture name and circle its first letter.', use: 'beginning-sound', title: 'Beginning Sounds', subtitle: 'Say the picture name. Circle the letter it starts with.' },
  'match-beginning': { label: 'Match pictures to letters', note: 'Draw a line from each picture to its first letter.', use: 'beginning-sound', title: 'Match the Sounds', subtitle: 'Say the picture name. Draw a line to the letter it starts with.' },
  'write-beginning': { label: 'Write the beginning letter', note: 'Write the missing first letter of each word.', use: 'beginning-sound', title: 'Write the First Sound', subtitle: 'Say the picture name. Write the letter it starts with.' },
  'circle-ending': { label: 'Circle the ending sound', note: 'Say the picture name and circle its last letter.', use: 'ending-sound', title: 'Ending Sounds', subtitle: 'Say the picture name. Circle the letter it ends with.' },
  'cvc-vowel': { label: 'Fill in the missing vowel', note: 'Short vowel words: cat, bed, pig, dog, sun.', use: 'cvc', title: 'Missing Vowels', subtitle: 'Say the word. Write the missing vowel: a, e, i, o or u.' },
}
