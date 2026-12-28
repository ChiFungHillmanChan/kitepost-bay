// A fourth, quieter room reached through a door inside each island.
// Save indices and colour choices are stable. The last value in a row is a
// friendship, which stays earned when a child later changes the decorations.
const hideaways=[
 ['ward','hospital','Lantern Ward','提燈病房','Clover','小栗','hedgehog','小刺蝟',
 'f2b466 793934 ffecc2 228676 fcb934',
 'I’m staying overnight. I miss the sound of my big sister turning the pages of a book.','今晚我要留宿，真想聽到姐姐翻故事書的聲音。',
 'My sister is bringing the next chapter. You can share my bookmark!','姐姐要帶下一章來了，我們一起用這張書籤吧！',
 ['Duvet','被子','I curl up best under a quilt with green leaves.','我喜歡窩在綠葉被子裏。',2,'Stars|星星|faae2a','Leaves|樹葉|58bb64','Hearts|心心|fb7d89'],
 ['Flowers','鮮花','My sister always picks pink tulips.','姐姐最愛採粉紅鬱金香。',3,'Sunflowers|向日葵|ffb621','Bluebells|藍鈴花|8184ff','Tulips|鬱金香|fc7497'],
 ['Story','故事書','Will you read me the story about the little green tree?','可以給我讀綠色小樹的故事嗎？',1,'The tree|小樹|269c6f','The boat|帆船|3886e0','The sun|太陽|fcaf26']],
 ['suite','hotel','Suite 23','23 號套房','Mallow','棉棉','harp seal','豎琴海豹',
 'f3fdff 536793 cfecfa 6b68c2 ffa039',
 'I found a snowflake shaped like a tiny star. Shall we get warm and watch the sky?','我找到一片星星形的雪花。我們一起取暖，再看看天空吧！',
 'I kept a seat by the fire for you. Look, a shooting star!','我在爐火旁替你留了位子。看，有流星！',
 ['Quilt','棉被','Could my quilt match the colour of the blue ice?','棉被可以跟藍冰一樣顏色嗎？',3,'Plum checks|梅紅格|de4d72','Pine stripes|松綠條紋|329969','Ice stars|冰藍星星|5aabff'],
 ['Fireplace','壁爐','Three logs make a toasty fire for two.','用三根木頭，兩個人一起烤火剛剛好。',1,'Three logs|三根木頭|ff8624','One log|一根木頭|f1a363','Two logs|兩根木頭|ffb51d'],
 ['Drink','熱飲','Two mugs of cocoa with marshmallows, please!','請給我們兩杯有棉花糖的熱朱古力！',2,'Mint tea|薄荷茶|439a68','Cocoa|熱朱古力|86432c','Berry punch|莓果茶|e6476a']],
 ['backstage','stage','Backstage','戲台後台','Peony','丹丹','calico cat','三色貓',
 'fff2d2 493044 f38736 d5303a ffbb21',
 'My paws shake before a show. Could you help me set up the first dance?','每次上台前，我的爪子都會發抖。可以幫我準備第一支舞嗎？',
 'I can hear the crowd calling our names. Come take a bow!','觀眾在喊我們的名字。一起鞠躬謝幕吧！',
 ['Drums','大鼓','Two drums, one for each of us.','我們一人一面鼓，一共兩面。',2,'Solo|一面|386fa7','Duet|兩面|db3843','Trio|三面|3cab8a'],
 ['Fan','摺扇','I need the golden fan for the sun dance.','跳太陽舞，我想用金色摺扇。',1,'Sun|太陽|ffb822','Sea|大海|368de1','Blossom|花朵|ff859e'],
 ['Mask','面具','I’m playing the lion with the red mane!','今天我扮演紅鬃毛的醒獅！',3,'Jade|翡翠|1aaa86','Amber|琥珀|ffb32c','Ruby|紅寶石|ef4344']],
 ['cove','aquarium','Turtle Cove','海龜灣','Ripple','漣漣','axolotl','六角恐龍',
 'ffacb4 b32f74 ff647e 237e9d ffc829',
 'Tiny flippers, big ocean. Let’s make a quiet place for the hatchlings.','小小的鰭，大大的海。我們給剛出生的海龜準備一個安靜的家吧。',
 'They’re off! I’ll remember the first wave we watched together.','牠們出發了！我會記得我們一起看的第一個浪花。',
 ['Rock pool','潮池','Can you find a place for three little turtles?','可以給三隻小海龜找個家嗎？',3,'Two|兩隻|57b6cd','One|一隻|ffb62b','Three|三隻|53c88f'],
 ['Reef','珊瑚礁','Pink fan coral looks just like my frills.','粉紅扇珊瑚跟我的小腮一樣。',2,'Blue branches|藍色枝珊瑚|5885f6','Pink fans|粉紅扇珊瑚|fd7b92','Yellow tubes|黃管珊瑚|ffc833'],
 ['Beacon','燈號','I use a green light to say the way is clear.','我用綠燈表示前路暢通。',1,'Green|綠色|40e59b','Red|紅色|ff495b','Yellow|黃色|ffc835']],
 ['coach','train','Sleeper car','臥鋪車廂','Rowan','松松','squirrel','松鼠',
 'd5662e 843025 ffd78d 274977 f7a929',
 'First trip as conductor! There’s a ticket in my pocket with your name on it.','第一次當列車長！我口袋裏有一張寫着你名字的車票。',
 'Next stop, the maple tunnel. Sit by me so we can count the red leaves.','下一站是楓葉隧道。坐過來，我們一起數紅葉。',
 ['Bunk','床鋪','I sleep in the bunk with the red plaid blanket.','我睡在蓋着紅格子毛毯的床上。',1,'Red plaid|紅格子|d23e36','Blue stripe|藍條子|447acc','Gold stars|金星星|eb982a'],
 ['Signal','訊號牌','Raise the striped flag to call our train.','升起條紋旗，通知列車進站。',3,'Dots|圓點|ffc535','Checks|方格|4198d0','Stripes|條紋|db3f3d'],
 ['Luggage','行李','My purple trunk has a brass lock.','我的紫色行李箱有一把黃銅鎖。',2,'Honey|蜜糖色|fcad31','Grape|提子色|9865ce','Pine|松綠色|368663']],
 ['sundaegarden','cafe','Picnic garden','野餐花園','Pudding','布丁','calf','小乳牛',
 'fff9e9 553a3e ffaba2 f5932a 63be94',
 'Our picnic blanket flew away, so I turned the milk cart into a café.','野餐墊飛走了，我就把牛奶車變成了小茶座。',
 'You can have the first scoop. Save a cherry for me!','第一球給你，記得給我留一粒車厘子！',
 ['Ice cream','雪糕','A tower with three scoops would reach my nose.','三球雪糕疊起來，剛好碰到我的鼻子。',2,'One scoop|一球|e09563','Three scoops|三球|f67391','Two scoops|兩球|6acaa9'],
 ['Parasol','太陽傘','I like the one that looks like a purple flower.','我喜歡那把像紫色花朵的傘。',3,'Mint|薄荷綠|53bdac','Peach|桃紅|ff8380','Violet|紫羅蘭|9c6ad7'],
 ['Soda','梳打','Nothing beats a yellow lemon on a sunny day.','大晴天，我最愛黃色的檸檬。',1,'Lemon|檸檬|ffd443','Lime|青檸|71c832','Cherry|車厘子|d9414c']],
 ['playhouse','nursery','Panda playroom','熊貓遊戲室','Momo','毛毛','panda','熊貓',
 'fff9e9 353048 89c444 359876 f5bd32',
 'I’m learning to do a somersault. Can we get the playroom ready?','我在學翻筋斗。我們先把遊戲室佈置好吧！',
 'Ta-da! I landed on my paws. Did you see me?','登登！我站穩了。你看到了嗎？',
 ['Swing','鞦韆','Could you put up the swing with two seats?','可以掛起雙座鞦韆嗎？',1,'Double|雙座|579ca9','Single|單座|e58f34','Tyre|輪胎|5c5973'],
 ['Snack','茶點','My favourite is a basket of fresh bamboo.','我最愛一籃新鮮竹子。',3,'Apples|蘋果|e44647','Oranges|橙子|ff9c19','Bamboo|竹子|60b043'],
 ['Ball','皮球','Roll the black and white ball over here!','把黑白色的球滾過來吧！',2,'Blue|藍色|3178ce','Black and white|黑白色|34344c','Pink|粉紅色|ff769c']],
 ['garage','robot','Robot garage','機械車房','Orbit','小軌','robot pup','機械狗',
 '69dfed 2f365c 5ab1e0 643db5 ff6e9e',
 'Beep! My little rover wants to dance too. Help me start the band.','嗶！我的小車也想跳舞。幫我把樂隊召集起來吧。',
 'My tail is wagging at full speed. Let’s take a band photo!','尾巴搖得好快！我們來拍樂隊合照吧！',
 ['Rover','小車','Let’s give my rover two shiny eyes.','給小車安裝兩隻亮晶晶的眼睛吧。',3,'One eye|一隻眼|de72ef','Three eyes|三隻眼|ffc338','Two eyes|兩隻眼|39ddeb'],
 ['Battery','電池','A set of three cells will power the lights.','三枚電池就能點亮燈光。',1,'Three|三枚|72df86','Two|兩枚|ffd63c','One|一枚|ff6579'],
 ['Record','唱片','My very first record has a pink label.','我第一張唱片有粉紅色標籤。',2,'Aqua|水藍|38dedf','Pink|粉紅|fa599f','Yellow|黃色|ffdb29']],
 ['observatory','palace','Observatory','觀星台','Lyra','琴琴','owl','貓頭鷹',
 '9274c2 4b3574 e8cafd 353e82 ffa941',
 'I’m drawing a star map. Can you help me find my favourite bit of sky?','我正在畫星圖。你能幫我找到最喜歡的星空嗎？',
 'That bright dot is home. We can see it even from up here!','那顆光點是我們的家。從這裏也看得到呢！',
 ['Moon','月亮','I’m looking for a full, round moon.','我在找又圓又亮的滿月。',2,'Crescent|眉月|ffc541','Full moon|滿月|ffe58a','Half moon|半月|fad66f'],
 ['Telescope','望遠鏡','Point the long blue telescope at the sky.','把藍色的長望遠鏡指向天空吧。',1,'Blue|藍色|528deb','Red|紅色|e25469','Green|綠色|4bba8f'],
 ['Planets','行星','I love the planet with a ring around it.','我很喜歡有光環的行星。',3,'Ocean|海洋星|49b6e1','Sand|沙星|e78541','Rings|光環星|e6a340']],
 ['aerie','keep','Dragon nest','小龍巢穴','Cinder','小焰','dragon','小龍',
 '3dc2a2 126673 95e396 bd3847 ffb12a',
 'My baby sister is still inside her egg. I want her to wake up somewhere lovely.','妹妹還在蛋裏面。我想讓她在漂亮的地方醒來。',
 'I heard a tiny tap from inside. She knows your voice already!','蛋裏傳來輕輕的敲打聲。她已經認得你的聲音了！',
 ['Egg','龍蛋','Her egg has a trail of little golden spots.','妹妹的蛋上有一串金色的小圓點。',3,'Stripes|條紋|38beaf','Hearts|心心|ef7691','Gold spots|金色圓點|ffae2b'],
 ['Treasure','寶箱','She loves the sparkle of red rubies.','她喜歡紅寶石閃閃發光。',2,'Sapphires|藍寶石|4c80ee','Rubies|紅寶石|df2b4a','Emeralds|綠寶石|23c282'],
 ['Lanterns','燈籠','Hang two lanterns so she can see both of us.','掛起兩盞燈籠，讓她看到我們兩個。',1,'Two|兩盞|f25132','One|一盞|ef8c34','Three|三盞|de5578']]
].map(([id,parent,en,zh,name,nick,animal,species,palette,hello,helloZh,thanks,thanksZh,...list],index)=>{
 const props=list.map(([en,zh,hint,hintZh,wish,...options])=>({en,zh,hint,hintZh,wish,
  options:options.map(s=>{const [en,zh,c]=s.split('|');return {en,zh,color:'#'+c}})}))
 return {id,parent,en,zh,name,nick,animal,species,colors:palette.split(' ').map(s=>'#'+s),
  hello,helloZh,thanks,thanksZh,props,d:index+6,index}
})
const sideRoom=id=>typeof id==='string'?hideaways.find(a=>a.id===id):undefined
const secretDoor=r=>hideaways[r.d-6]?.parent===r.id?hideaways[r.d-6]:null
const roomChoices=a=>S.nests?.[a.index]||[0,0,0,0]
// Represent all three actual objects at the same scale. In particular, an
// empty choice on a previous visit still has a visible, editable furnishing.
const decorValue=(a,i)=>roomChoices(a)[i]||a.props[i].wish%3+1
const decorPrint=(()=>{
 const cards=new Map()
 function photograph(a,i){
  let x0=320,x1=0,y0=320,y1=0
  const views=a.props[i].options.map((option,j)=>{
   const c=document.createElement('canvas');c.width=c.height=320
   const ctx=c.getContext('2d',{willReadFrequently:true})
   portPixels(ctx,beyond(a.d),null,160,236,{swatch:{a,i,v:j+1}})
   const image=ctx.getImageData(0,0,320,320).data
   for(let y=0;y<320;y++)for(let x=0;x<320;x++)if(image[4*(y*320+x)+3]){
    if(x<x0)x0=x
    if(x>x1)x1=x
    if(y<y0)y0=y
    if(y>y1)y1=y
   }
   return c
  })
  const cell=document.createElement('canvas');cell.width=cell.height=206
  const art=cell.getContext('2d')
  const w=x1-x0+1,h=y1-y0+1,z=193/Math.max(w,h)
  const prints=views.map(view=>{
   art.clearRect(0,0,206,206)
   art.drawImage(view,x0,y0,w,h,103-.5*z*w,103-.5*z*h,z*w,z*h)
   return cell.toDataURL()
  })
  cards.set(a.index*3+i,prints)
  return prints
 }
 return (a,i,v=decorValue(a,i))=>{
  const art=cards.get(a.index*3+i)||photograph(a,i)
  return '<img class="decorPrint" src="'+art[v-1]+'" alt="">'
 }
})()
const residentName=a=>t(a.name,a.nick)
const friendship=a=>roomChoices(a)[3]===1
const satisfied=(a,values)=>a.props.every((p,i)=>values[i]===p.wish)
function validNests(data,validInt){
 return Array.isArray(data)&&data.length===10&&data.every((row,i)=>
  Array.isArray(row)&&row.length===4&&row.every((v,j)=>validInt(v,j===3?1:3))&&
  (row[3]?row.slice(0,3).every(Boolean):!satisfied(hideaways[i],row)))
}
function hideoutProps(a){
 // Furniture occupies different footprints from the busy service counters.
 const left=a.index%2===0
 const plan=[
  [[0,1,8,9],[6,7,14,15],[30,31,38,39],[11,12]],
  [[1,2,9,10],[6,7,14,15],[24,25,32,33],[12]],
  [[0,1,2,8,9,10],[22,23,30,31],[24,25,32,33],[4,5]],
  [[0,1,8,9],[6,7,14,15],[31,30,38,39],[11,12]],
  [[0,1,8,9],[22,23,30,31],[5,6,13,14],[11]],
  [[0,1,8,9],[6,7,14,15],[24,25,32,33],[12]],
  [[0,1,2,8,9,10],[22,23,30,31],[24,25,32,33],[4,5]],
  [[0,1,8,9],[24,25,32,33],[6,7,14,15],[12]],
  [[0,1,8,9],[6,7,14,15],[30,31,38,39],[11,12]],
  [[0,1,8,9],[22,23,30,31],[24,25,32,33],[4,5]]
 ][a.index]
 return plan.map((row,i)=>{
  const cells=left?row:row.map(n=>n+7-2*(n%8))
  const p=footprint(cells),kind=['decor0','decor1','decor2','host'][i]
  if(i!==3)p.front=[p.x+(p.x<20?1:-1)*(p.w/2+.94),p.z+.521]
  else p.front=[p.x,p.z+p.d/2+.91]
  return {kind,cells,i:cells[0],...p}
 })
}
// The tallest points are not on the floor. Project the height of a vase,
// a flag, a door and a friend's eyes onto the same lens as the player.
// Pick the front-most object when it hides part of a tile behind it.
const decorHeights=[
 [1.602,3.868,3.06],[1.574,4.719,2.636],[3.304,2.877,3.667],[1.656,3.189,4.221],
 [2.113,3.987,2.157],[4.184,3.843,3.528],[4.396,3.45,2.32],[3.787,2.914,1.98],
 [4.119,3.77,3.382],[3.268,3.496,3.378]
]
function residentHit(px,py){
 const r=venue(S.room)
 let front,depth=-1
 for(const m of markers){
  const o=m.o
  let h,w,l=.9,back=0,centre=o.x
  if(o.id==='bedtime'){
   h=3.091;w=1.133;l=.929;back=-.482
  }else if(o.kind==='inside'){
   h=3.674;w=1.085;back=.276
  }else if(o.kind==='host'){
   h=3.03;w=1.012;l=.531
  }else if(r.parent&&o.kind?.startsWith('decor')){
   const i=Number(o.kind.at(-1))
   h=r.index===9&&i===0&&S.foldouts?.[9]?3.968:decorHeights[r.index][i]
   w=o.w*.497;l=o.d*.49;back=-.51
   if(i===0&&[0,1,4].includes(r.index))back=-1.71
   // The baggage lock is visible behind the left of Rowan's thin pole.
   if(r.index===4&&i===1){w=1.42;centre+=.268;back=-.097}
  }else continue
  const [left,bottom]=world.project(centre-w,0,o.z+l)
  const [right,top]=world.project(centre+w,h,o.z+back)
  if(px<left||px>right||py<top||py>bottom||o.z+l<depth)continue
  front=m;depth=o.z+l
 }
 return front
}
function hideoutKeeper(a){
 const p=hideoutProps(a)[3]
 return {name:residentName(a),x:p.x,z:p.z,look:{little:a.index},role:0}
}
function hideoutStops(a){
 const out={host:[residentName(a),()=>roomWishes(a)]}
 a.props.forEach((p,i)=>out['decor'+i]=[(roomChoices(a)[i]===p.wish?'✓ ':'')+who(p),()=>chooseDecor(a,i)])
 return out
}

