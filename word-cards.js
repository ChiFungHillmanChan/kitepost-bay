// Drawings, accessible descriptions, cloze hints and bilingual examples all
// follow the original 53 stable word IDs. The blank is the word being learnt.
const wordWalkCards=(()=>{
 const lines=[
  ['Round red top, a slot and a white envelope','圓頂紅箱，上方有一道窄口，下面畫着白信封','Pip puts my letter in the ~.','小白把我的信放進~。'],
  ['Blue and white stripes above a shop window','店舖窗前上方有藍白間條和波浪邊','We wait under the ~ until the rain stops.','我們站在~下等雨停。'],
  ['A long wooden seat with a back and no arms','有靠背的木座位，可以坐幾個人，沒有扶手','Come sit beside me on the ~.','來，坐在~上我身旁的位子。'],
  ['Three pointed green leaves in a little pot','小盆裏長出三片尖尖的綠葉','Fig adds fresh ~ to our tea.','阿果在茶裏加了新鮮~。'],
  ['A green board with pictures of food next to short lines','綠色小黑板上的食物圖案旁有幾行字','Can you find buns on the ~?','你能在~上找到麵包嗎？'],
  ['A red and white checked cover with short tassels','紅白格子，邊緣垂着一排短流蘇','We spread the ~ on the grass for lunch.','我們把~鋪在草地上吃午餐。'],
  ['A golden dome with a little ball underneath','金色圓罩下露出一個小圓球','Bo rings the ~ when a boat comes home.','小船回來時，阿寶會搖響~。'],
  ['Red fabric with a yellow dot flying from a pole','木桿上飄揚着一幅有黃圓點的紅布','The wind lifts our red ~.','風吹起我們的紅~。'],
  ['A long, twisted cord lying in loops','長長的粗線扭成一股，盤成幾圈','Tie the boat to the dock with a ~.','用~把船繫在碼頭。'],
  ['White pointed boards fixed together outside','一排頂端尖尖的白色木板，背後用橫木固定','A bird lands on the orchard ~.','小鳥落在果園的~上。'],
  ['A wooden circle with paddles in a stream','溪裏有個圓形木架，外圍裝了小槳板','The stream turns the ~.','溪水推動~。'],
  ['A red stand with a long handle, a spout and a drop','紅色架子上有長把手，出水口掛着一滴水','Push the handle of the ~ to fill the can.','壓下~的把手，裝滿水壺。'],
  ['A yellow fruit that is narrow at the top and round below','上窄下圓的黃色水果，頂部長着葉子','Nori picks a ripe ~.','糯米摘下一個熟透的~。'],
  ['A woven carrier with a curved handle','用藤條織成，頂端有半圓形提手','Put the fruit in the ~.','把水果放進~裏。'],
  ['A soft blue sheet unrolling from a tube','一幅柔軟的藍色材料從捲筒展開','We cut the ~ to make a kite.','我們裁剪~來做風箏。'],
  ['An uneven grey piece with hard, flat sides','一件灰色硬物，外形不規則，有幾面平坦的表面','Step on the flat ~ to cross the stream.','踏上平坦的~過溪。'],
  ['A pale cloud hanging just above the ground','淡淡的白雲浮在貼近地面的地方','The morning ~ hides the pear trees.','清晨的~遮住梨樹。'],
  ['A straight yellow strip with short marks at equal gaps','黃色長條邊上有一排距離相同的刻度','Use a ~ to measure the ribbon.','用~量度絲帶的長度。'],
  ['A curved opening made of blocks','用磚塊砌成的彎頂通道','Tess runs under the stone ~.','阿青跑過石砌的~。'],
  ['Two yellow panels that open between posts','兩根柱子之間有兩片可以推開的黃色木板','We open the ~ to enter the park.','我們打開~走進樂園。'],
  ['A tiny brown shelter with a roof of straw','棕色的避雨地方，屋頂用稻草鋪成','Tess keeps her shells in a beach ~.','阿青把貝殼收藏在海邊的~裏。'],
  ['A small patch of blue water with two ripples','一小片藍色的水面上有兩道波紋','A little crab hides in the rock ~.','小螃蟹躲在岩石間的~裏。'],
  ['A heap of fine yellow grains with a red shovel','一堆幼細的黃色顆粒上插着一把紅鏟','We dig in the ~ to build a castle.','我們挖起~來建城堡。'],
  ['A dark oval under an umbrella, away from the sun','太陽傘下有一片深色的橢圓形地方，陽光照不到','Let’s rest in the ~ of a beach umbrella.','來，到太陽傘下的~休息一下。'],
  ['A small yellow slip with a star and a tear-off end','黃色紙片上有星星，一端有撕線','I keep my park ~ in my bag.','我把樂園~放在背包裏。'],
  ['A wooden top bar with upright bars underneath','上面有一根橫木，下面有幾根直桿','Hold the ~ as you walk down the steps.','下樓梯時，請扶着~。'],
  ['A narrow line winding through grass','草地中間有一條彎彎的窄路','Follow this ~ to the boats.','沿着這條~走到小船旁。'],
  ['A folded sheet with roads and a red pin','摺起的紙上畫了道路，還有一個紅色標記','Kit finds the windmill on the ~.','栗子在~上找到風車。'],
  ['Level wooden boards on posts above the waves','木柱上鋪着平坦的木板，下面有海浪','From the wooden ~ we can see the boats.','從木~上可以看見小船。'],
  ['Rows of grey blocks stacked on each other','一排排灰色方塊交錯地疊起來','My kite peeks over the stone ~.','我的風箏在~上方探出頭來。'],
  ['An arrow climbing an inclined green surface','箭嘴沿着一片傾斜的綠色地面往上指','The ball rolls down the ~.','皮球沿着~滾下來。'],
  ['Two rounded green rises in the land','地面隆起兩個圓圓的綠色小峰','We climb the ~ to fly our kites.','我們爬上~放風箏。'],
  ['Steps leading to a covered space by a front door','大門外有幾級台階，頂上有簷篷','I leave my wet boots on the ~.','我把濕透的靴子放在~。'],
  ['A red book with a picture and a bookmark','紅色的書上貼着相片，下面夾着書籤','Put our festival photo in the ~.','把風箏節的照片放進~。'],
  ['A long tube pointing up on a three-legged stand','一根指向天空的長筒架在三隻腳的支架上','Look through the ~ to see the moon.','透過~看看月亮。'],
  ['Red thread wound around a short wooden reel','紅線一圈圈繞在短木筒上','Let a little more kite string off the ~.','從~放出多一點風箏線。'],
  ['A white animal with two long ears, one folded over','白色小動物，有兩隻長耳朵，一隻向下彎','Pip is a ~ with a bag of letters.','小白是一隻背着郵袋的~。'],
  ['An orange animal with pointed ears and white cheeks','橙色小動物，耳朵尖尖，臉頰雪白','Fig is a ~ who bakes pear tarts.','阿果是一隻會焗梨撻的~。'],
  ['A large brown animal with small round ears and a cap','棕色的大動物，戴着帽子，長着圓圓的小耳朵','Bo is a ~ who looks after the lighthouse.','阿寶是一隻看守燈塔的~。'],
  ['A brown swimmer with whiskers and a leaf on its head','愛游泳的棕色小動物，有鬍鬚，頭頂一片綠葉','Nori is an ~ who swims in the stream.','糯米是一隻在溪裏游泳的~。'],
  ['A green swimmer with a shell and goggles','綠色小動物戴着泳鏡，背着硬殼','Tess is a ~ who loves the sea.','阿青是一隻喜歡大海的~。'],
  ['Four little toe marks and one large pad in the soil','泥地上有四個小趾痕和一個大肉墊的痕跡','Kit left a ~ in the soft mud.','栗子在軟泥上留下一個~。'],
  ['A person in a hard hat holding a hammer by some bricks','一個戴安全帽的人手拿鎚子，身旁有磚塊','May is a ~ who helps us make a home.','小美是幫我們蓋房子的~。'],
  ['A person in a cap carrying a backpack and a folded map','一個戴着鴨舌帽的人背着背囊，手上拿着摺好的地圖','Kai is a ~ who visits many islands.','阿啟是一位到訪過許多島嶼的~。'],
  ['A building with a large white envelope above its door','大門上方掛着白色大信封的建築物','Take this letter to the ~.','把這封信送到~。'],
  ['A shop with a golden loaf above its door','門上掛着金黃麵包招牌的店舖','The ~ smells of warm buns.','~飄來熱騰騰的麵包香。'],
  ['A small home with a round door, a heart and a chimney','有圓門、心形圖案和煙囪的小房子','My pet sleeps in our ~.','我的寵物在~裏睡覺。'],
  ['A building with a blue work bag on its sign','門口掛着藍色公事包招牌的建築物','I choose a shift at the ~.','我到~選一份工作。'],
  ['A big circle of cabins high above the park','一圈排得很高的車廂，可以俯瞰樂園','At the top of the ~ we can see the bay.','到了~頂端，我們可以看見海灣。'],
  ['A horse on a turning platform under a red roof','紅色篷頂下有一匹跟着圓台轉動的馬','My horse goes round and round on the ~.','我在~上騎着小馬，轉了一圈又一圈。'],
  ['A red hull with a sail on blue waves','藍色波浪上有紅色船身，還有一面帆','A little ~ sails past the lighthouse.','一隻~駛過燈塔。'],
  ['Five pink petals around a yellow centre','五片粉紅色花瓣圍着黃色圓心','A bee rests on a pink ~.','一隻蜜蜂停在粉紅色的~上。'],
  ['A yellow light with five points in the sky','天空裏一點有五隻角的黃光','I spot a bright ~ above the harbour.','我看見海港上空有一顆閃亮的~。']
 ]

 const alt=i=>t(lines[i][0],lines[i][1])
 const image=i=>'<span class="cardArt" role="img" aria-label="'+alt(i)+'"><span aria-hidden="true">'+wordArt(i)+'</span></span>'
 function example(i,pair,blank=false){
  const [en,zh]=lines[i].slice(2).map((s,j)=>s.replace('~','<mark>'+(blank?'＿＿':pair[j])+'</mark>'))
  return '<div class="useWord"><span lang="en">'+en+'</span><span lang="zh-Hant">'+zh+'</span></div>'
 }
 // Shuffle once per encounter. Store the ids, not a translated answer key.
 function pick(list){return list[Math.floor(Math.random()*list.length)]}
 function draw(i,seen,reverse=false){
  const group=seen.filter(n=>n!==i),all=lines.map((_,n)=>n)
  const distractors=group.length>1?group:all.filter(n=>n!==i)
  const a=pick(distractors),b=pick(distractors.filter(n=>n!==a))
  const choices=[a,b]
  choices.splice(Math.floor(Math.random()*3),0,i)
  return {i,choices,reverse,tries:0}
 }
 function practise(c,weak){
  const ids=weak?c.words.filter(n=>c.mixups?.includes(n)):c.words
  if(!ids.length)return null
  const i=pick(ids.length>1?ids.filter(n=>n!==c.lastWord):ids)
  return draw(i,c.words,!!c.picturesNext)
 }
 const validIndex=i=>Number.isInteger(i)&&i>=0&&i<lines.length
 function valid(q){
  return q===undefined||q&&validIndex(q.i)&&typeof q.reverse==='boolean'&&Number.isInteger(q.tries)&&
   q.tries>=0&&q.tries<=2&&Array.isArray(q.choices)&&q.choices.length===3&&q.choices.includes(q.i)&&q.choices.every(validIndex)&&new Set(q.choices).size===3
 }
 function check(c){
  return valid(c.lesson)&&valid(c.practice)&&(!c.practice||typeof c.practice.weak==='boolean'&&c.words.includes(c.practice.i))&&
   (c.lastWord===undefined||validIndex(c.lastWord))&&(c.picturesNext===undefined||typeof c.picturesNext==='boolean')
 }
 return {image,alt,example,draw,practise,check}
})()
