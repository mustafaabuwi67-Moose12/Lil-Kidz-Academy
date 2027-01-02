import localFont from 'next/font/local'
import './fonts.css'

/**
 * Website fonts, stored in this project so a build never needs Google Fonts.
 * The files are the ones Google Fonts serves for Fredoka and Nunito, unchanged.
 * Both use the SIL Open Font License 1.1, which allows hosting them here as long
 * as the license files in this folder (also in public/fonts) stay with them.
 */
export const fredoka = localFont({
  src: [{ path: './fredoka-latin.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-fredoka',
  display: 'swap',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
  adjustFontFallback: false,
  fallback: ['LKA Fredoka Extra', 'LKA Fredoka Fallback'],
})

export const nunito = localFont({
  // One file holds every weight; these four are the ones the website uses.
  src: [
    { path: './nunito-latin.woff2', weight: '400', style: 'normal' },
    { path: './nunito-latin.woff2', weight: '600', style: 'normal' },
    { path: './nunito-latin.woff2', weight: '700', style: 'normal' },
    { path: './nunito-latin.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-nunito',
  display: 'swap',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
  adjustFontFallback: false,
  fallback: ['LKA Nunito Extra', 'LKA Nunito Fallback'],
})