function findHideout(a){
 if(S.room===a.id)return walkTo('host')
 if(S.room===a.parent)return walkTo('inside')
 travel(a.d,()=>{
  const m=markers.find(m=>m.o.id===a.parent)
  if(m)walk(m.o,()=>{
   enterRoom(a.parent)
   if(S.room===a.parent)walkTo('inside')
  })
 })
}
function friendLink(a){
 const earned=friendship(a),values=roomChoices(a)
 const count=a.props.reduce((n,p,i)=>n+(p.wish===values[i]),0)
 return '<button id="friendLink"><span class="friendHeart">'+(earned?'♥':'♡')+'</span><span><b>'+residentName(a)+' · '+who(a)+'</b><small>'+who(venues[a.parent])+' → '+who(a)+'</small></span><strong>'+(earned?t('Friends','好朋友'):count+'/3')+' ↗</strong></button>'
}
// A resident recognises the work outside the door even if it happened
// many visits ago. Keep their decorating requests and ending intact.
function roomMemory(a){
 if(a.index===9&&bedtime.ending(a))return '<small class="roomMemory">'+t('Look in the nest. She kept her first hat!','快看巢裏，妹妹還戴着第一件頭飾！')+'</small>'
 if(!worldClear(venues[a.parent]))return ''
 const lines=[
  ['When you tucked in the duckling, I could hear it snore.','你替小鴨蓋好被子後，我都聽到牠打鼻鼾呢！'],
  ['Your key worked! I can see the whole icefield from 23.','你給我的鎖匙開到門！從 23 號房望出去，整片雪原都看得見。'],
  ['I tapped along to your drums with the tip of my tail.','你敲鼓的時候，我的尾巴也跟着打拍子。'],
  ['The twins you found are swimming shoulder to shoulder.','你找到的好拍檔正並排暢泳呢。'],
  ['My train rolled all the way across your new track.','火車沿着你接好的路軌，一直開到這裏！'],
  ['I brought two long spoons for your sundae.','我帶了兩支長匙羹來吃你做的新地。'],
  ['I saved the last bite of my lunch for after practice.','你送來的午餐，我留了一口，練習完再吃。'],
  ['Your batteries woke up my tail. Look at it go!','你的電池令我的尾巴動起來了，你看！'],
  ['I drew a silver line between each pair of stars you found.','你找到一對星星，我就在它們中間畫一條銀線。'],
  ['I saw your lanterns from here. My sister kicked inside her shell!','我在巢裏看到你們的燈光，妹妹還在蛋殼裏踢了一腳！']
 ]
 return '<small class="roomMemory">'+t(...lines[a.index])+'</small>'
}
function roomWishes(a,celebrate=false){
 const yes=friendship(a),values=roomChoices(a)
 const title=residentName(a)+' · '+t(a.animal,a.species)
 const msg=yes?bedtime.last(a)||t(a.thanks,a.thanksZh):t(a.hello,a.helloZh)
 const notes=a.props.map((p,i)=>{
  const option=p.options[decorValue(a,i)-1]
  return '<button data-wish="'+i+'">'+decorPrint(a,i)+'<span><b><strong class="friendHeart">'+(p.wish===values[i]?'♥':'♡')+'</strong> '+who(p)+' · '+who(option)+'</b><small>'+t(p.hint,p.hintZh)+'</small></span><span>→</span></button>'
 }).join('')
 const h='<div class="friendTalk"><div id="animalMirror"></div><div><b>'+who(a)+'</b>'+roomMemory(a)+'<p>'+msg+'</p></div></div>'+
  bedtime.link(a)+'<div class="wishList">'+notes+'</div><p class="note">'+(yes?t('Friends forever. Decorate any way you like!','永遠是好朋友！現在可以隨心佈置。'):t('Make three wishes come true to take photos together and unlock a costume.','實現三個心願，就能一起拍照和穿上好朋友裝扮。'))+'</p>'+outings.link(a)+(yes?'<button id="suitPrize">♥ '+suitTitle()+' · P1　›</button>':'')
 panel(title,h+dayPlans.link(a.index)+roleLink(a.d,3),[
  [t('Back to the room','返回房間'),closePanel],
  ...(yes?[[t('Play as P2','讓玩家二扮演'),()=>crew.menu('@'+a.id)],[t('Photo together','一起拍照'),()=>postcardBooth({friend:9+a.index,pose:'wave',angle:.21,ink:a.index%3}),'primary']]:[])
 ],()=>roomWishes(a,celebrate))
 const host=S,player=slot,read=$('readTogether')
 if(read)read.onclick=()=>{
  if(read.isConnected&&host===S&&player===slot&&modal.open&&!preferences.open&&S.room===a.id&&bedtime.available(a))walkTo('bedtime')
 }
 $('dayLink').onclick=()=>dayPlans.book(a.index)
 $('roleSpot').onclick=()=>islandRack(a.d,3)
 if(yes)$('inviteWalk').onclick=()=>outings.book(a)
 if(yes)$('suitPrize').onclick=()=>suitCloset(a.index)
 const el=$('animalMirror')
 castView(el,{little:a.index},0,.16,celebrate?'cheer':'chat')
 el.firstChild.setAttribute('aria-label',title)
 for(const b of $('body').querySelectorAll('[data-wish]'))b.onclick=()=>walkTo('decor'+b.dataset.wish)
}
function chooseDecor(a,i){
 const p=a.props[i],owner=slot
 let hint=false,done=false
 function show(){
  const before=roomChoices(a)
  const h='<div class="friendTalk"><div id="animalMirror"></div><div><b>'+residentName(a)+'</b><p>'+t(p.hint,p.hintZh)+'</p></div></div>'+
   '<div class="pickDecor">'+p.options.map((o,j)=>{
    const right=hint&&p.wish===j+1,placed=decorValue(a,i)===j+1
    return '<button data-finish="'+(j+1)+'" aria-pressed="'+placed+'" class="'+(right?'selected':'')+'" aria-label="'+who(o)+(right?t(' · wish',' · 心願'):'')+'">'+
     decorPrint(a,i,j+1)+'<b>'+who(o)+'</b><span style="--chip:'+o.color+'">'+(right?'♥':placed?'✓':j+1)+'</span></button>'
   }).join('')+'</div><p class="note">'+t('Try any style. You can always change it.','可以隨意試試，以後隨時可以再更改。')+'</p>'
  panel(who(p),h,[[t('All wishes','所有心願'),()=>roomWishes(a)],[t('Hint','提示'),()=>{hint=true;show()}]],show)
  const el=$('animalMirror')
  castView(el,{little:a.index},0,.19,'still')
  el.firstChild.setAttribute('aria-label',residentName(a))
  for(const b of $('body').querySelectorAll('[data-finish]'))b.onclick=()=>{
   if(done||!modal.open||!b.isConnected||preferences.open||slot!==owner||a.id!==S.room||before.some((v,j)=>roomChoices(a)[j]!==v))return
   const n=Number(b.dataset.finish)
   if(!Number.isInteger(n)||n<1||n>3)return
   done=true
   const row=[...before]
   row[i]=n
   const unlock=!before[3]&&satisfied(a,row)
   if(unlock)row[3]=1
   ;(S.nests??=Array.from({length:10},()=>[0,0,0,0]))[a.index]=row
   if(!save())return
   closePanel()
   if(unlock){$('toasts').style.opacity=0;sfx('got');roomWishes(a,true)}
   else if(row[3])toast(t('The room looks lovely!','房間真好看！'))
   else if(n===p.wish){sfx('got');toast('♥ '+residentName(a)+t(' loves it!','好喜歡！'))}
   else toast(residentName(a)+' · '+t(p.hint,p.hintZh))
  }
 }
 show()
}

