# Kitepost Bay · 風箏灣

An offline, bilingual browser game for primary-school children. `build.py` joins classic scripts into one HTML file that
runs by double-clicking it. Read `README.md` for the controls and the file map, `TOWN.md` and `WORLDS.md` for the design,
and `TEST-RESULTS.md` for what earlier releases covered.

## Where to edit

| Change | Files |
| --- | --- |
| Interface, controls, sound | `game.html` (the template), `bay.css`, `icons.js`, `core.js`, `controller.js` |
| Movement, interiors, travel | `navigation.js` (routes and collisions), `visits.js` (stations), `journey.js` (maps, flights, tickets) |
| Town and characters | `world.js`, `scenery.js` (3D), `flat.js` (pixel art, and the fallback without WebGL 2) |
| Story and learning | `Orders.json`, `quests.js`, `discover.js`, `core.js` |
| Life and activities | `life.js`, `activities.js`, `townlife.js`, `town.js` |
| Progress | `profiles.js` (slots, migration, validation, receipts, saves, recovery) |

Edit source and rebuild. Never edit the generated `Kitepost-Bay-Next.html` or `Skin-Designer.html`: they are not in git.
A new script needs its name in the `modules` list of `build.py`; the order matters and `core.js` stays last. Keep
`vendor.js`, `three-bundle.js` and `THREE-LICENSE.txt` together.

## Rules that must not break

- **Offline and safe for children.** One local HTML file. No network calls, external fonts, accounts, tracking, public
  chat, real money, or timers that punish slow readers.
- **Two languages.** Every action, hint, error, receipt and accessible label goes through `t(en, zh)`, in English and
  Traditional Chinese. Check 320 px wide screens and 150% text.
- **Every input.** Click, tap, keyboard and controller keep working. Keep focus, reduced motion and clues that work
  without sound.
- **Both renderers.** A change to a prop goes into the 3D and the pixel view, with its collision, approach point and marker.
- **Saves.** Never break a stored game. `Q01`–`Q12` and `I01`–`I36` keep their IDs and order. Version 3 stays read-only.
  Version 4 keeps alternate records, integrity checks and read-back. A reward is paid once, whatever is redrawn, retried or
  reloaded. A failed write must not leave a purchase or a reward behind.
- **Original work only.** Do not copy another game's characters, art, maps, text, names or music. Record where a new asset
  comes from under "Asset credits" in `README.md`.

## Build and test

You need Python 3, Node.js 24 and Google Chrome.

```sh
npm ci
npm run build     # python3 build.py
npm run check     # syntax, embedded assets, motion rules: no browser
npm test          # a short browser batch, 3D and pixel: needs a graphics card
npm run test:flat # the same suites in pixel only: for a cloud machine or CI
node qa/batch.cjs controls touch views touch:flat   # chosen suites
bash qa/verify.sh chrome                            # everything in Chrome: hours
```

The runner opens the built file offline in a fresh context and treats a page error, a console error or a network request as
a failure. `:flat` turns WebGL 2 off. Captures go to `output/`, which is not in git.

| Change | Suites |
| --- | --- |
| Progression, clues, language, finale | `campaign`, `storybook`, `extra` |
| Buildings, travel, rendering, reach | `explore`, `routes`, `modes`, `views`, `performance` |
| Design, shop, cottage, careers, park | `life`, `side`, `shifts`, `rides` |
| Profiles, migration, recovery | `safety`, `sanity`, `life` |
| Input, layout, sound | `controls`, `touch`, `views`, `audio` |

Add a regression case when you fix a bug. Say what passed, with counts, and what you did not run.

## Working in the open

This repository is public. Never commit a key, a token, a player's data, a private path or somebody's name. Work on a
branch and open a pull request: `main` changes only through one that the owner approved. Licences and sign-off:
`CONTRIBUTING.md`.
