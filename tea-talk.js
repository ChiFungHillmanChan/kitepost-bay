// Six reactions each. The welcome tea is always on the menu.
// The other five responses follow the order on the island invitation.
const teaTalk=[
 [
  ['Shh… the kettle is telling the first part of the story.','噓……茶壺要開始講故事了。'],
  ['Rub a mint leaf between your paws. Smell the whole forest?','用小手輕輕揉一揉薄荷葉。聞到整片森林嗎？'],
  ['That apple has more spikes than I do! Let’s count them.','蘋果的刺比我的還多呢！一起數數吧。'],
  ['That swirl is just like the path home from the ward.','這個圈圈很像從病房回家的小路。'],
  ['If I tip my hat, will the little mushrooms tip theirs?','我向小蘑菇點頭，牠們也會向我點頭嗎？'],
  ['That’s my tree! The last page has a star just like that.','我的小樹！故事最後一頁也有這顆星星。']
 ],[
  ['Can you balance a drop of tea on your nose? My cousin can.','你會用鼻尖頂着一滴茶嗎？我表姐會啊。'],
  ['The snowflake stayed on the cup even when I warmed my flippers.','我用茶杯暖暖小鰭，雪花居然沒有融化。'],
  ['I know those two! They always ask for the very same room.','我認得這兩位！牠們每次都要同一間房。'],
  ['One blueberry for each of the three peaks outside my window.','窗外有三座小山。每座山分一粒藍莓。'],
  ['Look! A marshmallow iceberg just sailed past my whiskers.','看！一座棉花糖冰山剛剛滑過我的鬍子。'],
  ['Wiggle the dish. It makes a tiny northern light.','輕輕搖動碟子，極光就出現了。']
 ],[
  ['Tea for you, tea for me, one last cup for the lion.','你一杯，我一杯，最後一杯留給醒獅。'],
  ['The pleats are as fine as the paper fans backstage.','蝦餃的摺紋跟後台的紙扇一樣細緻。'],
  ['Let’s wish the whole troupe a long and happy life.','祝全團人都開開心心，長命百歲！'],
  ['Crumbs on my nose? I thought I had licked them all off.','我鼻子上還有酥皮嗎？我以為都舔乾淨了呢。'],
  ['One bite, two beats, one bite, two beats. Now you try.','咬一口，拍兩下。再咬一口，再拍兩下。到你了。'],
  ['Those big eyes blinked at me. Did you see that?','那雙大眼睛向我眨了一下。你看到嗎？']
 ],[
  ['I left my diving suit on the hook. No splashing today!','我把潛水衣掛好了。今天不玩水花！'],
  ['Five arms and no elbows. How would a starfish raise a cup?','有五隻手，卻沒有手肘。海星要怎樣舉杯呢？'],
  ['This one has a leaf for a hat. It must be going ashore.','這隻小龜戴了葉子帽子。一定是準備上岸去。'],
  ['A pink branch, a green branch… one of them tickled my gills!','粉紅色的枝，綠色的枝……有一枝弄得我的腮好癢！'],
  ['A pearl I can eat without breaking a tooth. What a discovery!','可以吃的珍珠，還不會咬崩牙齒。大發現！'],
  ['Three little windows. Can you spot the band inside?','三扇小圓窗。你看得見裏面的樂隊嗎？']
 ],[
  ['Next stop, a warm cup before bed. Tickets, please!','下一站，睡前暖茶。請出示車票！'],
  ['If I nibble one corner, it looks like a punched ticket.','咬走一角，就像打好孔的車票。'],
  ['The swirl reminds me of the big bend at the viaduct.','湯裏的圈圈像極了高架橋上的大彎。'],
  ['Top bunk gets the butter. Lower bunk gets the maple syrup.','上格床分到牛油，下格床分到楓糖漿。'],
  ['I hid one behind my ear. Oh! That explains the crumbs.','我把一塊藏在耳朵後面。難怪一直有餅碎掉下來。'],
  ['Steam from the chestnuts, wheels made of chocolate. All aboard!','栗子冒熱氣，朱古力做車輪。大家上車吧！']
 ],[
  ['Stir twice, tap once. That’s how my café opens each day.','攪兩圈，敲一下。我的茶座每天這樣開門。'],
  ['Even the jam is shaped like a little heart.','連果醬也是小小的心形。'],
  ['Four holes. Just right for the apron I’m sewing.','有四個孔。剛好可以縫在我的圍裙上。'],
  ['I can see all the colours from my parasol in this scoop.','我的太陽傘上每一種顏色，這一球雪糕都有。'],
  ['Bubbles keep popping on my nose. It makes me want to sneeze.','氣泡在我鼻尖上爆開，好想打噴嚏。'],
  ['There’s the cherry! Who put it on the highest tower?','找到車厘子了！是誰把它放到最高的塔上呢？']
 ],[
  ['Blow on it with me. The steam is floating like a kite.','一起吹一吹，熱氣就像風箏一樣飄。'],
  ['The little bow on the tail is my favourite bit.','我最愛尾巴上的小蝴蝶結。'],
  ['My grandpa taps the bamboo twice to tell us lunch is ready.','公公會敲竹筒兩下，通知我們吃午餐。'],
  ['Do you think that bun looks more like you or me?','這個包像你多一點，還是像我多一點？'],
  ['Stand back. I think it’s about to jump into the tea.','退後一點。牠好像想跳進茶裏！'],
  ['If we share the petals, we’ll meet in the golden middle.','我們分着吃花瓣，最後就在金色花心碰面。']
 ],[
  ['I’ll tap the beat on the saucer. You hum the tune!','我用茶碟打拍子，你來哼旋律！'],
  ['Cookie power at full charge. My dancing paws are ready.','曲奇能量充足！我的小腳準備好跳舞了。'],
  ['Two floppy ears. I tried to make mine do that all morning.','兩隻垂下來的耳朵。我試了一個早上都做不到。'],
  ['Let’s make the longest, brightest noodle in the harbour.','我們做一條全港最長、最亮的麵條吧。'],
  ['One bar, two bars, three bars. The music can start!','一格、兩格、三格。可以播音樂了！'],
  ['Tap the bass drum. The frosting moves with the beat.','敲一下大鼓，糖霜也在跟着節拍搖擺。']
 ],[
  ['I take my tea with one moonbeam and a very small cloud.','我的茶要加一束月光和一朵小小的雲。'],
  ['A ribbon for my map and one to tie up the dreams.','一條絲帶綁星圖，一條綁美夢。'],
  ['One for each wing. I’ll save a little for the moon rabbit.','兩邊翅膀各拿一個。留一小塊給月兔。'],
  ['That cake is wide awake. Perhaps it’s a night owl too.','這個鬆餅精神得很。說不定也是夜貓子。'],
  ['Stars above and stars below. Can you tell which ones are real?','上面有星星，下面也有星星。分得出哪邊是真的嗎？'],
  ['Three little clouds are just enough for one big dream.','三朵小雲，剛好可以拼出一個大夢。']
 ],[
  ['I’ll keep our tea warm with one tiny puff.','我輕輕呼一口氣，茶就暖了。'],
  ['Red ones for my sister. She loves everything that sparkles.','紅色的給妹妹。她最喜歡閃亮的東西。'],
  ['I used to toast the middle and forget about the corners.','我以前只記得烤中間，常常忘記四個角。'],
  ['Oh, hello! A little green nose is peeking out.','你好啊！一個小小的綠鼻子探出來了。'],
  ['The lava is running down my bun. Quick, catch it with a spoon!','流心醬滑下來了！快用匙羹接住！'],
  ['Look who came to the party. She’s sitting on top of the cake!','你看誰來了。妹妹就坐在蛋糕上！']
 ]
]
