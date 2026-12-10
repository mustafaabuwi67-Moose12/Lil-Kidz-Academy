/**
 * Browser loaders for each generator, split into their own bundles so a tool's
 * code downloads only on its own page. Keys are tool ids from lib/teacher-tools/registry.js.
 */
export const generatorLoaders = {
  'alphabet-tracing': () => import('@/lib/teacher-tools/generators/alphabet-tracing').then((m) => m.generator),
}
