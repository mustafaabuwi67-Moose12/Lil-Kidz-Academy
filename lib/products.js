/**
 * BOOK CATALOG
 * ---------------------------------------------------------------------------
 * The Books & Activities page (/learning-resources) and the homepage
 * "Explore Our Books" section read from this file.
 *
 * Every book links to its Amazon product page. All purchases happen on Amazon —
 * this website has no cart, checkout or payments.
 *
 * TO ADD A BOOK
 *   1. Save the front cover as a portrait JPG (about 680 × 880 px) in
 *      /public/images/books/ — use the real published cover only.
 *   2. Copy an entry below and fill in every field:
 *        id          unique, lowercase, hyphens only (also used for analytics)
 *        title       the title as published on Amazon
 *        category    short label shown on the card, e.g. 'Activity Books'
 *        description one or two parent-facing sentences
 *        image       '/images/books/<file>.jpg' (required: books without a cover are hidden)
 *        amazonUrl   the Amazon product page, e.g. https://www.amazon.com/dp/B0XXXXXXXX
 *   Do not add prices, ratings, page counts, age ranges or other specifications
 *   unless they are printed on the Amazon listing and kept up to date.
 *
 * A book is shown only when it has a cover image and its amazonUrl is a valid
 * https:// Amazon address.
 *
 * All books are Little Kidz Academy's own KDP titles, and every amazonUrl is a
 * standard product link. Little Kidz Academy is not enrolled in Amazon
 * Associates: do not add affiliate tags (e.g. ?tag=...) to these links. Joining
 * would require an affiliate disclosure on the site and updates to the Privacy
 * Policy and Terms of Use first.
 */
export const books = [
  {
    id: 'christmas-mega-activity-book',
    title: 'Christmas Mega Activity Book for Kids: Coloring, Mazes, Matching & Tracing',
    category: 'Holiday Activity Books',
    description:
      'Celebrate the magic of Christmas with festive coloring pages, mazes, matching and tracing activities that encourage creativity and holiday fun.',
    image: '/images/books/christmas-mega-activity-book.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HSCVK2HP',
  },
  {
    id: 'rain-rain-mega-activity-book',
    title: 'Rain Rain – Mega Activity Book',
    category: 'Activity Books',
    description:
      'Turn rainy days into creative adventures with an entertaining activity book designed for hands-on, screen-free fun.',
    image: '/images/books/rain-rain-mega-activity-book.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HSCZ8WB6',
  },
  {
    id: 'yummy-thanksgiving-coloring-book',
    title: 'Yummy Thanksgiving: Cute Food Coloring Book',
    category: 'Holiday Coloring Books',
    description:
      'Color cute Thanksgiving treats and friendly autumn characters in a cozy seasonal coloring book inspired by gratitude and family traditions.',
    image: '/images/books/yummy-thanksgiving-coloring-book.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HNJ67KLJ',
  },
  {
    id: 'cute-monster-halloween-party',
    title: 'Cute Monster Halloween Party: Coloring and Mazes',
    category: 'Holiday Activity Books',
    description:
      'Explore a playful Halloween world filled with cute monsters, creative coloring activities and entertaining mazes.',
    image: '/images/books/cute-monster-halloween-party.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HNJ63C93',
  },
  {
    id: 'fruit-dance-coloring-book',
    title: 'Fruit Dance Coloring Book',
    category: 'Educational Coloring Books',
    description:
      'Bring the colorful world of fruits to life through imaginative coloring activities inspired by our Fruit Dance theme.',
    image: '/images/books/fruit-dance-coloring-book.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HMLXXJM8',
  },
  {
    id: 'fruits-coloring-book',
    title: 'Fruits Coloring Book – Jumbo Toddler Coloring Book',
    category: 'Educational Coloring Books',
    description:
      'Introduce little learners to the colorful world of fruits while encouraging creativity and early learning through coloring.',
    image: '/images/books/fruits-coloring-book.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HML4WQPH',
  },
]

/**
 * HOMEPAGE FEATURED BOOKS ("Explore Our Books")
 * Change these three ids each season, using ids from the `books` list above.
 * Current selection: December.
 */
export const featuredBookIds = [
  'christmas-mega-activity-book',
  'rain-rain-mega-activity-book',
  'fruit-dance-coloring-book',
]

/** True when the URL is an https:// Amazon address (amazon.* or amzn.to). */
export function isAmazonUrl(url) {
  try {
    const { protocol, hostname } = new URL(url)
    const host = hostname.replace(/^(www|smile)\./, '')
    return protocol === 'https:' && (/^amazon\.[a-z.]+$/.test(host) || host === 'amzn.to')
  } catch {
    return false
  }
}

for (const book of books) {
  if (!isAmazonUrl(book.amazonUrl)) {
    console.warn(`[books] "${book.title}" is hidden: amazonUrl is not an https:// Amazon address (${book.amazonUrl || 'empty'}).`)
  }
  if (/[?&]tag=/.test(book.amazonUrl)) {
    console.warn(`[books] "${book.title}" has an affiliate tag in its Amazon URL. Little Kidz Academy is not in Amazon Associates; use the plain /dp/ link.`)
  }
  if (!book.image) {
    console.warn(`[books] "${book.title}" is hidden: no cover image.`)
  }
}
for (const id of featuredBookIds) {
  if (!books.some((book) => book.id === id)) {
    console.warn(`[books] featuredBookIds contains "${id}", which is not in the books list.`)
  }
}

/** Books shown on the site. */
export const visibleBooks = books.filter((book) => book.image && isAmazonUrl(book.amazonUrl))

/** Homepage selection, in the order listed in featuredBookIds. */
export const featuredBooks = featuredBookIds
  .map((id) => visibleBooks.find((book) => book.id === id))
  .filter(Boolean)

/** rel attribute for Amazon links (standard, non-affiliate links). */
export function amazonRel() {
  return 'noopener noreferrer'
}
