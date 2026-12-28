// A friend brings their own idea for a little hanging ornament. Each shop
// once in this set of journeys. 'a' and 'b' are stable choices at each stop.
const charmPlans=[
 ['Page light','書頁小燈','35b378 fb9c27',
  'My sister reads to me after dark. Let’s make her a light that fits between two pages.','姐姐晚上常常讀故事給我聽。做一盞能夾在書裏的小燈送給她吧。',
  'She slipped the light into my favourite story. There’s room for your name on the first page.','姐姐把燈夾進了我最愛的故事書。第一頁還有空位，給你寫上名字。',
  ['gallery','Which colour would a firefly pick?','螢火蟲會挑哪種顏色？','Fern green','蕨葉綠','Amber','琥珀橙'],
  ['loom','Weave a little window so the light can peep out.','織一扇窗，讓燈光透出來。','Round window','圓窗','Diamond window','菱形窗'],
  ['bell','Add a little sound to tell us when to turn the page.','加一點聲音，提醒我們翻頁。','Silver chime','銀鈴','Brass chime','銅鈴']],
 ['Snow cup','雪花暖杯','599dee dd5485',
  'In my hotel, all the cups have warm little ears. Let’s make a tiny one for the cold journey home.','酒店的杯子都有暖暖的小耳朵。回家路上很冷，做一隻小杯子吧。',
  'When I hold this cup, I can almost hear the snow land on the window. Plip, plip!','抱着杯子，好像又聽到雪花落在窗上的聲音。噗，噗！',
  ['hotel','Choose the glaze. I’ll turn the cup on the wheel.','你選釉色，我來轉陶輪。','Glacier blue','冰川藍','Plum pink','梅子粉'],
  ['cafe','I saved a spot in the cocoa for one last topping.','熱朱古力上還有位置，放點甚麼呢？','Marshmallows','棉花糖','Whipped cream','忌廉'],
  ['tea','Tuck a little biscuit beside the handle.','放一塊小餅乾在杯耳旁。','Butter biscuit','牛油餅','Chocolate stick','朱古力棒']],
 ['Curtain call','謝幕小獅','ef5147 27ab8e',
  'I can dance for a thousand people if I see one friendly face. Will you make me a little lion?','只要看見一張熟悉的笑臉，我就敢在一千人前跳舞。可以幫我做一隻小獅子嗎？',
  'I bowed. The lion bowed. And for the first time, my knees forgot to wobble!','我鞠躬，小獅子也鞠躬。第一次在台上雙腳沒有發抖呢！',
  ['stage','Paint the mane to match a costume backstage.','照着後台的戲服給獅鬃上色吧。','Vermilion','朱紅','Jade','翠綠'],
  ['dojo','The lion is learning our dance. What is its big finish?','小獅子在學我們的舞步。怎樣收尾好呢？','Wide eyes','瞪大眼','Happy eyes','笑瞇瞇'],
  ['keep','The guards have a spare crest for our lion.','守衛有一件多出來的頭飾要送給小獅子。','Pair of plumes','雙羽','Gold horn','金角']],
 ['Tide guide','潮汐嚮導','ed748a 53c4db',
  'My little fish keeps taking the wrong turn on the way to the reef. Let’s make a guide that glows.','小魚每次游去珊瑚礁都會轉錯彎。做個會發光的嚮導吧。',
  'There they go, right between the two rocks! Our little guide will lead you home too.','看，小魚從兩塊岩石中間游過去了！小嚮導也會帶你回家的。',
  ['aquarium','Which fish will show us the way?','請哪條魚來帶路？','Coral fish','珊瑚魚','Lagoon fish','潟湖魚'],
  ['water','Watch the ripples. Can we paint them on the fins?','看看水紋。可以把它畫到魚鰭上嗎？','Stripes','條紋','Spots','圓點'],
  ['signal','Fit a light to help the other fish follow.','裝一盞燈，讓其他小魚跟上。','Twin lights','雙燈','Beacon','航標燈']],
 ['Night express','晚安列車','c64740 268c76',
  'I curl my tail around my pillow and count the carriages. I’d like a train that I can take to bed.','我常把尾巴繞着枕頭，數一節又一節的車廂。好想有一輛能帶上床的小火車。',
  'Next stop, the land of dreams. Here’s a permanent window seat just for you.','下一站是夢鄉。這個靠窗的座位永遠留給你。',
  ['train','Choose a coat of paint for the engine.','選一種顏色，給火車頭上漆吧。','Maple red','楓葉紅','Pine green','松樹綠'],
  ['sled','The mountain is covered with snow. What goes under the train?','山上積滿了雪。車底要裝甚麼呢？','Silver runners','銀色滑板','Spoke wheels','輻條車輪'],
  ['air','Pick a roof in case we sail into a cloud.','如果駛進雲裏，我們需要一個怎樣的車頂？','Round canopy','圓篷','Glass dome','玻璃穹頂']],
 ['Picnic pudding','野餐布丁','ebb23e d7709b',
  'The pudding always wobbles off my plate on the trail. A little clip could keep it in place!','每次去遠足，布丁總會搖搖晃晃滑出碟子。裝個小夾子就能固定了！',
  'We got all the way up the hill with every cherry still on top. Let’s share it.','走到山頂，每顆櫻桃都還在布丁上。一起吃吧。',
  ['oven','I can smell something lovely in the oven.','焗爐傳來好香的味道。','Caramel','焦糖','Strawberry','士多啤梨'],
  ['camp','Choose a fruit from the picnic basket.','在野餐籃裏選一款水果吧。','Red cherries','紅櫻桃','Blueberries','藍莓'],
  ['library','The recipe book shows a clever way to clip on a spoon.','食譜教我們把匙羹夾在碟子邊。','Silver spoon','銀匙','Wooden spoon','木匙']],
 ['Bamboo breeze','竹林微風','469267 8e6dc8',
  'The smallest cub can’t reach the kite string yet. Could we make a kite that fits in one paw?','最小的熊貓寶寶還碰不到風箏線。我們做一隻能用一隻小手抓住的風箏吧。',
  'He ran across the playroom holding it high. He says you can be the captain next time!','寶寶高舉風箏跑過遊戲室。他說下次讓你當隊長！',
  ['nursery','Pick a square of cloth for our kite.','為風箏選一塊方形的布吧。','Bamboo silk','青竹綢','Lilac silk','紫丁香綢'],
  ['shell','Look at these smooth shells. Let’s make a face.','看這些光滑的貝殼。擺成一張臉吧。','Panda','熊貓','Bunny','兔子'],
  ['workshop','How shall we balance the tail?','風箏尾要怎樣保持平衡呢？','Two ribbons','雙緞帶','Three bows','三個蝴蝶結']],
 ['Pocket radio','口袋收音機','319bca e8627c',
  'I’ve recorded the sound of every door on the bay. Let’s make a radio to play a guessing game.','海灣每道門的聲音我都錄下來了。做一部收音機來玩猜謎吧。',
  'Creak, click, ting! You knew it was the bakery before I finished the first sound.','咿呀、咔嚓、叮！第一個聲音還未播完，你就猜到是麵包店。',
  ['robot','Choose a case for the little radio.','為小收音機選個外殼吧。','Electric blue','電光藍','Watermelon','西瓜紅'],
  ['lost','A box of spare parts is waiting for us.','這裏有一盒留給我們的零件。','Twin speakers','雙喇叭','Cassette','卡式帶'],
  ['press','Let’s tune in to the evening news.','一起收聽晚間新聞吧。','Aerial','天線','Headphones','耳筒']],
 ['Midnight moon','午夜月亮','8e6acc 437cc6',
  'I saw the moon reflected in a rock pool. Could we carry that little moon in a pocket?','我在石縫的水窪裏看見月亮的倒影。可以把這顆小月亮放進口袋嗎？',
  'Now I can keep watch over the moon, even on cloudy nights.','現在就算天上佈滿了雲，我也能守護這顆小月亮。',
  ['palace','Paint a piece of night sky.','畫一小片夜空吧。','Twilight','暮紫','Midnight','夜藍'],
  ['dive','We need something bright from the sea floor.','在海底找一樣會發亮的東西吧。','Pearl moon','珍珠月亮','Crescent','彎月'],
  ['candy','The sugar stars are just cool enough to touch.','糖星星剛好放涼了。','One big star','一顆大星','Star cluster','一群小星']],
 ['First flight','初次飛翔','27a992 e55c50',
  'My little sister wants to fly. Let’s make her a dragon to practise with before her wings grow.','妹妹好想飛。在她長出翅膀之前，做一隻小龍陪她練習吧。',
  'She hasn’t left the ground yet. But today we felt the air move when she flapped!','妹妹還未飛離地面，可是今天她拍翅膀時，我們感覺到風了！',
  ['forge','A handful of scales, fresh from the forge.','剛從熔爐出來的一把龍鱗。','Sea green','海綠','Ember red','餘燼紅'],
  ['hospital','Pad the toy with something soft for my sister.','替妹妹的玩具墊點柔軟的東西。','Heart patch','心形布貼','Star patch','星形布貼'],
  ['arena','Time for a practice glide. Which wings do we test?','試試滑翔吧。要試哪一對翅膀？','Leaf wings','葉形翅膀','Bat wings','蝙蝠翅膀']]
].map(([en,zh,colors,start,startZh,end,endZh,...stops],i)=>({i,en,zh,colors:colors.split(' ').map(c=>'#'+c),
 start,startZh,end,endZh,stops:stops.map(([id,en,zh,a,b,c,d])=>({id,en,zh,choices:[[a,b],[c,d]]}))}))
function validFriends(s){
 const v=s.trinkets
 if(v!=null&&(!Array.isArray(v)||v.length!==10||v.some((k,i)=>typeof k!=='string'||!/^[ab]{0,3}$/.test(k)||(k&&s.nests?.[i]?.[3]!==1))))return false
 for(const id of [s.pal,s.charm])if(id!=null){
  const a=sideRoom(id)
  if(!a||s.nests?.[a.index]?.[3]!==1||id===s.charm&&v?.[a.index]?.length!==3)return false
 }
 return true
}
function charmDesign(i,code){
 return {i,code,base:charmPlans[i].colors[+(code[0]==='b')],B:code[1]==='b',C:code[2]==='b'}
}
