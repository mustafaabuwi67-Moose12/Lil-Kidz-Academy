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

export const generators = {
  'alphabet-tracing': alphabetTracing,
  'name-tracing': nameTracing,
  phonics,
  counting,
  flashcards,
}
