// Travelling puppet plays. The two promenade plots on each island have
// different scripts. Players choose the opening and the ending in turn.
// A cue contains the acting pose, the button label and the narrator's line.
const playScripts=[
 ['The hollow log','空心木頭','Knock knock! Someone in this log is asking for a bedtime story.','咚咚！木頭裏有位小朋友在等睡前故事。',
  ['wave','Knock back','輕敲兩下','A whisker peeks out of the door.','門邊探出一根鬍鬚。'],
  ['sing','Hum softly','輕聲哼唱','Two tiny ears turn towards us.','兩隻小耳朵轉向我們。'],
  ['dream','Read to the mouse','唸故事給小老鼠','Our reader falls asleep first. The mouse finishes the story!','唸故事的人先睡着了。小老鼠把故事唸完！'],
  ['hug','Make a leaf quilt','縫一張葉子被','The mouse tucks us in too. Just our toes stick out.','小老鼠也替我們蓋被，只露出腳趾。']],
 ['The red umbrella','紅雨傘','It’s raining under the mushroom. How did the drops get in?','蘑菇下面在下雨，水珠從哪裏來？',
  ['wow','Look up','抬頭看看','A snail is washing the white spots!','蝸牛正在清洗小白點！'],
  ['dance','Splash in a puddle','踏水氹','A snail slides down with a soapy sponge.','蝸牛抱着滿是泡沫的海綿滑下來。'],
  ['wave','Wipe the cap','擦亮菇帽','It shines so brightly that a ladybird sees her freckles.','菇帽亮晶晶，瓢蟲看見了自己的斑點。'],
  ['thank','Offer a towel','遞上毛巾','The snail hangs it on a twig. Now we have a little flag.','蝸牛把毛巾掛在樹枝上，我們多了一面小旗。']],
 ['The snow post','雪人郵差','A letter in the snowman’s hat is addressed to the North Wind.','雪人的帽子裏有一封寄給北風的信。',
  ['wave','Fan the envelope','搧動信封','It flutters past the hotel clock.','信封飄過酒店大鐘。'],
  ['cheer','Throw it high','往上拋','The letter loops around a bell.','信封繞着鈴鐺轉了一圈。'],
  ['wow','Watch the sky','仰望天空','The wind signs for it with a ribbon of green light.','北風用一道綠色光帶簽收了。'],
  ['thank','Catch the reply','接住回信','A perfect six-pointed snowflake lands in our mitten.','一片六角雪花落在手套上。']],
 ['Two left feet','同一隻腳','The little penguin keeps following the big one in a circle.','小企鵝一直跟着大企鵝轉圈圈。',
  ['dance','Teach a side step','教牠橫着走','They shuffle sideways, shoulder to shoulder.','牠們肩並肩，打橫走。'],
  ['hug','Link flippers','牽起小翅膀','Our feet make a star in the snow.','大家的腳印在雪裏畫了一顆星。'],
  ['cheer','Slide together','一起滑行','We arrive at sled school a whole lesson early!','我們滑到雪橇學校，早了整整一節課！'],
  ['sing','Count the steps','數着拍子','On the fourth beat, both penguins take a bow.','數到第四拍，兩隻企鵝一起鞠躬。']],
 ['A bun with ears','兔仔包','We have one basket of buns left for the stage crew. One bun is twitching.','最後一籠包留給戲班。有一個包在動呢。',
  ['wow','Lift the lid','揭開籠蓋','A bunny yawns between two buns.','小兔在兩個包中間打呵欠。'],
  ['wave','Wiggle a carrot','搖搖紅蘿蔔','A pair of pink ears pops out.','一對粉紅耳朵彈出來。'],
  ['hug','Carry the bunny','抱起小兔','The bunny gets the best seat in the theatre, on my knee.','小兔坐上戲院最好的位子，就在我膝上。'],
  ['dance','Teach a lion hop','教牠舞獅','The crowd calls for the smallest lion in town to come back!','觀眾請全城最小的醒獅再上台！']],
 ['The quiet bell','安靜的鐘','My paws are shaking. Can you help me ring the opening bell?','我的爪子在抖。可以陪我敲開場鐘嗎？',
  ['hug','Hold my paw','握住我的爪子','We breathe in together.','我們一起吸一口氣。'],
  ['dance','Stamp twice','踏兩下腳','Even my whiskers keep the beat.','連我的鬍鬚也在打拍子。'],
  ['cheer','Ring it loud','大力敲鐘','Every lantern on the quay sways as the show begins!','碼頭燈籠一齊搖擺，好戲開場了！'],
  ['sing','Try one soft note','輕敲一聲','One little chime, and a hundred faces turn towards the stage.','叮的一聲，百張笑臉都轉向舞台。']],
 ['The shell phone','海螺電話','The big shell is ringing. A baby turtle is calling from out at sea.','大海螺響起來了。小海龜從海上來電！',
  ['wave','Say hello','打個招呼','I hear one flipper splashing.','我聽見一隻小鰭拍水。'],
  ['sing','Copy the waves','學海浪說話','A bubbly voice answers us.','水泡似的聲音回應我們。'],
  ['wow','Ask about the reef','問問珊瑚礁','The turtle saw a pink coral shaped like my ears!','牠看見像我耳朵的粉紅珊瑚！'],
  ['dream','Say goodnight','道聲晚安','The turtle leaves the shell on. We drift off to the sound of the sea.','小海龜沒有掛線，我們聽着海浪睡着了。']],
 ['Pearl detectives','珍珠小偵探','Three shells on the bench. One shiny pearl has rolled away.','長椅上有三個貝殼，一顆珍珠滾走了。',
  ['wow','Peek under the bench','看看椅子下面','A line of little holes leads to a crab.','一排小洞通到螃蟹身旁。'],
  ['dance','Walk like a crab','學螃蟹走路','A crab joins in, balancing something round.','螃蟹也來跳舞，頂着圓圓的東西。'],
  ['thank','Trade a button','用鈕扣交換','We find the pearl. The crab pulls on a very smart coat.','珍珠找到了，螃蟹穿上了神氣的外套。'],
  ['hug','Invite the crab','邀請螃蟹','We polish the pearl together until three smiles appear.','我們一起擦亮珍珠，裏面映出三個笑容。']],
 ['A tiny train','松果小火車','These logs are a train for acorns. Where shall we take them?','這堆木頭是橡果的小火車。我們開去哪裏？',
  ['sing','Whistle for the hill','吹哨去山上','The little train climbs through red leaves.','小火車穿過紅葉往上爬。'],
  ['wave','Flag the river route','揮旗往河邊','We cross a bridge just one twig wide.','我們駛過一條只有樹枝那麼窄的橋。'],
  ['thank','Punch the tickets','在車票上打孔','Each passenger leaves us a tiny acorn cap for a tip.','每位乘客留下小小橡果帽作謝禮。'],
  ['dream','Open the sleeper car','開放臥鋪車廂','All the acorns snore in their little wooden beds.','橡果們躺在小木床上打鼻鼾。']],
 ['The tent flap','帳篷門簾','The last train has gone. Something is rustling inside our tent.','尾班車開走了。帳篷裏沙沙作響。',
  ['wow','Shine a torch','打開電筒','A shadow with two long ears stretches across the canvas.','長耳朵的影子投在帆布上。'],
  ['wave','Ask who’s there','問問是誰','A little voice asks when the next train leaves.','小小的聲音問下一班車甚麼時候開。'],
  ['hug','Share a sleeping bag','分享睡袋','We make room for a rabbit and a suitcase full of carrots.','我們讓出位置，兔子帶着一箱紅蘿蔔住進來。'],
  ['thank','Print a ticket','印一張車票','One rabbit, one window seat, first train in the morning.','一隻兔子，一個窗邊座位，明早第一班車。']],

 ['A runaway cherry','逃跑的車厘子','My cupcake is missing a cherry. See the trail of pink dots?','杯子蛋糕上的車厘子不見了。看到一點點粉紅色嗎？',
  ['dance','Hop along the trail','跟着小點跳','The trail ends at my milk cart.','小點一路通到我的牛奶車。'],
  ['wow','Check the wheels','看看車輪','There’s a little red face behind a spoke.','車輪後面有張紅紅的小臉。'],
  ['wave','Call it home','叫它回家','The cherry rolls back up the frosting and sits on top.','車厘子沿着糖霜滾回蛋糕頂。'],
  ['thank','Bring a spoon','拿一把小匙','One spoon makes a fine slide into a sundae.','小匙變成滑梯，車厘子溜進新地裏。']],
 ['A cake for the sky','送給天空的蛋糕','A small cloud thinks our big cupcake is a mountain.','一朵小雲以為大蛋糕是一座山。',
  ['wave','Draw a path','畫條小路','I trace a spiral in the cream.','我在忌廉上畫了一條螺旋小路。'],
  ['cheer','Give it a lift','把雲托起','The cloud bounces to the top.','小雲彈到蛋糕頂。'],
  ['dream','Make a cloud bed','鋪一張雲床','A soft little snore sends sprinkles floating down.','輕輕一聲鼻鼾，糖針紛紛飄下。'],
  ['sing','Wish it a happy birthday','送上生日祝福','It blows out the candle with a puff of rainbow rain.','小雲吹熄蠟燭，下了一陣彩虹雨。']],
 ['The panda statue','熊貓石像','I’ve been trying to stand as still as this panda. I almost did it!','我在學這隻熊貓站定不動。就差一點！',
  ['dream','Close our eyes','閉上眼睛','I can hear the bamboo leaves rubbing together.','我聽到竹葉互相摩擦。'],
  ['hug','Balance back to back','背靠背站穩','Our tails make a little cushion.','尾巴變成了小坐墊。'],
  ['wow','Open one eye','張開一隻眼','The statue blinked first. I’m sure of it.','石像先眨眼的，我肯定！'],
  ['dance','Try a somersault','試試翻筋斗','We land on our paws. The statue looks impressed.','我們四腳落地，石像好像很佩服。']],
 ['Lily pad ferry','荷葉小渡輪','A frog is waiting at the first lily pad with a suitcase.','青蛙拿着行李箱，在第一片荷葉上等候。',
  ['wave','Wave the ferry in','揮手召船','A leaf glides to the jetty.','一片葉子滑到碼頭。'],
  ['thank','Fold a paper boat','摺紙船','Our little boat takes a single passenger.','小船只載一位乘客。'],
  ['sing','Whistle for the bridge','吹哨過橋','The frog answers with three happy croaks.','青蛙開心地呱呱叫了三聲。'],
  ['cheer','Sail to the lotus','航向荷花','The suitcase opens. A hundred baby frogs hop out!','行李箱一打開，一百隻小青蛙跳出來！']],
 ['A button for a tail','尾巴開關','The giant controller has a mystery button. It matches the tip of my tail.','大手掣有個神秘按鈕，和我的尾巴尖一模一樣。',
  ['wow','Tap it once','按一下','My ears light up in blue.','我的耳朵亮起藍光。'],
  ['cheer','Press it twice','按兩下','My paws flash pink and green.','我的爪子閃着粉紅和綠光。'],
  ['dance','Try the robot dance','跳機械舞','The street lights copy every move.','路燈跟着我們每個動作閃亮。'],
  ['dream','Switch to night mode','轉到夜間模式','I leave one tiny light on for the last boat home.','我留一盞小燈，照亮最後一艘回家的船。']],
 ['A shy imp','害羞的小魔怪','The little imp wants to join my band but won’t come out from behind the amp.','小魔怪想加入樂隊，卻躲在音箱後面。',
  ['wave','Wave a spare drumstick','揮揮多出來的鼓棍','One little claw reaches out.','一隻小爪子伸出來了。'],
  ['sing','Try a quiet duet','輕聲合唱','A tickly voice joins in.','有個細細的聲音也唱起來。'],
  ['thank','Introduce the band','介紹樂隊','Our new drummer signs a very wobbly autograph.','新鼓手留下歪歪扭扭的簽名。'],
  ['cheer','Call for an encore','再來一首','The tiny drummer plays a solo on my metal tummy.','小鼓手在我的金屬肚皮上來一段獨奏。']],
 ['Cloud airmail','雲上航空信','My star map has a smudge. I’ll send the airship to look.','我的星圖有一個污點，派飛船去看看吧。',
  ['wave','Point to the moon','指向月亮','We pass a rabbit hanging up the washing.','我們經過一隻在晾衣服的兔子。'],
  ['wow','Look through the lens','拿起望遠鏡','The smudge grows two long ears.','污點長出兩隻長耳朵。'],
  ['thank','Deliver a peg','送上衣夾','The rabbit pins a silver sock back on the moon.','兔子把銀色襪子夾回月亮上。'],
  ['hug','Collect the washing','幫忙收衣服','We bring home a blanket with a real star in each corner.','我們帶回一張被子，四角各有一顆真正的星。']],
 ['The fallen star','掉下來的星星','One star has fallen into a pile of clouds. It says it likes it here.','一顆星掉進雲堆裏。它說自己喜歡這裏。',
  ['dream','Fluff the cloud','拍鬆小雲','A pocket of mist makes a perfect pillow.','一小團霧就是最好的枕頭。'],
  ['dance','Spin the cloud','轉動小雲','A fluffy staircase curls around the star.','鬆軟的樓梯圍着小星星打轉。'],
  ['sing','Make a lullaby','唱首搖籃曲','The star dims to a cosy bedside glow.','星光慢慢變成溫暖的床頭燈。'],
  ['wave','Invite the moon','邀請月亮','The moon stays for tea and draws a new star map with us.','月亮留下來喝茶，和我們一起畫新星圖。']],
 ['A spark in the dark','黑夜裏的火花','This little lookout has lost the spark in its lantern. Mine is too big.','小哨兵的燈籠熄了。我的火苗又太大。',
  ['hug','Cup the spark','用手捧着火花','We hide the spark from the wind.','我們替火花擋風。'],
  ['thank','Lend a paper shade','借出紙燈罩','The light turns the colour of apricots.','燈光變成了杏子的顏色。'],
  ['wave','Signal the patrol','向巡邏隊打訊號','A line of lights answers all the way to the keep.','一列燈光回應我們，一直亮到城堡。'],
  ['dream','Keep watch','守着夜燈','The lookout dozes off under one warm dragon wing.','小哨兵在暖暖的龍翼下睡着了。']],
 ['The last little demon','最後的小魔怪','Everyone has gone home from patrol. One little demon is standing by the blue crystals.','巡邏隊都回家了。一隻小魔怪還站在藍晶石旁。',
  ['wave','Ask the way','問問路','It points towards the library with a shaky claw.','牠伸出抖動的小爪子，指向圖書館。'],
  ['wow','Look at its book','看看牠的書','The library card is tucked in upside down.','借書證插反了。'],
  ['hug','Walk there together','陪牠去還書','We get there just in time for story hour.','我們剛好趕上故事時間。'],
  ['thank','Be its reading buddy','做牠的伴讀朋友','It reads the first page. I turn the next one with my tail.','牠讀第一頁，我用尾巴替牠翻頁。']]
].map(([en,zh,opening,zhOpening,...cues],n)=>({
 en,zh,opening,zhOpening,cues,n,d:6+Math.floor(n/2),side:n%2,id:'play-'+n
}))


