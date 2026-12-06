# Christmas Quest 2026 — The Lost Magic of Christmas

A Christmas adventure for one tutor group and one shared screen. The teacher controls the game, the class discusses each clue, and everyone can help make the competition postcard.

## Run it in class

1. Open your school edition. Enter your **Teacher name** and **Class / Tutor group**. Use the group name or code.
2. Play the school welcome and the story if desired. The transcript is next to each play button. Sound and music start off each time you open the site. Play buttons turn sound on, and music has its own switch.
3. Pick a building from the map. Visit all five. Each stop has a short introduction and three or four challenges. Take a class vote, then choose an answer. Hints are available at any time. After three misses on a challenge, the class can keep trying or reveal the answer.
4. Open **Snow Globe Studio** once you have five stars. Start with an empty globe and add a decoration from any of the eight categories. Drag a decoration to move it. Use its corner handle to scale it and the top handle to rotate it, or use the labelled controls. Select overlapping decorations from the list, which runs from back to front. The editor supports duplicate, flip, layer order, remove, undo and redo. Choose any of the five pastel backgrounds, an optional base finish, snow or a message.
5. Select **Prepare postcard (PNG)**, then use **Download competition postcard (PNG)** or **Share / Save postcard** if native file sharing is available. You can also open the 2820 × 2400 PNG or show it inline for manual saving. Send the saved file to the school organiser. The image includes the crest, school name, teacher name, group and project title. Use **Start a new class** on the opening or Class details screen when handing the same browser over to another group.

Progress and artwork are stored separately for each school in browser storage. The game has no accounts, analytics or submission server. The downloaded PNG carries the details the tutor enters. A returning tutor can resume the saved game or edit its class details.

## Design and source

The original repository was already a static two-edition game with five shared missions, two oscillator tunes, local progress and a tree canvas. This revision keeps that structure and the previous saves. It corrects the workshop’s label puzzle and gives the export a permanent project title. Older tree decorations are repositioned within the snow globe.

| Final studio concept | Classroom trade-off |
| --- | --- |
| Tree | Familiar and quick to decorate, with a mostly vertical composition. |
| Village builder | Offers more choices, with more screen space and decisions needed for each placement. |
| Open card editor | Flexible, with more layout decisions before an image looks finished. |
| Snow globe postcard | Gives the class an attractive starting scene and one clear area to decorate. The postcard frame keeps the competition details readable. |

- `index.html`, `ardgillan/index.html`, `st-marys/index.html` are the three static entry points.
- `game.js` handles setup, the village, challenges, rewards and navigation. `missions.js` holds 16 challenges and `schools.js` holds the school identities and scripts.
- `game.css` provides the projector, tablet and narrow-screen layouts. `state.js` persists current data and reads the previous version’s saves.
- `studio.js` handles composition, editing and PNG export. `studio-render.js` draws the preview and clean export, and `studio-catalog.js` defines the decorations, finishes and themes. `audio.js` controls local playback and pauses the underscore while speech, clues or cues play.

## Artwork and sound

