# Kitepost Bay · Offline release checks

**Build** — Kitepost-Bay-Next.html, 1,889,708 bytes

**SHA-256** — `0f986c8f9ecd4f62e9df651f68d24e3db69f07864fb56ab594ddb9a13cba3743`

The browser runner opened the standalone HTML from disk with networking disabled in fresh, isolated Playwright contexts. It treats page errors, console errors and attempts to contact any network URL as failures. No live player storage was used.

## Functional coverage

| Suite | Checks |
| --- | --- |
| campaign | Walk to the first three gold stars and use journal routes for the rest. Complete Q01–Q12 in order and select the free festival kite. Final district 4, 36 finds, one crossing. |
| storybook | Collect I36 through I01 in reverse at zero Shells. Switch languages partway through each puzzle. Inspect every keepsake, replay all twelve, repeat Q12, test Dot and persist an exact 64-cell festival design. No extra rewards. |
| explore, routes | Reach every inspection, enter all four buildings, visit each station, leave through the correct doorway, bake, use the local chart, walk both ways and board both free flights without skipping. Reach all three physical ride entrances. |
| extra | Interrupt an automatic route, try proximity hints, collect I36 and I04 early, speak to Fig out of order, skip travel, retry an incorrect match and retain the correct answer through language changes. |
| life, modes | Draw, undo, stamp, wear, apply a roof, sell each design category, keep originals and customer copies distinct, reject duplicate payment, rotate and store pieces, reject a blocked exit, test prices and reload. Switch between 3D and pixel views. |
| side, shifts | Complete all nine cases. Verify 30 XP per profession, 54 Shells for first completions, 2 Shells for a fresh replay and no second payout from the same attempt. Equip three uniforms. |
| rides | Wheel panorama, lantern matching, boat routes, retries, still view, pause and resume, rotated replay and three unique cards. |
| safety, sanity | Read a copied v3 fixture, preserve the original data and sold design, recover from a damaged newest record, simulate a failed write, refuse a newer format, switch three isolated players and reopen. |
| audio | Verify no autoplay, playback of the supplied instrumental and three effects, fifty bag openings, rapid travel and mute after reload. Levels were checked through playback state, not acoustic measurements. |
| controls, touch, views | Keyboard, simulated standard gamepad, tap-only play, large text, both languages, phone and desktop layouts. Inspected gameplay screenshots. |

Chrome release runs include all the suites above. With WebGL 2 suppressed, sanity, explore, storybook, life, rides and touch also run against the fallback renderer. Playwright WebKit ran extra and the forced-fallback sanity check. The WebKit check is not a physical Safari device test.

## Reproduction

The game needs no developer tools. For QA use Node, the Playwright package and a locally installed Chrome browser. From the source folder run these commands. Captures go under output/playwright. KITEPOST_GAME may point to another build. KITEPOST_WEBKIT may point to an installed Playwright WebKit executable.

```sh
python3 build.py
for suite in campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views
do
  node qa/play.cjs "qa/$suite.test" || exit 1
done
for suite in sanity explore storybook life rides touch
do
  node qa/play.cjs "qa/$suite.test" flat || exit 1
done
node qa/play.cjs qa/performance.test
```

The campaign uses browser clicks and the game clock. The extra coverage includes accelerated in-page movement, synthetic fixtures and direct state checks. The controls suite simulates a standard gamepad. Touch tests use browser emulation.

## Performance sample and limits

A development build measured on this Mac in offline headless Chrome at 1350 × 850 drew 60 frames per second over 60 seconds each in Sunwharf, Rain Orchard and Windmill Hill. The 95th percentile draw intervals were 17.2, 17.5 and 17.3 ms. After ten round trips the renderer returned to 14 scene objects, six geometries and two textures. This was a single machine before the final UI and cosmetic edits. It is not a minimum hardware guarantee or a memory leak certification.

Physical phones and controllers, classroom playtesting, independent language review and hardware sound quality remain unverified. Local storage availability and sharing between local file paths depend on the browser. Keep the original game for any v3 progress the new file cannot see.
