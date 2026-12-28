# Kitepost Bay · Offline release checks

**26 December 2026 · Clothing, movement and Glass Beach park**

[Previous build and historical measurements](TEST-RESULTS-walk.md)

| Local file | Bytes | SHA-256 |
| --- | ---: | --- |
| Kitepost-Bay-Next.html | 2,219,001 | `7c674ee48101c4cbf0e75b27c50728a4f6d355d6e9e818bfceb522eb5e71afb1` |
| Skin-Designer.html | 735,278 | `7a5b86960eb295b2a7488170928a1d532921451faea4b703a369aa832fbcdeb9` |

**62 runs passed** across Chrome and WebKit. Headless Chrome covered the 31 functional game suites below, 20 forced pixel runs, the three authoring scripts and one performance run. Seven further runs passed in Playwright WebKit.

The supplied story orders, audio files, vendor entry, local 3D bundle and licence matched the previous source archive byte for byte. The browser runner opened the standalone HTML from disk with networking disabled in fresh, isolated Playwright contexts. It treats page errors, console errors and attempts to contact any network URL as failures. No live player storage was used.

## Functional coverage

| Suite | Checks |
| --- | --- |
| combinations | Enumerate 16,807 look codes. Check slots, price, purchase and prize requirements, validity and preservation of the underlying outfit. Of these codes, 432 require no purchases or prizes. These checks cover the catalogue rules. Only sampled outfits received a visual inspection. |
| clothes-touch | Tap each body slot, watch the moving mirror, dismiss a draft, switch language, save and reload a free mix, try a code, reject invalid codes and unearned items, buy once under duplicate confirmation, check insufficient funds and simulate a failed save. Portrait, landscape and 150% text. |
| park | Select a wheel cabin and change the sky. Check 12 upright animated cabins, still view, pause, translation, reload, failed write on the final answer, all three postcards, album, wearable prizes and unchanged wallet. Check the carousel and boat animations. |
| motion | Test wave, cheer, landing, smooth stop, pickup, trailing Dot, footstep timing and reduced motion. In 3D measure 128 shoe positions over one stride and check the expression and hand reset. |
| midway | Reach each queue with the rider and landmark visible at 390 × 844 and 1440 × 900. Check picking, flight label clearance and direct taps on all three rides. |
| outings | Choose all 14 activities from a different island at zero Shells. Reach the correct room or activity. Check Traditional Chinese and a 320-pixel viewport with large text. |
| corners | Check every ordered pair of finds within each story district. All 288 routes reached the precise approach point. Sample every leg at intervals of at most one centimetre for invalid positions in both views. |
| campaign | Walk to the first three gold stars and use journal routes for the rest. Complete Q01–Q12 in order and select the free festival kite. Finished at Windmill Hill with 36 finds and one crossing. |
| storybook | Collect I36 through I01 in reverse at zero Shells. Switch languages partway through each puzzle. Inspect every keepsake, replay all twelve, repeat Q12, test Dot and persist an exact 64-cell festival design. No extra rewards. |
| explore, routes | Reach every inspection, enter all four buildings, visit each station, leave through the correct doorway, bake, use the local chart, walk both ways and board both free flights without skipping. Reach all three physical ride entrances. |
| extra | Interrupt an automatic route, try proximity hints, collect I36 and I04 early, speak to Fig out of order, skip travel, retry an incorrect match and retain the correct answer through language changes. |
| life, modes | Draw, undo, stamp, wear, apply a roof, sell each design category, keep originals and customer copies distinct, reject duplicate payment, rotate and store pieces, reject a blocked exit, test prices and reload. Switch between 3D and pixel views. |
| side, shifts | Complete all nine cases. Verify 30 XP per profession, 54 Shells for first completions, 2 Shells for a fresh replay and no second payout from the same attempt. Equip three uniforms. |
| rides | Wheel panorama, lantern matching, boat routes, retries, still view, pause and resume, rotated replay and three unique cards. |
| safety, sanity | Read a copied v3 fixture, preserve the original data and sold design, recover from a damaged newest record, simulate a failed write, refuse a newer format, switch three isolated players and reopen. |
| audio | Verify no autoplay, playback of the supplied instrumental and three effects, fifty bag openings, rapid travel and mute after reload. Levels were checked through playback state. Acoustic quality was outside the test. |
| controls, touch, views | Keyboard, simulated standard gamepad, tap-only play, large text, both languages, phone and desktop layouts. Inspected gameplay screenshots. |
| homestead | Move the cottage, use both doors at the new positions and reopen the game. Test work packs, supply orders, house builds, all four skins, wardrobe layering, insufficient funds, repeated actions and failed writes. |
| islands | Visit both guides, solve all six boards, test language changes, hints, undo, first and replay payouts, duplicate claims, receipts, seals, failed saves and return flights. |
| illustrations | Check 36 different find drawings, 12 rewards, 10 portraits and 65 symbol keys. Check accessible labels, both languages, baking, case drawings and puzzle art. |
| rig | Compare 22 joint names and parents on six live characters and all four skin previews. Test the same walk, wave and reset poses, matching patch colours and rear orientation, both visitor routes, the dressing mirror and its actions during language changes. |
| coast | Check all six shoreline meshes against independent point-in-polygon checks and walk out from each pier. All 15,843 half-metre samples on the walkable grid connected in both views. |
| atlas | Activate islands directly and through their labels, zoom in, take a route, fly, reach local targets and check the six maps in both languages, narrow layouts, 150% text and reduced motion. |
| decor | Drag from storage and pick up a tall 3D shelf by its top. Check hatching, valid previews, overlap, storage, cancellation, rotation, tap, keyboard, undo, language and failed saves. |
| walkin | Drag to steer, wave, enter all four rooms by walking and return at the right spot. Check the studio desk, gate, both trail directions, three rides, six island activities and saved preferences. Verify a stable flight pin, stable desktop 3D desk projection and no static instance rewrites when approaching. |
| outfit.cjs | Download and reopen UTF-8 outfit data, import a copy using the next ID, undo and reject invalid files in a 320-pixel touch layout. |
| designer.cjs | Check the separate designer with and without WebGL 2. Test garment swaps, look codes, movement, painting, mirror, undo, keyboard, turn and pose controls, colour choices, export, unusual names, blocked storage and narrow touch screens. |
| new-skin.cjs | Build an identical game from the downloaded JSON and the code export. Reject a duplicate ID and malformed patch without overwriting the last build. Verify the next permanent ID, buy the added skin for 16 Shells, reload with 14 Shells and check one receipt, all 64 cells, both renderer modes and translated labels. |

