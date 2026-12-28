# Game release checklist

Copy this checklist for **every** game before publishing it. Keep the completed copy with your game's own project files, for example as `RELEASE-CHECKLIST.md` in the game's repository. **Don't** put it in `public/`, because everything there is served on the website.

**Game:** ____________________  **Slug:** ____________________  **Version / date:** ____________

**Type:** ☐ React module  ☐ JavaScript / Canvas / WebGL / Three.js module  ☐ Standalone HTML5 (iframe)

---

## A. Automated check
- [ ] `npm run check:game -- <slug>` reports **0 errors**.
- [ ] Every **REVIEW** item has been looked at and is acceptable. Note any accepted ones here: ______________________

## B. Personal information (children's privacy)
- [ ] No accounts, logins, profiles, avatars with names, or high-score names.
- [ ] Never asks for or collects a name, age, birthday, email, school, photo, voice recording or location.
- [ ] No camera, microphone, speech recognition or location access.
- [ ] No free-text entry, chat, messaging, drawing or upload that others could see, and no other user-generated content.
- [ ] Nothing the child does (taps, scores, progress, time played) is stored or sent anywhere.

## C. Tracking, ads and outside services
- [ ] No analytics or crash-reporting SDKs: Google Analytics or Firebase, game-engine analytics, Sentry or similar.
- [ ] No ads, ad SDKs, tracking pixels, "share" or "like" buttons.
- [ ] No purchases, unlocks, "watch an ad" rewards or payment prompts.
- [ ] No requests to other websites: no CDNs, web fonts, remote images, sounds or level data.
- [ ] All files are in the game's own folders on this website.
- [ ] Browser developer tools, **Network** tab: after pressing Play and playing for a few minutes, every request goes to this website.
- [ ] **Console:** no "Content Security Policy" errors. Those mean the game tried to reach another website.

## D. Device storage
- [ ] No cookies, `localStorage`, `sessionStorage`, `IndexedDB` or Cache Storage.
- [ ] Developer tools, **Application** tab: storage is empty after playing.
- [ ] Iframe games work correctly even though storage is unavailable.
- [ ] *If the game needs to save progress:* **stop**. A privacy review and a Privacy Policy update are required first.

## E. Content and links
- [ ] Original content only: no characters, music, art or names from other brands, shows or games.
- [ ] Age-appropriate: nothing scary, violent or suggestive, and no rewards that pressure children to keep playing.
- [ ] No links or buttons that leave the game or open new tabs or windows.
- [ ] The words and voice-overs in the game have been proofread and listened to.
- [ ] Speech is recordings only. The owner approved gameplay, narration and publishing for this exact version, and its release record is in `content/games/audio.json` (see [game-audio.md](game-audio.md)).

## F. Comfort, safety and accessibility
- [ ] Calmer motion when the device has `prefers-reduced-motion` set.
- [ ] Nothing flashes more than three times per second, and there are no strobe effects.
- [ ] Comfortable volume, with no sudden loud sounds. The game is fully playable with sound off.
- [ ] Tap targets at least 64 px, forgiving of imprecise taps, with no time pressure that frustrates toddlers.
- [ ] Doesn't rely on color alone, or offers another cue such as shape, sound or position.
- [ ] Movement and dance games: `parentTips` reminds grown-ups to clear a safe space.

## G. Player integration
- [ ] **Play:** the game starts, and keyboard input works straight away if `controls` includes `'keyboard'`.
- [ ] **Sound** button mutes and unmutes immediately.
- [ ] **Restart** fully resets the game, with no doubled sounds, loops or objects.
- [ ] **Full screen** in and out, and the game resizes correctly. The button is hidden on iPhone, which is expected.
- [ ] Rotating the phone or tablet works.
- [ ] Switching tabs pauses the game.

## H. Devices and performance
- [ ] iPhone or iPad (Safari).
- [ ] Android phone or tablet (Chrome).
- [ ] Desktop: Chrome, Safari and Edge or Firefox.
- [ ] Touch, mouse and keyboard, as listed in `controls`.
- [ ] Smooth on an older or low-cost device.
- [ ] Total download is reasonable (aim for under about 3 MB, and under 15 MB for 3D).
- [ ] The homepage and `/games` load **none** of this game's files: check the Network tab before pressing Play.

## I. Catalog and publishing
- [ ] The `lib/games.js` entry is complete.
- [ ] `howToPlay`, `parentTips` and `learningObjectives` are accurate and in plain language.
- [ ] The thumbnail is 1200 × 750 (16:10), under about 150 KB, and clear at small sizes.
- [ ] Previewed as a draft in `npm run dev`.
- [ ] `status: 'published'` and `publishedDate` set.
- [ ] `npm run lint` and `npm run build` pass, the build lists `/games/<slug>`, and it shows no `[games]` warnings.
- [ ] Checked with `npm run start`:
  - the game's page;
  - its category filter on `/games`;
  - "More games to try";
  - the homepage "Play & Learn" row.
- [ ] Owner's approval to deploy.

**Before the first game only:** the COPPA / children's privacy review in `docs/legal-review-notes.md` (item 11) is complete.

Checked by: ____________________  Date: ____________
