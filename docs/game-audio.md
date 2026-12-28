# Game audio check

Games that speak use reviewed recordings. A browser or device voice is never allowed, not even when a recording is missing.

`scripts/games/audio.mjs` runs before every build (`prebuild`) and in `npm run check:game`. If it finds a problem the build stops, so nothing is deployed and the current website stays online.

## What a game needs

Each folder in `public/games/` or `games/` must be one of these:

1. **An exact copy of a version that was live on December 27, 2026.** These 16 versions are listed in the script. They stay online while their audio is corrected. The list is closed.
2. **An approved release.** `content/games/audio.json` holds its record, written by the Game Factory after the owner's gameplay, narration and publishing approvals. The check confirms:
   - every file is the approved file;
   - all three approvals are there, with status, date and fingerprint, and the publishing approval belongs to exactly these files;
   - every listed recording is inside the game and unchanged;
   - there is no recording that nobody approved;
   - there is no device voice.

A record holds only a version, dates, statuses, sentence names and fingerprints. Any other field is refused, because this repository is public.

Hidden drafts need the same, because every file in `public/` can be opened by anyone. The rest of the website is also searched for device voices.

Private previews of one unapproved game use `LKA_GAME_PREVIEW=<slug>`. A production build refuses that setting, and a device voice is refused in previews too.

## What it can't do

- **An administrator can bypass it on purpose.** Someone with write access to this repository can edit the script, the list or a record. Someone with access to the hosting account can change the build command, or upload a site that was built elsewhere. The check stops mistakes and shortcuts, not a determined administrator. Such an edit stays visible in the repository's history; a change in the hosting account doesn't.
- **A record isn't signed.** The check proves that a record and the files match. The Game Factory can compare a record with the owner's real approvals (`npm run release -- check-site`), but the website can't. It can't prove who wrote the record.
- **It can't listen.** It knows a recording is the approved one, not whether it sounds good. People decide that.
- **It can't know every sentence a game might say.** The Game Factory's automatic tests compare what the game says with its list. This check only sees the list's recordings.
- **It looks for known names of device voices.** Deliberately disguised code could get past it.
- **An old live version can be put back.** That keeps emergency rollback possible, and brings back that version's old audio.
