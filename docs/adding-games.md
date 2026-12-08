# Developer guide: adding games to Little Kidz Academy

This guide explains how to integrate, configure, test and publish a new educational game in the Kids Games section (`/games`). The system is built to hold 50–100+ games: adding one never requires changing the website's pages, layout or navigation.

**Contents**
- [Quick start: integrating a finished game](#quick-start-integrating-a-finished-game)
1. [How the system works](#1-how-the-system-works)
2. [Choose a game type](#2-choose-a-game-type)
3. [Folder layout for one game](#3-folder-layout-for-one-game)
4. [Step by step](#4-step-by-step)
5. [Catalog fields](#5-catalog-fields)
6. [Game type A: React](#6-game-type-a-react)
7. [Game type B: plain JavaScript, Canvas, WebGL or Three.js](#7-game-type-b-plain-javascript-canvas-webgl-or-threejs)
8. [Game type C: standalone HTML5 build in a sandboxed iframe](#8-game-type-c-standalone-html5-build-in-a-sandboxed-iframe)
9. [Assets: images, sounds, textures and 3D models](#9-assets-images-sounds-textures-and-3d-models)
10. [Testing](#10-testing)
11. [Publishing, unpublishing and featuring](#11-publishing-unpublishing-and-featuring)
12. [Privacy and child-safety rules](#12-privacy-and-child-safety-rules)
13. [Troubleshooting](#13-troubleshooting)
14. [Reference: files in the games system](#14-reference-files-in-the-games-system)

Companion documents:
- `docs/game-release-checklist.md`: the reusable privacy and child-safety checklist to complete for every game.
- `docs/legal-review-notes.md`: legal review items.

---

## Quick start: integrating a finished game

You build each game in its own project, separately from the website, then drop it in. Nothing in the website's pages, navigation or player changes.

**A finished standalone HTML5 game** (it has its own `index.html`, including 2D or 3D engine exports):

1. Copy the whole exported build into **`public/games/<slug>/`**, with `index.html` at the top of that folder.
2. Add **`public/games/<slug>/thumbnail.webp`** (1200 × 750 px).
3. Add an entry to the `games` list in **`lib/games.js`** with `runtime: 'iframe'` and `status: 'draft'`:
   ```js
   {
     slug: 'rainbow-balloon-pop',
     title: 'Rainbow Balloon Pop',
     description: 'Pop the balloon that matches the color you hear.',
     category: 'colors',
     ageRange: 'Ages 2–4',
     thumbnail: '/games/rainbow-balloon-pop/thumbnail.webp',
     status: 'draft',
     runtime: 'iframe',
     featured: false,
     publishedDate: '2027-01-15',
     aspectRatio: '16/9',
     controls: ['touch', 'mouse', 'keyboard'],
     hasSound: true,
     howToPlay: 'Listen for a color, then tap the balloon that matches!',
     parentTips: 'Say each color together, then look for it around the room.',
     learningObjectives: ['Recognize and name basic colors', 'Follow a simple spoken direction'],
   },
   ```
4. Run `npm run check:game -- rainbow-balloon-pop` and fix any **ERROR**.
5. Run `npm run dev` and play it privately at http://localhost:3000/games/rainbow-balloon-pop.
6. Complete `docs/game-release-checklist.md`, then publish (section 11).

**Game source code written for this site** (React, or JavaScript, Canvas, WebGL or Three.js): put it in **`games/<slug>/`** instead, with `index.jsx` or `index.js` as the entry point, and leave out `runtime`. See sections 6 and 7.

**Supported technologies:**
- HTML5 / JavaScript / TypeScript (compiled to JavaScript);
- React;
- Canvas 2D;
- WebGL and WebGL2;
- Three.js;
- Web Audio;
- WebAssembly (standalone builds);
- standalone exports from HTML5 game tools and 3D engines (section 8).

Thumbnails are **1200 × 750 px (16:10) WebP**, under about 150 KB.

---

## 1. How the system works

```
lib/games.js  ──►  lib/gameCatalog.js  ──►  /games library (filters, Featured row, categories)
(you edit)         (checks every entry)     /games/<slug> pages (generated automatically)
                                            "More games to try" on each game page
                                            Homepage "Play & Learn" row
                                            sitemap.xml
```

- **One central catalog.** `lib/games.js` lists every game. Each game's page, card, category listing, related-games entry, homepage slot and sitemap entry are generated from it at build time.
- **Automatic checks.** At build time `lib/gameCatalog.js` checks each entry: required fields, category, controls and dates, and that the thumbnail and game files exist. A game with a problem is **hidden**, and the build prints a `[games] "<slug>" is hidden: …` warning that says what to fix. A broken game never reaches the live site.
- **Automatic code discovery.** Any `games/<slug>/index.jsx` or `index.js` is found automatically. There is no registry to update.
- **Load on demand.** Each game is its own small bundle. Its code, sounds and models download **only after a child presses Play** on that game's page. The homepage, library and other pages load only thumbnails.
- **Drafts stay private.** Drafts appear only in `npm run dev`. In production:
  - they are left out of the library, the navigation, related games, the homepage and the sitemap;
  - they get no page;
  - their code is not included in the build at all;
  - their files in `public/games/<slug>/` return 404 (`middleware.js`).
  So a draft can sit in the project, or even be deployed, without being reachable.

## 2. Choose a game type

| Type | Use it when | Entry point |
|---|---|---|
| **A. React** (`runtime: 'module'`, the default) | You're building the game for this site in React. | `games/<slug>/index.jsx` with a default-exported component |
| **B. Engine** (`runtime: 'module'`) | The game is plain JavaScript, Canvas 2D, WebGL or Three.js. | `games/<slug>/index.js` exporting `mount()` |
| **C. Standalone HTML5** (`runtime: 'iframe'`) | The game is already finished as its own HTML5 build, such as an export from a game tool or a game made outside this project. | `public/games/<slug>/index.html` |

Prefer **A** or **B** for new games. They integrate fully with the Sound, Restart and Full screen buttons and with keyboard focus, and they share the site's code. Use **C** when a game is already complete as a standalone build.

## 3. Folder layout for one game

Each game gets its own folders and never touches another game's files.

```
games/rainbow-balloon-pop/            ← source code + bundled assets (types A and B)
  index.jsx                           ← entry: React component (type A)
  index.js                            ← …or entry exporting mount() (type B)
  engine.js, scenes/, …               ← any other code
  sounds/pop.mp3                      ← imported by the code; bundled with this game only
  textures/balloon.png
  models/balloon.glb

public/games/rainbow-balloon-pop/     ← files that need a fixed web address
  thumbnail.webp                      ← REQUIRED for every game (1200 × 750, 16:10)
  index.html, *.js, assets/…          ← type C only: the complete standalone build
```

- Folder names must equal the game's `slug`, using lowercase letters, numbers and hyphens.
- Folders starting with `_` are ignored. `games/_template/` is the starter kit.

## 4. Step by step

The example slug is `rainbow-balloon-pop`.

1. **Create the code.**
   - Types A and B: copy `games/_template/` to `games/rainbow-balloon-pop/` and build the game there (see sections 6 and 7).
   - Type C: copy the finished build into `public/games/rainbow-balloon-pop/` (see section 8).
2. **Add the thumbnail.** Save it as `public/games/rainbow-balloon-pop/thumbnail.webp`: 16:10, about 1200 × 750 px, under about 150 KB, with no text smaller than a headline. It appears on cards, on the Play screen and as the social sharing image.
3. **Add the catalog entry as a draft.** In `lib/games.js`, add an object to `games` with `status: 'draft'` (section 5 lists the fields):
   ```js
   {
     slug: 'rainbow-balloon-pop',
     title: 'Rainbow Balloon Pop',
     description: 'Pop the balloon that matches the color you hear.',
     category: 'colors',
     ageRange: 'Ages 2–4',
     thumbnail: '/games/rainbow-balloon-pop/thumbnail.webp',
     status: 'draft',
     controls: ['touch', 'mouse', 'keyboard'],
     howToPlay: 'Listen for a color, then tap the balloon that matches!',
     parentTips: 'Say each color together, then look for it around the room.',
     learningObjectives: ['Recognize and name basic colors', 'Follow a simple spoken direction'],
   },
   ```
4. **Run the automatic check.** `npm run check:game -- rainbow-balloon-pop` checks the entry, the files and the thumbnail size, and scans the code for tracking, storage, device access, outside addresses and text inputs. Fix every **ERROR**, and look at every **REVIEW** item.
5. **Preview.** Run `npm run dev` and open http://localhost:3000/games/rainbow-balloon-pop. Drafts also appear in a dashed "Draft games" box at the bottom of http://localhost:3000/games. If the game doesn't show up, check the terminal for a `[games]` warning.
6. **Test.** Follow section 10, and fill in a copy of `docs/game-release-checklist.md`.
7. **Publish.** Change `status` to `'published'`, add `publishedDate: 'YYYY-MM-DD'`, then run `npm run lint` and `npm run build`. Check the build output: the game should be listed under `/games/[slug]`, with no `[games]` warning. Deploy only after approval.

Only these steps are needed. Don't edit the pages, navigation, sitemap or player.

## 5. Catalog fields

| Field | Required | Notes |
|---|---|---|
| `slug` | ✓ | URL name and folder name. Lowercase letters, numbers and hyphens: `rainbow-balloon-pop`. Never change it after publishing, because links would break. |
| `title` | ✓ | Shown on cards and the game page. |
| `description` | ✓ | 1–2 sentences, used on cards and in search results. |
| `category` | ✓ | `colors`, `abc-phonics`, `counting-numbers`, `shapes-matching`, `music-dance`, `sensory` or `memory-puzzles`. |
| `ageRange` | ✓ | e.g. `'Ages 2–4'`. |
| `thumbnail` | ✓ | `'/games/<slug>/thumbnail.webp'`. The file must exist. |
| `status` | ✓ | `'draft'` or `'published'`. |
| `controls` | ✓ | One or more of `'touch'`, `'mouse'`, `'keyboard'`. Shown as "How to play" chips. |
| `howToPlay` | ✓ | Short, read-aloud instructions for children. |
| `parentTips` | ✓ | Ideas for grown-ups playing along. |
| `learningObjectives` | ✓ | List of skills practiced. |
| `runtime` | | `'module'` (default) or `'iframe'`. |
| `entry` | | Type C only: the start file in `public/games/<slug>/`. Default `'index.html'`. |
| `featured` | | `true` to show in the library's Featured row and first on the homepage. |
| `publishedDate` | | `'YYYY-MM-DD'`. Newest games are listed first; also used by the sitemap. |
| `aspectRatio` | | Game area shape: `'16/9'` (default), `'4/3'`, `'1/1'`. In full screen the game fills the screen. |
| `hasSound` | | `false` hides the Sound button for silent games. |

**Categories** are defined at the top of `lib/games.js`. The library shows a filter chip and a section only for categories that have published games. To add a new category, add an object with `id`, `title`, `description`, `icon` and `color`. The icon must exist in `components/CategoryIcon.jsx`.

## 6. Game type A: React

`games/<slug>/index.jsx` must start with `'use client'` and default-export a component. The player renders it inside the sized game area and passes these props:

| Prop | Meaning |
|---|---|
| `soundOn` | Play sounds only when `true`, and react when it changes (stop or mute current sounds). |
| `isFullscreen` | The game area just became full screen or left it. |

The game contract (the template's comments show working code for each rule):
1. **Fill the game area.** Use `absolute inset-0` and redraw on resize with a `ResizeObserver`. The area changes size on rotation and in full screen.
2. **Input.** Pointer events cover both touch and mouse. Keyboard events arrive on the focused game area (`closest('[data-game-stage]')`), which gets focus automatically when the game starts.
3. **Clean up everything** when the component unmounts: animation frames, timers, listeners, `AudioContext`, WebGL contexts. **Restart** works by unmounting and mounting the game again.
4. **Sound.** Create the `AudioContext` lazily, on the first tap, and play nothing while `soundOn` is false. The game must stay playable with sound off.
5. **Pause when hidden** (`visibilitychange`), and use calmer motion when `prefers-reduced-motion` is set.

## 7. Game type B: plain JavaScript, Canvas, WebGL or Three.js

Name the entry file `games/<slug>/index.js` and export a `mount` function. The player detects it and wraps it automatically, so no React is needed.

```js
// games/<slug>/index.js
export function mount(container, { soundOn }) {
  // `container` is an empty, absolutely positioned element that fills the game area.
  const canvas = document.createElement('canvas')
  container.appendChild(canvas)
  // …set up the renderer, listeners and loop…
  return {
    setSoundOn(on) { /* mute or unmute */ },          // optional
    destroy() { /* stop the loop, remove listeners, dispose GPU resources, canvas.remove() */ }, // required
  }
}
```

The same contract as section 6 applies: resize with a `ResizeObserver` on `container`, take keyboard input from `container.closest('[data-game-stage]')`, and make `destroy()` complete. Restart calls `destroy()` and then `mount()` again.

### Using Three.js or another engine
Game engines are **not installed** until a game needs one. When it does:
1. Run `npm install three` (or the engine you need).
2. Import it **only inside that game's folder**: `import * as THREE from 'three'`. The engine is then bundled with the games that use it and downloads only when one of them is played.
3. In `destroy()`, call `renderer.dispose()` and `renderer.forceContextLoss()`, dispose geometries, materials and textures, and remove the canvas.
4. Load models with Three's loaders using imported asset URLs (section 9), never from other websites.
5. Keep the bundle small: import only what you use, and prefer `.glb` with compressed textures (`.ktx2`).

Engines that need `eval`, such as some game-maker exporters, won't run as type B, because the game pages block `eval`. Export those as a standalone build and use type C.

## 8. Game type C: standalone HTML5 build in a sandboxed iframe

Use this for a finished game that runs on its own `index.html`.

1. Copy the whole build into `public/games/<slug>/` (for example `index.html`, `game.js` and `assets/…`). **All paths inside the build must be relative** (`./game.js`, `assets/pop.mp3`), and nothing may load from other websites: no CDN scripts, web fonts, analytics or ads.
2. Add the thumbnail to the same folder.
3. In the catalog entry, add `runtime: 'iframe'`. If the start file isn't `index.html`, also add `entry: 'start.html'`.

**How it's isolated.** The game runs in an `<iframe sandbox="allow-scripts">` that is created only after Play is pressed:
- It runs in its own isolated origin, so it can't read or change the website.
- It can't use cookies, `localStorage`, `sessionStorage` or `IndexedDB`. Calls to them fail, so the game must not depend on them.
- It can't open pop-ups or new tabs, navigate the page or submit forms.
- The server sends a Content-Security-Policy for `public/games/*` files that blocks requests to any other website.
- Camera, microphone and location are disabled for the whole site.

**Supporting the player buttons:**
- **Restart** reloads the iframe. Nothing is needed from the game.
- **Full screen** enlarges the iframe. The game should handle `resize` and fill the window.
- **Sound.** The player sends a message when the game loads and whenever the Sound button is pressed. Listen for it:
  ```js
  window.addEventListener('message', (event) => {
    const msg = event.data
    if (msg && msg.source === 'lka-player' && msg.type === 'sound') {
      setMuted(!msg.soundOn)   // your game's mute function
    }
  })
  ```
  The website never listens to messages from the game, so a game can't send anything to the page.
- **Keyboard.** The iframe gets focus when the game starts, so normal `keydown` listeners work.

Test the build carefully: game exporters that crash when storage access fails, or that fetch files from CDNs, have to be fixed or configured before publishing.

### Independently developed 3D games

You can build 3D games in any separate project and integrate them in one of two ways.

**Option 1: standalone build (recommended for games made in their own project or a game engine).** Export or build the game as a static web build and use type C (`runtime: 'iframe'`):

| Built with | How to export it for this site |
|---|---|
| **Three.js / Babylon.js / PlayCanvas (with Vite or another bundler)** | Build with a relative base path (Vite: `base: './'`) so every file is loaded with `./…`, then copy `dist/` into `public/games/<slug>/`. Bundle all models, textures, fonts and the engine itself. No CDN links, and no remote draco or basis decoder URLs: copy those decoder files into the build too. |
| **Unity (WebGL)** | Set **Compression Format** to *Disabled*, or turn on *Decompression Fallback*, because compressed builds need special server headers. Turn off Unity Analytics, Unity Ads, Cloud Diagnostics and any remote services. Use a minimal WebGL template with no external links. |
| **Godot 4 (Web)** | Export with **Thread Support off** (single-threaded). Threaded exports need cross-origin isolation headers that this site doesn't send. |
| **Other engines and tools** | Any engine whose web export is plain static files (HTML, JavaScript, WebAssembly, assets) and that works without cookies or storage. |

Then:
- Keep each 3D game under about **15 MB** total. Use compressed `.glb` models, `.ktx2` textures, and audio at 64–96 kbps.
- The game must fill its window and handle `resize`, because the player resizes the iframe for full screen and rotation.
- Listen for the `lka-player` sound message (above) to mute and unmute.
- Run `npm run check:game -- <slug>`. Minified engine files often contain website addresses in comments or unused code. These show up as **REVIEW** items: confirm in the browser's Network tab that nothing actually leaves the site.
- WebAssembly is allowed for standalone games, as is `eval`, which some engine loaders need. Outside requests are blocked.

**Option 2: source module (for 3D games written directly for this site).** Put the source in `games/<slug>/`, export `mount()` (type B, section 7), `npm install three` in this project, and import models and textures from the game's folder (section 9). This gives the closest integration (shared code, smaller downloads), but the game must follow this project's build setup.

## 9. Assets: images, sounds, textures and 3D models

**Types A and B: keep assets in the game's folder and `import` them.**
```js
import popUrl from './sounds/pop.mp3'          // → '/_next/static/media/pop.1a2b3c4d.mp3'
import balloon from './textures/balloon.png'   // images give an object: use balloon.src
import bearUrl from './models/bear.glb'

new Audio(popUrl)                                // or fetch(popUrl) → decodeAudioData
new THREE.TextureLoader().load(balloon.src)
new GLTFLoader().load(bearUrl, onLoad)
```
- Imported files get a fingerprinted URL, are cached long-term, and **download only when the game's code asks for them**, never with the page.
- Supported imports:
  - images: `png`, `jpg`, `webp`, `avif`, `gif`, `svg`;
  - sounds: `mp3`, `ogg`, `wav`, `m4a`, `aac`, `flac`;
  - video: `webm`, `mp4`;
  - 3D and textures: `glb`, `gltf`, `bin`, `hdr`, `exr`, `ktx2`, `basis`;
  - bitmap fonts and atlases: `fnt`, `atlas`.
- Small JSON data (levels, word lists) can be imported directly: `import levels from './levels.json'`.
- `.gltf` files that point to separate `.bin` or texture files: prefer a single `.glb`, or put those files in `public/games/<slug>/` and load them by path.

**Type C:** everything lives inside `public/games/<slug>/` and is loaded with relative paths.

**Sizes:** keep each game's total download small (aim for under about 3 MB): `mp3`/`ogg` at 64–96 kbps for effects, `webp` images, compressed `glb`. Load the sounds the game needs first, and the rest as the game progresses.

**Never** hot-link assets from other websites, use third-party CDNs or load Google Fonts inside a game. The browser blocks these on game pages anyway.

## 10. Testing

### Testing drafts privately
- With `status: 'draft'`, the game is visible **only** on your own computer while `npm run dev` is running, at `http://localhost:3000/games/<slug>`. It also appears in the dashed "Draft games" box at the bottom of `/games`.
- `localhost` addresses can't be reached from the internet. To try a draft on your own phone or tablet, connect it to the same Wi-Fi network and open `http://<your computer's local IP>:3000/games/<slug>`. Find the IP in System Settings → Wi-Fi → Details. Only devices on your network can reach it, and only while `npm run dev` is running.
- To see exactly what the live site will show, run `npm run build && npm run start`. Drafts are hidden there, just as in production.
- To run both side by side, start the draft preview with its own build folder: `NEXT_DIST_DIR=.next-dev npm run dev -- -p 3001`. Then the production preview is at http://localhost:3000 and the draft preview at http://localhost:3001.
- Drafts never appear on the live site, even if a draft's files are deployed: there is no page, the code isn't built, and its files return 404 (also for disguised addresses such as `%2F` instead of `/` or capital letters).

### Automatic check
Run `npm run check:game -- <slug>` after every update to the game's files. It exits with an error if something must be fixed.

### Manual checks
Run `npm run dev`, open the game and check:

**Devices and input**
- [ ] Phone (portrait and landscape), tablet and desktop.
- [ ] Touch, mouse and keyboard, as listed in `controls`.
- [ ] Tap targets at least 64 px, forgiving of imprecise taps.

**Player controls**
- [ ] Play screen → game starts, and keyboard works right away.
- [ ] Sound button mutes and unmutes immediately. The game works fully with sound off.
- [ ] Restart resets the game completely, with no double sounds or duplicated loops.
- [ ] Full screen in and out (not available on iPhone, where the button is hidden). The game resizes correctly both ways.
- [ ] Switching tabs pauses the game.

**Performance and privacy** (use the browser's developer tools, **Network** tab)
- [ ] Opening the homepage, `/games` or another game's page loads **none** of this game's files.
- [ ] After Play, every request goes to this website. There are no other domains and no Content-Security-Policy errors in the **Console**.
- [ ] **Application** tab: no cookies, Local Storage, Session Storage or IndexedDB entries.
- [ ] Smooth on an older phone, with nothing flashing rapidly.

**Before publishing**
- [ ] `npm run lint` passes with no warnings.
- [ ] `npm run build` passes, prints no `[games]` warning, and lists `/games/<slug>`.
- [ ] `npm run start`, then check the published game page, the library filter for its category, "More games to try" and the homepage.

## 11. Publishing, unpublishing and featuring

- **Publish:** `status: 'published'` and a `publishedDate`, then build and deploy (after approval). The game appears automatically:
  - in the `/games` library, under its category filter;
  - on its own page;
  - in related games;
  - on the homepage, if it's among the three featured or newest games;
  - in `sitemap.xml`.
- **Feature:** `featured: true` puts the game in the library's Featured row and first on the homepage. Keep three or fewer featured games at a time.
- **Unpublish:** set `status: 'draft'`, or delete the entry. On the next build the page returns 404, the game disappears from every list, its code is left out of the build, and its files return 404.
- **Delete completely:** remove the entry, `games/<slug>/` and `public/games/<slug>/`.
- **Rename:** slugs are permanent once published. Change the `title` instead.

## 12. Privacy and child-safety rules

Every game is aimed at young children. Before publishing, each game must meet all of these. The full reusable version is `docs/game-release-checklist.md`, which also covers devices, the player buttons and publishing.

- [ ] No accounts, logins, profiles or high-score names.
- [ ] Never asks for or collects a name, age, email, photo, voice, camera, microphone or location.
- [ ] No chat, messaging, free-text entry or user-generated content.
- [ ] No ads, tracking pixels, analytics or "share" buttons.
- [ ] No purchases, unlocks or payment prompts, and no links leaving the game.
- [ ] No requests to other websites. All assets come from this website (sections 8 and 9).
- [ ] No cookies, `localStorage`, `sessionStorage` or `IndexedDB`. **If a game ever needs to save progress, stop: it needs a privacy review and a Privacy Policy update first.**
- [ ] Sound plays only when `soundOn` is true, with sensible volume and no sudden loud noises.
- [ ] Calmer motion with `prefers-reduced-motion`, and no flashing more than three times per second.
- [ ] Movement and dance games remind grown-ups to give children a clear, safe space.
- [ ] Original content only: no characters, music or art from other brands or games.

**Built-in protections.** These are enforced by the site and need no work per game:
- **Outside requests blocked.** A Content-Security-Policy on every `/games` page and every file in `public/games/` makes the browser block requests to other websites.
- **Google Analytics.** It never loads or sends events on `/games` pages, even if it's enabled for the rest of the site later.
- **Iframe games.** They are sandboxed: no storage, cookies, pop-ups or page navigation.
- **No device access.** Camera, microphone and location are switched off site-wide.

Changes that need a privacy review and a Privacy Policy update first are listed in `docs/legal-review-notes.md`, items 11 and 12. **Complete the COPPA review before the first game is published.**

## 13. Troubleshooting

| Symptom | Fix |
|---|---|
| Build prints `[games] "<slug>" is hidden: …` | Fix what the message names: a missing field, an unknown category, the thumbnail path or the code or start file. |
| Game missing from the library in production | Check that `status` is `'published'` and the build shows no warning for it. Drafts appear only in `npm run dev`. |
| "Sorry, this game couldn't load" | The browser console shows the error. The entry file must default-export a component **or** export `mount()`. |
| Console shows "Refused to connect / load … Content Security Policy" | The game is trying to reach another website or a CDN. Bundle that file locally instead. |
| Iframe game shows a blank screen | Check that its paths are relative and that it doesn't crash when `localStorage` is unavailable. |
| Engine complains about `eval` / `unsafe-eval` | Use type C for that engine, or configure it not to use `eval`. |
| Sounds don't play on iPhone | Start audio from a tap: create or resume the `AudioContext` inside a pointer handler. |
| Two copies after Restart | `destroy()` or the effect cleanup is missing something: a loop, a listener or the canvas. |

## 14. Reference: files in the games system

| File | Role | Edit when adding a game? |
|---|---|---|
| `lib/games.js` | **The catalog**: categories and every game's details. | **Yes** |
| `games/<slug>/` | A game's source code and bundled assets (types A and B). | **Yes** |
| `public/games/<slug>/` | A game's thumbnail, plus the standalone build (type C). | **Yes** |
| `games/_template/` | Commented starter game. Ignored by the site. | No (copy it) |
| `lib/gameCatalog.js` | Checks the catalog and provides the lists used by pages and the sitemap. Server only. | No |
| `components/games/GamePlayer.jsx` | The frame around every game: Play screen, Sound, Restart, Full screen, focus. | No |
| `components/games/loadGameModule.js` | Finds and lazy-loads `games/<slug>/index.*` automatically. | No |
| `components/games/VanillaGame.jsx` | Runs `mount()` games (type B). | No |
| `components/games/IframeGame.jsx` | Runs standalone builds in the sandbox (type C). | No |
| `components/games/GameCard.jsx` | Game card used in the library, related games and the homepage. | No |
| `components/games/GameLibrary.jsx` | Library category filters, Featured row and drafts box. | No |
| `app/games/page.js` | `/games` library page. | No |
| `app/games/[slug]/page.js` | The page template generated for every game. | No |
| `next.config.js` | Security headers for game pages and files, asset imports for `games/`, and leaving draft code out of production builds. | No |
| `middleware.js` | Returns 404 for draft games' files in `public/games/<slug>/` in production. | No |
| `scripts/check-game.mjs` | `npm run check:game -- <slug>`: automatic integration and privacy scan. | No |
| `docs/game-release-checklist.md` | Reusable per-game release checklist. | Copy it for each game |