- `assets/village.webp` is an original generated map of the winter village. The mission backgrounds use the same scene. `assets/studio/` contains eight original transparent illustrated atlases with nine decorations each. `studio-sprites.js` records their drawing bounds. `assets/challenge-feedback.webp` contains the gold Christmas star for a correct answer and the winter lantern for a retry.
- The two school crest images were supplied by the project owner. The site uses scaled copies in the edition header and the exported postcard.
- `assets/audio/` contains ten ElevenLabs narration clips using **Alan Ace – Deep Cinematic Narrator**, Multilingual v2. These cover the shared story, five mission introductions and a welcome and farewell per school. School-specific takes used phonetic spelling and were cross-checked with speech-to-text. A local speaker check for the two place names is still open. The Radio Keeper wears each school’s jumper in his illustrated portraits (`assets/radio-keeper-ardgillan.webp` and `assets/radio-keeper-st-marys.webp`) at the school entrances and in the Christmas FM briefing. Each edition has its own listening post and greeting in the Post Office letter.
- `lanterns.mp3` is an original 32-second underscore. `click.mp3`, `star.mp3`, `gift.mp3` and `celebrate.mp3` are original synthesised effects. Christmas FM also uses a synthesised sleigh-bell cue and original note-by-note renders of the traditional melodies **Jingle Bells** and **Silent Night**. There are no sampled recordings or embedded media players. Regenerate the synthesised assets with `python3 scripts/make_audio.py` and FFmpeg.
- Classroom references for the traditions include [Tourism Ireland’s holiday calendar](https://www.ireland.com/en-us/help-and-advice/practical-information/public-holidays/) and [Spain’s official tourism guide to New Year’s Eve](https://www.spain.info/en/discover-spain/new-years-eve-spain/).

## Local preview and GitHub Pages

Run `python3 -m http.server 8000` from the repository root, then open `http://localhost:8000/ardgillan/` or `http://localhost:8000/st-marys/` directly. The old project root forwards to Ardgillan. The site uses native browser modules and needs no package install or build step.

In [repository Pages settings](https://github.com/LanguageprepIE/christmas-quest-2026/settings/pages), choose **Deploy from a branch**, select **main** and **/(root)**, and save. This repository includes `.nojekyll` and uses relative references to work under the project prefix.

- [Ardgillan Community College](https://languageprepie.github.io/christmas-quest-2026/ardgillan/)
- [St. Mary’s Diocesan School, Drogheda](https://languageprepie.github.io/christmas-quest-2026/st-marys/)

## Verification

The full 16-challenge route was exercised in desktop Chromium and WebKit with an iPad Mini profile. Checks included a wrong answer and hint, reveal, returning to a saved challenge, both school welcomes and farewells, replayable audio, reaching the studio, pointer and button placement, themes, download and restoring saved artwork. The 375 px layout and migration from the earlier storage format were also checked. These checks used desktop and touch emulation.

The redesigned studio was tested in Chrome for Testing and Playwright WebKit across both school editions. Mouse and touch gestures in Chrome covered direct dragging, resize and rotation. WebKit covered the same direct mouse gestures, plus touch selection and the labelled controls. Both engines exercised layer order, flipping, duplication, deletion, undo, redo, background preservation, browser persistence and a selection-free 2820 × 2400 PNG. Physical iPad Safari remains unverified.

## The village repair edition

Each challenge switches on one repair indicator. Completing a mission relights its part of the village. Restore all five locations to unlock the studio. The challenge bank uses 21 repairs across the existing five stops and preserves saved stars and artwork.

| Stop | Audit of the previous challenges | Repairs in the new edition |
| --- | --- | --- |
| The Christmas Cinema | Kept Scrooge’s visitor order. Reworked the Home Alone props and replaced the plot-summary question about The Polar Express. | Absurd film listing, reel deduction from a prop and screening schedule, three-step continuity repair, booking order. |
| The Elves’ Workshop | Kept the mislabelled parcels. Replaced the repeating pattern and weight sort. | Three-stop route deduction, two camera frames with two swaps to compare, label deduction and dispatch timeline logic. |
| Christmas FM | Kept the sleigh-bell identification and the reversed Jingle Bells opener. Replaced the speed, instrument and ending challenges. | Reversed Jingle Bells, a stuck loop in Carol of the Bells, a missing section in Joy to the World, sleigh bells and an interrupted O Holy Night recording. |
| Christmas Around the World | Kept the Australian summer and Spanish grapes. Replaced the cake and simple date questions. | GPS repairs covering Japanese fried chicken, the Australian summer, the Spanish New Year and Dingle’s Wren’s Day. |
| The Christmas Post Office | Kept the postbox cipher, scrambled letter and kindness riddle. | Added an illustrated parcel-routing mystery. |

Christmas FM plays local MP3s. The opening asks players to diagnose a waveform reversal in Kevin MacLeod’s Jingle Bells recording. The newer recording-based challenges ask the class to locate a loop, patch missing music and compare continuations. Written hints are available and the repaired clips play after solving. The five Alan Ace emergency briefings are recorded MP3s with transcripts.

Cultural references: [JNTO](https://www.japan.travel/en/blog/finding-new-traditions-with-christmas-and-new-year-s-eve-in-japan/), [Spain’s tourism board](https://www.spain.info/en/discover-spain/new-years-eve-spain/), [Dingle Peninsula](https://www.dingle-peninsula.ie/what-s-happening/item/december-26-wren-s-day.html).

The studio uses indexed, transparent PNG sprite sheets for both the catalogue and its canvas. An existing WebP serves as a fallback if a PNG fails. The two school entry pages version their scripts during this deployment. A category becomes available for placement only after its art has loaded, and the postcard waits for all the art used on it.


### Christmas FM recording credits

The recordings below are used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The game also lists the credits after the radio mission. The MP3s are local excerpts with level matching and fades.

- [Jingle Bells](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100187) by Kevin MacLeod (incompetech.com). Excerpt and waveform reversal.
- [Carol of the Bells (Celtic Version)](https://creatorchords.com/music/carol-of-the-bells-celtic-version/) by Alexander Nakarada (CreatorChords). Four blocks and an edited repeat in block 3.
- [Joy To The World](https://holiznacc0.bandcamp.com/track/joy-to-the-world) by HoliznaCC0. One muted section and alternative patches using reordered or pitch-shifted audio.
- [Oh Holy Night](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100127) by Kevin MacLeod (incompetech.com). The original continuation plus a pitch-shifted variant and another passage from the same recording.