// Both people can direct the same play with touch, keys or two controllers.
// A second player takes the final line. Solo players direct their island host.
// A save keeps just the most recent script choices, never a bitmap or portrait.
const streetStage=(()=>{
 const pair=d=>playScripts.slice((d-6)*2,(d-5)*2)
 const end=p=>S.stageEnds?.[p.n]||0
 const count=d=>pair(d).filter(end).length
 const name=()=>t('Seaside plays','海邊小劇場')
 const place=p=>{
  const [x,z]=tourTrees(beyond(p.d))[8+p.side]
  // Stand on the apron beside the work. Standing due north made the
  // sight-line cutout hide the entire actor during a repeat visit.
  return {x,z,front:[x+(p.side?2.384:-2.384),z+.493],id:p.id,local:true,stage:true}
 }
 function wheel(done,n=34){
  return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 48 48" aria-hidden="true" stroke="#5b3542" stroke-width="2" stroke-linejoin="round">'+
   '<path fill="#eeab4f" d="M21 16h5v30h-5z"/>'+['#fa6b59','#59badb','#fbc74d','#83cb73'].map((c,i)=>'<g transform="rotate('+i*90+' 23 21)"><path fill="'+c+'" d="M23 21L4 7L24 4Q33 12 23 21Z"/><path fill="#fffae9" d="M23 21L15 13L24 4Q33 12 23 21Z"/></g>').join('')+
   '<circle cx="23" cy="21" r="'+(done?10:5)+'" fill="'+(done?'#188053':'#fff49b')+'"/>'+(done?'<path d="m18 21 4 4 6-8" fill="none" stroke="#fff" stroke-width="3"/>':'')+'</svg>'
 }
 function pins(pin,w){
  for(const p of pair(w.d))pin(place(p),wheel(end(p),33),name()+' · '+who(p),'lookPin stagePin',2.84,()=>start(p))
 }
 function visit(p,repeat=false){
  travel(p.d,()=>walk(place(p),()=>start(p,repeat)))
 }
 function shows(d){
  const a=hideaways[d-6]
  const cast=t('Pick the first line. A second player can choose the ending. On your own, direct both parts.','先選第一步，再請玩家二選結局。單人遊玩時可以同時分飾兩角。')
  const h='<section class="streetShows"><label>'+name()+' <select id="streetWorld">'+farLands.map(w=>'<option value="'+w.d+'"'+(w.d===d?' selected':'')+'>'+who(w)+' · '+count(w.d)+'/2</option>').join('')+'</select></label>'+
   '<div class="streetIntro"><div id="localNarrator"></div><p><b>'+residentName(a)+'</b><br>'+cast+'</p></div>'+
   pair(d).map(p=>'<div><button data-stage="'+p.n+'">'+wheel(end(p),43)+'<span><b>'+who(p)+'</b><small>'+(p.side?t('Right of the pier','碼頭右方'):t('Left of the pier','碼頭左方'))+' · '+(end(p)?t('Play again','再演一次'):t('Walk there','走過去'))+'</small></span></button>'+
   (end(p)?'<button data-recall="'+p.n+'">'+t('Last ending','上次的結局')+'</button>':'')+'</div>').join('')+
   '<p>'+t('Finish a play to put a pinwheel by the shore. Each place remembers its latest ending.','演完一齣戲，就會有小風車插在岸邊。每個地方都會記住最近一次的結局。')+'</p></section>'
  panel(name()+' · '+playScripts.filter(end).length+'/20',h,[
   [t('Map','地圖'),()=>worldChart(d)],[t('Play together','結伴同遊'),crew.menu],[t('Explore','自由探索'),closePanel,'primary']
  ],()=>shows(d))
  castView($('localNarrator'),{little:a.index},0,.08,'wave')
  $('localNarrator').firstChild.setAttribute('aria-hidden','true')
  $('streetWorld').onchange=e=>{shows(+e.target.value);$('streetWorld').focus()}
  for(const b of $('body').querySelectorAll('[data-stage]'))b.onclick=()=>visit(playScripts[b.dataset.stage])
  for(const b of $('body').querySelectorAll('[data-recall]'))b.onclick=()=>visit(playScripts[b.dataset.recall],true)
 }
 function start(p,repeat=false){
  if(S.d!==p.d||S.room||patrol.active()||travelTimer)return
  const owner=S,source=slot,duo=crew.on,location=place(p),a=hideaways[p.d-6],w=beyond(p.d)
  const background=document.createElement('canvas')
  background.width=1280;background.height=574
  world.backdrop(background,location)
  const past=end(p)
  const choices=repeat&&past?[Math.floor((past-1)/2),2+(past-1)%2]:[]
  const prompt=o=>t(o[3],o[4]),action=o=>t(o[1],o[2])
  const opening=()=>t(p.opening,p.zhOpening)
  const again=()=>render()
  function render(){
   const part=choices.length,final=part===2,host=residentName(a),byGuest=part===1&&duo
   const left=part&&p.cues[choices[0]],right=final&&p.cues[choices[1]]
   const line=part?prompt(right||left):opening()
   const key=byGuest?['←','→']:['A','D']
   const turn=part?(duo?'P2':host):'P1'
   const badge=turn+' · '+(!part?t('Start the play','故事開始'):t('Pick an ending','選擇結局'))
   const storyName=who(p)
   const h='<section id="streetPlay" data-voice-turn="'+(byGuest?1:0)+'" style="--ink:'+w.deep+';--sky:'+w.floor+'">'+
    '<div class="streetBackdrop"><canvas width="1280" height="574" id="streetView" role="img"></canvas>'+
    '<div class="stageActors" hidden><span id="stageLead"></span><span id="stageReply"></span></div>'+
    (left?'<div class="stageFirst">'+greetings.sticker(left[0])+'</div>':'')+(right?'<div class="stageLast">'+greetings.sticker(right[0])+'</div>':'')+'</div>'+
    '<div class="stageVoice"><div id="stageWriter" aria-hidden="true"></div><div aria-live="polite"><b>'+host+'</b><p>'+
     (final?prompt(left)+' ':'')+line+'</p></div></div>'+
    (final?'<div class="stageFinish">'+wheel(true,32)+'<b>'+t('Our pinwheel','我們的小風車')+' · '+count(p.d)+'/2</b></div>':
     '<h3>'+badge+'</h3><div class="stageButtons">'+p.cues.slice(part*2,part*2+2).map((o,i)=>
      '<button data-acting="'+i+'">'+greetings.sticker(o[0],46)+'<span>'+action(o)+'</span><kbd>'+key[i]+'</kbd></button>').join('')+'</div>')+
    '<div class="note" id="showPrint" role="status"></div></section>'
   const souvenir=deliveryCount(w)>(p.side?2:0)&&!part
   const controls=final?[
    [t('Play again','再演一次'),()=>start(p)],[name(),()=>shows(w.d)],
    [t('Save PNG','儲存圖片'),download,'primary']
   ]:[[name(),()=>shows(w.d)],...(souvenir?[[t('Thank-you card','心意卡'),()=>openLetter(w.rooms[p.side?2:0],again)]]:[]),...(part?[[t('Start again','重新開始'),()=>start(p)]]:[]),[t('Leave','離開'),closePanel]]
   panel(storyName,h,controls,again)
   const pane=$('streetPlay'),cv=$('streetView'),c=cv.getContext('2d')
   const live=()=>modal.open&&pane.isConnected&&owner===S&&source===slot&&S.d===p.d&&!S.room&&crew.on===duo
   cv.setAttribute('aria-label',[storyName,'P1',left?action(left):'',duo?'P2':host,right?action(right):''].filter(Boolean).join(' · '))
   castView($('stageWriter'),{little:a.index},0,.02,'still')
   castView($('stageLead'),lifeStyle(),0,.144,left?left[0]:'still')
   castView($('stageReply'),duo?crew.look():{little:a.index},0,-.144,right?right[0]:'still')
   const actors=[$('stageLead').firstChild,$('stageReply').firstChild]
   function paint(){
    c.drawImage(background,0,0)
    for(const [i,tile] of actors.entries()){
     const x=i?1043:237,pixel=tile.width<90,b=pixel?548:503,h=b*tile.height/tile.width
     c.fillStyle='#583e4138';c.beginPath();c.ellipse(x,532,163,24,0,0,2*Math.PI);c.fill()
     c.save();c.imageSmoothingEnabled=!pixel;c.shadowBlur=13;c.shadowOffsetY=4;c.shadowColor='#4b235866'
     c.drawImage(tile,x-b/2,539-h*(pixel?.889:.928),b,h)
     c.restore()
    }
   }
   paint()
   let last=0
   function animate(now){
    if(!live())return
    if(now-last>=40){paint();last=now}
    requestAnimationFrame(animate)
   }
   if(!S.calm&&part)requestAnimationFrame(animate)
   function download(){
    if(!live()||!final)return
    paint()
    printPlay(cv,p,[action(left),action(right)],[prompt(left),prompt(right)],host)
   }
   function choose(i){
    if(final||!live()||preferences.open||protectedSlot||choices.length!==part)return
    choices.push(part*2+i)
    if(part){
     const result=1+choices[0]*2+i
     if(end(p)!==result){
      ;(S.stageEnds??=Array(playScripts.length).fill(0))[p.n]=result
      if(!save())return
      refresh()
     }
     sfx('got')
    }else sfx('open')
    render()
   }
   if(!final){
    const buttons=[...pane.querySelectorAll('[data-acting]')]
    buttons.forEach((b,i)=>b.onclick=()=>choose(i))
    pane.key=k=>{
     const i=(byGuest?['arrowleft','arrowright']:['a','d']).indexOf(k)
     if(i<0)return false
     choose(i);return true
    }
    pane.pad=(n,press)=>{
     if(n!==Number(byGuest))return false
     if(press(14)||press(18))choose(0)
     else if(press(15)||press(19))choose(1)
     else return false
     return true
    }
    buttons[0].focus({preventScroll:true})
   }
  }
  render()
 }
 return {pins,shows,end,count,start,pair,place,visit,name,wheel}
})()


