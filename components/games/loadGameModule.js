/**
 * Loads a module game's code on demand (client only).
 *
 * Games are discovered automatically: any games/<slug>/index.jsx or index.js
 * becomes its own small bundle. Nothing needs to be registered. A bundle downloads
 * only when a child presses Play on that game's page, never on other pages.
 * Folders starting with an underscore (such as games/_template) are ignored.
 *
 * Only components/games/GamePlayer.jsx should import this file.
 */
export function loadGameModule(slug) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return Promise.reject(new Error('Invalid game slug'))
  return import(
    /* webpackInclude: /[\\/]games[\\/][a-z0-9-]+[\\/]index\.jsx?$/ */
    /* webpackMode: "lazy" */
    `../../games/${slug}/index`
  )
}
