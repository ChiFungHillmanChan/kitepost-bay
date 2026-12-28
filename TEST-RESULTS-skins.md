# Kitepost Bay · 54 free outfits

**27 December 2026** · Offline wardrobe checks

[How to wear the sets, mix pieces and read codes](SKINS.md) · [Previous wardrobe build](TEST-RESULTS-clothes.md)

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| Kitepost-Bay-Next.html | 2,351,159 | `5cdb31841bb4890f389e7218c4aa07b4ffd674a0c33315722963a08829b05c6b` |
| Skin-Designer.html | 846,287 | `188a0fd638d974a753a6f7cc8463b5e2df42a8ce56228741b2e3fd90de5f2e27` |

## What was checked

The release candidate passed 70 offline runs. That included the previous 62-run reproduction sequence, the new wardrobe suites, the two gallery renders in one designer run, and boarding in both views. The campaign finished Q12 with all 36 finds. Other checks covered early pickups, retries, both flights, nine career cases, furniture and Studio, duplicate payment prevention, player slots, sound and park activities. The candidate game SHA-256 was `c3906f4754b71e575451c1fc8ef1156ff862f5cda59a64a56b952f0daf976229`.

The delivery build adds recovery from losing the 3D context while playing or browsing. A simulated loss during a try-on initially left the mirror without a pixel preview. The wardrobe now checks the active renderer when it draws and replaces its cached miniatures. All 23 focused runs below passed on this final build. The extracted source also passed the plaza and wardrobe touch checks in both renderers. The full campaign and performance measurements belong to the candidate.

| Area | Result |
| --- | --- |
| New designs | The game and designer rendered 54 different sets in 3D and 54 in pixel view. Checked permanent IDs, both names, slot resolution and icons for 270 pieces, nine scenes and six crossover pairings. Inspected the front sheets and selected backs, poses, wardrobe and real ride screenshots. |
| Wear and reopen | Confirmed each complete outfit through Wear outfit in both modes. Read the equipped code back from its local record and checked all five slots, balance and receipts. Reloaded the last set and wore the dragon on all three rides. |
| Mixing and payment | Mixed uppercase, lowercase and numeric IDs in Aa78z. Verified saved combinations, cancellation, the original prize shelf while wearing a new hat and one payment of 19 Shells for A3333. The original 16,807 codes remain covered by combinations. |
| Recovery | Simulated loss of the primary WebGL context while previewing Ice empress. Selected Sun phoenix, checked six pixel thumbnails and the large sprite, cancelled and verified the confirmed outfit and balance. Also tested loss on a paused ride and resuming in pixel mode. |
| Prior progress | Created a throwaway profile in the previous release, bought Sky patrol and saved Puddle duck. Transferred that test fixture into a fresh context. The five paid IDs, receipt, balance and saved look survived equipping Disco kitty using a simulated standard gamepad, changing the scene and reloading. No real profile data was used. |
| Language and layout | English and Traditional Chinese, keyboard, emulated touch, 320 × 568 portrait with 150% text, short landscape, desktop, reduced motion and language changes with a preview open. |
| Source | Compared Orders.json, profiles.js, skins.js, the four sound assets, vendor entry, bundle and licence against the previous archive byte for byte. Built both HTML files from an extracted source archive and compared their bytes. |

## Reproduction

Use the source directory, Python 3, Node and a resolvable Playwright package with local Chrome. The runner uses fresh offline contexts and rejects console errors, page errors and network attempts. The full candidate command list includes the three new tests. Run resume on the delivery build.

```sh
python3 build.py
wk=${KITEPOST_WEBKIT:-}
unset KITEPOST_WEBKIT KITEPOST_FIREFOX
for suite in campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views homestead islands illustrations rig coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch lookbook-touch lookbook-wear
do
  node qa/play.cjs "qa/$suite.test" || exit 1
done
for suite in sanity explore storybook life rides touch homestead islands illustrations coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch lookbook-touch lookbook-wear
do
  node qa/play.cjs "qa/$suite.test" flat || exit 1
done
node qa/designer.cjs
node qa/outfit.cjs
node qa/new-skin.cjs
node qa/lookbook.cjs
node qa/play.cjs qa/performance.test
if [ -n "$wk" ]; then
  export KITEPOST_WEBKIT="$wk"
  node qa/play.cjs qa/extra.test
  for suite in sanity islands atlas walkin park clothes-touch lookbook-touch
  do
    node qa/play.cjs "qa/$suite.test" flat || exit 1
  done
fi
```

The delivery checks repeat the wardrobe, designer, combination, mode, park and save tests and add graphics recovery. The two poster files are generated under output/playwright by qa/lookbook.cjs.

```sh
unset KITEPOST_WEBKIT KITEPOST_FIREFOX
for suite in lookbook-touch lookbook-wear clothes-touch resume sanity combinations park
do
  node qa/play.cjs "qa/$suite.test" || exit 1
  node qa/play.cjs "qa/$suite.test" flat || exit 1
done
node qa/play.cjs qa/modes.test
node qa/lookbook.cjs
node qa/designer.cjs
node qa/outfit.cjs
node qa/new-skin.cjs
if [ -n "$wk" ]; then
  export KITEPOST_WEBKIT="$wk"
  node qa/play.cjs qa/extra.test
  for suite in lookbook-touch clothes-touch sanity
  do
    node qa/play.cjs "qa/$suite.test" flat || exit 1
  done
fi
```

## Performance and limits

Chrome 159.0.8154.113 on Apple silicon, macOS 27.3.1, Playwright 1.67.0-alpha-2026-12-17 and the installed WebKit 2388 executable. The 1350 × 850 headless candidate sample recorded game draw intervals over one minute in each district, with other checks running concurrently.

| District | Draws per second | Median | 95th percentile | Longest |
| --- | ---: | ---: | ---: | ---: |
| Sunwharf | 60 | 16.7 ms | 17.1 ms | 18.7 ms |
| Rain Orchard | 60 | 16.7 ms | 18.0 ms | 18.7 ms |
| Glass Beach | 60 | 16.7 ms | 17.3 ms | 18.8 ms |
| Windmill Hill | 60 | 16.7 ms | 18.0 ms | 18.9 ms |

Ten return flights ended with 41 scene objects, 8 geometries and 2 textures in Sunwharf. These results describe a single machine. Physical phones, hardware controllers, independent translation review, classroom play and every possible mix of pieces and hairstyles remain unverified. The new scenes are fitting-room illustrations. Local storage visibility depends on browser and file path.
