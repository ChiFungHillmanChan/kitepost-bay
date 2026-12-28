// Cinder's sister. The same toy in the story, on the lectern and
// sitting in the real nest. A change of shell pattern never wakes her twice.
const dragonBook=(()=>{
 const gold='#ffac23',teal='#157876',mint='#66e2c7',jade='#30b49f',lime='#95e66f',aqua='#97f7ff',white='#fffdec',cream='#ffefae',yellow='#ffcf39',orange='#f58e26',red='#e84047',rose='#fa8188',plum='#8c2255',ink='#41233b',dark='#683035',nut='#aa6438'
 const pair=[-1,1],half=Math.PI/2,tau=Math.PI*2
 function gem(k,x,y,z,w,c=red){
  k.part('o',c,x,y,z,.752*w,w,.614*w)
  k.part('o',white,x-.092*w,y+.134*w,z+.227*w,.141*w,.258*w,.103*w)
 }
 function face(k,bow,nap){
  const {orb,part,wire,box,leaf}=k
  orb(jade,0,.033,-.186,2.181,1.854,1.735)
  orb(mint,0,-.076,-.012,2.148,1.727,1.647)
  orb(cream,0,-.378,.476,1.559,.892,1.012)
  for(let s of pair){
   part('p',yellow,s*.652,.831,-.057,.452,.757,.458,.134,0,-.236*s)
   orb(orange,s*.711,1.14,.009,.18,.161,.164)
   leaf(teal,s*1.01,.312,-.086,.798,.597,.379,0,0,s*.43)
   leaf(lime,s*1.041,.329,-.006,.639,.383,.426,0,0,s*.434)
   for(let q=0;q<3;q++)leaf(q%2?jade:teal,s*.981,-.163-.142*q,.048,.591,.232,.269,0,0,s*(.259-q*.311))
   orb(mint,s*.689,-.261,.312,.721,.728,.631)
   orb(rose,s*.719,-.279,.614,.322,.192,.14)
   if(nap){
    for(let u of pair)wire(s*.478,.078,.765,s*.478+.166*u,.143,.752,.073,ink)
   }else{
    orb(white,s*.469,.061,.681,.458,.559,.231)
    orb(ink,s*.458,.061,.782,.357,.471,.223)
    orb(teal,s*.458,-.033,.856,.302,.263,.096)
    orb(ink,s*.454,.089,.863,.234,.279,.091)
    orb(white,s*.441-.073,.161,.923,.144,.147,.093)
    orb(cream,s*.443+.074,-.056,.911,.071,.078,.073)
    wire(s*.63,.166,.753,s*.751,.284,.719,.047,ink)
   }
   orb(teal,s*.177,-.276,.982,.092,.071,.091)
   wire(0,-.557,.966,s*.211,-.474,.937,.06,ink)
   if(!nap)part('p',white,s*.135,-.564,.943,.1,.154,.114,Math.PI)
   orb(lime,s*.21,.598,.501,.196,.139,.123)
  }
  if(!nap){
   orb(ink,0,-.604,.919,.369,.269,.122)
   orb(rose,0,-.654,.963,.198,.107,.059)
  }
  if(bow){
   for(const s of pair){
    orb(red,.294*s,.881,.402,.561,.347,.255,0,0,s*.277)
    box(plum,.196*s,.717,.436,.141,.381,.136,0,0,s*.663)
   }
   gem(k,0,.877,.607,.45,yellow)
  }else{
   foldArt.star(k,0,.819,.591,.445,yellow)
   gem(k,0,.82,.634,.317,red)
  }
 }
 function arms(k,s){
  const {orb,leaf,wire}=k
  for(let j=0;j<3;j++){
   const x=s*(.493-.125*j),y=.352-j*.259
   leaf(j?lime:teal,x,y,0,.789-j*.143,.443,.226,0,0,s*(.618-.391*j))
   wire(0,-.097,0,x+.211*s,y+.169,.139,.058,jade)
  }
 }
 function feet(k){
  k.orb(jade,0,.672,-.193,1.649,1.524,1.413)
  k.orb(cream,0,.671,.233,1.137,1.219,.888)
  for(let j=0;j<3;j++)k.box(yellow,0,.424+.143*j,.647,.529,.038,.077)
  for(let s of pair){
   k.orb(mint,.581*s,.286,.437,.684,.597,.642)
   for(let j=-1;j<=1;j++)k.orb(white,.575*s+j*.155,.283,.736,.127,.163,.167)
   k.orb(mint,.684*s,.872,.427,.562,.736,.614,0,0,.327*s)
  }
  k.orb(teal,.724,.396,-.077,1.304,.593,.747)
  k.leaf(mint,1.27,.576,.014,.651,.342,.384,0,0,.38)
  gem(k,1.475,.861,.061,.331,yellow)
 }
 function cradle(k,v,c){
  const {orb,box,cir,part,at}=k
  orb(cream,0,.731,0,2.369,1.409,2.278)
  cir(white,0,.996,0,2.346,.419,2.195)
  for(let j=0;j<13;j++){
   const q=tau*j/13
   const x=1.043*Math.sin(q),z=.96*Math.cos(q)
   part('p',white,x,1.263,z,.67,j%2?.781:.622,.581,0,q)
   at(1.157*Math.sin(q),.813,1.077*Math.cos(q),()=>{
    if(v===1)box(c,0,0,.021,.61,.156,.08,0,0,.184)
    else if(v===2){
     for(let s of pair)orb(c,s*.081,0,.035,.193,.176,.104)
     part('p',c,0,-.086,.038,.317,.233,.084,Math.PI)
    }else orb(c,0,0,.031,.254,.244,.159)
   },0,q)
  }
 }
 function nursery(k,v,c,ending,pivot){
  const bow=!(ending%2),nap=ending>2
  const {at}=k
  at(0,.364,0,()=>cradle(k,v,c))
  at(0,1.097,0,()=>feet(k),0,.047,0,.91)
  pivot(0,2.706,0,()=>at(0,2.706,.011,()=>face(k,bow,nap),-.341,-.047,-.134,.878),(g,t,f)=>{
   const r=nap?.466:1
   g.rotation.y=r*(.159+.207*f)*Math.sin(t*2.119)
   g.rotation.x=r*(.063*Math.cos(t*3.24)-.076*f)
   g.rotation.z=r*(.092+.091*f)*Math.sin(t*1.942)
  })
  for(let s of pair)pivot(.629*s,1.781,-.171,()=>{
   at(.629*s,1.781,-.171,()=>arms(k,s),-.248,0,.306*s,.975)
  },(g,t,f)=>{g.rotation.z=s*(.289+.198*f)*Math.sin(t*(nap?1.37:5.613))})
 }
 function nest(k){
  for(let j=0;j<16;j++){
   const q=tau*j/16
   k.leaf(j%2?orange:nut,1.079*Math.sin(q),.303,1.076*Math.cos(q),1.177,.464,.411,.216,q,.11)
   if(j%2)gem(k,1.212*Math.sin(q),.416,1.211*Math.cos(q),.561,j%4===1?red:yellow)
  }
  k.cir(dark,0,.178,0,2.098,.216,2.085)
 }
 function shell(k){
  k.orb(white,0,1.541,0,2.479,2.994,2.441)
  for(let j=0;j<11;j++){
   const q=tau*j/11
   for(let u of [-1,0,1]){
    const r=1.211-.16*u*u,a=q+.26*u
    k.orb(yellow,r*Math.sin(a),1.55+.683*u,r*Math.cos(a),.339,.281,.316)
   }
  }
 }

 const lampY=j=>.721+.623*j
 function lamps({add},heat){
  for(let s of pair){
   const p=+(s>0),to=p?2:3
   add(k=>{
    k.cir(dark,0,1.924,0,.16,3.756,.161)
    k.cir(gold,0,.173,0,.89,.336,.869)
    k.cir(orange,0,3.617,0,.369,.274,.362)
    gem(k,0,3.967,.014,.671,p?red:yellow)
    if(heat)for(let i=0;i<5;i++){
     const h=lampY(i)
     k.orb(i!==to?dark:white,.602*s,h,.027,.163,.18,.141)
     if(i===to)gem(k,.522*s,h,.17,.46)
    }
   },[s*2.158,.057,.129])
   add(k=>{
    k.orb(p?red:orange,0,0,0,1.098,1.239,1.083)
    for(let u of pair){
     k.cir(gold,0,.597*u,.016,.619,.113,.621)
     k.cir(yellow,0,.462*u,.014,.847,.063,.844)
     for(let j=0;j<3;j++)k.box(gold,.088*(j-1),-.616-.053*j,.007,.065,.363,.087)
    }
    live(k,p)
   },f=>[s*2.158,heat?lampY(p?f.b:f.a)+.313:2.746+.087*f.waft,.241,-.428,0,.087*f.waft])
   add(k=>k.orb(yellow,0,0,0,.422,.246,.243),f=>heat&&(p?f.right:f.left)===to&&[s*1.473,lampY(to),.156])
  }
 }
 function live(k,p){
  k.cir(white,0,0,.517,.762,.132,.778,half)
  if(p)k.box(red,0,0,.592,.379,.391,.086,0,0,.785)
  else foldArt.star(k,0,0,.587,.309)
 }
 function knocking({add,joint},seq){
  const egg=joint(f=>[0,.253,.364,0,0,.038*f.waft+.11*(f.hit[0]-f.hit[1])])
  add(shell,null,egg)
  if(!seq)return
  // At the last knock the little horn just clears the cracked rim.
  add(k=>{
   k.orb(dark,0,0,0,.546,.156,.136)
   k.part('p',orange,0,.148,.089,.376,.492,.188,0,0,-.164)
   k.orb(yellow,.037,.33,.09,.207,.177,.136)
  },f=>f.beat===seq.length&&[.022,1.942,1.239,-.214,0,.076*f.waft,1,1+.124*f.cheer,1],egg)
  for(let i=0;i<7;i++){
   const point=j=>{
    const x=(j-3.5)*.257,y=1.914+(j%2?.13:-.108)
    return [x,y,1.225*Math.sqrt(1-(x/1.24)**2-((y-1.541)/1.497)**2)+.063]
   }
   add(k=>k.wire(...point(i),...point(i+1),.063,dark),f=>f.beat>i&&[],egg)
   const n=seq[i],x=(i-3)*.762
   add(k=>{
    if(n===2){
     k.at(-.167,0,0,()=>live(k,0),0,0,0,.48)
     k.at(.163,0,0,()=>live(k,1),0,0,0,.48)
    }else k.at(0,0,0,()=>live(k,n),0,0,0,.776)
   },f=>[x,3.503+.143*Math.cos(i-3),-1.131,-.506,0,0,i===f.beat?1.334:1])
   add(k=>k.orb(yellow,0,0,0,.151,.154,.133),f=>i<f.beat&&[x,3.073,-.493])
  }
 }
 function little({add,joint},d){
  const rise=f=>f.calm||f.end||f.reveal===false?1:Math.min(1,Math.max(0,(f.t-.257)/.945))
  const awake=f=>rise(f)**2*(3-2*rise(f))
  add(k=>cradle(k,3,yellow),[0,.242,.416])
  const chick=joint(f=>{
   const h=awake(f)
   return [0,.436+h*.636,.469,0,0,0,.069+h*.931]
  })
  add(feet,null,chick)
  for(let s of pair)add(k=>arms(k,s),f=>[s*.696,.786,-.214,-.14,-s*.06,s*(.262+.158*f.waft+(f.right?.055:.233)*Math.sin(6.445*f.t)),1.206],chick)
  const head=joint(f=>[0,1.783+.052*f.waft,0,-.318+.035*f.cheer,.064*f.waft,-.134+.114*f.waft,1.071],chick)
  for(let a=0;a<2;a++)for(let b=0;b<2;b++)add(k=>face(k,a,b),f=>f.left===a&&f.right===b&&[],head)
  // The cap slides off over the back rim as she sits up.
  add(k=>{
   k.orb(cream,0,0,0,2.357,2.136,2.321)
   for(let i=0;i<12;i++){
    const q=tau*i/12
    k.part('p',white,.949*Math.sin(q),-.452,.937*Math.cos(q),.731,.827,.585,Math.PI,q)
    k.orb(yellow,1.171*Math.sin(q),0,1.152*Math.cos(q),.303,.284,.298)
   }
  },f=>{
   const p=awake(f)
   return [1.978*p,2.162-1.582*p+1.053*Math.sin(p*Math.PI),.43-1.397*p,-.644*p,0,-1.208*p,1-.449*p]
  })
  for(let j=0;j<5;j++)add(k=>{
   k.part('o',yellow,0,0,0,.316,.525,.241)
   k.part('p',orange,.012,.11,.043,.288,.439,.198)
  },f=>{
   const r=(j+.733*f.t)%5
   return !f.right&&awake(f)>.806&&[1.371+.467*r,2.126+.157*r+.166*Math.sin(r*1.882),.835,-.135,0,-.878,.49+.349*Math.cos(r*.704)]
  })
  for(let j=0;j<3;j++)add(k=>{
   k.orb(mint,0,0,0,.348,.376,.287)
   k.orb(white,-.041,.061,.103,.202,.219,.104)
  },f=>{
   const v=(j*.328+f.t*.332)%1
   return !!f.right&&awake(f)>.806&&[1.171+v*.943,2.588+1.348*v,.756,-.441,0,0,1.12-v*.545]
  })
 }
 function scene(e,d){
  const {add,cast}=e
  add(k=>{
   k.at(0,0,.428,()=>nest(k))
   for(let s of pair){
    foldArt.pin(k,4.34*s,.077,.479,red,1.238)
    for(let j=0;j<4;j++){
     const x=(2.871+j*.687)*s,z=-2.101+.251*Math.sin(j),h=1.57+.515*Math.sin(j*2.753)
     k.part('p',j%2?plum:dark,x,h*.5,z,1.968,h,1.579)
     k.part('p',orange,x,h*.849,z,.849,.577,.721)
     gem(k,x,h+.24,z,.416,yellow)
     gem(k,(j*.617+1.69)*s,.26,1.531,.784-.091*j,j%2?orange:red)
    }
   }
  })
  cast(9,[-4.34,.268,.479,0,.312,0,.907],f=>({pitch:-.378,turn:.273,wave:f.pop,cheer:f.end?.48:0}))
  add(k=>{
   k.box(nut,0,.461,0,1.349,.823,.963)
   k.box(gold,0,.796,0,1.497,.144,1.007)
   k.box(dark,0,1.08,-.536,1.433,.846,.193,-.55)
   k.box(gold,0,.5,.456,.327,.417,.166)
   for(let j=-1;j<=1;j++)gem(k,j*.403,1.027+.207*Math.cos(j*2.139),.169,.672)
   for(let j=-1;j<=1;j++)k.cir(gold,j*.379,.888,.401,.414,.226,.391)
  },[4.339,.226,.479,0,-.357,0,1.117])
  if(d.page<2){
   lamps(e,d.page===0)
   knocking(e,d.page===1?d.pages[1].beats:null)
  }else little(e,d)
 }
 function token(k,v){
  k.at(0,.708,.029,()=>face(k,!(v%2),v>2),-.271,0,.023,.553)
  for(let s of pair)gem(k,s*.601,.224,.177,.536)
 }
 return {en:'A tap from inside',zh:'蛋殼裏的妹妹',sky:['#382055','#d95a5b','#ffc364'],scene,token,nursery,
  pages:[
   {line:['She’s tapping! Line each lantern up with the ruby beside it.','妹妹在敲蛋殼！把燈籠升到旁邊紅寶石的高度。'],
    hint:['Count up from the bottom. Star at four, ruby at three.','從下往上數，星星第四，寶石第三。'],
    left:['Star','星星'],right:['Ruby','寶石'],start:[0,4],target:[3,2],verb:['Warm up','暖一暖'],
    describe:()=>t('Left ruby one from the top. Right ruby in the middle.','左邊是從上數第二顆，右邊在正中間。'),
    drag:pt=>q=>{
     const n=(q.at(.734)-.313-lampY(0))/.623
     return pt.x<0?[n,null]:[null,n]
    }},
   {line:['Tap the lanterns to answer her. We can take a break between knocks.','輕敲燈籠回應她，敲一下，停一停，慢慢來。'],
    hint:['Follow the shapes from the left. Two together? Tap one, then the other.','從左到右跟着圖案敲。兩個圖案一起出現就兩邊各敲一次。'],
    left:['Star','星星'],right:['Ruby','寶石'],start:[0,0],verb:['Say hello','說聲你好'],
    taps:[[33.1,38,13,24],[66.9,38,13,24]],effect:'clink',glyph:['★','◆','★◆'],beats:[2,0,1,1,2,0,2],
    reply:['Crack! I think I can see a little horn.','啪！好像看到一隻小小的角了。']},
   {line:['Hello, little sister! Choose her first hat and her first adventure.','妹妹，你好！替她挑第一件頭飾，陪她做第一件事。'],
    hint:['She’ll wear it in our nest too.','回到小龍巢穴，她也會戴着你選的頭飾。'],
    left:['Crown','頭飾'],right:['First','初體驗'],start:[0,0],verb:['Keep this ending','夾上書籤'],night:['#28204d','#644891','#ec8774'],
    choices:[[['Star','星星'],['Bow','蝴蝶結']],[['Sparks','小火花'],['Nap','午睡']]]}
  ],
  endings:[
   ['Her first sneeze made five tiny sparks. She tried to count them with her nose.','她第一個噴嚏打出五朵小火花，還想用鼻子一朵朵數。'],
   ['A spark tickled her ribbon. We heard her first giggle.','小火花輕碰她的蝴蝶結。我們聽到妹妹第一次笑了。'],
   ['She fell asleep in her little crown. I sat by her shell until the stars came out.','妹妹戴着星星睡着了。我坐在蛋殼旁邊，等到星星出來。'],
   ['One little bow, two sleepy eyes. We turned the lanterns down together.','一個小蝴蝶結，兩隻睏倦的眼睛。我們一起把燈光調暗。']
  ]}
})()
