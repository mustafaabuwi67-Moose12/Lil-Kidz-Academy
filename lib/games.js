/**
 * KIDS GAMES CATALOG (configuration only)
 * ---------------------------------------------------------------------------
 * The single place to list games. Everything else is generated from it:
 *   - the /games library (with category filters and a Featured row),
 *   - one page per game at /games/<slug>,
 *   - "More games to try" on each game page,
 *   - the homepage "Play & Learn" row,
 *   - sitemap.xml.
 *
 * Full developer guide: docs/adding-games.md
 *
 * Each game lives in its own folder:
 *   games/<slug>/          source code + bundled assets (sounds, textures, models)
 *   public/games/<slug>/   thumbnail, plus standalone HTML5 builds (iframe games)
 *
 * Drafts are shown only when running `npm run dev`. Production builds leave them
 * out of every page, the library, related games, the homepage and the sitemap.
 *
 * Child-safety rules for every game (see docs/adding-games.md): no accounts, no
 * personal information, no chat or user-generated content, no ads or tracking,
 * no purchases, no requests to other websites, and no cookies or browser
 * storage without a privacy review first.
 *
 * Helper functions that read this file live in lib/gameCatalog.js.
 */

/** Game categories, in display order. `icon` maps to components/CategoryIcon. */
export const gameCategories = [
  {
    id: 'colors',
    title: 'Colors',
    description: 'Name, match and sort colors through bright, playful challenges.',
    icon: 'colors',
    color: 'violet',
  },
  {
    id: 'abc-phonics',
    title: 'ABC & Phonics',
    description: 'Letter recognition and beginning sounds, one friendly letter at a time.',
    icon: 'abcs',
    color: 'rose',
  },
  {
    id: 'counting-numbers',
    title: 'Counting & Numbers',
    description: 'Count, compare and recognize numbers with things little ones love.',
    icon: 'numbers',
    color: 'sky',
  },
  {
    id: 'shapes-matching',
    title: 'Shapes & Matching',
    description: 'Spot, sort and match shapes and pictures to build early reasoning.',
    icon: 'shapes',
    color: 'emerald',
  },
  {
    id: 'music-dance',
    title: 'Music & Dance',
    description: 'Rhythm, sounds and movement games that get little bodies moving.',
    icon: 'music',
    color: 'amber',
  },
  {
    id: 'sensory',
    title: 'Sensory Games',
    description: 'Calm, cause-and-effect play with gentle colors, sounds and motion.',
    icon: 'sensory',
    color: 'teal',
  },
  {
    id: 'memory-puzzles',
    title: 'Memory & Puzzles',
    description: 'Simple memory, sequencing and puzzle play for growing minds.',
    icon: 'memory',
    color: 'orange',
  },
]

/**
 * GAMES
 *
 * Required fields:
 *   slug               URL name: /games/<slug>. Lowercase letters, numbers and hyphens.
 *                      Must match the game's folder name.
 *   title              Display title.
 *   description        One or two sentences for cards and search results.
 *   category           One of the gameCategories ids above.
 *   ageRange           e.g. 'Ages 2–4'.
 *   thumbnail          '/games/<slug>/thumbnail.webp' (16:10, about 1200 × 750 px).
 *   status             'draft' | 'published'. Only published games appear on the live site.
 *   controls           Inputs the game supports: any of 'touch', 'mouse', 'keyboard'.
 *   howToPlay          Short, read-aloud instructions for children.
 *   parentTips         Guidance for grown-ups playing along.
 *   learningObjectives List of what the game practices.
 *
 * Optional fields:
 *   runtime            'module' (default): code in games/<slug>/index.jsx or index.js.
 *                      'iframe': a finished standalone HTML5 build in public/games/<slug>/,
 *                      run in a locked-down sandbox (see docs/adding-games.md).
 *   entry              iframe games only: the start file inside public/games/<slug>/.
 *                      Default 'index.html'.
 *   featured           true to show in the Featured row and first on the homepage.
 *   publishedDate      'YYYY-MM-DD'. Newest games are listed first; also used by the sitemap.
 *   aspectRatio        Game area shape, e.g. '16/9' (default), '4/3', '1/1'.
 *   hasSound           Default true. false hides the sound button.
 *
 * Example (not a real game):
 *   {
 *     slug: 'rainbow-balloon-pop',
 *     title: 'Rainbow Balloon Pop',
 *     description: 'Pop the balloon that matches the color you hear.',
 *     category: 'colors',
 *     ageRange: 'Ages 2–4',
 *     thumbnail: '/games/rainbow-balloon-pop/thumbnail.webp',
 *     status: 'draft',
 *     featured: true,
 *     publishedDate: '2027-01-15',
 *     controls: ['touch', 'mouse', 'keyboard'],
 *     howToPlay: 'Listen for a color, then tap the balloon that matches!',
 *     parentTips: 'Say each color together, then ask your child to find it around the room.',
 *     learningObjectives: ['Recognize and name basic colors', 'Practice listening and following directions'],
 *   },
 */
export const games = [
  {
    slug: 'rainbow-balloon-pop',
    title: 'Rainbow Balloon Pop',
    description: 'Pop the shiny 3D balloons that match the color at the top, and build a rainbow one color at a time.',
    category: 'colors',
    ageRange: 'Ages 2–4',
    thumbnail: '/games/rainbow-balloon-pop/thumbnail.webp',
    // Draft until the privacy/COPPA review is complete and publishing is approved.
    // When publishing: set status to 'published' and add publishedDate: 'YYYY-MM-DD'.
    status: 'draft',
    runtime: 'iframe',
    featured: true,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay: 'Look at the balloon at the top. Pop all the balloons that match it!',
    parentTips:
      'Say each color name together, and point to the symbol on the balloon too. After playing, go on a color hunt around the room: "Can you find something red?"',
    learningObjectives: [
      'Recognize and name six basic colors',
      'Match by color, with symbols as a second clue',
      'Count to three, one tap per number',
      'Learn the order of the colors in a rainbow',
      'Follow a simple spoken direction',
      'Practice tapping on purpose (hand-eye coordination)',
    ],
  },
]