// These are optional dress-up costumes. The human's clothing selections are
// left intact underneath. Wearing anything in the wardrobe removes the suit.
const suitTitle=()=>t('Friend costumes','好朋友裝扮')
const wornFriend=()=>sideRoom(S.mascot)
function suitCloset(i=wornFriend()?.index??Math.max(0,hideaways.findIndex(friendship)),angle=0,pose='wave'){
 const a=hideaways[i],unlocked=friendship(a),token=slot
 const saved=wornFriend(),w=beyond(a.d)
 const again=()=>suitCloset(i,angle,pose)
 const nav=(key)=>suitCloset((i+10+key)%10,angle,pose)
 const entries=hideaways.map((v,j)=>'<button data-dress="'+j+'" aria-pressed="'+(i===j)+'" '+(i===j?'class="selected"':'')+'><span>'+(saved===v?'✓':friendship(v)?'♥':'♡')+'</span> '+residentName(v)+'</button>').join('')
 const preview='<div class="suitGallery"><div class="friendTurn"><button id="prevSuit" aria-label="'+t('Previous friend','上一位朋友')+'">‹</button><div id="guestMirror" style="--tint:'+w.floor+'"></div><button id="nextSuit" aria-label="'+t('Next friend','下一位朋友')+'">›</button></div>'+
  '<p><strong>'+residentName(a)+' · '+t(a.animal,a.species)+'</strong><br>'+(unlocked?
   t('Carry the courier bag as P1. Your other outfits stay in your wardrobe.','玩家一背上郵差袋，穿上好朋友裝扮。原有服裝會留在衣櫃。'):
   t('Help with three wishes in ','到')+who(a)+t(' to wear this costume.','完成三個心願，就可以穿上這套裝扮。'))+'</p>'+
  '<div class="friendPose">'+(world.is3d?'<button id="spinSuit">↻ '+t('Turn','轉身')+'</button>':'')+
  (S.calm?'':'<button id="moveSuit">'+t('Change pose','換姿勢')+'</button>')+'</div>'+
  '<div class="friendStyles">'+entries+'</div></div>'
 const wear=v=>{
  if(!modal.open||slot!==token||!mirror.isConnected||v&&!friendship(v))return
  town.casual()
  if(v){S.mascot=v.id;delete S.islandWear}
  else delete S.mascot
  if(save()){closePanel();sfx('got');toast(v?residentName(v)+' · '+t('Costume on!','換上裝扮了！'):t('Back to my outfit!','換回原來的服裝！'))}
 }
 panel(suitTitle()+' · '+hideaways.filter(friendship).length+'/10',preview,[
  [t('Wardrobe','衣櫃'),wardrobe],
  ...(saved?[[t('Take off','脫下裝扮'),()=>wear(null)]]:[]),
  [unlocked?saved===a?t('Go play','去玩吧'):t('Wear as P1','玩家一穿上'):t('Visit','去探訪'),unlocked?saved===a?closePanel:()=>wear(a):()=>findHideout(a),'primary']
 ],again)
 const mirror=$('guestMirror')
 const render=()=>{
  mirror.replaceChildren()
  const clothes={...lifeStyle(),little:i,courier:true}
  castView(mirror,clothes,0,angle,pose)
  mirror.firstChild?.setAttribute('aria-label',residentName(a)+' · '+t(a.animal,a.species))
 }
 render()
 $('prevSuit').onclick=()=>nav(-1);$('nextSuit').onclick=()=>nav(1)
 if($('spinSuit'))$('spinSuit').onclick=()=>{angle=(angle+1)%4;render()}
 if($('moveSuit'))$('moveSuit').onclick=()=>{
  const poses=['wave','walk','cheer','still']
  pose=poses[(poses.indexOf(pose)+1)%4];render()
 }
 for(const b of $('body').querySelectorAll('[data-dress]'))b.onclick=()=>suitCloset(+b.dataset.dress,angle,pose)
}
