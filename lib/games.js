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
    slug: 'ladybug-spot-count',
    title: 'Ladybug Spot Count',
    description:
      'Count the spots and find the ladybug with just the right number! Each spot glows as it is counted aloud, and the ladybug flies to a daisy. A gentle counting game for numbers 1 to 6.',
    category: 'counting-numbers',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/ladybug-spot-count/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-22',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Listen for the number, like three. Look at the ladybugs and count their spots. Tap the ladybug with three spots, and we count them together! Then it flies to a daisy. You can use the arrow keys and Enter, too.',
    parentTips:
      'Count the spots out loud together and touch each one with a finger as you count. For the youngest, point at the number of dots on the card first. Off screen, count spots, buttons or stickers together, and ask: How many are there? Let your child say the last number counted.',
    learningObjectives: [
      'Count a small set of up to 6 objects, one number for each object',
      'Recognize small quantities (1 to 6) at a glance',
      'Match a spoken number and a numeral to a quantity',
      'Understand that the last number counted tells how many',
    ],
  },
  {
    slug: 'puppy-hop-spots',
    title: 'Puppy Hop Spots',
    description:
      'Help a playful puppy hop on, under, in, next to, behind and in front of a table, a toy box, a dog house and a bush, and learn the little words that tell us where things are.',
    category: 'abc-phonics',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/puppy-hop-spots/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-21',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Listen to where the puppy wants to go, like under the table. Tap the paw spot in that place, and the puppy hops right there! You can use the arrow keys and Enter, too.',
    parentTips:
      'Say the position word together and point to the spot before tapping. Off screen, play the same game with a stuffed toy: put it on the chair, under the blanket, in the basket or behind the door, and let your child give the directions too.',
    learningObjectives: [
      'Understand the position words on, under, in, next to, behind and in front of',
      'Follow a spoken one-step direction',
      'Connect a word to where one thing is compared with another',
      'Name everyday things: table, toy box, dog house and bush',
    ],
  },
  {
    slug: 'bubble-bath-buddies',
    title: 'Bubble Bath Buddies',
    description:
      'Scrub the muddy puppy, bunny and kitty squeaky clean! A calm, bubbly sensory game where toddlers rub away the mud and learn body parts like nose, ear, paw and tummy.',
    category: 'sensory',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/bubble-bath-buddies/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-21',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'A muddy friend jumps into the bubble bath. Look at the picture and find the muddy spot: Scrub the puppy’s nose! Rub it with your finger to make lots of bubbles, or tap it and the sponge scrubs for you. When every spot is clean, the friend gets a warm rinse and a fluffy towel.',
    parentTips:
      'Point to the same body part on yourself and your child: Where is your nose? Where are your ears? Make rubbing motions together and talk about bath time: first we wash, then we rinse, then we dry with a towel. At bath time, give your child a washcloth and play Scrub the tummy! with a toy animal.',
    learningObjectives: [
      'Name everyday body parts: nose, ear, cheek, head, paw, tummy and tail',
      'Find a named body part on an animal friend',
      'Fine-motor rubbing and wiping motions with clear cause and effect',
      'Calm sensory play with bubbles, foam and gentle water sounds',
      'Self-care routine: wash, rinse and dry',
    ],
  },
  {
    slug: 'barnyard-pairs',
    title: 'Barnyard Pairs',
    description:
      'Open the little barn doors and find the animal twins! A gentle memory game where a bunny, chick, kitty, puppy and mouse each hide behind two doors.',
    category: 'memory-puzzles',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/barnyard-pairs/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-19',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'A barn door opens and a friend says hello. Find the other one! Tap a door to peek inside. If it is the twin, they hop to the meadow together. If not, remember who you saw and try another door.',
    parentTips:
      'Say the animal names together and make their sounds. When a door shows the wrong friend, ask: Who was behind that door? Where did we see the kitty? Off screen, play a matching game with pairs of socks, cups or picture cards placed face down, starting with just two pairs.',
    learningObjectives: [
      'Visual memory: remember where each animal was seen',
      'Matching identical pictures (finding the twin)',
      'Naming five familiar animals',
      'Focused attention and turn-by-turn problem solving',
      'Persistence: every peek is useful information, never a mistake',
    ],
  },
  {
    slug: 'shape-hunt-park',
    title: 'Shape Hunt Park',
    description:
      'A sunny 3D park full of friendly everyday things. Find the one that has the shape you hear: a cookie is a circle, a pizza slice is a triangle!',
    category: 'shapes-matching',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/shape-hunt-park/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-19',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Listen for the shape, like circle or triangle. Look at the things in the park and tap the one with that shape. Watch the golden line go all the way around it, and see the shape badge fly to the sign!',
    parentTips:
      'Name the thing and its shape together: "The cookie is a circle!" Trace the edge in the air with your finger as the golden line goes around. Afterwards, go on a shape hunt at home or outside: round plates, square windows, rectangle doors, triangle roofs. Ask your child to find one of each.',
    learningObjectives: [
      'Recognize and name circle, square, triangle, rectangle, star and heart',
      'Spot shapes in everyday objects (seeing the shape inside a real thing)',
      'Tell similar shapes apart (circle and oval, square and rectangle)',
      'Listen to and follow a one-step spoken direction',
    ],
  },
  {
    slug: 'abc-star-pictures',
    title: 'ABC Star Pictures',
    description:
      'Tap the letter stars in ABC order to draw glowing lines across the night sky. Each finished shape becomes a picture that comes to life, from a sailboat to a swimming fish, all the way from A to Z.',
    category: 'abc-phonics',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/abc-star-pictures/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-17',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Look at the stars in the sky. Each star has a letter. Find the letter at the top and tap its star. Go in ABC order: A, then B, then C. When all the stars are joined, a picture appears! Use the arrow keys and Enter to play with a keyboard.',
    parentTips:
      'Sing the alphabet song together as the stars light up: each star plays the next note of the tune. Point to the letter at the top and say its name, then help your child find the same letter on a star. Afterwards, draw your own dot-to-dot on paper with letters A, B, C, or find letters on signs and book covers around the house.',
    learningObjectives: [
      'Say and follow the alphabet in order, from A to Z',
      'Recognize uppercase letters and see their lowercase partners',
      'Match a letter shown in the prompt with the same letter on a star',
      'Practice visual scanning and careful tapping',
      'See how lines join to make shapes and pictures',
    ],
  },
  {
    slug: 'color-splash-garden',
    title: 'Color Splash Garden',
    description:
      "The garden's fruits and vegetables lost their colors! Toddlers pick the right paint pot for each one and watch it splash back to life with a big smile.",
    category: 'colors',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/color-splash-garden/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-16',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Look at the sleepy fruit or vegetable. What color should it be? Tap the paint pot with that color. Splash! It wakes up with its real color. Paint the whole garden!',
    parentTips:
      'Say the food and its color together ("A red strawberry!") and ask your child to find something the same color at home. At snack time, name the colors of real fruits and vegetables, sort them into color groups, or make a rainbow plate together. Some foods come in more than one color (green apples, yellow pears): that\'s a great thing to talk about too.',
    learningObjectives: [
      'Name six colors: red, orange, yellow, green, blue and purple',
      'Match a color with its symbol (heart, triangle, star, square, circle, diamond)',
      'Know the real-world color of common fruits and vegetables',
      'Learn the names of everyday fruits and vegetables',
      'Listen to a question and answer it by choosing',
    ],
  },
  {
    slug: 'buzzy-number-trails',
    title: 'Buzzy Number Trails',
    description:
      'Trace the numbers 1 to 6 with a friendly bee! Follow the dotted trail with your finger, then count the flowers that bloom.',
    category: 'counting-numbers',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/buzzy-number-trails/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-15',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Put your finger on the bee and follow the dots to trace the number. The little arrow shows the way. You can lift your finger and keep going. When the number is done, flowers bloom: count them with the bee! With a keyboard, press Enter and the bee will trace the number for you.',
    parentTips:
      "Trace each number in the air together before your child traces it on screen, and say the number out loud. When the flowers bloom, point and count them one by one. Afterwards, trace numbers in sand, on a steamy window or with a finger on your child's back, and count that many toys, spoons or steps.",
    learningObjectives: [
      'Recognize and name the numerals 1 to 6',
      'Practice the stroke path of each numeral as a first step toward writing numbers',
      'Connect each numeral to a quantity by counting flowers one by one',
      'Build fine-motor control by following a path with a finger',
      'Listen to and follow a simple spoken direction',
    ],
  },
  {
    slug: 'tidy-up-time',
    title: 'Tidy Up Time',
    description:
      'Help tidy a cozy playroom! Hear the name of each everyday thing, then drag it to where it belongs: the toy box, laundry basket, fruit bowl or bath tub.',
    category: 'abc-phonics',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/tidy-up-time/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-14',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      "Let's tidy up! Listen to the name of the thing on the mat. Where does it go? Drag it to its home: toys in the toy box, clothes in the basket, fruit in the bowl and bath things in the tub. You can also tap the right place, or use the arrow keys and Enter.",
    parentTips:
      'Name each thing together and ask what group it belongs to: "A sock! Is it a toy or clothes?" Peek at what is already inside each place for a clue. Afterwards, play the same game at home during real tidy-up time: let your child sort toys, socks and fruit into the right places and say the group words out loud.',
    learningObjectives: [
      'Name everyday objects: ball, block, toy car, sock, shirt, hat, apple, banana, pear, soap, sponge and shampoo',
      'Learn the group words toys, clothes, fruit and bath things',
      'Sort objects into groups by what they are and where they belong',
      'Listen to and follow a simple spoken direction',
      'Practice tidy-up routine language',
    ],
  },
  {
    slug: 'pattern-band-jam',
    title: 'Pattern Band Jam',
    description:
      'A friendly band of instruments plays a repeating pattern: boom, ding, boom, ding... What plays next? Tap the drum, bell, shaker, xylophone or triangle to finish the pattern in this gentle 3D music game for toddlers and preschoolers.',
    category: 'music-dance',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/pattern-band-jam/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-13',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Listen to the band! Each card lights up when its instrument plays: drum, bell, drum, bell. Then a question card waits. What plays next? Tap the instrument that comes next. Tap the question at the top to hear the pattern again. You can also use the arrow keys and Enter.',
    parentTips:
      'Clap or say the pattern together while the cards light up ("boom, ding, boom, ding...") and let your child guess before tapping. Off screen, make sound patterns with pots and spoons, claps and stomps, or toy blocks in two colors, and take turns continuing them. Older children can make up their own pattern for you to finish.',
    learningObjectives: [
      'Recognize and continue repeating patterns (AB, AAB, ABB, ABC)',
      'Auditory discrimination: tell instruments apart by their sound',
      'Musical listening and a steady beat',
      'Instrument vocabulary: drum, bell, shaker, xylophone, triangle',
      'Early math reasoning: predict what comes next',
    ],
  },
  {
    slug: 'hide-and-seek-shells',
    title: 'Hide and Seek Shells',
    description:
      'Sea friends hide inside clam shells on a sunny beach. Watch where they go, then tap the shell to find the crab, the turtle or the whale: a gentle 3D memory game for toddlers and preschoolers.',
    category: 'memory-puzzles',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/hide-and-seek-shells/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-12',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Look! The sea friends are hiding in the shells. Watch them closely. The shells close, and sometimes they move. Where is the turtle? Tap the shell where it is hiding. You can also use the arrow keys and Enter.',
    parentTips:
      'Say each friend\'s name together while the shells are open, then ask your child to point before tapping. When the shells slide, trace the moving shell with your finger. Off screen, hide a toy under one of two or three cups, slowly swap them, and ask "Where did it go?" Talk about real sea animals: which ones have claws, shells or eight arms?',
    learningObjectives: [
      'Visual working memory: remember where each friend is hiding',
      'Visual tracking: follow a shell with the eyes as it moves',
      'Object permanence: a hidden friend is still there',
      'Vocabulary: name six sea animals (crab, fish, turtle, octopus, starfish, whale)',
      'Patience and attention: watch first, then choose',
    ],
  },
  {
    slug: 'surprise-color-eggs',
    title: 'Surprise Color Eggs',
    description:
      "Find the egg in the color you're asked for, watch it wobble and crack, and meet the cute surprise friend inside.",
    category: 'colors',
    ageRange: 'Ages 2–4',
    thumbnail: '/games/surprise-color-eggs/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-11',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Look at the egg at the top. Tap the egg with the same color to crack it open and meet a surprise friend!',
    parentTips:
      'Name the color together before tapping, then name the friend that hatches: "Green! A baby turtle!" Each color also has its own symbol, like a yellow star or a red heart, so point to the symbol too. Afterwards, look for things of the same color around your home.',
    learningObjectives: [
      'Recognize and name six basic colors',
      'Pick out one color from two to four choices',
      'Use symbols as a second clue to match colors',
      'Learn animal names: ladybug, dinosaur, chick, turtle, bluebird, octopus',
      'Understand cause and effect: tap, crack, surprise!',
    ],
  },
  {
    slug: 'peekaboo-shape-houses',
    title: 'Peekaboo Shape Houses',
    description:
      'Each little house is missing a window shaped like a circle, star, heart or square. Drag the matching shape block into the window and a friendly animal peeks out to say hello!',
    category: 'shapes-matching',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/peekaboo-shape-houses/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-11',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Look at the empty window on the house. What shape is it? Find the block with the same shape and drag it into the window. You can also just tap the block. When it fits, the window lights up and a friend peeks out to say hello!',
    parentTips:
      'Name each shape together and trace its outline in the air with your finger. Count the corners: a triangle has three, a square has four, a circle has none. After the game, go on a shape hunt at home: a round plate, a square window, a rectangle door. Cut shapes from paper and let your child match them to outlines you draw.',
    learningObjectives: [
      'Recognize and name basic shapes: circle, square, triangle, star, heart, diamond, rectangle and oval',
      'Match a shape to its outline (visual discrimination and spatial reasoning)',
      'Tell apart look-alike shapes such as circle and oval, square and rectangle',
      'Practice fine motor control by dragging and dropping',
      'Follow a spoken one-step instruction',
    ],
  },
  {
    slug: 'dino-snack-sounds',
    title: 'Dino Snack Sounds',
    description:
      'Feed a friendly dinosaur! Hear a letter sound, then tap the snack that starts with it and watch Dino munch it up and collect a letter block.',
    category: 'abc-phonics',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/dino-snack-sounds/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-10',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Dino is hungry! Listen to the letter sound, like B says buh. Find the snack that starts with that sound and tap it. Dino eats it up and you get a letter block!',
    parentTips:
      'Say each letter sound together, slowly and a little bit stretched: buh, mmm, lll. Point to the letter on the card while you say it. After the game, go on a snack hunt in your kitchen: what starts with buh? Banana, bread, berries! Let your child feed a toy the snacks that start with the same sound.',
    learningObjectives: [
      'Hear and say the sound a letter makes (letter-sound correspondence)',
      'Hear the first sound in a familiar word (initial-sound awareness)',
      'Recognize upper- and lower-case letters (A–W)',
      'Learn snack and fruit vocabulary',
      'Follow a spoken one-step instruction',
    ],
  },
  {
    slug: 'lily-pad-hops',
    title: 'Lily Pad Hops',
    description:
      'Help a little frog hop across the pond! Tap the lily pad with the number shown and count each hop aloud as a water flower blooms.',
    category: 'counting-numbers',
    ageRange: 'Ages 2–5',
    thumbnail: '/games/lily-pad-hops/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-09',
    runtime: 'iframe',
    featured: false,
    aspectRatio: '16/9',
    controls: ['touch', 'mouse', 'keyboard'],
    hasSound: true,
    howToPlay:
      'Look at the number at the top. Tap the lily pad with that number. Watch the frog hop and count with it: one, two, three! A flower blooms on the pad.',
    parentTips:
      'Count each hop out loud together and touch the dots in the corner as they light up. Ask: how many hops to get to pad four? Off screen, make a row of paper lily pads on the floor, number them 1 to 5 and hop along them together, counting every jump.',
    learningObjectives: [
      'Count aloud from 1 to 5',
      'Recognize the numerals 1 to 5',
      'Match a numeral to a quantity of dots',
      'Understand that each step along a number line is one more',
      'Follow a simple spoken instruction',
    ],
  },
  {
    slug: 'rainbow-balloon-pop',
    title: 'Rainbow Balloon Pop',
    description: 'Pop the shiny 3D balloons that match the color at the top, and build a rainbow one color at a time.',
    category: 'colors',
    ageRange: 'Ages 2–4',
    thumbnail: '/games/rainbow-balloon-pop/thumbnail.webp',
    status: 'published',
    publishedDate: '2026-12-08',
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
