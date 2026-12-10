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
}
