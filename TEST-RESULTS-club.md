# Kitepost Bay · Bay Club release checks
## 海灣會離線版測試

**27 December 2026 · 126 runs passed.** The [previous settings release](TEST-RESULTS-settings.md) retains its original results. The counts below cover this build only. Additional launch checks and tests on extracted files are separate.

| Offline file | Bytes | SHA-256 |
| --- | ---: | --- |
| Kitepost-Bay-Next.html | 5,219,196 | `41711be475119961dcfb60c8afdd47aebafc16e3ce8fde6f7828942d8eb2d471` |
| Skin-Designer.html | 850,072 | `fe9a780d2700b2b81fa9319615c81d64cbcf982de4a1848ae180ab93a5c82d3e` |

| Engine | Default game | Forced pixels | Other | Passed |
| --- | ---: | ---: | ---: | ---: |
| Chrome | 45 | 33 | 6 | 84 |
| WebKit | 10 | 15 | 0 | 25 |
| Firefox | 10 | 7 | 0 | 17 |

Chrome's other checks cover four authoring scripts, visibility and a performance run. The browser runner opened local files in isolated offline contexts with synthetic players. It treats page errors, console errors and network requests as failures. The two game copies matched byte for byte. The story data, seven audio files, designer, Three.js bundle, vendor entry and licence still match the previous archive.

## What was exercised

- **club-touch**, on all three engines in both modes. Taps, keyboard and reload covered adoption, watering, the first Aa sign, wrong answers, language changes, a sale, returning to story stars and resuming a case. An automated sweep then used the game's buttons, actual route follower and skippable travel to complete 53 words, 50 stages across ten activities, three badges, eight gifts, nine feeds and twelve picnic donations. It checked eight passport stamps, 112 receipts and a balance of 368 Shells from a fresh 30. It checks answer bounds and the first ribbon sequence independently. The sweep uses the game’s answer keys for coverage. It cannot establish the teaching quality of every puzzle.
- **club-safety**, on all three engines in both modes. A simulated standard controller tended a garden in an existing v4 player with no club data. A story find ripened a crop. Reopening a collected landmark as a word left story items intact. Failed sales and failed final answers preserved the last committed inventory, moves, wallet and receipts across reloads. Thirteen malformed club states were rejected. A damaged newest record fell back to the previous generation.
- **Regression coverage** included Q01–Q12, all 36 discoveries, the festival, replays, earlier finds, all nine original job cases, the five rides, interior stations and exits, both travel directions, designs, sales, cottage layouts and purchases. The suite also exercised v3 migration, recovery, newer schema protection, three player slots, settings, music and effects.
- **Layout** covered both languages, 320 × 568 at 150% text, all eight club sections and the mirror board. Visual inspection included the 3D town, pixel town, menu, English and Chinese phone layouts, the garden, the mailbox card, 53 picture references and a mirror case. Additional tap-only checks on the delivered HTML completed adoption, watering, a word, a harvest and a feed at 320 × 568, 390 × 844 and 844 × 390. The Chinese gameplay screenshot was taken from an isolated Chrome session after adopting Dew.

## Performance and limitations

Headless Chrome at 1350 × 850 measured four 60-second walks. These are intervals between game draws during concurrent testing.

| District | Draws per second | Median | 95th percentile | Longest |
| --- | ---: | ---: | ---: | ---: |
| Sunwharf | 60 | 16.7 ms | 17.4 ms | 19.1 ms |
| Rain Orchard | 60 | 16.7 ms | 17.2 ms | 19.1 ms |
| Glass Beach | 60 | 16.7 ms | 17.5 ms | 24.4 ms |
| Windmill Hill | 60 | 16.7 ms | 17.3 ms | 18.5 ms |

Ten return flights ended with the same reported counts of 41 scene objects, eight geometries and two textures. The separate full coaster lap and ship swing in each renderer recorded zero lost rider anchors. The longest interval in these four ride checks was 18.3 ms.

Phones, touch input and controllers were emulated. Hardware performance, speakers and storage policies on individual devices can vary. The audio checks measure playback state. Use the same browser and file location for local player data. No real player saves were opened. The game runs offline with local neighbours and original activities.

## Reproduce from this folder

Use Python 3, Node.js, Chrome and a resolvable Playwright installation. The release used Playwright 1.67.0-alpha-2026-12-17, WebKit 2388 and Firefox 1588. Set KITEPOST_WEBKIT to a compatible WebKit executable for that block. Set PLAYWRIGHT_BROWSERS_PATH for a separate Firefox installation if needed. Screenshots go to output/playwright.

```sh
set -e
python3 build.py
unset KITEPOST_FIREFOX KITEPOST_WEBKIT KITEPOST_GAME
for suite in campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views homestead islands illustrations rig coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch rotation-touch parade-touch resume lookbook-wear lookbook-touch pier-touch pier-audio pier-routes pier-performance settings-touch settings-pad club-touch club-safety
do
  node qa/play.cjs "qa/$suite.test"
done
for suite in sanity explore storybook life rides touch homestead islands illustrations coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch rotation-touch parade-touch resume lookbook-wear lookbook-touch pier-touch pier-routes pier-performance settings-touch settings-pad club-touch club-safety
do
  node qa/play.cjs "qa/$suite.test" flat
done
for suite in designer.cjs outfit.cjs new-skin.cjs lookbook.cjs visibility.cjs
do
  node "qa/$suite"
done
node qa/play.cjs qa/performance.test
```

Run these from a shell with the WebKit executable configured.

```sh
set -e
unset KITEPOST_FIREFOX
test -n "$KITEPOST_WEBKIT"
for suite in extra park boarding-touch rotation-touch parade-touch pier-touch pier-audio settings-touch club-touch club-safety
do
  node qa/play.cjs "qa/$suite.test"
done
for suite in sanity islands atlas walkin park clothes-touch rides boarding-touch rotation-touch parade-touch lookbook-touch pier-touch settings-touch club-touch club-safety
do
  node qa/play.cjs "qa/$suite.test" flat
done
```

Run the following with a compatible Playwright Firefox installation.

```sh
set -e
unset KITEPOST_WEBKIT
export KITEPOST_FIREFOX=1
for suite in park rides boarding-touch rotation-touch sanity pier-touch pier-audio settings-touch club-touch club-safety
do
  node qa/play.cjs "qa/$suite.test"
done
for suite in park boarding-touch rotation-touch pier-touch settings-touch club-touch club-safety
do
  node qa/play.cjs "qa/$suite.test" flat
done
```