The longer Glass Beach walk exposed a diagonal shortcut through the boat pond corner. The new corners check reproduced this and other tight turns. The fix checks the full line segment against each obstacle and verifies the side crossing onto the pier. Both the new check and the four-district performance run were repeated after the change.

The Chrome runs used Playwright 1.62.1 and Chrome 159.0.8154.113. WebKit ran extra with the default renderer, then sanity, islands, atlas, walkin, park and clothes-touch with WebGL 2 suppressed. The checks used the installed Playwright WebKit 2388 executable and a compatible local Playwright package. Visual review included the wheel at sunset and night, lantern ponies, duck boats, clothing tabs and sets, the miniature islands, park queues, Sunwharf, 320-pixel portrait and short landscape layouts, dialogue, bag, Studio, fitting room, workshop, designer, flight, miniature bay, both islands, red and green furniture previews, settings, opening and arrival effects.

## Reproduction

The game needs no developer tools. For QA use Node, the Playwright package and a locally installed Chrome browser. From the source folder run these commands. Captures go under output/playwright. KITEPOST_GAME may point to another build. KITEPOST_WEBKIT may point to an installed Playwright WebKit executable.

```sh
python3 build.py
wk=${KITEPOST_WEBKIT:-}
unset KITEPOST_WEBKIT
for suite in campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views homestead islands illustrations rig coast atlas decor walkin park motion midway outings clothes-touch corners combinations
do
  node qa/play.cjs "qa/$suite.test" || exit 1
done
for suite in sanity explore storybook life rides touch homestead islands illustrations coast atlas decor walkin park motion midway outings clothes-touch corners combinations
do
  node qa/play.cjs "qa/$suite.test" flat || exit 1
done
node qa/designer.cjs
node qa/outfit.cjs
node qa/new-skin.cjs
node qa/play.cjs qa/performance.test

# When KITEPOST_WEBKIT is set to a compatible executable, run these separately.
if [ -n "$wk" ]; then
  export KITEPOST_WEBKIT="$wk"
  node qa/play.cjs qa/extra.test
  node qa/play.cjs qa/sanity.test flat
  node qa/play.cjs qa/islands.test flat
  node qa/play.cjs qa/atlas.test flat
  node qa/play.cjs qa/walkin.test flat
  node qa/play.cjs qa/park.test flat
  node qa/play.cjs qa/clothes-touch.test flat
fi
```

The campaign uses browser clicks and the game clock. The extra coverage includes accelerated in-page movement, synthetic fixtures and direct state checks. The controls suite simulates a standard gamepad. Touch tests use browser emulation.

## Performance sample and limits

The release build passed four 60-second walks at 1350 × 850 in offline headless Chrome on an Apple silicon Mac running macOS 27.3.1. The browser recorded the intervals between game draws. Other QA runs overlapped part of this sample.

| District | Draws per second | Median interval | 95th percentile | Longest interval |
| --- | ---: | ---: | ---: | ---: |
| Sunwharf | 60 | 16.7 ms | 17.5 ms | 18.8 ms |
| Rain Orchard | 60 | 16.7 ms | 17.2 ms | 18.8 ms |
| Glass Beach | 60 | 16.7 ms | 18.1 ms | 19 ms |
| Windmill Hill | 60 | 16.7 ms | 17.6 ms | 19.1 ms |

After ten return flights Sunwharf had 41 top-level scene objects, 8 geometries and 2 textures. These counts matched across all ten returns. The sample covers these routes on one machine. It cannot establish performance on other devices or rule out all memory leaks.

Physical phones and controllers, classroom playtesting, independent language review and hardware sound quality remain unverified. Local storage availability and sharing between local file paths depend on the browser. Keep the original game for any v3 progress the new file cannot see.
