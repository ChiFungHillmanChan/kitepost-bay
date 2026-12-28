// Three letters per island, in walking order. Each letter is a problem,
// an answer, two alternatives and the next clue in English and Traditional Chinese.
const parcelTales=[
 ['A bed for Fern','小蕨的新床','Fern the fox','小狐小蕨',[
  'Fern the fox needs a bed. Which wood feels smooth?|小狐小蕨需要一張床。哪塊木頭摸起來平滑？|Sanded plank|磨平的木板|Thorny twig|有刺的樹枝|Rough bark|粗糙的樹皮|The frame fits! Take it to the hospital.|床架剛剛好！送去醫院吧。',
  'The bed is ready. What will keep Fern warm?|小床做好了，甚麼能讓小蕨暖和起來？|Soft quilt|軟綿綿的被子|A window|一扇窗|An ice cube|一顆冰塊|Fern is asleep. Paint a picture to hang above her bed.|小蕨睡着了。到畫室為小床畫幅畫吧。',
  'Fern dreams of the forest. Which two paints make green leaves?|小蕨夢見森林。哪兩種顏料能調出嫩葉的綠色？|Blue + yellow|藍加黃|Red + blue|紅加藍|Black + white|黑加白|Fern wakes up to a whole forest of painted leaves!|小蕨醒來就看到滿滿一片綠葉林！']],
 ['The lost penguin','迷路的小企鵝','Pebble','小石',[
  'Pebble left tracks in the snow. What can slide along them?|小石在雪地上留下腳印。用甚麼能沿着腳印滑行？|A sled|雪橇|A boat|帆船|A ladder|梯子|The trail of little feet leads to the hotel.|一串小腳印通向酒店。',
  'Pebble left a key with two dots. Which door should we try?|小石留下一條有兩點的鎖匙。該試哪道門？|Room 2|二號房|Room 3|三號房|Room 8|八號房|There is a penguin inside! Call the family from the tower.|小企鵝在房間裏！去鐘樓呼喚牠的家人吧。',
  'Two long rings are the family call. Which pattern is right?|家人的暗號是兩下長聲，哪個才對？|Long, long|長、長|Long, short|長、短|Short, short|短、短|Two rings, three happy honks and a family hug.|鐘響兩下，企鵝叫了三聲，一家團聚了。']],
 ['The evening parade','傍晚大巡遊','Bao','包包',[
  'The parade crew needs six buns. One tray holds three. How many trays?|巡遊隊要六個包，每盤放三個，要多少盤？|Two trays|兩盤|One tray|一盤|Four trays|四盤|A warm basket and a note are going to the newspaper office.|把熱騰騰的蒸籠和字條送到報館。',
  'The show starts after sunset. Pick a headline.|表演在日落後開始。選一個標題。|Lion dance tonight|今晚醒獅表演|Breakfast show|早餐表演|Noon parade|正午巡遊|The evening edition is ready for the theatre.|晚報印好了，送去戲院吧。',
  'The lion needs a deep beat. Which instrument can the drummer strike?|醒獅需要低沉的節拍。鼓手該敲哪一樣？|Big drum|大鼓|Flute|長笛|Violin|小提琴|Boom! A gold lion springs into the street.|咚！金獅躍出，向街坊拜年。']],
 ['A home in the reef','珊瑚礁的家','Pearl','小珍珠',[
  'We spotted a little sea turtle. Which tank matches the sea?|發現一隻小海龜。哪個水缸跟大海一樣？|Salt water|鹹水|Rain water|雨水|Pond water|池水|Mark the spot on the dive map.|在潛水地圖上畫個記號。',
  'A fishing line is lying on the reef. How can the dive team help?|珊瑚礁上有一條魚絲。潛水隊可以怎樣幫忙？|Remove the litter|清理垃圾|Add plastic|放更多塑膠|Cover the coral|蓋住珊瑚|The reef is clear. Tell the shop about the turtle.|清理好了！去店裏分享海龜的消息。',
  'A baby turtle needs the beach. What makes a kind souvenir?|幼龜需要沙灘。選一份愛護海洋的紀念品。|A paper turtle|紙海龜|Turtle eggs|海龜蛋|Living coral|活珊瑚|Paper turtles fill the window. The real one swims free.|櫥窗放滿紙海龜，小海龜自在地游走了。']],
 ['A suitcase of stars','星星行李箱','Rusty','小楓',[
  'We lost a case with a brown star. Which tag matches?|我們遺失了一個有啡色星星的行李箱。哪張牌相符？|Brown star|啡色星星|Brown moon|啡色月亮|Blue star|藍色星星|The case is ours! Catch the mountain train.|找到行李箱了！快乘登山火車。',
  'The train stops at Pine, Lake, then Camp. Which stop is Camp?|列車先停松林，再到湖邊，最後到營地。營地是第幾站？|Third|第三站|First|第一站|Second|第二站|The campers are waiting for their case.|露營的朋友都在等行李箱。',
  'Inside is a telescope. When can we see the most stars?|箱裏有望遠鏡。甚麼時候能看到最多星星？|Clear night|晴朗的夜晚|Foggy morning|有霧的早上|Sunny noon|晴天中午|Every camper gets a turn to see the Milky Way.|大家輪流看見了銀河。']],
 ['The melting sundae','快融化的新地','Cherry','車厘子',[
  'The café wants a cookie with no corners. Choose the cutter.|茶座想要沒有角的曲奇。選一個餅模。|Circle|圓形|Triangle|三角形|Square|正方形|One round cookie, straight to the café.|帶着圓曲奇，出發去茶座。',
  'Where can the sundae wait while we choose a topping?|選配料時要把新地放在哪裏？|Freezer|冰格|Sunny window|有陽光的窗邊|Warm oven|熱焗爐|It stays frosty. Fetch a topping from the sweet shop.|還是冰冰的！去糖果店拿配料吧。',
  'The order says one red fruit with a stem. Which one?|訂單上寫着一顆有果柄的紅色水果。是哪一種？|Cherry|車厘子|Banana|香蕉|Lime|青檸|A cherry on top, just in time for tea.|放上車厘子，剛好趕上下午茶。']],
 ['The bamboo picnic','竹林野餐','Sprig','小竹',[
  'A gust tears the kite. What can patch it without weighing it down?|風箏紙被吹破了。用甚麼修補才不會太重？|Thin paper|薄紙|A brick|磚頭|A stone|石頭|The kite carries a picnic invitation to the nursery.|風箏把野餐邀請送到育幼室。',
  'The giant panda cub is hungry. What grows in its favourite grove?|大熊貓寶寶肚子餓了。牠最愛的林子裏有甚麼？|Bamboo|竹子|Cactus|仙人掌|Seaweed|海藻|We need water for the young shoots.|嫩竹筍需要澆水了。',
  'The stream is higher than the garden. Which way does water run?|小溪比菜園高。水會往哪裏流？|Down to the garden|向下流到菜園|Up to the clouds|向上流到雲裏|Back up the hill|倒流上山|Water reaches every root. Time for a picnic!|水流到每條根，大家在竹葉下野餐。']],
 ['Light up the marina','點亮霓虹港','Pixel','小光',[
  'The robot needs two matching cells. Which pair has the same shape?|小機械人需要兩枚相同形狀的電池。哪一對相同？|Square + square|方形和方形|Star + circle|星形和圓形|Circle + square|圓形和方形|The robot carries a light to the arena.|小機械人把燈送到競技場了。',
  'Which shiny surface will bounce our light back?|要把燈光反射回來，該選哪個光滑表面？|Mirror|鏡子|Wool|羊毛|Sponge|海綿|The beam reaches the signal school.|光束照到訊號學校。',
  'The lights repeat red, blue, blue, red, blue… What comes next?|燈光順序是紅、藍、藍、紅、藍……下一個是甚麼？|Blue|藍色|Red|紅色|White|白色|A wave of colour travels around the harbour.|彩色燈光沿着港口亮起。']],
 ['The cloud post','白雲郵差','Luna','小月',[
  'The mailbag needs a strap. What can we weave together?|郵袋需要一條揹帶。哪一樣可以編織？|Threads|絲線|Water drops|水滴|Pebbles|小石頭|Take the new mailbag to the palace.|把新郵袋帶到月宮。',
  'Find the letter with a crescent. Which shape should we look for?|找一封有新月記號的信。該找甚麼形狀？|A curved moon|彎彎的月牙|A round sun|圓圓的太陽|A straight line|直線|The letter is for the pilot.|這是寄給飛行員的信。',
  'The pilot must fly east. Which side on a north-up map?|飛行員要向東飛。在上北下南的地圖上是哪邊？|Right|右邊|Left|左邊|Bottom|下方|The airship drops a bag of wishes over the bay.|飛船在海灣上空撒下一袋心願。']],
 ['A letter for the imps','給小魔怪的信','Spark','火花',[
  'An imp left a shield with three sides. Find its shape.|小魔怪留下一面有三條邊的盾。它是甚麼形狀？|Triangle|三角形|Pentagon|五邊形|Square|正方形|The shield has a message for the beacon keepers.|盾上有口信要交給守衛。',
  'The note reads “We cannot see the path!” What would help?|口信說「我們看不清路！」甚麼能幫到小魔怪？|A lantern|燈籠|A curtain|窗簾|A pillow|枕頭|Follow the light to the library.|跟着燈光去圖書館。',
  'The imps want to borrow a book. Which words welcome them in?|小魔怪想借故事書。選一句歡迎牠們的說話。|Come in!|請進！|Keep out!|不准進入！|Go away!|走開！|The imps curl up by the lamp. It is story time.|小魔怪依偎在燈旁。說故事的時間到了。']]
].map(([en,zh,pet,cn,mail])=>[en,zh,pet,cn,mail.map(line=>line.split('|'))])

