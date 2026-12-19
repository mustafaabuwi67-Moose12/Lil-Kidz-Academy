/**
 * Dolch sight words (E. W. Dolch, "A Basic Sight Vocabulary", The Elementary
 * School Journal, 1936; grade groupings as commonly taught). The 1936 article
 * was not renewed for copyright, and single words are not copyrightable
 * (37 CFR 202.1(a)), so the lists are free to use. Rights notes:
 * lka-worksheet-factory docs/dolch-rights.md.
 *
 * The flashcards maker keeps its own copy of the pre-primer and primer lists
 * so its published worksheets never change.
 */
export const DOLCH = {
  'pre-primer': {
    label: 'Dolch pre-primer (40 words)',
    short: 'Pre-primer',
    words: ['a', 'and', 'away', 'big', 'blue', 'can', 'come', 'down', 'find', 'for', 'funny', 'go', 'help', 'here', 'I', 'in', 'is', 'it', 'jump', 'little', 'look', 'make', 'me', 'my', 'not', 'one', 'play', 'red', 'run', 'said', 'see', 'the', 'three', 'to', 'two', 'up', 'we', 'where', 'yellow', 'you'],
  },
  primer: {
    label: 'Dolch primer (52 words)',
    short: 'Primer',
    words: ['all', 'am', 'are', 'at', 'ate', 'be', 'black', 'brown', 'but', 'came', 'did', 'do', 'eat', 'four', 'get', 'good', 'have', 'he', 'into', 'like', 'must', 'new', 'no', 'now', 'on', 'our', 'out', 'please', 'pretty', 'ran', 'ride', 'saw', 'say', 'she', 'so', 'soon', 'that', 'there', 'they', 'this', 'too', 'under', 'want', 'was', 'well', 'went', 'what', 'white', 'who', 'will', 'with', 'yes'],
  },
  'first-grade': {
    label: 'Dolch first grade (41 words)',
    short: 'First grade',
    words: ['after', 'again', 'an', 'any', 'as', 'ask', 'by', 'could', 'every', 'fly', 'from', 'give', 'going', 'had', 'has', 'her', 'him', 'his', 'how', 'just', 'know', 'let', 'live', 'may', 'of', 'old', 'once', 'open', 'over', 'put', 'round', 'some', 'stop', 'take', 'thank', 'them', 'then', 'think', 'walk', 'were', 'when'],
  },
}
export const DOLCH_LISTS = Object.keys(DOLCH)
export const ALL_DOLCH = DOLCH_LISTS.flatMap((k) => DOLCH[k].words)
