/** Server-side landing-page content per tool id (each generator's seo.js). */
import { seo as alphabetTracing } from './generators/alphabet-tracing/seo'
import { seo as counting } from './generators/counting/seo'
import { seo as flashcards } from './generators/flashcards/seo'
import { seo as nameTracing } from './generators/name-tracing/seo'
import { seo as phonics } from './generators/phonics/seo'
import { seo as shapes } from './generators/shapes/seo'
import { seo as patterns } from './generators/patterns/seo'
import { seo as moreOrFewer } from './generators/more-or-fewer/seo'
import { seo as sightWords } from './generators/sight-words/seo'
import { seo as numberTracing } from './generators/number-tracing/seo'
import { seo as certificates } from './generators/certificates/seo'

export const toolSeo = {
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

/** JSON-LD for a script tag, with "<" escaped so it can never close the tag. */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
