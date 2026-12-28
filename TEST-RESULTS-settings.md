# Kitepost Bay · Offline release checks

**27 December 2026 · Language and sound settings · 語言與聲音設定**

**114 runs passed** on the files below. Chrome passed 43 game suites with the default renderer, 31 in forced pixel view, four authoring scripts, one instrumented visibility check and the performance run. WebKit passed 21 runs. Firefox passed 13 runs. Repeated checks after extracting the archive are separate.

| Local file | Bytes | SHA-256 |
| --- | ---: | --- |
| Kitepost-Bay-Next.html | 5,172,989 | `8d109f811bbcaf71511f81a8401ea2984bfaba08fe282231f4f4610385e3ec76` |
| Skin-Designer.html | 850,072 | `fe9a780d2700b2b81fa9319615c81d64cbcf982de4a1848ae180ab93a5c82d3e` |

This release groups English and Traditional Chinese, sound, the theme picker, music volume and effects volume at the top of Settings. The town toolbar keeps the avatar, wallet and gear. A smaller Settings dialog opens over activities, leaving a puzzle or camera choice in place. See the [previous Star Pier report](TEST-RESULTS-starpier.md) and [music guide](PARK-SCORE.md).

The game opened directly from disk. Each play check ran in a fresh offline browser context with synthetic progress. The runner rejects page errors, browser console errors and attempts by the page to contact the network. The story data, player save code, all seven audio files, 3D library, vendor entry and licence matched the earlier source archive byte for byte.

## Settings and navigation

- **settings-touch** ran on all three engines in 3D and forced pixel view. It checks that the old buttons are gone, that each control exists once, that language and audio choices persist across reloads, that Escape closes only the top dialog, and that a running flight resumes while a paused flight stays paused. The test rotates the display at 150% text and verifies that a failed sound change during a ride restores the previous value and leaves the puzzle playable.
- **settings-pad** ran in both Chrome renderers with a simulated gamepad. It checks switching languages, selecting music and adjusting volume, opening Settings in flight and on the ship, and returning to the active control.
- The existing tests that changed sound or language now go through the gear. The separate offline outfit designer retains its own control.

## Rides and screens

| Check | What passed |
| --- | --- |
| boarding-touch | Equip Puddle duck, take a flight and walk to each queue. Check the live canvas and the visible rider and vehicle anchors at 928 positions per run over 15 viewport sizes. Check both camera distances and the rider’s scene attachment in 3D. Disembark at the original coordinates in the same outfit. |
| rotation-touch | Exercise all five rides with emulated touch, English and Traditional Chinese at 150% text. Turn the viewport during a ride and when getting off. Check the centre of every visible button, bounds, camera clearance and the absence of a separate dialog. Six emulated browser and viewport combinations with 42 checkpoints each. |
| visibility.cjs | Compare a 5 × 5 pixel area over the face with and without the rider in a temporary instrumented copy. Check all five rides in close and wide views at 390 × 766 and 1120 × 690. All 1,272 checks passed, including the carousel angle where a foreground frond previously covered the rider. |
| pier-touch | Walk over the bridge using arrow keys in both directions. Tap a moving duck, check its greeting, recover partial answers after a reload, change languages and retry. Simulate a failed save on the last answer and verify safe recovery with no duplicate postcard or charge. Return to the wheel without a flight. |
| pier-audio | On all three engines check automatic playback after input, a single looping music element, both new ride themes, pause, mute, zero music level, an explicit music choice, translated controls, reload and resumption of the appropriate walking theme. |
| parade-touch | Tap a moving guest and check the exchanged waves. Check reduced motion. Leave the boat with one correct step, pass through all six districts, return to the park and resume from B4. |
| resume | Revoke the WebGL context on a paused wheel via WEBGL_lose_context. Keep the cabin, night sky, previous answer, clock, wallet and graphics preference. Finish in pixel view and reload on safe ground. Repeat with pixel view from launch. |
| park, rides | Cabin and sky choices, lantern matching, boat turns, errors and retries, replay, still view, pause, wave, zoom, translation, failed writes, previous answers, distinct postcards, outfit prizes and wallet integrity. |
| midway, controls | Check the original three entrances and tap the attractions on the map. Simulate a standard controller from boarding through camera controls, pausing, solving the boat course and getting off. |
| lookbook-wear, lookbook-touch | Wear 54 sets and verify the saved codes and unchanged wallet. Check the 270 pieces, fitting room, mixed codes, paid and prize items, recovery, translation and the Jade dragon on the original three rides. |

The illustrated ticket strip moves Prizes and Album to a second row on narrow screens. The final camera checks cover 320 × 480, 320 × 568, 420 × 320, 479 × 360, 512 × 342, 568 × 320, 360 × 740, 740 × 360, 390 × 844, 844 × 390, 430 × 932, 768 × 1024, 1024 × 768, 1280 × 720 and 1920 × 1080. The additional mobile contexts use Chrome and Firefox at 390 × 844 and 360 × 640, WebKit at 320 × 568 and 393 × 852, and each reversed orientation. Device scale factors were 2 or 3.

