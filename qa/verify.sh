#!/bin/bash
# Run from the editable folder. One browser per batch and one isolated context per suite.
# Paths to the optional non-Chromium installations are supplied by the caller.
set -u
cd "$(dirname "$0")/.." || exit 1
target=${1:-chrome}
dir=${KITEPOST_REPORT:-output/checks/$(date +%Y%m%d-%H%M%S)}
mkdir -p "$dir"
rc=0
e2e=(); heavy=()
if [ -x "$HOME/bin/e2e" ];then e2e=("$HOME/bin/e2e" --);fi
if [ -x "$HOME/bin/heavy" ];then heavy=("$HOME/bin/heavy");fi
launch(){
 local name=$1
 shift
 local log="$dir/$target-$name.log"
 printf '%s  %s  %s  ' "$(date +%H:%M:%S)" "$target" "$name"
 if "$@" >"$log" 2>&1;then
  echo PASS
 else
  echo "FAIL   $log"
  tail -n 14 "$log" |cut -c 1-270
  rc=1
 fi
}
pending=()
suites(){
 local mode=$1 s
 shift
 for s in "$@";do pending+=("$s:$mode");done
}
flush(){
 if [ "${#pending[@]}" -eq 0 ];then return;fi
 KITEPOST_REPORT="$dir" "${e2e[@]}" node qa/batch.cjs "${pending[@]}" || rc=1
 pending=()
}
unset KITEPOST_FIREFOX
# All 126 checks from the Bay Club release, followed by the new worlds.
# Explicitly include each town journey in both renderers. Some probes use
# a fixed clock or Chrome touch streams and live only in the Chrome batch.
town=(town-rules town-mirrors-touch town-input town-early-touch town-replies-touch town-walkthrough-touch town-street-aid-touch town-word-walk-touch town-trails-touch town-friend-book-touch town-audience-touch town-story-touch town-apprentice-touch town-pad town-cart-touch town-notes-touch town-pots-touch town-side-touch town-replays-touch town-integrity town-quests town-kids town-dates town-help town-street-touch town-jobs town-work town-channel town-bag-safety town-handovers town-friends-touch town-items-touch town-lens-touch town-uniforms-touch town-first-day-touch town-guides-touch)
portable=(town-mirrors-touch town-replies-touch town-integrity town-street-aid-touch town-friend-book-touch town-audience-touch town-cart-touch town-notes-touch town-pots-touch town-pad town-help town-street-touch town-jobs town-bag-safety town-handovers town-friends-touch town-items-touch town-lens-touch town-uniforms-touch town-first-day-touch town-guides-touch)
chromeDefault=(campaign storybook explore routes extra life modes side shifts rides safety sanity audio controls touch views homestead islands illustrations rig coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch rotation-touch parade-touch resume lookbook-wear lookbook-touch pier-touch pier-audio pier-routes pier-performance settings-touch settings-pad club-touch club-safety)
chromeFlat=(sanity explore storybook life rides touch homestead islands illustrations coast atlas decor walkin park motion midway outings clothes-touch corners combinations boarding-touch rotation-touch parade-touch resume lookbook-wear lookbook-touch pier-touch pier-routes pier-performance settings-touch settings-pad club-touch club-safety)
new=(bay-gallery porch-front front-counter-touch work-window-touch workroom-views quilt-print name-trail crew-span crew-frame page-rooms page-gallery page-cinema page-dance-touch page-pads-touch page-move-touch page-safety page-tree-touch page-views inlet-window-touch wish-views wish-gallery resident-door doorplate-touch park-two-pads-touch ride-friends seatmates duet-crest park-pair-touch beach-tables ticket-window-touch pocket-pier-touch glass-pads ride-call-touch street-taps porch-signs mill-route-touch mills-scene neighbour-turn pose-album gull-perch-touch portrait-cast window-gallery guest-journey-touch guest-save guest-pad bridge-reel bay-signs first-flight-reel flight-street-touch hatch first-flight-touch first-flight-pad first-flight-save first-flight-photo-touch flight-layout-touch doorsteps doors-reel impact-touch echo-row-touch scale-pans-touch strand-touch plate-touch thread-grid-touch maze-hands-touch switches-touch wall-scenes-touch pair-faces-touch claim-touch counter-cast counter-scenes watch-reel watch-lanes-touch watch-roofs-touch relay-proof-touch practice-pad relay-seat-touch relay-words port-turn tandem-input-touch paired-touch letter-town-touch letter-team-touch card-road-touch thank-you island-stories tiles-touch mix-switch comfort-touch pad-focus hold-loss keys-trip pad-trip foot-steps sill ride-print-touch air-port air-turn-touch air-party air-rollback dock-return park-day-touch ride-reel atelier-touch mirror-reel home-day-touch print-safety print-touch swatch-shelf duty-safety jobs-day-touch shift-views trail-puzzles trail-hands-touch trail-scenes street-sequence locomotion knot-pads kite-days kite-picnic-touch reunion-touch return-routes lessons-touch handmade beds-touch postbag-touch card-pieces-touch workshops-touch word-recall-touch word-gallery neighbours-touch dew-touch nursery-touch first-day-touch verified-save face-card-touch salon-touch salon-views sweets tea-views tea-routes tea-touch passport-touch relief-touch specimens notebook notebook-touch desk-views guardians rescue-touch rescue-pad sky-touch dusk-views tool-touch festival-touch roles-touch role-art friend-road walk-friends-touch aim party-touch sea-mail-touch buddy cast crew-pad deliveries face-touch field-views fields fox-touch greetings hideaways hosts island-clothes mascots miniatures nature-rotation-touch patrol-rotation-touch patrol photo plays-touch ports produce residents stroll-touch ticket-view-touch together twin-touch voyage-rotation-touch world-overlay world-performance world-routes world-safety world-sound world-views)
# CDP touch streams and the GPU speed budget are Chrome-specific. The
# cross-engine set covers saves, movement, co-op, music and renderer fallback.
cross=(work-window-touch front-counter-touch page-pads-touch page-safety page-tree-touch inlet-window-touch doorplate-touch park-pair-touch pocket-pier-touch glass-pads ride-call-touch mill-route-touch gull-perch-touch guest-journey-touch guest-save guest-pad flight-street-touch first-flight-touch first-flight-pad first-flight-save first-flight-photo-touch flight-layout-touch impact-touch echo-row-touch scale-pans-touch strand-touch plate-touch thread-grid-touch maze-hands-touch switches-touch wall-scenes-touch pair-faces-touch claim-touch watch-lanes-touch watch-roofs-touch relay-proof-touch practice-pad port-turn paired-touch letter-team-touch card-road-touch tiles-touch pad-focus mix-switch hold-loss ride-print-touch air-port air-party air-turn-touch air-rollback park-day-touch atelier-touch home-day-touch print-safety print-touch duty-safety jobs-day-touch trail-puzzles trail-hands-touch knot-pads kite-days kite-picnic-touch reunion-touch return-routes lessons-touch card-pieces-touch workshops-touch word-recall-touch neighbours-touch dew-touch nursery-touch first-day-touch verified-save face-card-touch salon-touch tea-touch passport-touch relief-touch notebook-touch rescue-touch rescue-pad guardians sky-touch tool-touch festival-touch roles-touch walk-friends-touch friend-road aim party-touch sea-mail-touch world-safety together crew-pad ports deliveries face-touch fields patrol hideaways greetings fox-touch produce plays-touch stroll-touch ticket-view-touch miniatures world-sound)
case "$target" in
 source)
  launch syntax "${heavy[@]}" bash -ec 'for file in *.js qa/*.cjs;do [[ "$file" = vendor.js ]] || node --check "$file";done;for file in qa/*.test;do node --check - < "$file" || { echo "$file";exit 1; };done'
  launch embedded "${heavy[@]}" python3 qa/embedded.py
  launch counter-motion "${heavy[@]}" node qa/counter-motion.cjs
  launch book-motion "${heavy[@]}" node qa/book-motion.cjs
  launch wish-motion "${heavy[@]}" node qa/wish-motion.cjs
  launch millworks "${heavy[@]}" node qa/millworks.cjs
  launch shop-proof "${heavy[@]}" node qa/shop-proof.cjs
  launch pilot-motion "${heavy[@]}" node qa/first-flight-motion.cjs
  launch arbor "${heavy[@]}" node qa/arbor.cjs
  launch switches "${heavy[@]}" node qa/switches.cjs
  launch wall-motion "${heavy[@]}" node qa/wall-motion.cjs
  launch watch-motion "${heavy[@]}" node qa/watch-motion.cjs
  launch letter-motion "${heavy[@]}" node qa/letter-motion.cjs
  launch ride-motion "${heavy[@]}" node qa/ride-motion.cjs
  launch friend-poses "${heavy[@]}" node qa/friend-poses.cjs
  launch trade-motion "${heavy[@]}" node qa/trade-motion.cjs
  launch foot-plant "${heavy[@]}" node qa/foot-plant.cjs
  launch hair-motion "${heavy[@]}" node qa/hair-motion.cjs
  launch tea-motion "${heavy[@]}" node qa/tea-motion.cjs
  launch guardian-motion "${heavy[@]}" node qa/guardian-motion.cjs
  launch rescue-rules "${heavy[@]}" node qa/rescue-rules.cjs
  launch props "${heavy[@]}" node qa/tool-moves.cjs
  launch floats "${heavy[@]}" node qa/floats.cjs
  launch roles "${heavy[@]}" node qa/roles.cjs
  launch charms "${heavy[@]}" node qa/charms.cjs
  launch fleet "${heavy[@]}" node qa/fleet.cjs
  launch interiors "${heavy[@]}" node qa/interiors.cjs
  launch motion "${heavy[@]}" node qa/gesture-motion.cjs
  launch islanders "${heavy[@]}" node qa/islander-motion.cjs
  launch models "${heavy[@]}" node qa/models.cjs
  launch nature "${heavy[@]}" node qa/nature-data.cjs
  launch wishes "${heavy[@]}" node qa/guest-wishes.cjs
  launch railway "${heavy[@]}" node qa/bridge-physics.cjs
  launch plazas "${heavy[@]}" node qa/plazas.cjs
  launch livepixels "${heavy[@]}" node qa/live-pixels.cjs
  ;;
 chrome)
  unset KITEPOST_WEBKIT
  suites default "${chromeDefault[@]}"
  suites flat "${chromeFlat[@]}"
  suites default "${new[@]}"
  suites flat "${new[@]}"
  suites default "${town[@]}"
  suites flat "${town[@]}"
  suites flat inlet-tides
  pending+=("street-taps:default:lens" "street-taps:flat:lens")
  suites default surface-touch volume-bridge listen
  suites default performance
  suites flat performance
  suites program designer outfit new-skin lookbook visibility walk-faces orbit
  ;;
 webkit)
  : "${KITEPOST_WEBKIT:?Set the path to pw_run.sh first}"
  suites default "${portable[@]}"
  suites flat "${portable[@]}"
  suites default extra park boarding-touch rotation-touch parade-touch pier-touch pier-audio settings-touch club-touch club-safety
  suites flat sanity islands atlas walkin park clothes-touch rides boarding-touch rotation-touch parade-touch lookbook-touch pier-touch settings-touch club-touch club-safety
  suites default "${cross[@]}" voyage-rotation-touch nature-rotation-touch patrol-rotation-touch
  suites flat "${cross[@]}" voyage-rotation-touch nature-rotation-touch patrol-rotation-touch
  ;;
 firefox)
  unset KITEPOST_WEBKIT
  export KITEPOST_FIREFOX=1
  suites default "${portable[@]}"
  suites flat "${portable[@]}"
  suites default park rides boarding-touch rotation-touch sanity pier-touch pier-audio settings-touch club-touch club-safety
  suites flat park boarding-touch rotation-touch pier-touch settings-touch club-touch club-safety
  suites default "${cross[@]}"
  suites flat "${cross[@]}"
  ;;
 *)
  echo "Usage: bash qa/verify.sh [source|chrome|webkit|firefox]" >&2
  exit 64
  ;;
esac
flush
exit "$rc"

