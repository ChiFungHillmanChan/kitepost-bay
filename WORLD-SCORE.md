# Island music · 十島樂曲

**Follow the scene** gives every new island its own instrumental. Entering a shop, passing through a connecting door, visiting a friend or stepping onto the outdoor trail keeps the same player running. Cross a bridge or fly elsewhere and the next island takes over. Pick a fixed theme in Settings to keep it everywhere. A music box is also available at the bell tower on Bluebell Icefield and the signal school in Neon Marina.

在設定選擇**跟隨場景**，每個新島嶼都會播放自己的樂曲。走進店舖、通過相連的門、探訪朋友或到野外探索時，音樂會繼續播放。過橋或乘飛機到另一座島，就會轉換樂曲。也可以在設定選定一首樂曲。冰鈴雪原的冰鈴塔和霓虹港的訊號學校都設有音樂盒。

| Score | Map | Sound direction |
| --- | --- | --- |
| [Woodland Post](Canopy.mp3) · 林間郵局 | Firefly Forest | A little woodwind call above plucked strings and a soft wooden pulse |
| [Snowbells](Frost.mp3) · 雪鈴 | Bluebell Icefield | A music box, soft bells and a warm waltz for the hotel |
| [Paper lanterns](Lamps.mp3) · 紙燈籠 | Lantern Quay | A strolling street tune with plucked strings and a flute reply |
| [Coral letters](Tides.mp3) · 珊瑚來信 | Pearl Lagoon | A gentle bossa nova with a glint of glass above the guitar |
| [Maple Local](Maple.mp3) · 紅楓小火車 | Maple Junction | An easy rolling rhythm for a train winding through the hills |
| [A spoonful of honey](Candy.mp3) · 一匙蜂蜜 | Sugar Loaf | Light, bouncing phrases for the bakery and café |
| [Steam and leaves](Bamboo.mp3) · 竹葉清泉 | Bamboo Springs | A quieter walk between the bamboo grove and the baths |
| [Socket shuffle](Neon.mp3) · 霓虹漫步 | Neon Marina | Bright electronic colours for the workshop and arcade |
| [Moon rabbit railway](Dream.mp3) · 月兔鐵道 | Mooncloud Isles | A floating piano lullaby with a gentle swing |
| [Keepers of the kite](Patrol.mp3) · 護風隊 | Ember Citadel | A friendly adventure march with quick strings and a little snare |

## Playback

A single looping music element switches tracks. Walking themes remember their position while that game tab remains open. The player slot stores the selected theme, master switch and independent music and effects levels. Audio starts on input. Muting, pausing a ride or hiding the game tab pauses its score. No challenge needs sound. Rhythm and response games give visual cues.

The [park score](PARK-SCORE.md) documents the existing harbour, promenade, coaster and ship themes. The supplied Harbor.mp3, Open.mp3, Got.mp3 and Step.wav remain embedded. Open the separate world guide to sample one island at a time. The guide has its own audio player, so pause the guide before playing in another window.

## Production

The ten new instrumentals were generated for Kitepost Bay with Sound. The project music folder contains the separate 32-second stereo WAV renders alongside their game MP3s. The runtime copies are compressed locally at 128 kbps with a loudness target of about −21 LUFS. The game and guide store the MP3s as data URLs. The source archive contains the MP3s needed for a full offline rebuild. WAV masters are in the separate local folder **Kitepost-Bay-Music/Worlds**.

The source of truth for the English and Traditional Chinese track names is `worldTitles` in `voyages.js`. Keep its keys aligned with the island data, media attributes in `game.html` and asset list in `build.py`. Audio tests in `qa/world-sound.test` exercise all ten island themes, 40 additional interiors, 10 nature trails and 10 parade workshops, fixed-theme selection and the return to the harbour.


## In the game · 遊戲內播放

The player starts sound on input. The only looping element is `tune`. Music fades down before switching its source and then fades up. Reversing a trip before the change can keep the original theme and position. The music and effects sliders are independent. Zero and master mute stop the corresponding elements. A short volume bridge supports browsers that leave element volume at full. The source recordings stay unchanged. The per-track trim in `core.js` uses integrated loudness measured from each local MP3, matching the approximate −23.5 LUFS level of Harbor before applying the player's music setting.

操作後才會播放聲音。換島時，原來的音樂會慢慢收細，再播放新島的音樂。走進店舖、朋友家、小徑和巡遊工房，樂曲都會繼續。選「設定」可單獨調校音樂和音效，拉到零會關掉該項聲音。「聲音」按鈕可一次過靜音，兩個音量設定都會保留。

