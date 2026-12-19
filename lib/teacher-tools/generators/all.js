/**
 * Every generator, loaded together. Used by the Worksheet Library build
 * (scripts/worksheets) to render library PDFs. The website itself loads each
 * generator on demand (components/teacher-tools/generators.js).
 */
import { generator as alphabetTracing } from './alphabet-tracing'
import { generator as counting } from './counting'
import { generator as flashcards } from './flashcards'
import { generator as nameTracing } from './name-tracing'
import { generator as phonics } from './phonics'
import { generator as shapes } from './shapes'
import { generator as patterns } from './patterns'
import { generator as moreOrFewer } from './more-or-fewer'
import { generator as sightWords } from './sight-words'
import { generator as numberTracing } from './number-tracing'
import { generator as certificates } from './certificates'

export const generators = {
  'alphabet-tracing': alphabetTracing,
  'name-tracing': nameTracing,
  phonics,
  counting,
  flashcards,
  shapes,
  patterns,
  'more-or-fewer': moreOrFewer,
  'sight-words': sightWords,
  'number-tracing': numberTracing,
  certificates,
}
