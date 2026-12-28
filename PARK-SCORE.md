# Music for a tiny seaside fair · 樂園音樂

Try **Park**, then the bridge on the left of Glass Beach. Wave at the three sailors on Star Pier. The ducklings jump one after another, with little notes and a heart above their hats. The first high answer in the music is a good moment to wave. The ducks will answer at any time.

到玻璃灘樂園，走過左邊的橋，向星光碼頭的三隻小鴨揮揮手。留心聽低音和高音一問一答，看看小水手怎樣一隻接一隻跳起來。隨時都可以和牠們打招呼，靜音時也看得見音符和愛心。

## The musical idea

The harbour already has a gentle reed sound, airy high notes and short plucked sounds. Those three colours connect a new place back to the town. In the park each sound gets a job. A short, low voice acts as the comic lead. Higher notes answer like the smallest passenger. Light taps and plucks suggest feet and wheels. Leaving gaps in those exchanges gives the little bag pop and discovery chime room to come through.

The park leaves space for children to walk between attractions, and the arrangements use that idea too. A small number of clear musical parts gives each character a turn. These are original Kitepost Bay themes.

| Theme | Where to hear it | What to listen for |
| --- | --- | --- |
| Harbour Breeze · 海港微風 | The original town and other islands | The gentle tune that greets the player after the first input. The original Harbor.mp3 is unchanged. |
| Duckling Parade · 小鴨巡遊 | Glass Beach, the original rides and Star Pier on foot | Short, rounded reed calls leave room for plucked answers. At about ten seconds a high flute swoops up as though the last duck has caught up with the family. The loping pulse suits walking or waiting for a friend. |
| Wheels in the Clouds · 雲端小飛車 | Cloud Coaster | The wooden mallet figure tumbles from low to high. Listen for a flutter overhead and two bright bell points before the pattern comes around again. The 28-second track spans two 14-second laps at normal speed after boarding. The game can change speed without transposing the music. |
| Captain Whiskers · 鬍鬚船長 | Pirate Ship | A squeaky accordion captain calls out. A much lower, slower voice answers. The lilting pairs feel like the two ends of a swing. The longer notes near the end give the crew time to catch its breath before the little tap that starts the next exchange. |

## Sound controls

**Settings → Music theme** offers automatic switching or any one theme throughout the game. A single looping player remembers the position in the walking tracks while visiting a ride. Boarding starts the automatic ride theme from the beginning. Pausing a ride also pauses its music. The two volume sliders work independently. Turn off **Settings → Sound** to mute both. Sound begins after input, pauses in a hidden tab and requires no network connection. Each player saves their preference. The little musical replies remain visible with sound off. Reduced motion uses the text greeting.

「設定 → 主題音樂」可以自動跟隨場景，或選定一首樂曲。暫停設施也會暫停音樂。音樂與音效可以分開調校，在「設定」關閉「聲音」即可一起靜音。每位玩家各自儲存選擇，無須上網。開啟「減少動態效果」時，輕點小鴨會收到文字回應。

## Production notes

The three new instrumentals were created for this project using Sound. Source renders were 48 kHz stereo. The tempo directions were a skipping 112.5 BPM walk, a light 137 BPM train and a 6/8 sway around 100 dotted beats per minute. These are composition directions. No beat grid is imposed on the game. The answer buttons have no timing windows.

The final mixes use short 8 ms and 30 ms level ramps at the start and end to soften the loop boundary. The three files match the original tune’s average level within 0.1 dB in FFmpeg’s volume measurement. Integrated loudness and peaks below were measured separately after encoding. All MP3s are embedded in the offline build. Different browser decoders can introduce a small gap at the end of a loop.

| File | Music length | Integrated loudness | Peak |
| --- | ---: | ---: | ---: |
| Harbor.mp3 | about 32 s | −23.5 LUFS | −9.5 dBFS |
| [Promenade.mp3](Promenade.mp3) | 34.1 s | −23.4 LUFS | −7.7 dBFS |
| [Cloud.mp3](Cloud.mp3) | 28.0 s | −24.2 LUFS | −10.1 dBFS |
| [Captain.mp3](Captain.mp3) | 28.8 s | −22.9 LUFS | −11.1 dBFS |
