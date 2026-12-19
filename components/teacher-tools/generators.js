/**
 * Browser loaders for each generator, split into their own bundles so a tool's
 * code downloads only on its own page. Keys are tool ids from lib/teacher-tools/registry.js.
 */
export const generatorLoaders = {
  'alphabet-tracing': () => import('@/lib/teacher-tools/generators/alphabet-tracing').then((m) => m.generator),
  'name-tracing': () => import('@/lib/teacher-tools/generators/name-tracing').then((m) => m.generator),
  phonics: () => import('@/lib/teacher-tools/generators/phonics').then((m) => m.generator),
  counting: () => import('@/lib/teacher-tools/generators/counting').then((m) => m.generator),
  flashcards: () => import('@/lib/teacher-tools/generators/flashcards').then((m) => m.generator),
  'shapes': () => import('@/lib/teacher-tools/generators/shapes').then((m) => m.generator),
  'patterns': () => import('@/lib/teacher-tools/generators/patterns').then((m) => m.generator),
  'more-or-fewer': () => import('@/lib/teacher-tools/generators/more-or-fewer').then((m) => m.generator),
  'sight-words': () => import('@/lib/teacher-tools/generators/sight-words').then((m) => m.generator),
  'number-tracing': () => import('@/lib/teacher-tools/generators/number-tracing').then((m) => m.generator),
  certificates: () => import('@/lib/teacher-tools/generators/certificates').then((m) => m.generator),
}
