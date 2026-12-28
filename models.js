// Thirty painted miniatures for the shop windows, the cottage and the
// turntable. Local Y=0 is the shelf. Each model fits a 3.4-wide brass foot.
const modelNames={
 workshop:['Brook bridge','溪畔木橋','A little trout can swim under your bridge now.','小鱒魚終於可以從你的木橋下面游過了。'],
 hospital:['Acorn ambulance','橡果救護車','The forest crew packed a soft blanket and a first-aid bag.','森林救護隊帶上軟綿綿的毛毯和急救袋了。'],
 gallery:['A fox in gouache','水粉小狐','A paintbrush and a dab of orange brought out two pointy ears.','畫筆輕點橙色，兩隻尖耳朵就冒出來了。'],
 sled:['Little downhill racer','雪地小車手','Follow the two red runners back to the snow hotel.','沿着兩條紅色滑板的痕跡，就能回到冰雪酒店。'],
 hotel:['Snowflake key','雪花鎖匙','The big brass key has a tiny room tag tied to it.','黃銅大鎖匙上繫着小小的房間牌。'],
 bell:['Icicle chimes','冰柱風鈴','The two bells are sisters. The little one rings higher.','一對鈴鐺是兩姊妹，小的那個聲音較高。'],
 tea:['Three in a steamer','一籠三寶','Two buns fell asleep. Their little friend is keeping watch.','兩個包睡着了。小夥伴正守着牠們。'],
 press:['Evening edition','晚報出爐','The first paper off the roller tells everyone about the parade.','印出來的第一份晚報，把巡遊消息帶給大家。'],
 stage:['Lion dance cub','醒獅小將','One last beat brings the little lion out for a bow.','最後一聲鼓響，小醒獅就出來鞠躬了。'],
 aquarium:['Bubble jelly','泡泡水母','Count the little bubbles floating up to the surface.','數數有多少小泡泡浮到水面。'],
 dive:['Reef ranger','珊瑚小衛士','A hatchling found the path through the coral.','小海龜沿着小徑穿過了珊瑚。'],
 shell:['Pearl cradle','珍珠搖籃','Inside the shell, a pearl shines like a little moon.','貝殼裏的珍珠，亮得像個小月亮。'],
 lost:['The red case','紅色行李箱','A lucky tag helped this bag find its owner.','多虧這塊小名牌，行李終於找到主人了。'],
 train:['Maple Express','紅楓快車','A curl of steam marks the first trip up the new track.','白煙捲起，第一班小火車沿新路軌上山了。'],
 camp:['Campfire lodge','營火帳篷','The little tent is up. The fireflies are coming to visit.','小帳篷搭好了，螢火蟲也來探訪。'],
 oven:['Biscuit bear','曲奇小熊','A cinnamon bear guards the last chocolate chip.','肉桂小熊守着最後一粒朱古力。'],
 cafe:['Sunset sundae','晚霞新地','Three scoops, one striped wafer and a cherry on top.','三球雪糕、一塊條紋威化餅，頂上還有一顆車厘子。'],
 candy:['Sweet scales','糖果小秤','The pink and blue sweets are perfectly balanced.','粉紅糖和藍糖兩邊一樣重。'],
 dojo:['Bamboo swallow','竹燕風箏','The paper swallow is practising its first turn.','紙燕子在練習第一次轉彎。'],
 nursery:['Lunchtime cub','午飯小熊貓','A crunchy bamboo shoot for a hungry little cub.','一根脆嫩的竹筍，送給肚子餓的小熊貓。'],
 water:['Garden wheel','花園水車','Eight paddles lift water to the terraces.','八塊小槳把水送到梯田。'],
 robot:['Battery buddy','電池小友','Both eyes are lit. Time for a walk by the harbour.','兩隻眼睛都亮了，到海旁走走吧。'],
 arena:['Shield keeper','盾牌守衛','A star and a shield shine on the same little tower.','星星和盾牌在同一座小塔上發光。'],
 signal:['Twin transmitters','雙子發射器','Two little dishes pass your messages across the bay.','兩碟小天線把你們的訊息送到對岸。'],
 loom:['Moon stitch','月亮針線','A crescent is sewn into the cloth between the rollers.','兩根捲軸之間的布，繡上了彎彎月亮。'],
 palace:['Cloud bunny','雲朵兔','The moon rabbit has a soft new cloud for a pillow.','月兔有了軟綿綿的新雲枕頭。'],
 air:['Sky mail','天空郵袋','Your letters are aboard. Next stop, the clouds.','信件上船了。下一站是雲端。'],
 forge:['Little furnace','小火爐龍','A sleepy dragon keeps the forge warm with its breath.','小龍邊打瞌睡，邊用暖呼呼的鼻息為鍛爐保溫。'],
 keep:['Peace light','平安燈','The beacon is safe. Even a little imp came to sit by the light.','烽火堡平安了。連小魔怪也過來坐在燈旁。'],
 library:['Flying spellbook','飛天咒語書','When two readers finish a spell, the little book grows wings.','兩個人一起唸完咒語，小書便長出翅膀。']
}
function miniature(k,r){
 const {box,orb,cir,wire,at,part}=k
 const w=beyond(r.d),id=r.id
 const shell='#fff2c7',snow='#fffdf4',amber='#ffae27',navy='#2a2c4d',sun='#ffdb50',red='#f33e50',lilac='#896ce2',pink='#ff749b',
   rose='#ffa8a4',blue='#3974bb',ice='#8be5fb',pool='#10adc4',fir='#1a8a6d',leaf='#93d742',tan='#d69349',cedar='#804332',orange='#f87225',iron='#587189'
 const sides=[-1,1],half=Math.PI/2
 const cone=(c,...args)=>part('p',c,...args)
 const gem=(c,...args)=>part('o',c,...args)
 const disk=(c,x,y,z,d,h=d,t=.13)=>cir(c,x,y,z,d,t,h,half)
 const bead=(c,x,y,z,d)=>orb(c,x,y,z,d,d,d)
 function face(x,y,z,s=1,closed=false,color=navy){
  for(let i of sides){
   const u=x+.29*i*s
   if(closed){
    for(let f of sides)wire(u,y+.05*s,z,u+.114*s*f,y-.043*s,z,.046*s,color)
   }else{
    orb(color,u,y,z,.154*s,.221*s,.104*s)
    bead(snow,u-.024*s,y+.038*s,z+.048*s,.056*s)
   }
   orb(rose,x+.429*i*s,y-.14*s,z-.041*s,.156*s,.081*s,.066*s)
   wire(x,y-.16*s,z+.051*s,x+.087*s*i,y-.115*s,z+.051*s,.027*s,color)
  }
 }
 function gemStar(x,y,z,s,c=sun){
  for(let j=0;j<5;j++)
   at(x,y,z,()=>cone(c,0,s*.394,0,.671*s,s*1.15,.41*s),0,0,j*Math.PI*.4)
  bead(c,x,y,z,.956*s)
 }
 function button(x,y,z,c,d){
  disk(navy,x,y,z,d,d,.2);disk(c,x,y,z+.105,d*.81);bead(snow,x-.118*d,y+.154*d,z+.177,.129*d)
 }
 function tree(x,y,z,s){
  at(x,y,z,()=>{
   cir(cedar,0,.54,0,.215,1.08,.213)
   for(let j=0;j<3;j++)cone([fir,'#46b666',leaf][j],0,.82+.366*j,0,1.26-.207*j,1.04,1.26-.207*j)
  },0,0,0,s)
 }
 function wheel(x,y,z,s=1){
  disk(navy,x,y,z,.711*s,.711*s,.29*s)
  disk(amber,x,y,z+.149*s,.431*s,.431*s,.129*s)
  disk(red,x,y,z+.223*s,.213*s)
 }
 function letter(x,y,z,s){
  at(x,y,z,()=>{
   box(cedar,0,0,0,1.69,1.073,.19)
   box(snow,0,0,.09,1.57,.948,.13)
   for(let sign of sides)wire(0,-.118,.18,sign*.779,.461,.18,.062,red)
   disk(red,0,-.11,.184,.277)
  },0,0,-.07,s)
 }
 function vapor(x,y,z,c){
  for(let j=0;j<3;j++)bead(c,x+.196*j,y+.299*j,z,.278+.113*j)
 }
 const water=['workshop','aquarium','shell','dive','water'].includes(id)
 cir(cedar,0,.118,0,3.21,.221,2.868)
 cir(amber,0,.242,0,3.393,.13,3.064)
 cir(w.deep,0,.403,0,3.221,.234,2.862)
 cir(water?pool:w.floor,0,.546,0,3.126,.092,2.794)
 for(let i=-3;i<=3;i++)bead(sun,1.582*Math.sin(i*.382),.391,1.423*Math.cos(i*.382),.087)
 const base=.59
 if(id==='workshop'){
  tree(-.96,base,-.296,1.114);tree(.83,base,-.634,.772)
  for(let j=-4;j<=4;j++){
   const x=j*.285,y=1.249-.027*j*j
   box(j%2?tan:'#f3b05b',x,y,.518,.312,.188,.948,0,0,-.155*j)
   if(!(j%2))for(let u of [.1,.913]){
    cir(cedar,x,y+.258,u,.107,.82,.116);bead(sun,x,y+.692,u,.148)
    if(j<4)wire(x,y+.591,u,x+.57,1.84-.027*(j+2)**2,u,.087,red)
   }
  }
  orb(orange,.12,.694,1.074,.565,.252,.208);gem(red,-.204,.698,1.067,.237,.289,.155)
  bead(navy,.27,.745,1.15,.062)
 }else if(id==='hospital'||id==='train'){
  const train=id==='train',paint=train?red:snow
  for(let sy of sides)for(let x of [-.86,.858])at(x,.967,.58*sy,()=>wheel(0,0,0,train?1.18:1),0,sy<0?Math.PI:0)
  box(navy,0,1.175,0,2.578,.281,1.21)
  box(paint,.529,1.836,0,1.428,1.299,1.191)
  for(let z of [-.633,.633]){
   box(red,.541,1.366,z,1.442,.138,.087)
   if(train){
    box(amber,.525,2.028,z,.913,.714,.099)
    box(blue,.524,2.028,z*1.09,.792,.584,.098)
   }else for(let a of [0,half])box(red,.526,1.922,z,.698,.227,.085,0,0,a)
  }
  box(train?navy:red,.52,2.528,0,1.596,.171,1.414)
  if(train){
   cir(fir,-.592,1.692,0,.979,1.213,.978,0,0,half)
   for(let x of [-1.199,-.81,-.208])cir(amber,x,1.692,0,1.008,.084,1.007,0,0,half)
   cir(navy,-.791,2.431,0,.318,.726,.293)
   cir(amber,-.79,2.731,0,.485,.169,.487)
   vapor(-.8,2.933,0,snow)
   wire(-.86,.97,.884,.859,.97,.884,.097,shell)
  }else{
   box(snow,-.715,1.518,0,1.124,.741,1.165)
   box(pool,-.65,2.014,0,.92,.501,1.063)
   box(snow,-.674,2.306,0,1.043,.112,1.136)
   orb(red,-.677,2.512,0,.341,.383,.383)
   for(let s of sides)bead(amber,-1.28,1.599,s*.355,.221)
  }
 }else if(id==='gallery'||id==='loom'){
  const cloth=id==='loom'
  for(let u of sides){
   box(cedar,u*1.037,1.767,0,.196,2.614,.236,0,0,cloth?0:u*.154)
   box(amber,0,1.882+u*.998,0,2.612,.174,.212)
   if(cloth)for(let j=-2;j<=2;j++)box(j%2?lilac:pink,.394*j,2.89,0,.211,.249,.297)
  }
  box(cloth?lilac:shell,0,1.917,.12,1.876,1.837,.141)
  if(cloth){
   disk(sun,-.056,1.921,.208,1.35)
   disk(lilac,.223,2.092,.296,1.162)
   gemStar(.367,1.96,.366,.256)
   for(let i=-3;i<=3;i++)box(i%2?snow:sun,i*.263,.782,.254,.12,.419,.153)
  }else{
   for(let i of sides)cone(orange,i*.493,2.35,.358,.48,.697,.194,0,0,-i*.31)
   orb(orange,0,1.882,.334,1.438,1.114,.278)
   for(let i of sides)orb(snow,.308*i,1.703,.437,.761,.47,.166)
   face(0,1.909,.496,1.044)
   bead(cedar,0,1.781,.574,.193)
   box(cedar,0,.892,.643,2.312,.156,.727)
   for(let i=-2;i<=2;i++)orb([red,sun,leaf,blue,pink][i+2],i*.391,.998,.78,.31,.112,.29)
  }
 }
 else if(id==='sled'){
  for(let i of sides){
   box(red,i*.584,.686,0,.14,.119,1.932)
   wire(i*.584,.686,.943,i*.584,.99,1.227,.124,red)
   for(let v of sides)box(amber,i*.584,.858,v*.488,.116,.358,.127)
   orb(orange,i*.283,1.157,.574,.41,.23,.688)
   orb(blue,i*.646,1.737,0,.378,.918,.401,0,0,i*.35)
  }
  box(tan,0,1,.021,1.592,.149,1.52)
  orb(navy,0,1.721,0,1.436,1.398,1.079)
  orb(snow,0,1.692,.287,1.177,1.083,.703)
  cir(red,0,2.051,0,1.527,.21,1.296)
  box(red,.613,1.769,.41,.223,.624,.158,0,0,.147)
  orb(navy,0,2.517,0,1.42,1.19,1.278)
  for(let i of sides)orb(snow,i*.24,2.465,.43,.791,.862,.438)
  face(0,2.497,.641,.969)
  orb(orange,0,2.347,.773,.278,.211,.266)
  orb(red,0,2.981,0,1.313,.608,1.019)
  cir(shell,0,2.896,0,1.387,.176,1.128)
  bead(snow,0,3.323,0,.339)
 }else if(id==='hotel'){
  at(-.168,1.88,0,()=>{
   cir(amber,0,-.409,0,.289,2.106,.291)
   for(let i=0;i<2;i++)box(amber,.24,-1.274+i*.419,0,.592,.221,.271)
   for(let i=0;i<12;i++){
    let a=i*Math.PI/6
    box(amber,.587*Math.sin(a),.754+.587*Math.cos(a),0,.387,.226,.25,0,0,-a)
   }
   gem(ice,0,.761,.1,.854,.878,.52)
   for(let i=0;i<3;i++)box(snow,0,.761,.369,.548,.069,.044,0,0,i*Math.PI/3)
  },0,0,.291)
  wire(.414,2.155,.041,1.031,1.725,.14,.068,red)
  at(1,1.426,.181,()=>{
   box(red,0,0,0,.62,.821,.19);disk(shell,0,.169,.097,.153)
   for(let i of sides)bead(sun,.126*i,-.132,.1,.159)
  },0,0,.158)
  for(let i of sides)orb(snow,i*.93,.589,.33,.738,.193,.821)
 }else if(id==='bell'){
  for(let u of sides){
   cir(blue,1.19*u,1.83,0,.163,2.601,.162)
   orb(ice,1.19*u,3.123,0,.365,.488,.392)
   const x=.563*u,k=u<0?1:.746
   wire(x,3,0,x,2.454,0,.076,red)
   at(x,2.157,0,()=>{
    cir(amber,0,.395,0,.348,.113,.347)
    orb(sun,0,0,0,.863,.842,.873)
    part('t',amber,0,-.299,0,1.044,.423,1.044)
    cir(sun,0,-.513,0,1.131,.106,1.134)
    face(0,-.021,.432,.793)
    bead(red,0,-.681,0,.319)
   },0,0,.119*u,k)
  }
  box(ice,0,3.018,0,2.677,.183,.215)
  for(let i=-2;i<=2;i++)cone(i%2?snow:ice,.421*i,.974,-.41,.532,.685+(i%2?.36:0),.46)
 }else if(id==='tea'){
  for(let i=0;i<4;i++){
   cir(i%2?tan:cedar,0,.711+i*.195,0,2.563-i%2*.076,.21,2.547)
   for(let j=-1;j<=1;j++)box(shell,j*.492,.705+i*.196,1.284-Math.abs(j)*.099,.28,.054,.06,0,j*.41)
  }
  cir(leaf,0,1.403,0,2.346,.12,2.352)
  for(let j=-1;j<=1;j++){
   at(j*.568,j===0?2.369:1.992,j===0?-.404:.477,()=>{
    orb(j?snow:'#ffe790',0,0,0,1.167,1.049,1.073)
    for(let i=-1;i<=1;i++)orb(shell,i*.162,.44,.022,.269,.347,.367,0,0,i*.34)
    face(0,.029,.467,.816,!!j)
   })
  }
  for(let sign of sides)wire(.911,1.462,-.493,1.162+sign*.176,3.213,-.674,.091,red)
 }else if(id==='press'){
  for(let j of [0,1,2])box([navy,red,blue][j],0,.713+j*.246,0,2.241-j*.089,.297,1.593)
  for(let s of sides){
   box(navy,s*.884,1.776,-.316,.136,1.538,.238)
   cir(amber,s*1.012,2.336,-.317,.438,.342,.448,0,0,half)
  }
  cir(iron,0,2.288,-.337,.486,1.868,.491,0,0,half)
  box(snow,0,2.614,-.342,1.556,1.579,.087,-.124)
  box(red,0,3.163,-.333,1.286,.148,.067,-.124)
  for(let i=0;i<4;i++)box(navy,.276,2.941-i*.153,-.273,.641,.076,.051)
  box(blue,-.363,2.689,-.276,.472,.511,.062)
  disk(sun,-.364,2.731,-.212,.244)
  for(let j=0;j<3;j++)for(let i=-3;i<=3;i++)cir((j*7+i)%6?shell:red,i*.255,1.456-j*.052,.043+j*.321,.177,.096,.164)
 }else if(id==='stage'){
  for(let j=0;j<3;j++)cir([amber,red,amber][j],0,.725+j*.214,0,1.778,.246,1.72)
  for(let u of sides){
   orb(orange,u*.88,2.566,-.126,.687,.869,.477,0,0,u*-.59)
   orb(snow,u*.86,2.591,.096,.497,.567,.201,0,0,u*-.59)
  }
  orb(red,0,2.076,0,2.118,1.737,1.717)
  for(let u of sides){
   disk(amber,u*.492,2.352,.619,.973)
   disk(snow,u*.492,2.352,.734,.852)
   button(u*.492,2.334,.807,leaf,.546)
   orb(rose,u*.492,2.849,.564,.98,.213,.343,0,0,u*.22)
   for(let j=0;j<3;j++)orb(snow,u*(.199+j*.218),1.512,.76,.208,.579,.148,0,0,u*.094)
  }
  orb(amber,0,1.882,.869,1.068,.431,.311)
  orb(red,0,2.012,.978,.488,.299,.305)
  bead(sun,0,2.96,.438,.422)
  cone(leaf,0,3.128,.164,.282,.616,.329)
 }
 else if(id==='aquarium'||id==='dive'||id==='shell'){
  for(let sign of sides){
   const x=sign*1.02
   wire(x,.558,-.471,x+sign*.221,1.456,-.51,.149,orange)
   wire(x+sign*.128,1.046,-.472,x-sign*.132,1.305,-.521,.149,orange)
   for(let j=-1;j<=1;j++)orb([pink,red,rose][j+1],x+.198*j,.846,-.655,.184,.382+j*.067,.274,0,0,j*.49)
  }
  if(id==='aquarium'){
   for(let j=-2;j<=2;j++){
    let x=j*.352
    for(let i=0;i<6;i++)orb(j%2?pink:lilac,x+.129*Math.sin(i*1.4+j),.82+i*.213,.211+.113*Math.cos(j),.22,.373,.187)
   }
   orb(pink,0,2.357,.086,2.09,1.727,1.769)
   for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9
    bead(rose,.879*Math.sin(a),1.989,.776*Math.cos(a)+.073,.492)
   }
   face(0,2.426,.959,1.316)
   for(let j=-1;j<=1;j++)orb(shell,j*.279,3.137-Math.abs(j)*.063,.287,.184,.139,.259)
   vapor(.987,1.419,-.189,ice)
  }else if(id==='dive'){
   at(0,1.536,0,()=>{
    orb(leaf,0,0,-.187,1.945,.973,1.79)
    orb(fir,0,.238,-.31,1.887,1.154,1.702)
    for(let i=-1;i<=1;i++)gem(leaf,i*.516,.77-.177*Math.abs(i),-.252,.612,.273,.541)
    for(let u of sides)for(let j of sides)orb(leaf,u*1.008,-.016,j*.408,.853,.177,.622,0,u*j*-.59,u*.265)
    orb(leaf,0,.081,.768,1.186,1.059,1.049)
    orb(shell,0,-.023,1.032,1.074,.694,.595)
    face(0,.128,1.32,1)
   },-.377,-.216,.111)
   for(let i=-1;i<=1;i++)bead(shell,i*.28,.663,.679,.286)
  }else{
   for(let j=-3;j<=3;j++){
    let a=j*.382
    orb(j%2?lilac:pink,1.273*Math.sin(a),1.299+1.076*Math.cos(a),-.653,.638,1.773,.336,0,0,-a)
    orb(j%2?rose:pink,.911*Math.sin(a),1.013,.448*Math.cos(a),.559,.346,1.363,0,a*.43)
   }
   cir(lilac,0,.805,.081,1.952,.321,1.394)
   bead(snow,0,1.68,.318,1.263)
   face(0,1.745,.908,.927,true)
   gemStar(.79,2.307,.163,.261)
   gemStar(-.813,1.991,.079,.182,shell)
  }
 }else if(id==='lost'){
  box(cedar,0,1.516,0,2.177,1.641,1.163)
  box(red,0,1.522,.025,2.094,1.562,1.198)
  for(let u of sides){
   box(tan,u*.688,1.512,.04,.187,1.639,1.231)
   box(amber,u*.688,1.478,.661,.28,.292,.084)
   for(let i of sides){
    orb(amber,u*.916,1.489+i*.673,.487,.411,.369,.337)
    box(cedar,u*.426,2.406,0,.166,.441,.236)
   }
   wheel(u*.788,.772,-.372,.498)
  }
  box(tan,0,2.61,0,1.033,.137,.198)
  letter(.1,1.439,.714,.491)
  wire(.429,2.434,0,.95,2.033,.764,.072,shell)
  at(1,1.862,.732,()=>{
   box(ice,0,0,0,.45,.682,.133)
   disk(navy,0,.193,.051,.092)
   box(blue,0,-.069,.073,.287,.043,.086)
  },0,0,.374)
 }else if(id==='camp'){
  tree(-1.07,.59,-.411,1.083)
  tree(.9,.59,-.65,.87)
  for(let s of sides){
   box(s<0?orange:amber,.517*s,1.426,0,.163,2.034,1.81,0,0,s*.557)
   wire(s*1.16,.57,.92,-s*.23,2.793,.92,.119,cedar)
   wire(s*.971,.632,-.827,-s*.27,2.856,-.827,.121,cedar)
  }
  cone(navy,0,1.434,.235,2.256,1.791,1.425)
  orb(red,0,.786,.672,.869,.243,.753)
  for(let u of [-1,1]){
   const x=u*1.176
   for(let j=0;j<3;j++)bead(sun,x+u*.119*Math.sin(j*4),1.091+.211*j,.536,.133)
  }
  box(red,.298,2.64,0,.674,.342,.089)
  cir(cedar,0,2.51,0,.065,.727,.065)
 }else if(id==='oven'||id==='nursery'||id==='palace'||id==='forge'){
  const bun=id==='oven',bunny=id==='palace',drake=id==='forge',panda=id==='nursery'
  const fur=bun?'#db8939':drake?'#2abe9c':snow,dark=bun?cedar:bunny?lilac:drake?fir:navy
  if(bunny)for(let i=-2;i<=2;i++)orb(i%2?snow:ice,i*.428,.791,-.119,1.043,.489,1.51)
  orb(fur,0,1.353,0,1.24,1.401,1.021)
  orb(shell,0,1.331,.326,.923,1.047,.592)
  for(let s of sides){
   orb(dark,s*.424,.913,.374,.521,.424,.62)
   orb(dark,s*.591,1.37,.378,.46,.635,.489,0,0,-s*.657)
   if(bunny){
    orb(snow,s*.4,2.888,0,.526,1.436,.435,0,0,-s*.236)
    orb(pink,s*.403,2.897,.134,.311,1.114,.216,0,0,-s*.236)
   }else if(drake){
    cone(amber,s*.514,2.808,0,.34,.981,.343,0,0,-s*.263)
    for(let j=0;j<3;j++)gem(j%2?red:amber,s*(.794+j*.115),1.528+j*.18,-.266,.604,.786,.216,0,0,-s*.72)
   }else{
    bead(dark,s*.561,2.554,-.17,.68)
    if(bun)disk(rose,s*.61,2.609,.058,.334)
   }
  }
  orb(fur,0,2.07,0,1.813,1.531,1.333)
  for(let s of sides)if(panda)orb(navy,.412*s,2.052,.516,.443,.469,.238,0,0,s*.266)
  if(drake||bun)orb(drake?leaf:shell,0,1.855,.591,1.041,.462,.368)
  face(0,2.119,.667,1.374,drake,panda?shell:navy)
  bead(bunny?pink:dark,0,1.943,.761,.162)
  if(bun){
   for(let i=0;i<3;i++)bead(cedar,(i-1)*.287,2.591-.12*(i%2),.476,.172)
   bead(cedar,0,1.376,.636,.266)
   for(let i=0;i<3;i++)cir(i%2?tan:amber,-1,.651+i*.137,.07,.876,.135,.851)
  }else if(bunny){
   gemStar(.065,1.241,.74,.376)
   gemStar(-1.069,2.586,-.31,.243)
  }else if(panda){
   wire(-.517,1.049,.696,.715,1.574,.648,.189,fir)
   for(let j=0;j<3;j++)orb(leaf,.821+j*.071,1.493+j*.181,.686,.541,.151,.156,0,0,j*.349)
  }else{
   for(let j=0;j<3;j++)gem(j%2?red:amber,j*.39-.393,.749,.94,.561,.539,.527)
   vapor(.771,1.907,.481,shell)
  }
 }
 else if(id==='cafe'){
  cir(lilac,0,.659,0,1.255,.174,1.231)
  cir(pool,0,1.061,0,.348,.841,.365)
  orb(ice,0,1.6,0,1.761,.78,1.699)
  cir(pool,0,1.783,0,1.883,.165,1.897)
  for(let u of sides)orb(u<0?shell:leaf,.474*u,2.028,0,1.104,.932,1.016)
  orb(pink,0,2.459,0,1.215,1.096,1.194)
  face(0,2.435,.558,.944)
  for(let j=0;j<4;j++)orb(snow,0,2.887+j*.071,0,.738-j*.131,.258,.727-j*.13)
  bead(red,.097,3.312,.103,.372)
  wire(.094,3.368,.082,.26,3.696,.118,.061,fir)
  at(-.788,2.569,0,()=>{
   for(let i=-3;i<=3;i++)cir(i%2?red:snow,0,.193*i,0,.191,.197,.203)
  },0,0,.397)
 }else if(id==='candy'){
  box(red,0,.751,0,1.693,.326,1.276)
  cir(amber,0,1.645,0,.196,1.848,.205)
  box(iron,0,2.553,0,2.376,.137,.236)
  button(0,2.556,.121,red,.428)
  gemStar(0,2.993,0,.278)
  for(let u of sides){
   const x=.918*u,c=u>0?pool:pink
   for(let v of sides)wire(x,2.562,0,x+v*.509,1.392,0,.047,cedar)
   orb(amber,x,1.288,0,1.283,.361,1.262)
   for(let i of [-1,1])cone(c,x+i*.452,1.679,0,.367,.36,.331,0,0,i*half)
   bead(c,x,1.708,0,.717)
   face(x,1.729,.342,.51)
  }
 }else if(id==='dojo'){
  for(let i=0;i<6;i++){
   cir(fir,-.711,.798+i*.365,-.476,.211,.385,.212)
   cir(leaf,-.711,.978+i*.365,-.476,.252,.068,.243)
   if(i%2)orb(leaf,-1,1.145+i*.367,-.47,.727,.211,.242,0,0,-.448)
  }
  at(.173,2.285,.076,()=>{
   for(let i of sides){
    gem(i>0?red:amber,i*.509,.177,0,1.162,1.668,.441,0,0,-i*.3)
    wire(i*1.164,.626,.196,0,-.198,.201,.064,cedar)
    wire(0,-.231,0,i*.467,-1.616,0,.196,blue)
    gem(sun,i*.379,-1.208,0,.464,.466,.199)
   }
   orb(navy,0,0,.137,.493,1.367,.251)
   orb(shell,0,.011,.231,.352,.897,.176)
   bead(navy,0,.644,.062,.526)
   for(let u of sides)bead(snow,.119*u,.663,.292,.077)
   cone(amber,0,.549,.381,.265,.367,.262,half)
  },0,0,-.178)
 }else if(id==='water'){
  for(let s of sides){
   box(cedar,s*.97,1.372,-.562,.208,1.866,.529)
   box(tan,s*.97,1.543,-.211,.448,.325,.791)
   for(let j=0;j<3;j++)orb(fir,s*(.946+j*.17),.643,-.518+j*.18,.353,.861,.325,0,0,-s*.456)
  }
  at(0,1.91,.282,()=>{
   for(let i=0;i<8;i++)at(0,0,0,()=>{
    box(cedar,0,.542,0,.143,1.073,.24)
    box(tan,0,1.116,.008,.616,.17,.803,0,0,.273)
    for(let s of sides)box(fir,0,.862,.323*s,.743,.121,.081)
    bead(amber,0,.896,.434,.097)
   },0,0,i*Math.PI/4)
   button(0,0,.398,amber,.636)
  })
  for(let j=-1;j<=1;j++)bead(ice,1.071+.181*j,.768+.338*(j+1),.601,.163)
 }else if(id==='robot'){
  for(let sign of sides){
   box(blue,.389*sign,.883,0,.554,.556,.684)
   box(lilac,.389*sign,.708,.166,.591,.24,.752)
   orb(iron,.866*sign,1.503,.159,.417,.712,.481,0,0,sign*.37)
   bead(sun,.771*sign,1.248,.398,.336)
   cir(blue,1.051*sign,2.419,0,.553,.276,.648,0,0,half)
  }
  box(pool,0,1.573,0,1.396,1.163,.879)
  box(blue,0,2.492,0,1.988,1.228,1.133)
  box(navy,0,2.517,.566,1.776,.989,.184)
  face(0,2.594,.67,1.487,false,ice)
  wire(.193,3,0,.296,3.531,0,.093,iron)
  bead(pink,.311,3.518,0,.297)
  box(navy,0,1.466,.511,1,.519,.143)
  for(let i=-1;i<=1;i++)box(leaf,.283*i,1.449,.612,.231,.351,.116)
 }else if(id==='signal'){
  for(let s of sides){
   at(.66*s,.57,0,()=>{
    for(let i of sides)wire(.477*i,0,0,.125*i,1.41,0,.139,iron)
    for(let j=1;j<=3;j++)box(j%2?red:snow,0,j*.323,0,.9-j*.122,.124,.149)
    at(0,1.628,0,()=>{
     orb(snow,0,0,0,1.32,.571,1.344)
     cir(pool,0,.183,.005,1.358,.179,1.347)
     cir(ice,0,.274,.005,1.157,.036,1.149)
     wire(0,.215,0,0,.766,.051,.1,navy)
     bead(red,0,.818,.064,.326)
    },.283,0,.951*s)
   })
  }
  letter(0,3.124,0,.693)
 }
 else if(id==='arena'||id==='keep'){
  const soot=id==='keep'
  const x=soot?-.477:0,color=soot?red:lilac
  cir(navy,x,1.095,0,1.268,1.171,1.259)
  for(let i=0;i<3;i++)cir(i===1?color:amber,x,.775+.345*i,0,1.336,.161,1.324)
  cir(soot?orange:ice,x,2.106,0,1.068,1.156,1.069)
  orb(sun,x,2.048,.39,.883,.953,.527)
  for(let u of sides)wire(x+.55*u,1.56,.109,x+.55*u,2.635,.109,.117,color)
  cone(color,x,2.935,0,2.036,.764,2.089)
  gemStar(x,3.302,0,.289)
  if(soot){
   orb(navy,.754,1.324,.224,1.327,1.121,1.036)
   for(let i of sides){
    cone(lilac,.721+i*.39,1.963,.196,.35,.671,.326,0,0,-i*.211)
    bead(red,.747+.291*i,.81,.491,.384)
   }
   face(.752,1.328,.717,.969,true,sun)
  }else{
   gem(blue,.711,1.256,.625,1.387,1.486,.586)
   gem(ice,.711,1.259,.715,1.254,1.323,.57)
   gemStar(-.775,1.076,.715,.614)
   face(0,2.124,.69,.754)
  }
 }else if(id==='air'){
  cir(tan,0,1.031,0,1.227,.782,1.147)
  for(let u of sides){
   cir(cedar,0,1.017+u*.312,0,1.277,.111,1.19)
   for(let j of sides)wire(u*.479,1.309,j*.262,u*.657,2.277,j*.491,.061,cedar)
  }
  letter(.018,1.048,.652,.548)
  for(let i=0;i<10;i++)at(0,2.591,0,()=>{
   orb(i%2?red:shell,0,0,.533,.699,1.916,1.013)
   bead(amber,0,-.476,.982,.132)
  },0,i*Math.PI/5)
  cir(amber,0,3.533,0,.542,.163,.483)
  gemStar(0,2.677,1.02,.342)
  for(let sign of sides)for(let j=0;j<3;j++)bead(ice,sign*(.82+.187*j),.696+.067*(j%2),.011,.413)
 }else if(id==='library'){
  for(let i=0;i<3;i++)box([lilac,red,blue][i],0,.698+.206*i,-.128,1.78,.191,1.02,0,i*.326)
  for(let s of sides){
   for(let i=0;i<4;i++)orb(i%2?ice:snow,s*(1.136-i*.092),2.689-i*.351,-.071,.381,1.287-.147*i,.209,0,0,-s*.713)
   at(0,1.916,0,()=>{
    box(fir,s*.5,0,0,1.007,1.444,.174)
    box(shell,s*.491,0,.11,.949,1.318,.163)
    for(let j=-2;j<=2;j++)box(j===-1?red:j===0?blue:navy,s*.466,j*.208,.218,j===-2?.439:.678,.076,.041)
   },-.245,-s*.318)
  }
  gemStar(.186,3.041,.033,.453)
  gemStar(-.475,2.889,.014,.197,amber)
 }else throw Error('Missing miniature '+id)
}
