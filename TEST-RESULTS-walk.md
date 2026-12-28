# Kitepost Bay · Offline release checks

**26 December 2026 · Walkable bay, 3D cottage and outfit files**

[Previous build and historical measurements](TEST-RESULTS-plaza.md)

| Local file | Bytes | SHA-256 |
| --- | ---: | --- |
| Kitepost-Bay-Next.html | 2,112,408 | `2b9a15ec3be88b9051af1c747503be01d267b6fba862e43e22bfc1a08aa1b66d` |
| Skin-Designer.html | 638,792 | `fe6269182edfa398848d29077fe9369b7d2fa6453c1d5f62c8b6656853f5e3fc` |

**Passed** in headless Chrome for the 24 functional game suites below, 13 forced pixel runs, the three authoring scripts and one performance run. Five further runs passed in Playwright WebKit.

The browser runner opened the standalone HTML from disk with networking disabled in fresh, isolated Playwright contexts. It treats page errors, console errors and attempts to contact any network URL as failures. No live player storage was used.

## Functional coverage

| Suite | Checks |
| --- | --- |
| campaign | Walk to the first three gold stars and use journal routes for the rest. Complete Q01–Q12 in order and select the free festival kite. Finished at Windmill Hill with 36 finds and one crossing. |
| storybook | Collect I36 through I01 in reverse at zero Shells. Switch languages partway through each puzzle. Inspect every keepsake, replay all twelve, repeat Q12, test Dot and persist an exact 64-cell festival design. No extra rewards. |
| explore, routes | Reach every inspection, enter all four buildings, visit each station, leave through the correct doorway, bake, use the local chart, walk both ways and board both free flights without skipping. Reach all three physical ride entrances. |
| extra | Interrupt an automatic route, try proximity hints, collect I36 and I04 early, speak to Fig out of order, skip travel, retry an incorrect match and retain the correct answer through language changes. |
| life, modes | Draw, undo, stamp, wear, apply a roof, sell each design category, keep originals and customer copies distinct, reject duplicate payment, rotate and store pieces, reject a blocked exit, test prices and reload. Switch between 3D and pixel views. |
| side, shifts | Complete all nine cases. Verify 30 XP per profession, 54 Shells for first completions, 2 Shells for a fresh replay and no second payout from the same attempt. Equip three uniforms. |
| rides | Wheel panorama, lantern matching, boat routes, retries, still view, pause and resume, rotated replay and three unique cards. |
| safety, sanity | Read a copied v3 fixture, preserve the original data and sold design, recover from a damaged newest record, simulate a failed write, refuse a newer format, switch three isolated players and reopen. |
| audio | Verify no autoplay, playback of the supplied instrumental and three effects, fifty bag openings, rapid travel and mute after reload. Levels were checked through playback state, not acoustic measurements. |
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
| designer.cjs | Check the separate designer with and without WebGL 2. Test painting, mirror, undo, keyboard, turn and pose controls, colour choices, export, unusual names, blocked storage and narrow touch screens. |
| new-skin.cjs | Build an identical game from the downloaded JSON and the code export. Reject a duplicate ID and malformed patch without overwriting the last build. Verify the next permanent ID, buy the added skin for 16 Shells, reload with 14 Shells and check one receipt, all 64 cells, both renderer modes and translated labels. |

The Chrome runs used Playwright 1.62.1 and Chrome 159.0.8154.113. WebKit ran extra with the default renderer, then sanity, islands, atlas and walkin with WebGL 2 suppressed. The checks used the installed Playwright WebKit 2388 executable and a compatible local Playwright package. Visual review included Sunwharf, 320-pixel portrait and short landscape layouts, dialogue, bag, Studio, fitting room, workshop, designer, flight, miniature bay, both islands, red and green furniture previews, settings, opening and arrival effects.

## Reproduction

The game needs no developer tools. For QA use Node, the Playwright package and a locally installed Chrome browser. From the source folder run these commands. Captures go under output/playwright. KITEPOST_GAME may point to another build. KITEPOST_WEBKIT may point to an installed Playwright WebKit executable.

```sh
python3 build.py
wk=${KITEPOST_WEBKIT:-}
unset KITEPOST_WEBKIT
for suite in campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views homestead islands illustrations rig coast atlas decor walkin
do
  node qa/play.cjs "qa/$suite.test" || exit 1
done
for suite in sanity explore storybook life rides touch homestead islands illustrations coast atlas decor walkin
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
fi
```

The campaign uses browser clicks and the game clock. The extra coverage includes accelerated in-page movement, synthetic fixtures and direct state checks. The controls suite simulates a standard gamepad. Touch tests use browser emulation.

## Performance sample and limits

The release build passed three 60-second walks at 1350 × 850 in offline headless Chrome on an Apple silicon Mac running macOS 27.3.1. The browser recorded the intervals between game draws. Other QA runs overlapped part of this sample.

| District | Draws per second | Median interval | 95th percentile | Longest interval |
| --- | ---: | ---: | ---: | ---: |
| Sunwharf | 60 | 16.7 ms | 17.4 ms | 18.6 ms |
| Rain Orchard | 60 | 16.7 ms | 17.3 ms | 18.1 ms |
| Windmill Hill | 60 | 16.7 ms | 17.5 ms | 23.9 ms |

After ten return flights Sunwharf still had 41 top-level scene objects, 8 geometries and 2 textures. The sample covers these routes on one machine. It cannot establish performance on other devices or rule out all memory leaks.

Physical phones and controllers, classroom playtesting, independent language review and hardware sound quality remain unverified. Local storage availability and sharing between local file paths depend on the browser. Keep the original game for any v3 progress the new file cannot see.