// The verb is printed on the toy. The hint is available before an
// answer. The last two lines are spoken by a neighbour on the next visit.
const letterCopy={
 workshop:['Plane the wood','推木刨','Look for a board without splinters.','找一塊沒有木刺的板。','I kept a curl of wood for Fern. She says it looks like a flower!','我留了一片捲起來的刨花給小蕨。她說像一朵花呢！'],
 hospital:['Tuck Fern in','蓋好被子','What could you pull up to your chin at bedtime?','睡覺時，可以把甚麼拉到下巴？','Shhh… Look at those tiny paws on the blanket.','噓……你看，小爪子露在被子外面呢。'],
 gallery:['Sweep the brush','揮動畫筆','Mix the colour of the sky with the colour of the sun.','把天空和太陽的顏色調在一起。','We hung your forest above the bed. Come back to see Fern!','我們把你畫的森林掛在床頭。回醫院探探小蕨吧！'],
 sled:['Slide down','滑雪橇','Two long runners glide over snow.','找找底下兩條長長的滑板。','Pebble wants one more ride down the slope!','小石又想滑多一次雪橇了！'],
 hotel:['Open the door','推開房門','Match each dot to a number. One, two…','數一數鎖匙上的點，一、二……','Two dots, one little beak. Thanks for finding my room!','兩粒圓點，一張小嘴。多謝你找到我的房間！'],
 bell:['Swing the bell','搖一搖鐘','The two sounds are the same length. Neither is short.','兩下鐘聲一樣長，都不是短聲。','Pebble still calls the family with two long rings.','現在小石還是敲兩下長音來呼喚家人。'],
 tea:['Lift the basket','提起蒸籠','Fill the first tray with three buns. How many are left?','第一盤放三個包，還剩幾個？','Three on top, three below. Every dancer had a bun.','上面三個，下面三個。每位舞蹈員都有一個包。'],
 press:['Print the news','印一份晚報','The sun has gone down. Is it still morning?','太陽下山了，還是早上嗎？','Our front page went all the way to the ferry pier!','渡輪碼頭的街坊都看到我們的頭版了！'],
 stage:['Wake the lion','舞醒獅','Look for a wide round skin and two sticks.','找一面圓圓的鼓皮和兩支木棍。','The lion is ready. Give us a beat!','醒獅準備好了。請你打個節拍！'],
 aquarium:['Swim with Pearl','跟海龜游泳','Think of the salt left when seawater dries.','海水曬乾後，會留下鹽。','Our little model shows how Pearl uses her flippers.','小模型示範了小珍珠怎樣用鰭游泳。'],
 dive:['Lift the net','提起撈網','Only the rubbish needs to leave. The coral stays.','只帶走垃圾，讓珊瑚留在原地。','The dive team brought the line back. The reef is clear.','潛水隊把魚絲帶回來了。珊瑚礁乾淨了。'],
 shell:['Turn the mobile','轉動吊飾','Which one can you fold at home?','哪一樣可以在家裏摺出來？','The turtles in our window are paper. Pearl is out at sea!','櫥窗裏的是紙海龜。小珍珠在大海裏呢！'],
 lost:['Check the tag','翻看行李牌','Both the colour and the shape must match.','顏色和形狀都要跟行李箱相同。','The star on the tag fits the star on my case.','你看，行李牌上的星星跟箱子上的一樣。'],
 train:['Run the train','開動火車','Count the stops from the pine tree to the tent.','由松樹數到帳篷，一共有幾站？','Our train passes the pine tree and the lake before the tents.','我們的火車先經過松林和湖邊，然後到達帳篷。'],
 camp:['Aim at the moon','望向月亮','Look for a dark sky without clouds or mist.','找一片沒有雲霧的夜空。','Rusty spotted a golden moon next to the Milky Way!','小楓找到銀河旁邊的金月亮了！'],
 oven:['Cut a cookie','印曲奇','Run a finger along the edge. Can you go round without a turn?','用手指沿邊緣畫一圈。哪一個沒有角？','The round cookie is just the right size for our biggest sundae.','這塊圓曲奇的大小剛剛好，放得進最大的那杯新地。'],
 cafe:['Lift the lid','揭開冰格蓋','Where would you keep ice cubes?','你會把冰塊放在哪裏？','The ice cream stayed cold all the way to tea time!','到了下午茶時間，雪糕還是冰冰的！'],
 candy:['Top it off','放上果子','Find a small round fruit with a long stem.','找一顆有長柄的圓形小果子。','A cherry for the last scoop. You saved our sundae!','最後一球加上車厘子。多謝你救回這杯新地！'],
 dojo:['Fly the kite','放風箏','The patch should be as light as a page in a book.','補丁要像一頁書紙那麼輕。','The invitation made it to the nursery. Our kite is flying again.','邀請卡送到了育幼室。風箏又飛起來了。'],
 nursery:['Pass the bamboo','遞上嫩竹','Look for a tall green stem with joints.','找又高又綠、一節一節的莖。','Hear that crunch? Sprig likes the tender shoots best.','咔嚓！小竹最愛吃嫩竹筍了。'],
 water:['Follow the stream','跟着水滴','Which end of the channel is lower?','水道的哪一端比較低？','A little stream reaches all three terraces now.','小溪的水現在能流到三層梯田了。'],
 robot:['Fit the cells','裝好電池','Compare the number of corners in each pair.','數一數每一對形狀的角。','Two matching squares. Pixel can carry the light again.','兩個一樣的方形。小光又可以提燈了。'],
 arena:['Angle the mirror','轉動鏡子','Which one shows your face when you look into it?','看向哪一樣東西，可以看見自己的臉？','Move the mirror. See how the reflected beam changes direction?','轉一轉鏡子，看到光線改變方向嗎？'],
 signal:['Pass the light','傳送燈光','The circle is red. Both diamonds are blue. Repeat that row.','圓形是紅色，兩個菱形都是藍色。重複這一排。','One circle and two diamonds, all the way round the marina.','一個圓形、兩個菱形，燈光繞着港口亮起來了。'],
 loom:['Move the shuttle','推動梭子','Weave long thin strands over and under one another.','挑長長的細絲，一上一下交錯着編。','I can carry our letters over both shoulders again.','我又可以把郵袋揹在肩上了。'],
 palace:['Take out the letter','抽出信件','Look for two pointed tips on a curve.','找一個彎彎的形狀，兩頭尖尖的。','Even in a full mailbag I know that little moon.','就算郵袋裝得滿滿，我都認得出這個小月牙。'],
 air:['Carry the wishes','送出心願','Face north. The sun rises to your right.','面向北方，太陽從你的右邊升起。','Luna sent your wishes east with the morning light.','小月乘着晨光，把你的心願送到東方了。'],
 forge:['Lift the shield','舉起盾牌','Trace the sides and count them. One, two, three.','沿盾牌的邊數一數。一、二、三。','I can see a little note on the front of the shield!','我看到盾牌前面有張小字條！'],
 keep:['Light the steps','照亮石級','Which one gives off light?','哪一樣可以發光？','Every little foot can find the stairs to the library.','有了這盞燈，小魔怪看得見通往圖書館的石級了。'],
 library:['Turn a page','翻一頁書','Imagine the words you would like to hear at the door.','想想你來到門口，最想聽到甚麼說話。','Spark and a friend are sharing a story under the lamp.','火花和朋友一起在燈下看故事書。']
}

