/**
 * What pictures are called. No imports, so checks can load it on its own.
 *
 * ALSO_CALLED: other names a child may give a picture. A question never offers
 * the first (or last) letter of one of them as a wrong answer: a child who says
 * "ship" for the boat must not find an s to circle.
 */
export const ALSO_CALLED = {
  ant: ['bug', 'insect'],
  bag: ['purse', 'sack'],
  bat: ['animal'],
  bear: ['grizzly'],
  bee: ['bumblebee', 'wasp', 'insect', 'honeybee'],
  bird: ['robin'],
  boat: ['ship', 'sailboat'],
  bun: ['hamburger', 'bread', 'roll', 'sandwich'],
  bus: ['school bus'],
  can: ['soup', 'tin'],
  cap: ['hat', 'baseball cap'],
  car: ['taxi'],
  cat: ['kitten', 'kitty', 'tiger'],
  crab: ['lobster'],
  cub: ['bear', 'teddy bear'],
  cup: ['tea', 'mug', 'coffee', 'hot chocolate'],
  dinosaur: ['brontosaurus', 'long neck'],
  dog: ['puppy'],
  fish: ['goldfish'],
  fox: ['wolf'],
  gift: ['present', 'box'],
  gum: ['bubble gum'],
  hat: ['sun hat'],
  hen: ['chicken', 'rooster', 'bird'],
  hippo: ['rhino'],
  horse: ['pony'],
  hut: ['house', 'tent'],
  jellyfish: ['octopus', 'squid'],
  jet: ['plane', 'airplane'],
  jug: ['pitcher', 'vase', 'pot'],
  key: ['lock'],
  leaf: ['maple leaf'],
  leg: ['foot', 'shoe', 'sock'],
  lid: ['pan', 'pot', 'top'],
  log: ['wood', 'tree'],
  mitten: ['glove'],
  mop: ['broom'],
  mouse: ['rat'],
  mug: ['cup', 'hot chocolate', 'cocoa', 'tea', 'coffee'],
  nest: ['eggs', 'birds nest'],
  net: ['butterfly net'],
  nut: ['peanut'],
  octopus: ['squid', 'jellyfish'],
  pan: ['frying pan', 'skillet'],
  pen: ['marker'],
  pin: ['tack', 'thumbtack', 'pushpin'],
  pot: ['pan', 'soup'],
  pup: ['dog', 'puppy'],
  quilt: ['blanket'],
  rabbit: ['bunny'],
  ram: ['sheep', 'goat', 'lamb'],
  rat: ['mouse'],
  rocket: ['spaceship'],
  rug: ['carpet', 'mat'],
  seal: ['walrus', 'sea lion'],
  sock: ['stocking'],
  tub: ['bath', 'bathtub'],
  turtle: ['tortoise'],
  van: ['bus', 'car', 'truck'],
  volcano: ['mountain'],
  web: ['spiderweb'],
  wig: ['hair', 'girl'],
  worm: ['snake'],
  yak: ['buffalo', 'cow', 'ox', 'bull'],
  yarn: ['ball', 'string', 'wool'],
  zebra: ['horse'],
}

/** Pictures drawn as two things (a whole fig and a half; a pack and a bubble), so they cannot be counted. */
export const NOT_ONE_THING = ['fig', 'gum']

const IRREGULAR = { deer: 'deer', fish: 'fish', jellyfish: 'jellyfish', leaf: 'leaves', mouse: 'mice', octopus: 'octopuses', snowman: 'snowmen', tomato: 'tomatoes', volcano: 'volcanoes', yarn: 'balls of yarn' }

/** "Count 5 ...": the picture word for a number of them. */
export function countedWord(word, n) {
  if (n === 1) return word === 'yarn' ? 'ball of yarn' : word
  if (IRREGULAR[word]) return IRREGULAR[word]
  if (/(s|x|z|ch|sh)$/.test(word)) return `${word}es`
  if (/[^aeiou]y$/.test(word)) return `${word.slice(0, -1)}ies`
  return `${word}s`
}
