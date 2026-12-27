/**
 * Categories for coloring pages and drawing lessons (no imports: also read by the checks).
 *
 * Every category works as a filter as soon as one resource uses it. A category
 * page needs 12 published resources AND a `pages.coloring` or `pages.lessons`
 * entry below, written for that page alone. Do not add an entry just to have a page.
 */
export const CATEGORIES = [
  {
    id: 'animals',
    label: 'Animals',
    pages: {
      coloring: {
        title: 'Animal Coloring Pages',
        seoTitle: 'Animal Coloring Pages: Free Printables for Kids',
        seoDescription: 'Print free animal coloring pages with big shapes and thick lines for small hands. Pick a pond, forest, garden or ocean friend in US Letter or A4.',
        intro: [
          'Most children have a favorite animal long before they have a favorite color. These pages start there: one friendly animal at a time, drawn large, with room to stay inside the lines or happily cross them.',
          'Each page comes with a few true things about the animal, so coloring can turn into a chat about where it lives, what it eats and how it moves.',
        ],
        ideasTitle: 'Three ways to use a stack of animal pages',
        ideas: [
          { title: 'Sort by home', text: 'Lay the finished animals on the floor and sort them: who lives in water, who lives in trees, who lives in a garden?' },
          { title: 'Make an animal alphabet', text: 'Write the first letter of the animal in a corner of each page and put the pictures in ABC order.' },
          { title: 'Act it out', text: 'Before coloring, move like the animal for ten seconds. Hopping, waddling and flapping make sitting still afterwards much easier.' },
        ],
      },
      lessons: {
        title: 'How to Draw Animals',
        seoTitle: 'How to Draw Animals: Easy Steps for Kids',
        seoDescription: 'Easy animal drawing lessons for young children. Every animal starts with a simple shape and grows one step at a time, with a practice sheet to print.',
        intro: [
          'Nearly every animal hides a circle or an egg shape. Find that first and the rest is ears, legs and a tail, added one at a time.',
          'Start with an animal that has few parts, then try one with wings or a trunk. Each step adds only a few lines, so it is always clear what comes next.',
        ],
        ideasTitle: 'Make the animals your own',
        ideas: [
          { title: 'Change the face', text: 'Same animal, new mood: sleepy eyes, a surprised mouth, one raised eyebrow.' },
          { title: 'Build a family', text: 'Draw the same animal big, medium and small. Now there is a story to tell.' },
          { title: 'Give it a home', text: 'A line for the ground, a wavy line for water or a branch is all the background a drawing needs.' },
        ],
      },
    },
  },
  { id: 'pets', label: 'Pets' },
  { id: 'forest', label: 'Forest' },
  { id: 'ocean', label: 'Ocean' },
  { id: 'bugs', label: 'Bugs & Butterflies' },
  { id: 'dinosaurs', label: 'Dinosaurs' },
  { id: 'fantasy', label: 'Unicorns & Fantasy' },
  { id: 'food', label: 'Food' },
  { id: 'vehicles', label: 'Things That Go' },
  { id: 'nature', label: 'Flowers & Nature' },
  { id: 'holidays', label: 'Holidays' },
]

/** Addresses that can never belong to a resource. `cute` stays closed (owner decision). */
export const RESERVED_SLUGS = ['cute', 'files', 'page', 'all', 'search', 'new', ...CATEGORIES.map((c) => c.id)]

export const CREATIVE_AGES = [
  { id: '3-4', label: 'Ages 3–4' },
  { id: '4-5', label: 'Ages 4–5' },
  { id: '5-6', label: 'Ages 5–6' },
  { id: '6-7', label: 'Ages 6–7' },
]
