/** Server-side landing-page content per tool id (each generator's seo.js). */
import { seo as alphabetTracing } from './generators/alphabet-tracing/seo'

export const toolSeo = {
  'alphabet-tracing': alphabetTracing,
}

/** JSON-LD for a script tag, with "<" escaped so it can never close the tag. */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