I checked gameplay screenshots in both views, including Settings from town, the journal, flights and rides, as well as the narrow landscape toolbar and 150% text. The checks sample camera positions and outfits. They do not amount to a visual inspection of every possible outfit at every angle.

## Map and regression coverage

- All 16 outing choices and the two local bridge directions were exercised. All 1,724 valid half-metre positions on Star Pier connected to the entrance. From eight positions including the four edges, all 24 routes to the two queues and the exit stayed on the deck in both views.
- All 15,843 valid half-metre grid positions across the six islands connected to their piers in both renderers. All 288 ordered routes between finds in the four story districts passed, including 588 route segments checked at intervals of at most one centimetre.
- The full campaign completed Q01–Q12 with 36 finds and the free festival kite. The reverse collection run covered early discoveries, replays, language changes and the festival design.
- The suite exercised the four walkable interiors, returns to town, both directions of travel, island activities, all nine career cases, home placement, patterns, sales, purchases, receipts and rollback. It checked player slots, save recovery, controller navigation, audio playback state and keyboard and touch input.
- The editable designer passed import, export, additional-skin builds and both outfit sheets. See the [detailed suite descriptions](TEST-RESULTS-clothes.md) for historical coverage and [look codes](SKINS.md) to try the outfits.

## Reproduce from this folder

Use Python 3, Node.js, a resolvable Playwright package and installed Chrome. Run each engine with a matching Playwright package. Chrome used Playwright 1.62.1. The other runs used WebKit build 2388 and Firefox build 1588 with Playwright 1.67.0-alpha-2026-12-17. I used a resolved absolute browser path for Firefox. The release check includes the actual media playback test. Set KITEPOST_WEBKIT to a compatible WebKit executable and PLAYWRIGHT_BROWSERS_PATH when using a separate browser installation. The screenshots go to output/playwright.

```sh
set -e
python3 build.py
unset KITEPOST_FIREFOX KITEPOST_WEBKIT KITEPOST_GAME
for suite in campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views homestead islands illustrations rig coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch rotation-touch parade-touch resume lookbook-wear lookbook-touch pier-touch pier-audio pier-routes pier-performance settings-touch settings-pad
do
  node qa/play.cjs "qa/$suite.test"
done
for suite in sanity explore storybook life rides touch homestead islands illustrations coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch rotation-touch parade-touch resume lookbook-wear lookbook-touch pier-touch pier-routes pier-performance settings-touch settings-pad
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
for suite in extra park boarding-touch rotation-touch parade-touch pier-touch pier-audio settings-touch
do
  node qa/play.cjs "qa/$suite.test"
done
for suite in sanity islands atlas walkin park clothes-touch rides boarding-touch rotation-touch parade-touch lookbook-touch pier-touch settings-touch
do
  node qa/play.cjs "qa/$suite.test" flat
done
```

Run the following with a compatible Playwright Firefox installation.

```sh
set -e
unset KITEPOST_WEBKIT
export KITEPOST_FIREFOX=1
for suite in park rides boarding-touch rotation-touch sanity pier-touch pier-audio settings-touch
do
  node qa/play.cjs "qa/$suite.test"
done
for suite in park boarding-touch rotation-touch pier-touch settings-touch
do
  node qa/play.cjs "qa/$suite.test" flat
done
```

## Performance and limits

Four 60-second walks ran in headless Chrome at 1350 × 850 while other checks were running. These are intervals between game draws on one Mac.

| District | Draws per second | Median | 95th percentile | Longest interval |
| --- | ---: | ---: | ---: | ---: |
| Sunwharf | 60 | 16.7 ms | 17.2 ms | 19.2 ms |
| Rain Orchard | 60 | 16.7 ms | 17.5 ms | 19.3 ms |
| Glass Beach | 60 | 16.7 ms | 17.1 ms | 24.8 ms |
| Windmill Hill | 60 | 16.7 ms | 17.5 ms | 20.9 ms |

After ten return flights, Sunwharf consistently had 41 scene objects, 8 geometries and 2 textures. The check does not rule out all memory leaks.

Separate Chrome runs followed a full lap and a full swing on the new pier, switching from close to wide halfway through each. No rider anchors were lost. These values measure game draw calls, not physical monitor refreshes.

| View | Ride | Seconds | Draws per second | Longest interval |
| --- | --- | ---: | ---: | ---: |
| 3D | coaster | 14.01 | 60.03 | 18.9 ms |
| 3D | ship | 6.41 | 60.02 | 20.6 ms |
| Pixel | coaster | 14.01 | 60.02 | 18.5 ms |
| Pixel | ship | 6.41 | 60.05 | 18 ms |

Phones and the controller were emulated. The tests cannot guarantee physical-device performance, local-file support in every mobile browser, sound quality or storage availability. Chrome also ran the original effects and rapid travel test. The automated audio checks inspect playback state. They do not measure a phone speaker. On a carousel cutaway, fixed palm shadows remain on the sand when the foreground fronds go out of view. A browser may keep saves separate for different file locations. Use the same browser and keep the playable in its original location.
