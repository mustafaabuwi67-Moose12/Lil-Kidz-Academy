/**
 * Central site configuration for littlekidzacademy.com.
 * Update brand details, navigation and social profiles here — every page reads from this file.
 */

export const site = {
  name: 'Little Kidz Academy',
  domain: 'https://littlekidzacademy.com',
  email: 'littlekidzacademy101@gmail.com',
  handle: '@littlekidzacademy',
  tagline: 'Making Learning Fun, One Adventure at a Time!',
  description:
    'Little Kidz Academy makes early learning fun with creative adventures that help little learners explore ABCs, phonics, numbers, colors, shapes and animals.',
  /** Date the site content was last reviewed (used by the sitemap). */
  updated: '2026-12-07',
}


/** Build a mailto: link, optionally with a pre-filled subject line. */
export function mailto(subject) {
  return subject
    ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${site.email}`
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/learning-resources', label: 'Books & Activities' },
  { href: '/games', label: 'Kids Games' },
  { href: '/teacher-tools', label: 'Teacher Tools' },
  { href: '/worksheets', label: 'Worksheets' },
  { href: '/parents', label: 'For Parents' },
  { href: '/contact', label: 'Contact Us' },
]

export const legalNav = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
]

export const partnerNav = [
  { href: '/contact#partnerships', label: 'Business Partnerships' },
  { href: '/contact#licensing', label: 'Content Licensing' },
  { href: '/contact#collaborations', label: 'Brand Collaborations' },
]

/**
 * OFFICIAL SOCIAL PROFILES
 * ---------------------------------------------------------------------------
 * Manual confirmation — no automated check is needed.
 *
 * To show a profile on the site:
 *   1. Open the profile in your browser and copy its address from the address bar.
 *   2. Paste it into `url` below and set `handle` to the name shown on that platform.
 *   3. Set `confirmed: true` (use `confirmed: false` to hide a profile).
 *   4. Rebuild the site (npm run build).
 *
 * Confirmed profiles appear automatically as icons in the footer, as cards on the
 * homepage ("Follow Little Kidz Academy") and on the Contact page, and in the
 * Organization structured data (sameAs). Links open in a new tab; no feeds,
 * embeds or third-party widgets are loaded. Profiles left as `confirmed: false` stay hidden.
 *
 * Safety check: a confirmed URL must start with https:// and point to that
 * platform's own website (e.g. a YouTube entry must be on youtube.com). If it
 * doesn't, the profile stays hidden and the build prints a warning.
 */
export const socialLinks = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@littlekidzacademy',
    url: 'https://www.youtube.com/@littlekidzacademy',
    confirmed: true, // Confirmed by the owner, 2026-12-07
    blurb: 'Educational videos and learning adventures.',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Little Kidz Academy',
    url: 'https://www.facebook.com/profile.php?id=61572883020599',
    confirmed: true, // Confirmed by the owner, 2026-12-07
    blurb: 'News, new releases and updates for families.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@thelittlekidzacademy',
    url: 'https://www.instagram.com/thelittlekidzacademy/',
    confirmed: true, // Confirmed by the owner, 2026-12-07
    blurb: 'Colorful behind-the-scenes moments and previews.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@littlekidz_academy',
    url: 'https://www.tiktok.com/@littlekidz_academy',
    confirmed: true, // Confirmed by the owner, 2026-12-07
    blurb: 'Short, playful clips for grown-ups to share.',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    handle: 'littlekidzacademy101',
    url: 'https://www.pinterest.com/littlekidzacademy101/',
    confirmed: true, // Confirmed by the owner, 2026-12-07
    blurb: 'Coloring and activity inspiration.',
  },
]

/** Hosts each platform's profile URL may use. */
const socialHosts = {
  youtube: ['youtube.com'],
  facebook: ['facebook.com'],
  instagram: ['instagram.com'],
  tiktok: ['tiktok.com'],
  pinterest: ['pinterest.com'],
}

function isPlatformUrl(item) {
  try {
    const { protocol, hostname } = new URL(item.url)
    const host = hostname.replace(/^(www|m)\./, '')
    return protocol === 'https:' && (socialHosts[item.id] || []).includes(host)
  } catch {
    return false
  }
}

for (const item of socialLinks) {
  if (item.confirmed && !isPlatformUrl(item)) {
    console.warn(`[site] Social profile "${item.label}" is confirmed but its URL is not a valid ${item.label} https:// address, so it is hidden: ${item.url}`)
  }
}

/** Confirmed profiles only. The homepage, contact page and footer hide social content when this is empty. */
export const visibleSocialLinks = socialLinks.filter((item) => item.confirmed && isPlatformUrl(item))

/** Confirmed profile URLs only — used for structured data (sameAs). */
export const confirmedSocialUrls = visibleSocialLinks.map((item) => item.url)

export const learningCategories = [
  {
    id: 'abcs',
    homeTip: 'Point out letters on signs, cereal boxes and book covers, and celebrate the ones your child recognizes.',
    title: 'ABCs',
    description:
      'Letter recognition and alphabet confidence, built through playful stories, songs and bright visuals.',
    color: 'rose',
  },
  {
    id: 'phonics',
    homeTip: 'Play “I spy” with beginning sounds: “I spy something that starts with /b/…”',
    title: 'Phonics',
    description:
      'Letter sounds and early word-building that help little learners connect what they hear to what they see.',
    color: 'amber',
  },
  {
    id: 'numbers',
    homeTip: 'Count stairs, snacks, toys or cars together throughout the day.',
    title: 'Numbers',
    description:
      'Counting, number recognition and everyday math ideas introduced with warmth and repetition.',
    color: 'sky',
  },
  {
    id: 'colors',
    homeTip: 'Sort socks, blocks or crayons by color and name each one together.',
    title: 'Colors',
    description:
      'Color names, sorting and observation skills explored through vibrant, imaginative worlds.',
    color: 'violet',
  },
  {
    id: 'shapes',
    homeTip: 'Go on a shape hunt and look for circles, squares and triangles around the house.',
    title: 'Shapes',
    description:
      'Circles, squares, triangles and more — early geometry presented as discovery, not drills.',
    color: 'emerald',
  },
  {
    id: 'animals',
    homeTip: 'Talk about animal sounds and homes, and what different animals like to eat.',
    title: 'Animals',
    description:
      'Curiosity about creatures big and small, the sounds they make and the places they live.',
    color: 'orange',
  },
]

/** Shared by the homepage and the For Parents page. */
export const educationalApproach = [
  {
    title: 'Learning through play',
    text: 'Children learn best when they are having fun. Every concept starts with color, imagination and a sense of adventure.',
  },
  {
    title: 'Step by step',
    text: 'Simple ideas, gentle repetition and steady progression help little learners build confidence one skill at a time.',
  },
  {
    title: 'Many ways to connect',
    text: 'Bright visuals, music, movement, stories and hands-on activities give every child more than one way to understand an idea.',
  },
  {
    title: 'Learning together',
    text: 'Our content is designed to be shared, so parents, caregivers and educators can extend the fun with questions and conversation.',
  },
]
