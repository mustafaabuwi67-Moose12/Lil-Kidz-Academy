/** Server-side landing-page content per tool id (each generator's seo.js). */
import { seo as alphabetTracing } from './generators/alphabet-tracing/seo'
import { seo as counting } from './generators/counting/seo'
import { seo as flashcards } from './generators/flashcards/seo'
import { seo as nameTracing } from './generators/name-tracing/seo'
import { seo as phonics } from './generators/phonics/seo'

export const toolSeo = {
  'alphabet-tracing': alphabetTracing,
  'name-tracing': nameTracing,
  phonics,
  counting,
  flashcards,
}

/** JSON-LD for a script tag, with "<" escaped so it can never close the tag. */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
