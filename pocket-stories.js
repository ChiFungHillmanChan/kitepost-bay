// The order on a page is also a walk. Jetty, paired balconies in the
// three public rooms, a resident's window, a trail and a festival yard.
// The permanent save bits follow flightWords, independent of the walk.
const pocketStories=[
 [
 ['FOREST','From the jetty, the whole forest looks like a green quilt.','從碼頭望去，整片森林就像一張綠色被子。'],
 ['ACORN','An acorn makes a fine knob for a tiny drawer.','小小的抽屜用橡果做把手，大小剛好。'],
 ['BEETLE','A red beetle counts the rings in our wood.','一隻紅色甲蟲正在數木頭上的年輪。'],
 ['WING','The nurse checks a sparrow’s wing before it flies home.','小麻雀飛回家前，護士先看看牠的翅膀。'],
 ['NEST','The smallest bed in this hospital is a nest.','醫院裏最小的床是一個鳥巢。'],
 ['POND','Paint a pink flower on the still water of the pond.','在平靜的池塘上畫一朵粉紅色的花。'],
 ['RIVER','My blue brush follows the bend in the river.','我的藍色畫筆跟着河流轉彎。'],
 ['LEAF','Clover saves a green leaf between two pages.','小栗把一片綠葉夾在書裏。'],
 ['FIREFLY','Wait by the roots for a firefly to blink.','在樹根旁等一等，螢火蟲會一閃一閃地亮起來。'],
 ['GLOW','The book cart will glow when the last lamp is lit.','點亮最後一盞燈，圖書車就會發光。']
 ],[
 ['HOTEL','Our hotel keeps a warm room for travellers from the bay.','酒店為從海灣來的旅客留了一間暖暖的房。'],
 ['SKI','We learn to ski on a gentle slope beside the sled school.','我們在雪橇學校旁的小斜坡上學滑雪。'],
 ['SNOW','Roll the fresh snow into a friend with a carrot nose.','把新雪滾成球，堆一個紅蘿蔔鼻子的朋友。'],
 ['MITTEN','Someone left a red mitten at the front desk.','有人把一隻紅色連指手套留在接待處。'],
 ['FROST','I draw my room number in the frost on the window.','我在窗上的霜寫下房間號碼。'],
 ['BELL','The little bell rings first in our tower song.','高塔的樂曲由小鈴鐺奏出第一聲。'],
 ['FLAKE','A single flake of snow lands on the silent bell.','一片雪花落在靜靜的鈴上。'],
 ['WOOL','Mallow likes a soft ball of wool beside the fire.','棉棉喜歡在火爐旁放一團軟軟的羊毛。'],
 ['ICE','Light splits into colours as it passes through the ice.','光穿過冰塊，散成不同的顏色。'],
 ['PENGUIN','Leave a seat on the sleigh for the baby penguin.','在雪橇上給小企鵝留一個座位。']
 ],[
 ['LANTERN','A round lantern guides the last boat to the quay.','圓圓的燈籠引領最後一艘船靠岸。'],
 ['BUN','Our little bun has twelve folds and two pink cheeks.','這個小包子有十二道褶和兩邊粉紅面頰。'],
 ['WOK','Bright peas jump in the cook’s wok.','青豆在廚師的炒鑊裏跳舞。'],
 ['PAPER','We fold the paper twice so it fits the envelope.','把紙對摺兩次，剛好可以放進信封。'],
 ['LAMP','The last letter is easy to read under this lamp.','在這盞燈下，最後一封信也看得清清楚楚。'],
 ['SHOW','The red curtains open for the evening show.','紅幕拉開，晚上的表演開始了。'],
 ['DRUM','One tap on the drum wakes the little lion.','大鼓咚的一聲，小獅子醒了。'],
 ['DANCE','Peony ties a ribbon on her tail for the fan dance.','丹丹在尾巴繫上絲帶，準備跳扇舞。'],
 ['PARADE','We can see the whole parade from the roof.','站在屋頂上，整支巡遊隊伍都看得見。'],
 ['STEAMER','The tea cart carries one steamer full of peach buns.','茶車上有一個裝滿壽桃包的蒸籠。']
 ],[
 ['LAGOON','The reef keeps big waves out of our lagoon.','珊瑚礁把大浪擋在潟湖外。'],
 ['FISH','A bright orange fish hides behind the waving plants.','一條橙色的魚躲在搖曳的水草後面。'],
 ['RAY','Look up as the blue ray glides over the glass.','抬頭看，藍色的魟魚正從玻璃上方滑過。'],
 ['CORAL','We swim above the coral and leave it room to grow.','我們在珊瑚上方游過，讓牠好好生長。'],
 ['BUBBLE','A silver bubble slips past my diving mask.','一個銀色泡泡擦過我的潛水鏡。'],
 ['SHELL','This pink shell holds a pearl the size of a pea.','粉紅色貝殼裏有一顆青豆般大的珍珠。'],
 ['REEL','We hang an old fishing reel beside the strings of pearls.','一個舊釣線輪掛在珍珠串旁。'],
 ['TURTLE','Ripple leaves the sunny rock for the little turtle.','漣漣把曬得到太陽的石頭留給小海龜。'],
 ['OCEAN','At low tide we can see where the pool meets the ocean.','退潮時，可以看到潮池和海洋相連的地方。'],
 ['FIN','Fit a fin on each side of the tiny submarine.','在小潛艇兩側各裝一片魚鰭。']
 ],[
 ['MAPLE','One red maple stands above the station roof.','一棵紅色楓樹高過了車站屋頂。'],
 ['RACCOON','A shy raccoon has come to collect a striped bag.','害羞的浣熊來領回條紋袋。'],
 ['TICKET','A ticket in the pocket tells us which train to check.','袋裏的車票告訴我們該找哪班車。'],
 ['RAIL','The wheel needs a smooth rail to roll on.','車輪需要平滑的鐵軌才能順利前進。'],
 ['TUNNEL','The whistle sounds twice inside the mountain tunnel.','汽笛在山裏的隧道響了兩聲。'],
 ['CABIN','Our cabin has a red door and a roof of pine.','我們的小屋有一道紅門和松木屋頂。'],
 ['LOG','We use a fallen log as a bench outside the lodge.','我們把倒下的木頭當作小屋外的長椅。'],
 ['TAIL','Rowan wraps a fluffy tail around a pillow.','松松用毛茸茸的尾巴圈着枕頭。'],
 ['PATH','Follow the narrow path to the old railway bridge.','沿着窄窄的小徑走到舊鐵路橋。'],
 ['TRAIN','Give our chestnut train a whistle for the parade.','給栗子火車裝上汽笛，準備巡遊。']
 ],
 [
 ['CANDY','A twist of shiny paper keeps the candy dry at sea.','閃亮的糖紙兩頭扭緊，糖果在海上也不會受潮。'],
 ['FLOUR','Turn the millstone to make soft white flour.','轉動石磨，磨出柔滑的白麵粉。'],
 ['COOKIE','I saved the roundest cookie on the tray for you.','我把烤盤上最圓的曲奇留給你。'],
 ['CREAM','A cloud of cream sits on top of the sundae.','新地頂上有一朵雲般的忌廉。'],
 ['JAM','One spoon of jam makes a red river in the ice cream.','一匙果醬在雪糕上變成一條紅河。'],
 ['SUGAR','Every grain of sugar sparkles on the shop scale.','店裏的天平上，每粒砂糖都閃閃發亮。'],
 ['CAKE','Three layers of cake fit neatly in the tall window.','高高的櫥窗剛好放得下一個三層蛋糕。'],
 ['PIE','Pudding cuts the pie into four pieces for our picnic.','布丁把批切成四份，帶來野餐。'],
 ['BUNNY','A white bunny follows the scent of honey up the hill.','白色小兔跟着蜂蜜的香氣走上山。'],
 ['CHERRY','Will the cherry balance on our tallest tower?','這顆車厘子放在最高的塔頂會不會掉下來？']
 ],[
 ['SUN','The morning sun warms the boards under our feet.','早晨的太陽把腳下的木板曬得暖暖的。'],
 ['KITE','A long tail helps my kite fly straight.','長長的尾巴幫助我的風箏飛得直。'],
 ['HAT','Tie your hat on before the kite lesson starts.','風箏課開始前，記得繫好帽子。'],
 ['PANDA','The smallest panda is ready for a crunchy lunch.','最小的熊貓正等着吃脆脆的午餐。'],
 ['BAMBOO','Each cub gets a tender piece of bamboo.','每隻幼崽都分到一截嫩竹。'],
 ['DROP','One drop of water rolls down the last pipe.','一顆水滴沿着最後一節水管滾下來。'],
 ['FROG','A green frog waits where the water flows into the pond.','一隻綠色青蛙在池塘的入水口等候。'],
 ['RAIN','Momo taps the rhythm of the rain on a toy drum.','毛毛在玩具鼓上敲出雨點的節奏。'],
 ['SPRING','Steam rises where the warm spring meets the waterfall.','溫泉與瀑布交匯的地方冒出白煙。'],
 ['LOTUS','Open the lotus petals to make a seat for a cub.','打開蓮花的花瓣，給小熊貓做個座位。']
 ],[
 ['PORT','Boats in our port wear lights like strings of beads.','我們港口的船掛着一串串珠子般的燈。'],
 ['ROBOT','Our little robot needs two full power cells.','小機械人需要兩枚充滿電的電芯。'],
 ['BOLT','A tiny bolt holds the shiny arm in place.','一枚小螺栓把亮亮的手臂固定好。'],
 ['NEON','A neon star marks the entrance to the arena.','霓虹星星標示着競技場的入口。'],
 ['LIGHT','Each shield keeps one light safe from the ink.','每面盾都保護一道光，擋住墨汁。'],
 ['SIGNAL','We send a short signal to the boats outside.','我們向外面的船隻發出一個短訊號。'],
 ['JET','The pilot of a passing jet sends a code back.','飛過的噴射機機師回傳了密碼。'],
 ['ROCKET','Orbit puts a toy rocket beside the toolbox.','小軌把玩具火箭放在工具箱旁。'],
 ['FALCON','A falcon circles the tallest crane on the docks.','一隻隼在碼頭最高的起重機上盤旋。'],
 ['RADIO','Our sound van has a radio for songs from the bay.','音樂車上的收音機會播放海灣的歌。']
 ],[
 ['SKY','A ribbon of blue sky separates the floating islands.','漂浮的島嶼之間露出一抹藍色的天空。'],
 ['SILK','Our loom weaves a strip of silk for the flag.','織布機織出一條絲綢，讓我們做旗幟。'],
 ['MOTH','A purple moth rests on a spool of thread.','一隻紫色飛蛾停在一卷線上。'],
 ['OWL','An owl guards the palace while the stars are out.','星星亮起時，貓頭鷹守護着宮殿。'],
 ['PLANET','Look for the planet with a ring on the star chart.','找找星圖上有光環的行星。'],
 ['AIRSHIP','Our airship carries letters between the clouds.','飛船在雲間穿梭，送達一封封信。'],
 ['MIST','We follow a golden light through the mist.','我們跟着金光穿過薄霧。'],
 ['COMET','Lyra spots a comet with a bright tail.','琴琴發現了一顆拖着亮尾巴的彗星。'],
 ['LAKE','For every star above us, there is one in the lake.','天上每一顆星，在湖裏都有一個倒影。'],
 ['CLOUD','The moon carriage catches a cloud in its sail.','月亮馬車的帆兜住了一朵雲。']
 ],[
 ['VOLCANO','From the pier, the volcano looks like a great red drum.','從碼頭望過去，火山像一面巨大的紅鼓。'],
 ['GEM','The smith weighs a green gem on a brass scale.','工匠用黃銅天平秤一顆綠色寶石。'],
 ['FIRE','A steady fire keeps the metal warm in the forge.','鍛造爐中穩定的火讓金屬保持溫熱。'],
 ['BEACON','We guard the beacon so ships can find their way home.','我們守護烽火，讓船隻找到回家的路。'],
 ['TORCH','The keeper lifts a torch above the castle wall.','守衛把火把高舉到城牆上方。'],
 ['MASK','One spell lifts the dark mask from a friend’s face.','一道咒語揭開朋友臉上的黑面具。'],
 ['FLAME','The last word in the book turns into a golden flame.','書中的最後一個字變成一簇金色火焰。'],
 ['SCALE','Cinder keeps a tiny green scale from the day of hatching.','小焰珍藏着出生那天的一片小綠鱗。'],
 ['ASH','Small footprints cross the grey ash beside the crater.','小小的腳印穿過火山口旁的灰燼。'],
 ['DRAGON','Our story dragon spreads its wings as the last page turns.','翻到最後一頁，故事飛龍張開了翅膀。']
 ]
].map((page,i)=>page.map(([key,en,zh],slot)=>{
 const bit=flightWords[i].findIndex(pair=>pair[0]===key)
 const view=[0,1,1,2,2,3,3,4,5,6][slot]
 const r=viewEntries(farLands[i])[view]
 return {i,slot,view,r,word:key,label:flightWords[i][bit][1],flag:1<<bit,en,zh}
}))
