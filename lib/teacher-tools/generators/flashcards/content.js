/**
 * Flashcard content. Sight words are the Dolch pre-primer and primer lists
 * (E. W. Dolch, 1936/1948; public domain), the most widely used US lists.
 */
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
export const NUMBERS = Array.from({ length: 21 }, (_, i) => String(i))

export const SIGHT_WORDS = {
  'pre-primer': { label: 'Dolch pre-primer (40 words)', words: ['a', 'and', 'away', 'big', 'blue', 'can', 'come', 'down', 'find', 'for', 'funny', 'go', 'help', 'here', 'I', 'in', 'is', 'it', 'jump', 'little', 'look', 'make', 'me', 'my', 'not', 'one', 'play', 'red', 'run', 'said', 'see', 'the', 'three', 'to', 'two', 'up', 'we', 'where', 'yellow', 'you'] },
  primer: { label: 'Dolch primer (52 words)', words: ['all', 'am', 'are', 'at', 'ate', 'be', 'black', 'brown', 'but', 'came', 'did', 'do', 'eat', 'four', 'get', 'good', 'have', 'he', 'into', 'like', 'must', 'new', 'no', 'now', 'on', 'our', 'out', 'please', 'pretty', 'ran', 'ride', 'saw', 'say', 'she', 'so', 'soon', 'that', 'there', 'they', 'this', 'too', 'under', 'want', 'was', 'well', 'went', 'what', 'white', 'who', 'will', 'with', 'yes'] },
}

export const SETS = {
  letters: { label: 'Letters with pictures', note: 'Aa, with a picture and word.', title: 'Letter Flashcards' },
  uppercase: { label: 'Uppercase letters', note: 'A B C', title: 'Uppercase Letter Cards' },
  lowercase: { label: 'Lowercase letters', note: 'a b c', title: 'Lowercase Letter Cards' },
  numbers: { label: 'Numbers 0–20', note: 'Numeral and word, with ten frames on the backs.', title: 'Number Flashcards' },
  pictures: { label: 'Picture words', note: 'A picture and its word, by theme.', title: 'Picture Word Cards' },
  'sight-words': { label: 'Sight words', note: 'Dolch pre-primer and primer lists.', title: 'Sight Word Cards' },
}