function printPlay(scene,p,actions,script,narrator){
 const w=beyond(p.d),canvas=document.createElement('canvas')
 canvas.width=1360;canvas.height=984
 const c=canvas.getContext('2d')
 const text=(v,x,y,size,col,max,align='left')=>{
  c.fillStyle=col;c.textAlign=align;c.font='900 '+size+'px ui-rounded,"Avenir Next",system-ui,sans-serif'
  c.fillText(v,x,y,max)
 }
 c.fillStyle='#fff5dc';c.fillRect(0,0,1360,984)
 c.fillStyle=w.deep;c.fillRect(0,0,1360,125)
 for(let i=0;i<28;i++){
  c.fillStyle=i%2?w.roof:w.bright
  c.fillRect(8+48*i,4,42,10);c.fillRect(8+48*i,971,42,10)
 }
 c.fillStyle='#17334a';c.fillRect(40,24,1280,86)
 text(who(p),64,84,46,'#fff7dd',745)
 text(who(w)+'  /  '+String(p.n+1).padStart(2,'0'),1294,82,34,'#ffd562',446,'right')
 c.drawImage(scene,40,125)
 c.fillStyle='#213751';c.fillRect(40,699,1280,69)
 for(const i of [0,1])text((i?'02':'01')+'   '+actions[i],i?1000:360,745,32,'#fff7dd',588,'center')
 for(const i of [0,1]){
  c.fillStyle=i?'#287c99':'#d45149'
  c.beginPath();c.arc(66,817+i*57,13,0,2*Math.PI);c.fill()
  text(script[i],101,828+i*57,34,'#26364b',1210)
 }
 text(t('KITEPOST BAY   /   Seaside plays','風箏灣   /   海邊小劇場'),44,946,25,'#755042',655)
 text(t('Told by ','旁白　')+narrator,1316,946,28,'#755042',565,'right')
 const a=document.createElement('a')
 a.href=canvas.toDataURL('image/png')
 a.download='Kitepost-'+p.id+'.png'
 a.click()
 const img=document.createElement('img')
 img.src=a.href;img.alt=who(p)+' · '+script.join(' ')
 $('showPrint').replaceChildren(t('Keep the PNG or press and hold the picture.','保留 PNG 圖片，或長按圖片儲存。'),img)
 $('showPrint').scrollIntoView({block:'nearest'})
}

