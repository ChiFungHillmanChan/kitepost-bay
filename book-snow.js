// The star flake in Mallow's mittens. Four shares really add to five.
// The gold diamonds on both sides meet at the seams of a split snowflake.
const snowBook=(()=>{
 const white='#fffef3',blue='#41a5fd',ice='#9cefff',plum='#613d8e',dark='#283969',pink='#f04d7c',gold='#ffb52e',lemon='#ffed8a',choc='#743835',cream='#fff0cf'
 const pair=[-1,1],half=Math.PI/2,tau=Math.PI*2
 function penguin(k){
  const {orb,wire,part}=k
  for(let s of pair)orb(gold,s*.232,.103,.197,.478,.194,.513)
  orb(dark,0,.646,-.036,1.142,1.266,.861)
  orb(white,0,.551,.113,.973,.962,.786)
  orb(dark,0,1.178,-.046,1.202,1.111,.973)
  for(let s of pair){
   orb(cream,s*.185,1.101,.239,.667,.805,.639)
   orb('#241f46',s*.223,1.181,.536,.139,.214,.094)
   orb(white,s*.223-.021,1.216,.578,.062,.059,.029)
   orb(pink,s*.361,1.029,.512,.146,.089,.08)
   orb(dark,s*.531,.614,-.034,.254,.704,.419,0,0,s*.419)
  }
  part('o',gold,0,1.046,.588,.317,.183,.321)
  k.cir(pink,0,.801,.052,1.184,.184,1.031)
  k.box(pink,.223,.588,.526,.225,.586,.142,0,0,.177)
  for(let j=0;j<3;j++)k.box(lemon,.251-.022*j,.39+.108*j,.606,.224,.054,.047,0,0,.179)
  for(let j=-1;j<=1;j++)k.leaf(dark,j*.128,1.687,0,.158,.361,.19,0,0,-j*.452)
 }
 function cocoa(k,s,c){
  const {cir,orb,box,wire,at}=k
  cir(plum,0,.09,0,1.27,.138,1.274)
  k.part('t',c,0,.74,0,1.811,1.417,1.806,Math.PI)
  for(const r of [0,1]){
   cir(cream,0,.171+r*1.151,0,1.378+r*.431,.114,1.378+r*.431)
   cir(gold,0,.238+r*1.007,0,1.421+r*.362,.061,1.419+r*.362)
  }
  cir(white,0,1.429,0,1.85,.114,1.85)
  cir(choc,0,1.493,0,1.67,.073,1.67)
  for(let j=0;j<9;j++){
   const q=tau*j/9
   orb('#ad6340',.686*Math.sin(q),1.528,.686*Math.cos(q),.178,.043,.154)
  }
  for(let j=0;j<10;j++){
   const p=(j-5)*.354
   orb(c,(.821+.418*Math.cos(p))*s,.798+.43*Math.sin(p),0,.182,.233,.188)
  }
  for(let j=-2;j<=2;j++){
   const p=j*.725
   at(.819*Math.sin(p),.803,.827*Math.cos(p),()=>foldArt.star(k,0,0,0,j?.148:.301,j?'#fff9d6':lemon),0,p)
  }
 }
 function arms(k,s,c){
  // One half of a snow crystal with three evenly spaced fern ribs.
  for(const j of [-1,0,1]){
   const p=s*half+j*tau/6,dx=Math.sin(p),dy=Math.cos(p)
   const pt=r=>[dx*r,dy*r,0]
   k.wire(...pt(.16),...pt(1.535),.107,c)
   for(const u of pair)for(let l=0;l<2;l++){
    const r=.703+l*.378
    k.wire(...pt(r),dx*(r+.311)+dy*.27*u,dy*(r+.311)-dx*.27*u,0,.097,c)
   }
   k.part('o',white,dx*1.523,dy*1.523,.003,.331,.351,.304,0,0,-p)
  }
  for(const u of pair){
   k.wire(0,0,0,0,u*1.537,0,.073,c)
   k.part('o',gold,0,u*1.472,.026,.313,.424,.221)
  }
  k.orb(white,0,0,0,.375,.391,.348)
 }
 function floor(k){
  const {orb,box,cir,at}=k
  for(let j=-3;j<=3;j++){
   const x=j*1.174,z=-2.086+.232*Math.cos(j*4.968)
   orb(j%2?blue:ice,x,.174,z,2.712,.917,2.076)
   orb(white,x,.306,z,2.539,.918,2.064)
   if(j)for(let l=0;l<2;l++){
    const h=.934+Math.abs(Math.sin(l*4+j))*.849
    k.part('p',l?plum:blue,x+.42*l,h*.415,z,.726,h*1.541,.816)
    k.part('p',ice,x+.42*l,h*.916,z,.485,h*.495,.551)
   }
  }
  for(const u of pair){
   foldArt.pin(k,4.117*u,.015,.568,blue,1.487)
   for(let j=0;j<4;j++){
    const x=u*(1.274+.953*j),z=1.974+.473*Math.cos(j*4)
    at(x,.189,z,()=>{
     for(const v of pair)k.leaf(blue,v*.202,.023,0,.451,.129,.119,0,0,v*.582)
     k.orb(white,0,0,0,.552,.351,.346)
     foldArt.star(k,0,.087,.128,.176,ice)
    },-.262)
   }
  }
 }
 function count({add,joint}){
  for(let j=0;j<5;j++){
   const at=[(j-2)*.958,2.996-.199*Math.cos(2.301*j),-1.643]
   add(k=>{
    k.cir(dark,0,0,0,.929,.131,.93,half)
    k.cir(plum,0,0,.071,.831,.067,.832,half)
    foldArt.star(k,0,0,.132,.338,white)
   },[...at,-.49])
   add(k=>foldArt.star(k,0,0,.194,.387,lemon),f=>j<f.left+f.right+2&&[...at,-.49,0,.1*f.waft])
  }
  for(let j=0;j<3;j++)add(k=>{
   k.cir(pink,0,0,0,.498,.076,.511,half)
   k.box(white,0,.06,.051,.088,.192,.052)
   k.orb(white,0,-.104,.059,.092,.092,.068)
  },f=>f.left+f.right>3+j&&[2.896+j*.48,3.977,-.377,-.467])
  for(const s of pair){
   const mug=joint([s*1.464,.083,.973,-.123,-.199*s])
   add(k=>cocoa(k,s,s>0?blue:pink),null,mug)
   for(let j=0;j<4;j++){
    const u=(j%2?1:-1)*.379,r=(j>1?1:-1)
    add(k=>{
     const sweet=j%2?'#ffc3d4':white
     k.box(sweet,0,0,0,.526,.336,.487)
     for(let a of pair)k.orb(sweet,a*.192,.055,0,.194,.271,.485)
     k.at(0,.172,0,()=>foldArt.star(k,0,0,0,.144,gold),-half)
    },f=>j<=(s>0?f.right:f.left)&&[u,1.738+.029*Math.sin(f.t*2.812+j),.351*r,.046,j*.247,.1*Math.sin(f.t*2.12+j)],mug)
   }
   for(let j=0;j<4;j++)add(k=>k.orb('#ffefdf',0,0,0,.134,.316,.141),f=>{
    const t=(.137+f.t*.672+j*.277)%1
    return [s*(1.144+.51*t)+.186*Math.sin(6*t),2.083+t,1.054,0,0,.401*Math.cos(t*6.44),.883*Math.sin(t*Math.PI)+.052]
   })
  }
 }
 function flake({add}){
  const p=[0,2.374,-.678,-.51]
  add(k=>{
   k.cir(plum,0,0,-.088,4.298,.213,4.298,half)
   k.cir(dark,0,0,.031,4.136,.08,4.136,half)
   for(let j=0;j<30;j++){
    const a=tau*j/30
    k.orb(white,1.92*Math.sin(a),1.92*Math.cos(a),.029,.076,.074,.154)
   }
   for(const u of pair){
    k.part('o',gold,0,u*1.866,.148,.278,.266,.133)
    k.wire(-.247,u*1.899,.173,.249,u*1.899,.173,.047,lemon)
   }
  },p)
  // The three tips of each half point outwards when both cuts meet.
  for(const s of pair)add(k=>arms(k,s,s<0?'#ff95c2':ice),f=>{
   const q=s<0?(f.a-3)*.431:(1-f.b)*.431
   const shift=Math.abs(Math.sin(q))*.705+.058
   return [s*shift,2.331,-.528,-.51,0,q,.915]
  })
 }
 function skyRide(e){
  const {cast,add,joint}=e
  const cloud=joint(f=>[1.096+.847*f.waft,1.846+.32*Math.sin(f.t*2.324-.863),.322,-.171,0,.096*f.waft])
  for(let j=0;j<6;j++)add(k=>{
   k.orb(j%2?gold:lemon,0,0,0,1.057,.141,.221)
   foldArt.star(k,-.245,0,0,.202,j%2?white:pink)
  },f=>[-1.275-j*.593,-.134-.134*j+.241*Math.cos(f.t*3.145-.674*j),0,0,0,.19,.854-j*.092],cloud)
  add(k=>{
   foldArt.star(k,0,0,0,1.791,gold)
   foldArt.star(k,0,0,.092,1.611,lemon)
   foldArt.eyes(k,0,-.216,.382,1.24)
  },f=>!f.left&&[0,-.194,.223,-.24,0,.241*f.waft],cloud)
  add(k=>{
   k.cir(plum,0,0,-.171,2.754,.236,2.754,half)
   k.cir(blue,0,0,-.067,2.646,.112,2.646,half)
   for(const s of pair)k.at(0,0,.111,()=>arms(k,s,ice))
   k.orb(ice,0,0,.211,1.219,1.054,.437)
   foldArt.eyes(k,0,-.048,.442,1.073)
  },f=>!!f.left&&[0,-.161,.148,-.321,0,-.304*f.waft],cloud)
  add(k=>{
   k.box(plum,0,.861,.389,1.399,.148,.588)
   k.box(gold,0,.93,.391,1.433,.057,.589)
   for(const u of pair)k.orb(lemon,.714*u,.91,.46,.184,.222,.332)
  },null,cloud)
  // On the first trip the little passenger can look back at the hotel.
  const bird=joint(f=>!f.right&&[0,.974,.332,-.121,0,-.069*f.waft],cloud)
  add(penguin,null,bird)
  add(k=>cocoa(k,1,pink),f=>!!f.right&&[0,.947,.317,-.103,-.291,.02*f.waft,.736],cloud)
  add(k=>penguin(k),f=>!!f.right&&[4.117,.227,.568,-.324,-.476,.041*f.waft,1.28])
 }
 function scene(e,draft){
  const {add,cast}=e
  add(floor)
  cast(1,[-4.117,.235,.568,0,.265,0,.927],f=>({pitch:-.394,turn:.234,wave:Math.max(f.pop,.271*f.cheer),cheer:f.end?.511:0}))
  if(draft.page<2)add(penguin,f=>[4.117,.232,.568,-.285,-.384,.091*f.waft,1.266])
  else add(k=>{
   k.orb(ice,0,.623,0,1.954,1.634,1.95)
   for(let j=-2;j<=2;j++)k.box(white,.303*j,.981,.466-.101*j*j,.343,.378,.493)
   k.orb(white,0,.436,.895,1.124,1.204,.503)
   k.orb(dark,0,.362,1.047,.883,1.037,.31)
   k.orb(gold,0,.3,1.161,.617,.876,.187)
   k.box(white,-.532,.704,.789,.25,.222,.182)
   k.box(pink,.595,1.816,0,.097,1.47,.093)
   k.box(pink,.877,2.216,.02,.748,.438,.106)
   foldArt.star(k,.824,2.237,.114,.177)
  },f=>!f.right&&[4.117,.227,.568,0,-.294])
  if(draft.page===2)add(k=>{
   k.part('t',white,0,.993,0,.814,1.637,.813)
   k.cir(pink,0,1.132,0,.698,.257,.697)
   k.cir(plum,0,1.744,0,.844,.176,.859)
   k.cir(lemon,0,2.047,0,.531,.536,.535)
   k.part('p',pink,0,2.496,0,1.023,.574,1.029)
   for(const s of pair)k.box(blue,.298*s,2.034,0,.073,.539,.069)
  },f=>!!f.right&&!f.left&&[-2.635,0,-2.081])
  ;[count,flake,skyRide][draft.page](e)
 }
 function token(k,v){
  if(v%2)foldArt.star(k,0,.608,0,.886,gold)
  else k.at(0,.607,0,()=>{for(let u of pair)arms(k,u,blue)},-.173,0,0,.536)
  k.at(0,.346,.444,()=>v>2?cocoa(k,1,pink):penguin(k),-.132,0,0,.587)
 }
 return {en:'A star for two',zh:'兩個人的流星',sky:['#201c62','#7450c7','#81f4f1'],rim:'#73fafa',scene,token,
  pages:[
   {line:['Light five stars. Put one marshmallow in either mug for each star.','點亮五顆星星吧。每顆要一粒棉花糖，兩杯合起來數。'],
    hint:['Count both mugs. Five in all. Even the smallest share is one.','兩杯合共有五粒，每杯至少有一粒。你想怎樣分？'],
    left:['Berry','莓果杯'],right:['Ice','冰杯'],start:[0,1],count:[4,4],verb:['Stir','攪拌'],
    solve:([a,b])=>a+b===3,
    explain:([a,b])=>t((a+1)+' + '+(b+1)+' = '+(a+b+2)+'. '+(a+b<3?'Add a little more.':'Take a few out.'),(a+1)+' + '+(b+1)+' = '+(a+b+2)+'。'+(a+b<3?'加多一點。':'拿走一些。')),
    describe:([a,b])=>t('Both mugs hold '+(a+b+2)+' marshmallows.','兩杯一共有'+(a+b+2)+'粒棉花糖。')},
   {line:['Our star froze! Turn both halves. Join the golden diamonds at the top and bottom.','星星結冰了！轉動兩邊，讓金色菱形在正上方和正下方碰頭。'],
    hint:['Both cut edges stand straight up. Try 4 on the left and 2 on the right.','兩條直邊都要豎起來。左邊試試第 4 格，右邊第 2 格。'],
    describe:([a,b])=>[a-3,1-b].map(n=>!n?t('Upright','垂直'):n<0?t('Leans right','向右斜'):t('Leans left','向左斜')).join(' · '),
    drag:(pt,v)=>{
     const angle=u=>Math.atan2((u.at(-.644)-2.354)*paperBook.cos,u.x)
     return q=>{
      const a=angle(q)-angle(pt),step=Math.atan2(Math.sin(a),Math.cos(a))/.431
      return pt.x<0?[v[0]+step,null]:[null,v[1]-step]
     }
    },
    left:['Rose','桃紅'],right:['Blue','冰藍'],start:[1,4],target:[3,1],verb:['Join','合起來']},
   {line:['A shooting star at our window! Choose a sled and a passenger.','流星來到窗邊了！選一架雪橇，再看看要載誰。'],
    hint:['Try flying over the igloo or sending a drink from the hotel.','試試飛越雪屋，或是把酒店的熱飲送出去。'],
    left:['Sled','雪橇'],right:['Load','乘客'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Star','星星'],['Snow','雪花']],[['Pipkin','企鵝仔'],['Cocoa','熱朱古力']]]}
  ],
  endings:[
   ['Pipkin rode the star past our window twice. The second time we waved with both paws.','企鵝仔乘着流星，在窗外飛過兩次。第二次，我們用兩隻手揮手！'],
   ['One flake carried Pipkin all the way home. Snow tickled my nose.','一片雪花把企鵝仔送到家。雪飄在我的鼻子上，癢癢的！'],
   ['Hot cocoa for the lighthouse keeper! We saw a light blink back.','給燈塔管理員的熱朱古力！遠處的燈閃了一下，答謝我們。'],
   ['It was the first snowflake to deliver a warm drink. Not a drop spilled.','這是第一片送熱飲的雪花，一滴也沒有灑出來。']
  ]}
})()
