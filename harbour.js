// Sunwharf buildings are drawn around their door axes. A single cutaway
// owns the shell, rooftop sign and window displays of each building.
function harbourHouse(kit,id,style){
 const {at,box,cir,part,orb,wire,cream,milk,cedar,wood,ink,red,gold,patch,shield}=kit
 const [x,z]=doors[id],post=id==='post',bun=id==='bakery',jobs=id==='jobs'
 const home=id==='cottage',big=post||bun,design=home&&style.house,theme=home?style.theme:0
 const w=big?7.85:4.68,d=big?5.12:2.81,h=big?3.75:2.64
 const accent=post?'#339fef':bun?'#fc6261':jobs?'#9270ce':design?.color||'#28bca3'
 const trim=post?'#285498':bun?'#b83d46':jobs?'#593b91':theme===1?'#a4345a':theme===2?'#403575':'#10756e'
 const body=post?'#ffdf8b':bun?'#ffebc7':jobs?'#f2e5ff':theme===1?'#ffe1cc':theme===2?'#eae8ff':'#fff3d3'
 const glaze=post?'#88dbff':bun?'#ff9e8d':jobs?'#c9aeff':theme===1?'#ff9aaf':theme===2?'#aea5fc':'#7cf6ce'
 const brass='#d48228',yellow='#ffcf4d',sky='#6cdbf2'
 const disc=(col,x,y,z,r,t=.12)=>cir(col,x,y,z,r,t,r,Math.PI/2)
 function arch(c,u,y,v,width,height,depth){
  const cap=y+height-width/2
  box(c,u,(cap+y)/2,v,width,cap-y+.02,depth)
  disc(c,u,cap,v,width,depth)
 }
 function light(u,y,v,s){
  at(u,y,v,()=>{
   wire(0,.65,-.4,0,.65,0,.11,cedar);cir(cedar,0,.46,0,.096,.39,.096)
   orb(bun?'#ed4042':'#ffb330',0,0,0,.64,.84,.63)
   for(let i of [-1,1]){
    cir(cedar,0,.4*i,0,.36,.13,.36)
    cir(yellow,0,.26*i,0,.526,.061,.522)
   }
   orb(cream,-.115,.08,.28,.11,.23,.064)
   cir(gold,0,-.559,0,.128,.315,.128)
  },0,0,0,s)
 }
 function shopfront(){
  // Lacquer plinth, wrapping cornices, wooden posts and a pair of shop windows.
  const wd=big?2.04:1.461,ht=big?2.968:2.023,inner=wd-.151
  const split=streetOpening(kit,0,0,inner,ht-.086,wd-.27)
  split(cedar,.16,-d/2,w+.19,.3,d+.11)
  split(body,h*.5+.13,-d/2,w,h-.22,d)
  box(body,0,(h+ht)/2,-d/2,inner,h-ht+.182,d)
  split(accent,.36,-d/2,w+.17,.22,d+.17)
  split(cream,.53,-d/2,w+.17,.12,d+.17)
  box(brass,0,h-.34,-d/2,w+.17,.12,d+.17)
  box(cream,0,h-.16,-d/2,w+.17,.27,d+.17)
  for(let side of [-1,1]){
   let u=side*(w/2-.045)
   box(trim,u,h/2,-.026,.218,h,.231)
   cir(cream,u,h*.54,.06,.235,h*.8,.231)
   for(let y of [.42,h-.52])cir(gold,u,y,.06,.353,.199,.353)
   u=side*w*.315
   const bw=big?1.92:1.05,bh=big?2.24:1.37
   if(design?.deco===6){
    disc(trim,u,1.425,.11,1.208);disc(gold,u,1.425,.198,1.04);disc(sky,u,1.425,.258,.934)
   }else{
    arch(trim,u,.76,.069,bw+.2,bh+.17,.21)
    arch(cream,u,.815,.156,bw,bh,.18)
    arch('#3a83a4',u,.914,.229,bw-.194,bh-.2,.118)
    arch(bun?'#ffbb61':sky,u,.951,.292,bw-.28,bh-.34,.074)
    wire(u-bw*.23,1.19,.34,u+bw*.17,1.66,.34,.111,'#fff7d9')
   }
   box(milk,u,.84+bh*.51,.37,bw*.86,.086,.073)
   box(milk,u,.84+bh*.51,.37,.087,bh-.19,.068)
   box(cedar,u,.756,.238,bw+.27,.143,.68)
   box(wood,u,.824,.257,bw+.215,.108,.643)
   if(bun){
    for(let k of [-1,1])at(u+.473*k,.903,.41,()=>{
     for(let i=0;i<(side===k?2:1);i++){
      cir(brass,0,.151+i*.31,0,.798,.316,.773)
      cir('#ffbb55',0,.162+i*.31,0,.815,.16,.794)
     }
     for(let j of [-1,0,1]){
      const y=(side===k?.674:.35)
      orb(cream,.213*j,y,-.136*(j%2),.41,.347,.351)
      orb('#ffba67',.213*j,y+.164,-.136*(j%2),.111,.074,.12)
     }
    })
   }else{
    for(let j=-2;j<=2;j++){
     const U=u+j*bw/5.3
     orb('#48a350',U,.936,.403,bw*.278,.36,.362)
     orb(j%2===0?'#ff739e':cream,U,1.107+.08*(j%2),.486,bw*.211,.261,.262)
     orb(gold,U,1.118,.601,.093,.103,.067)
    }
   }
   if(big)light(side*1.364,2.27,.55,.99)
  }
  // Build a hollow arch with a pair of uprights and mitred sections.
  // The old solid badge filled the doorway once the panel swung in.
  const cap=ht-wd*.5-.012
  for(const [c,t,v,deep] of [[cedar,.231,.073,.442],[yellow,.148,.24,.211],[trim,.092,.335,.129]]){
   const radius=inner*.5+t*.5
   for(const f of [-1,1])box(c,radius*f,cap*.5,v,t,cap+.027,deep)
   for(let j=0;j<16;j++){
    const angle=(j+.5)*Math.PI/16
    box(c,radius*Math.cos(angle),cap+radius*Math.sin(angle),v,t,.203*(radius+t*.5),deep,0,0,angle)
   }
  }
  kit.hinge(x,z,wd/2-.097,()=>{
   arch(accent,0,.08,.459,wd-.194,ht-.189,.12)
   disc(cream,0,ht*.697,.546,wd*.486)
   disc('#3785ab',0,ht*.697,.617,wd*.396)
   disc(sky,0,ht*.697,.659,wd*.333)
   for(let j of [-1,1]){
    box(trim,j*wd*.194,ht*.258,.556,wd*.306,ht*.27,.07)
    box(accent,j*wd*.194,ht*.264,.594,wd*.236,ht*.221,.039)
   }
   orb(gold,wd*.302,ht*.465,.563,.232,.228,.21)
  },1)
  box(cedar,0,.104,.525,wd+.444,.215,.787)
  box('#f6b86b',0,.213,.55,wd+.4,.084,.728)
  // Individual striped canvas ribs, with matching rounded valance.
  if(big||design?.deco===7){
   const n=big?13:9
   for(let i=0;i<n;i++){
    const dx=(w+.42)/n,u=(i-(n-1)/2)*dx,c=i%2?milk:accent
    box(c,u,h-.173,.633,dx+.006,.157,1.444,.455)
    box(c,u,h-.584,1.238,dx,.264,.151)
    orb(c,u,h-.71,1.236,dx,.303,.174)
   }
  }
 }
 function letter(){
  for(let s of [-1,1])for(let i=0;i<3;i++){
   const u=s*(2.297-.206*i),y=.633-.493*i
   orb('#8ac7ea',u,y-.069,0,2.353-.342*i,.56,.47,0,0,s*(.63-.157*i))
   orb(milk,u,y,.076,2.444-.391*i,.493,.49,0,0,s*(.63-.157*i))
  }
  box('#923c32',0,0,0,3.35,2.276,.412)
  box(gold,0,.074,.106,3.29,2.22,.44)
  box(milk,0,.078,.232,3.012,1.927,.311)
  for(let s of [-1,1]){
   wire(s*1.434,.973,.418,0,-.123,.418,.152,red)
   wire(s*1.434,-.797,.418,s*.384,-.017,.418,.062,'#ebaa56')
  }
  disc('#bd393f',0,-.161,.519,.708);disc(red,0,-.135,.596,.61)
  box(yellow,0,-.103,.693,.252,.252,.086,0,0,.786)
 }
 function bakery(){
  // A pineapple bun over a striped canopy and two stacks of bamboo steamers.
  for(let s of [-1,1]){
   orb('#bd6133',s*1.706,.14,-.027,1.241,1.294,.87)
   orb('#f4903b',s*1.71,.226,.126,1.18,1.236,.796)
   for(let i=0;i<2;i++)orb(cream,s*(1.729+.268*i),.341,.518,.124,.596,.093,0,0,-s*.41)
  }
  orb('#a45129',0,0,0,3.47,2.53,1.65)
  orb('#f4922c',0,.156,.14,3.376,2.39,1.68)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const u=i*.543+j%2*.259,v=j*.417,r=(u/1.69)**2+(v/1.2)**2
   if(r>.845)continue
   orb((j+i)%2?'#ffcd54':'#ffd96f',u,v+.212,.219+Math.sqrt(1-r)*.774,.568,.435,.224,-v*.65,u*.44)
  }
  for(let s of [-1,1]){
   orb(ink,s*.488,.028,1.14,.154,.246,.108)
   orb(milk,s*.488-.025,.078,1.195,.067,.076,.047)
   orb('#fa7b61',s*.843,-.209,1.055,.324,.152,.099)
   wire(0,-.361,1.125,s*.18,-.267,1.125,.068,cedar)
  }
 }
 function bigRoof(){
  box(trim,0,h+.028,-d/2,w+.92,.435,d+.344)
  box(cream,0,h+.215,-d/2,w+1.012,.294,d+.427)
  if(post){
   for(let i=0;i<6;i++){
    const q=i/6,u=w+1.089-q*2.27,v=d+.917-q*4.33
    const y=h+.389+q*2.649
    box(trim,0,y,-d/2,u,.513,v,.023)
    box(accent,0,y+.128,-d/2,u+.043,.438,v+.064,.023)
    for(let j=-5;j<=5;j++){
     const a=u*j/11,b=-d/2+v/2-.137
     orb(i===0?'#66c7ff':'#53b7f5',a,y+.273,b,u/10.785,.291,.437)
    }
   }
   for(let s of [-1,1]){
    const X=s*3.375
    wire(s*2.913,h+2.965,-d/2,X,h+3.433,-d/2,.249,gold)
    orb(gold,X,h+3.453,-d/2,.367,.367,.367)
   }
   box(cream,0,h+2.931,-d/2,6.441,.25,.553)
   at(0,h+1.879,.142,letter,-.442)
  }else{
   box(trim,0,h+.511,-d/2,w+.913,.627,d+.707)
   for(let i=-5;i<=5;i++){
    const u=i*.783
    orb(accent,u,h+.967,-d/2,.991,1.02,d+1.043)
    orb('#ffebc2',u,h+.72,.196,.796,.434,.284)
   }
   for(let i=-3;i<=3;i++){
    const X=i*.881
    orb('#ffc388',X,h+1.566,-d/2,.914,1.322,d-.832)
    orb(milk,X,h+1.976,-d/2,.963,.77,d-.72)
    if(i%2===0){
     orb('#ed364d',X,h+2.554,-d/2+.209,.755,.758,.751)
     orb('#ffb4a7',X-.152,h+2.733,-d/2+.473,.213,.133,.115)
     wire(X,h+2.863,-d/2+.2,X+.188,h+3.239,-d/2+.139,.094,'#599143')
     orb('#75bf3c',X+.316,h+3.077,-d/2+.172,.547,.226,.289,0,0,.442)
    }
   }
   at(0,h+1.633,.204,bakery,-.384)
  }
 }
 function smallRoof(){
  const r=w+.672
  box(trim,0,h,-d/2,r,.27,d+.58)
  box(yellow,0,h+.142,-d/2,r+.043,.142,d+.639)
  if(jobs){
   for(let i of [-1,1]){
    const X=i*1.824
    cir(cream,X,h+.677,-1.57,1.426,1.461,1.498)
    cir(trim,X,h+1.322,-1.57,1.744,.267,1.712)
    part('p',accent,X,h+1.962,-1.57,1.817,1.116,1.824)
    orb(yellow,X,h+2.568,-1.57,.321,.383,.325)
   }
   box(accent,0,h+.452,-1.327,r,.569,3.473)
   for(let j=-2;j<=2;j++)box(glaze,j*.966,h+.837,-1.324,.541,.548,3.439)
   at(0,h+1.222,.266,()=>{
    for(let j=0;j<10;j++)at(0,0,0,()=>box(brass,0,1.364,0,.426,.555,.284),0,0,j*Math.PI/5)
    disc(trim,0,0,.065,2.677)
    disc(yellow,0,0,.16,2.412)
    disc(cream,0,0,.258,2.019)
    for(let j=0;j<12;j++)at(0,0,0,()=>box(cedar,0,.842,.345,.104,.162,.056),0,0,j*Math.PI/6)
    wire(0,0,.398,.399,.312,.398,.138,trim)
    wire(0,0,.405,-.259,.581,.405,.113,trim)
    disc(red,0,0,.475,.227)
   },-.506)
   return
  }
  const shape=design?.f||0
  if(shape===1){
   for(let s of [-1,1]){
    box(body,s*.862,h+.824,-1.383,1.932,1.055,2.9)
    box(trim,s*1.326,h+1.03,-1.391,3.559,.31,3.748,0,0,-s*.598)
    for(let i=-3;i<=3;i++)orb(accent,s*1.298,h+1.18,-1.391+i*.517,3.533,.368,.591,0,0,-s*.598)
   }
   box(body,0,h+1.551,-1.382,1.213,.814,2.88)
  }else if(shape===2){
   for(let j=0;j<3;j++){
    const v=h+.495+j*.673
    part('t',accent,0,v,-1.42,r-j*.976,.833,3.74-.73*j)
    cir(glaze,0,v-.293,-1.42,r-j*.973,.174,3.77-.73*j)
   }
  }else{
   orb(trim,0,h+.275,-1.401,r+.268,2.041,4.222)
   for(let i=-4;i<=4;i++)orb(accent,i*.563,h+.308,-1.419,.971,3.305-.119*i*i,4.268-.052*i*i)
   for(let i=-4;i<=4;i++)orb(i%2?milk:glaze,i*.561,h+.194,.429-.021*i*i,.626,.433,.44)
   cir(wood,1.684,h+1.352,-1.79,.591,1.446,.657)
   cir(cream,1.684,h+2.057,-1.79,.799,.283,.818)
   cir(trim,1.684,h+2.207,-1.79,.581,.083,.583)
  }
  if(design?.deco===8){
   cir(cedar,-1.347,h+1.921,-1.264,.094,2.292,.092)
   box(red,-.88,h+2.811,-1.264,.932,.518,.122)
  }
  at(0,h+.961,.516,()=>{
   disc(trim,0,0,0,2.041);disc(yellow,0,0,.106,1.869);disc(milk,0,0,.19,1.625)
   if(design?.patch)patch(design.patch,0,0,.283,1.127)
   else {
    for(let i of [-1,1])orb(red,i*.217,.187,.303,.644,.538,.176,0,0,i*.13)
    box(red,0,-.067,.263,.74,.739,.165,0,0,Math.PI*.25)
    orb('#ffd4af',-.252,.266,.41,.162,.092,.097)
   }
  },-.544)
  if(theme===1)at(0,h+2.464,-1.265,()=>{
   part('t','#fa3e57',0,0,0,1.299,1.148,1.28,Math.PI)
   for(let j=0;j<5;j++)at(0,.597,0,()=>orb('#4fa24e',.283,0,0,.776,.228,.527,0,0,-.361),0,j*1.257)
   for(let i=-1;i<=1;i++)orb(cream,i*.339,.144-Math.abs(i)*.243,.519,.122,.196,.082)
  },-.295)
  if(theme===2)at(0,h+2.817,-1.357,()=>{
   for(let j=0;j<=9;j++){
    const a=1.263+j*.427,r=.097+.369*Math.sin(j*.349)
    orb(yellow,.713*Math.cos(a),.713*Math.sin(a),0,r+.093,r+.093,.332)
   }
   box(yellow,.519,.232,0,.399,.398,.135,0,0,.785)
  },-.508)
 }
 shield(x,z-d/2,w/2+.53,big?9:6.82,()=>at(x,0,z,()=>{
  shopfront()
  if(big)bigRoof()
  else smallRoof()
 }))
}

// A pearl midway. All fixed details live in the terrain batch, including
// the stationary face of the wheel. Only axles, seats and ducks move.
function pearlMidway(kit){
 const {at,box,cir,part,orb,leaf,wire,cream,milk,cedar,wood,ink,shield}=kit
 const pink='#f85880',rose='#bc3163',honey='#ffbd39',sea='#1db6bb',violet='#7060cf',blue='#29618e',deep='#493477'
 const colors=[pink,honey,sea,violet],tau=Math.PI*2
 const wheelX=29,wheelY=5.639,wheelZ=8.5,radius=4.079
 function fan(color,x,y,z,k=1){
  at(x,y,z,()=>{
   for(let i=-2;i<=2;i++)at(0,0,0,()=>{
    orb(i%2?cream:color,0,.28,0,.3,.69,.22)
   },0,0,i*.44)
   orb(honey,0,0,.095,.41,.18,.16)
  },-.47,0,0,k)
 }
 function pearl(x,y,z,k=1){
  at(x,y,z,()=>{
   orb('#ffd5be',0,-.06,-.03,1.72,1.69,1.09)
   orb(milk,0,.01,0,1.67,1.68,1.12)
   for(let s of [-1,1]){
    orb(ink,s*.276,.022,.554,.128,.208,.069)
    orb(milk,s*.276-.022,.066,.594,.045,.059,.044)
    orb('#fb8a86',s*.474,-.118,.474,.226,.118,.071)
    wire(0,-.219,.55,s*.106,-.152,.55,.056,ink)
   }
   orb('#fffde6',-.341,.442,.44,.21,.128,.072,0,0,.36)
  },-.55,0,0,k)
 }
 function balloons(x,y,z){
  for(let j=-1;j<=1;j++){
   let u=x+j*.385,h=y+.91-j*j*.3
   wire(x,y-.38,z,u,h,z,.035,cream)
   orb(colors[j+1],u,h,z,.54,.72,.54)
   orb(milk,u-.079,h+.14,z+.218,.103,.177,.055)
  }
 }
 // A low west crossing to Star Pier. Its cap lamps sit outside the
 // shoreline boundary and the broad planks lead right to the approach.
 shield(1.2,16.45,1.48,2.8,()=>{
  for(let i=0;i<19;i++)box(i%3?'#f5b76b':'#ffc982',2.697-i*.661,-.033,16.45,.647,.217,3.267)
  for(let s of [-1,1]){
   const z=16.45+s*1.581
   for(let j=0;j<5;j++){
    const x=1.037-j*2.644
    cir(cedar,x,.186,z,.278,1.426,.283)
    cir(blue,x,.605,z,.324,.451,.326)
    cir(cream,x,.788,z,.343,.084,.346)
    orb(honey,x,.997,z,.361,.37,.362)
    wire(x,.723,z,x-1.322,.378,z,.078,milk)
    wire(x-1.322,.378,z,x-2.644,.723,z,.078,milk)
   }
   cir(blue,.837,1.581,z,.148,2.176,.149)
   orb(honey,.837,2.537,z,.31,.314,.314)
   for(let i=0;i<5;i++)box(i%2?milk:sea,.712-i*.229,2.042,z,.238,.677-.08*i,.085)
   at(.584,2.075,z+.088,()=>{
    for(let i=0;i<5;i++)at(0,0,0,()=>part('p',honey,0,.159,0,.273,.33,.072),0,0,i*tau/5)
   })
  }
  for(let x of [1.963,2.684])for(let s of [-1,1])box(cream,x,.106,16.45+s*.294,.158,.054,.771,0,-s*.633)
 })
 shield(wheelX,wheelZ,5,11,()=>{
  box(deep,wheelX,.186,6.645,9.19,.364,3.181)
  for(let i=-5;i<=5;i++)box(i%2?sea:cream,wheelX+.824*i,.428,6.647,.821,.188,3.267)
  for(let s of [-1,1])for(let z of [5.79,7.71]){
   const x=wheelX+s*3.1
   wire(x,.56,z,wheelX,wheelY,7.31,.392,deep)
   wire(x,.56,z+.178,wheelX,wheelY,7.49,.194,sea)
   cir(violet,x,.83,z,.83,.84,.83);cir(honey,x,1.22,z,.78,.15,.78)
  }
  // The pearl faces the camera while the illuminated ring turns behind it.
  cir(blue,wheelX,wheelY,7.78,1.94,1.44,1.94,Math.PI/2)
  at(wheelX,wheelY,wheelZ+1,()=>{
   cir(rose,0,0,0,2.72,.26,2.72,Math.PI/2)
   cir(honey,0,0,.146,2.57,.19,2.57,Math.PI/2)
   cir(sea,0,0,.282,2.29,.13,2.29,Math.PI/2)
   for(let i=0;i<20;i++){
    const a=i*tau/20
    part('lu',cream,1.2*Math.cos(a),1.2*Math.sin(a),.288,.119,.119,.099)
   }
   for(let i=-3;i<=3;i++)at(0,-.46,.38,()=>{
    orb(i%2?pink:'#ff9dae',0,.981,0,.714,1.77,.36)
   },0,0,i*.411)
  },-.49)
  pearl(wheelX,wheelY+.24,wheelZ+1.581)
 })
 // Duck pool with a shallow tiled lip and tiny splashes.
 const pool=(c,y,w,d)=>cir(c,22,y,21.89,w,.093,d)
 pool(blue,.07,6.57,4.76);pool(sea,.153,6.46,4.66);pool(cream,.194,6.18,4.39);pool('#45d6d4',.224,5.91,4.12)
 for(let j=0;j<28;j++){
  const a=j*tau/28,x=22+3.135*Math.sin(a),z=21.89+2.252*Math.cos(a)
  box(j%2?milk:'#8ae3ec',x,.251,z,.551,.163,.358,0,a)
  if(j%2)box(milk,22+2.139*Math.sin(a),.283,21.89+1.459*Math.cos(a),.399,.019,.069,0,a)
 }
 // Striped parasols, linen mats and beach toys. Keep the treasure tray clear.
 for(let [i,x] of [3.91,15,28.5,34].entries())shield(x,22,1.8,3.5,()=>{
  const color=colors[i]
  at(x,0,22,()=>{
   cir(wood,0,1.33,0,.164,2.66,.164)
   part('p',color,0,2.562,0,3.57,1.432,3.57)
   for(let j=0;j<12;j++)at(0,0,0,()=>{
    const c=j%2?color:milk
    wire(0,3.242,0,1.696,1.88,0,.087,cream)
    orb(c,1.685,1.847,0,.34,.553,.927)
    if(j%2===0)leaf(milk,1.062,2.47,.02,1.949,.19,.535,0,0,-.665)
   },0,j*tau/12)
   orb(honey,0,3.276,0,.269,.268,.269)
  },0,0,0,.904)
  if(i!==2)at(x+.44,.028,23.188,()=>{
   box(cream,0,0,0,2.281,.026,1.241)
   for(let j of [-2,2])box(color,j*.417,.019,0,.177,.023,1.238)
  },0,.406)
 })
 // A sunshade over the existing mirror bench and a ring buoy above the rental hut.
 if(S.n<8&&!S.craft?.pane)shield(18,11,1.68,3.1,()=>{
  for(let s of [-1,1])box(blue,18+s*1.471,1.23,10.6,.143,2.48,.16)
  for(let i=-3;i<=3;i++){
   box(i%2?milk:sea,18+.492*i,2.63,10.73,.496,.126,1.469,.232)
   orb(i%2?milk:sea,18+.492*i,2.394,11.408,.499,.377,.183)
  }
 })
 shield(10.8,21.7,3,6.5,()=>at(10.8,4.435,23.23,()=>{
  cir(blue,0,0,0,2.025,.231,2.025,Math.PI/2)
  for(let j=0;j<16;j++)at(0,0,.151,()=>orb(j%4<2?pink:milk,0,.781,0,.475,.433,.422),0,0,j*tau/16)
  fan(honey,0,-.286,.231,1.3)
 },-.549))
 if(S.detail){
  // Sand turrets and flags beyond the playable strand.
  for(let [x,z] of [[3.81,25.92],[35.16,24.94],[5.34,10.56]])at(x,-.166,z,()=>{
   for(let i=-1;i<=1;i++){
    const u=i*.549,y=i?.542:.91
    part('t','#f1af5a',u,y/2,0,.791,y,.777)
    cir('#ffd781',u,y,0,.671,.152,.671)
    for(let s of [-1,1])box('#ffd781',u+.22*s,y+.142,.125,.175,.202,.205)
   }
   wire(0,.91,0,0,1.91,0,.069,cedar)
   box(pink,.258,1.753,0,.561,.302,.083)
  })
  balloons(34.42,1.832,9.6)
 }
 return (start,finish)=>{
  // Keep the canopy in one batch. When looking back across the
  // carousel, hide the whole row instead of clipping its nearest fronds.
  const palms=start()
  for(let x of [4,8,12,16,20,35,38])shield(x,4,2,5,()=>at(x,0,4,()=>{
   for(let j=0;j<7;j++){
    const u=.344*Math.sin(j*.562)
    part('t',j%2?'#b86136':'#c47c3d',u,.242+.428*j,0,.533-j*.023,.548,.48,0,0,-.364*Math.cos(j*.562))
   }
   for(let j=0;j<9;j++)at(-.16,3.031,0,()=>{
    const c=['#339d6a','#75c33d','#2fbc71'][j%3]
    leaf(c,.66,.323,0,2.08,.473,.923,0,0,.461)
    leaf(c,1.527,.266,0,1.531,.341,.772,0,0,-.618)
    wire(0,0,0,1.262,.622,0,.059,'#c7df64')
   },0,j*tau/9,x%2?.17:0,j%2?1:.79)
   for(let j=-1;j<=1;j++)orb(j?wood:honey,.39*j,2.633+.246*j*j,.246,.56,.562,.561)
  },0,0,Math.sin(x)*.086,.986+.18*Math.sin(x*1.176)))
  finish(false,true)
  const ticket=start()
  // A low ticket window beneath the gondolas. The collectible keys sit
  // against the counter instead of disappearing through a shop roof.
  at(31.35,0,11.97,()=>{
   box(rose,0,.59,0,4.12,1.18,2.52)
   for(let j=-4;j<=4;j++)box(j%2?pink:cream,j*.446,.628,1.266,.442,.89,.081)
   box(honey,0,1.19,0,4.32,.23,2.71)
   for(let s of [-1,1])cir(rose,1.875*s,1.92,.347,.246,1.897,.247)
   for(let j=-4;j<=4;j++){
    const x=j*.484,c=j%2?cream:pink
    box(c,x,2.414,.56,.495,.244,1.846,.199)
    orb(c,x,2.192,1.396,.498,.464,.291)
   }
   fan(pink,0,2.409,1.25,1.376)
   for(let j=0;j<6;j++)box(j%2?milk:sea,.065+.146*j,1.37+.071*j,.37,.532,.075,.616)
   if(S.detail)balloons(1.8,2.841,.266)
  })
  ticketCrab(kit)
  finish(false,true)
  const ring=start(wheelX,wheelY,wheelZ),cabins=[],ponies=[],ducks=[]
  // Double truss, individual lamps, dark spokes with thin enamel inlays.
  const point=(a,r,z=0)=>[Math.cos(a)*r,Math.sin(a)*r,z]
  for(let i=0;i<48;i++){
   const a=i*tau/48,b=a+tau/48
   wire(...point(a,radius),...point(b,radius),.224,rose)
   wire(...point(a,3.52),...point(b,3.52),.138,deep)
   wire(...point(a,i%2?radius:3.52),...point(b,i%2?3.52:radius),.082,honey)
   if(i%4===0){
    wire(0,0,0,...point(a,radius),.156,blue)
    wire(0,0,.093,...point(a,3.524,.093),.082,milk)
   }
   part('lu',i%2?cream:'#ffdd42',...point(a,radius,.143),.199,.199,.199)
  }
  finish(true,true)
  // The cabin badge is also the symbol on the player's ticket.
  function crest(c,y,z,k){
   at(0,y,z,()=>{
    cir(honey,0,0,0,.583,.061,.583,Math.PI/2)
    cir(cream,0,0,.034,.49,.054,.49,Math.PI/2)
    if(c===pink||c===sea){
     const n=c===pink?5:4
     for(let i=0;i<n;i++)at(0,0,.069,()=>{
      orb(c===pink?pink:'#51c768',0,.106,0,.155,.207,.064)
     },0,0,(i+.5)*tau/n)
     if(c===pink)orb(honey,0,0,.102,.128,.128,.066)
    }else if(c===violet){
     cir(violet,-.018,0,.081,.381,.052,.381,Math.PI/2)
     cir(cream,.081,.057,.109,.302,.031,.302,Math.PI/2)
     part('lu',honey,.107,.073,.143,.11,.11,.081)
    }else for(let i=0;i<5;i++)at(0,0,.073,()=>part('p',rose,0,.084,0,.172,.243,.071),0,0,tau*i/5)
   },-.153,0,0,k)
  }
  for(let i=0;i<12;i++){
   const c=colors[i%4]
   const seat=start()
   wire(0,.011,0,0,.011,.551,.118,deep)
   orb(honey,0,.013,.532,.227,.225,.237)
   orb(c,0,-.329,.524,1.449,.577,1.231)
   cir(honey,0,-.326,.526,1.542,.103,1.287)
   cir(cream,0,-.625,.519,1.364,.486,1.101)
   for(let j of [-1,1]){
    box(blue,j*.258,-.617,1.025,.492,.457,.068)
    box('#83e0ec',j*.255,-.617,1.066,.429,.428,.041)
    wire(j*.256-.151,-.685,1.093,j*.256,-.471,1.093,.061,milk)
    wire(j*.256-.044,-.722,1.091,j*.256+.062,-.558,1.091,.031,milk)
   }
   orb(c,0,-.918,.53,1.567,.856,1.198)
   for(let j=-2;j<=2;j++)orb(c,j*.242,-1.051+.041*j*j,.903-j*j*.034,.454,.617-.034*j*j,.439)
   cir(honey,0,-.841,.546,1.61,.106,1.276)
   crest(c,-1.102,1.149,.782)
   finish(true,true);cabins.push(seat)
  }
  const merry=start(10,0,9)
  cir(rose,0,.22,0,5.479,.435,5.479)
  cir(cream,0,.463,0,5.26,.174,5.26)
  cir(sea,0,.55,0,4.793,.107,4.793)
  cir(honey,0,2.116,0,.66,3.18,.66)
  finish(true,true)
  const canopy=start(10,0,9)
  part('p',pink,0,4.69,0,5.77,2.35,5.77)
  cir(rose,0,3.57,0,5.68,.26,5.68)
  cir(honey,0,3.69,0,5.77,.16,5.77)
  for(let j=0;j<16;j++)at(0,0,0,()=>{
   const c=j%2?milk:pink
   if(j%2===0)leaf(milk,1.711,4.589,0,3.413,.214,.759,0,0,-.691)
   wire(0,5.89,0,2.816,3.698,0,.116,honey)
   orb(c,2.714,3.425,0,.526,.734,1.143)
   part('lu',j%2?cream:'#ffdf76',2.998,3.458,0,.196,.196,.195)
   if(j%2===0){
    cir(cedar,2.592,2.886,0,.182,.813,.181)
    orb(j%4?honey:pink,2.592,2.826,0,.447,.546,.45)
    cir(honey,2.592,2.812,0,.458,.08,.47)
    cir(rose,2.592,2.439,0,.118,.21,.118)
   }
  },0,j*tau/16)
  fan(honey,0,5.763,0,1.37)
  finish(true,true)
  for(let i=0;i<6;i++){
   const pony=start(),coat=i%2?cream:'#bffcfc',c=colors[i%4]
   cir(honey,0,.185,0,.112,3.281,.112)
   orb(coat,0,0,0,.662,.706,1.271)
   orb(coat,0,.321,.478,.514,.812,.562,.209)
   orb(coat,0,.619,.61,.569,.527,.721)
   orb('#ffb397',0,.537,.867,.496,.341,.341)
   orb(c,0,.264,0,.72,.284,.599)
   for(let s of [-1,1]){
    orb(c,0,.513+.197*s,.31,.394,.479,.296,-.39)
    part('p',coat,s*.144,.913,.526,.194,.302,.238)
    orb(ink,s*.271,.679,.712,.085,.109,.11)
    for(let z of [-1,1]){
     const u=s*.147,v=z*.35
     orb(coat,u,-.309,v,.235,.535,.248,-z*.39)
     orb(cedar,u,-.512,v*1.269,.257,.193,.271)
    }
   }
   orb(c,0,-.013,-.703,.353,.746,.367,.733)
   finish(true,true);ponies.push(pony)
  }
  for(let i=0;i<2;i++){
   const duck=start(),c=i?pink:sea
   orb(cream,0,.17,0,1.241,.674,1.75)
   cir(c,0,.38,0,1.25,.126,1.78)
   cir(wood,0,.454,-.13,.879,.096,1.11)
   orb(honey,0,.737,.591,.819,.789,.78)
   orb('#ff783c',0,.647,.976,.554,.158,.333)
   for(let s of [-1,1]){
    orb(ink,s*.239,.829,.889,.108,.149,.118)
    orb(honey,s*.591,.268,-.073,.204,.411,.672,-.177)
   }
   cir(c,0,1.064,.595,.697,.119,.65)
   orb(c,0,1.121,.57,.532,.336,.534)
   orb(honey,0,1.315,.56,.134,.131,.133)
   for(let j of [-1,1])box(milk,.538*j,.039,-.69,.095,.041,.472,0,-j*.47)
   finish(true,true);ducks.push(duck)
  }
  // The passenger models are built on first boarding. They have open faces
  // and share the real cabin pivots, carousel orbit and duck pond.
  const fleet=new Map(),colours=[pink,violet,sea]
  function carriage(id,c){
   const body=start(),[,rail,front]=rideFittings[id].grip
   if(id==='wheel'){
    // Arch behind the seat. Leave the whole front open above the safety bar.
    box(deep,0,-.255,.151,1.603,.203,1.246)
    orb(c,0,-.312,.128,1.953,.457,1.552)
    box(cream,0,-.109,.071,1.451,.082,1.263)
    box(c,0,-.011,-.181,1.41,.148,.514)
    box(c,0,.281,-.839,1.384,.598,.128)
    for(const s of [-1,1])box(c,s*.657,.145,-.566,.163,.266,.58)
    for(let j=-3;j<=3;j++)at(0,.197,-.887,()=>{
     orb(j%2?c:cream,0,.426,0,.476,.776,.371)
    },0,0,j*.37)
    for(let side of [-1,1]){
     const x=.766*side
     box(c,x,.109,.051,.207,.324,1.213)
     wire(x,.222,-.427,x*.926,1.651,-.452,.099,honey)
     wire(x*.926,1.651,-.452,0,1.844,-.578,.102,honey)
     wire(x,.161,.473,x,rail,front,.083,deep)
     orb(honey,x,rail,front,.153,.151,.155)
     for(let j=0;j<4;j++)part('lu',cream,x,.443+j*.331,-.421,.143,.141,.155)
    }
    wire(-.773,rail,front,.773,rail,front,.088,honey)
    box(c,0,-.147,.706,1.47,.349,.089)
    box(honey,0,-.318,.735,1.357,.072,.098)
    crest(c,-.182,.925,.815)
    for(let s of [-1,1])for(let j=1;j<4;j++)part('lu',milk,s*(.31+.113*j),-.141,.773,.066,.066,.071)
    wire(0,.296,-.896,0,.296,-1.245,.244,deep)
    for(let s of [-1,1])wire(.686*s,1.364,-.678,0,.296,-1.204,.098,honey)
    cir(honey,0,.296,-1.213,.498,.229,.498,Math.PI/2)
    orb(honey,0,1.864,-.579,.221,.221,.216)
    for(let side of [-1,1]){
     wire(side*.094,1.823,-.56,side*.644,1.664,-.466,.044,cream)
     for(let n=0;n<3;n++)part('su','#fff7be',side*(.197+.182*n),1.818-.052*n,-.511,.081,.081,.083)
    }
   }else if(id==='lantern'){
    // The gold stem passes beneath the saddle. The short handle and bridle
    // leave the passenger's face and cap clear through a full revolution.
    cir(honey,0,-.891,0,.118,1.491,.118)
    orb(cream,0,-.306,.022,.734,.749,1.527)
    orb(c,0,-.041,0,.762,.241,.719)
    wire(-.441,rail,front,.441,rail,front,.094,honey)
    for(let s of [-1,1]){
     orb(c,s*.43,rail,front,.121,.144,.123)
     wire(s*.382,-.074,.051,s*.428,-.174,.044,.05,cedar)
     box(honey,s*.428,-.181,.046,.178,.049,.248)
     for(let z of [-1,1]){
      orb(milk,s*.182,-.61,.49*z,.247,.548,.251,-z*.576)
      orb(wood,s*.182,-.823,.623*z,.252,.167,.261)
     }
     orb(c,s*.372,-.182,-.082,.077,.449,.447)
     orb(honey,s*.419,-.194,-.079,.056,.236,.236)
    }
    orb(cream,0,.073,.64,.553,1.023,.562,.26)
    orb(cream,0,.423,.81,.727,.676,.746)
    orb('#ffb6a1',0,.288,1.12,.623,.376,.396)
    for(let j=0;j<4;j++)orb(c,0,.148+.186*j,.426+.086*j,.586,.348,.289,-.44)
    for(let s of [-1,1]){
     part('p',cream,s*.197,.821,.692,.21,.373,.288,0,0,-s*.152)
     orb(ink,s*.312,.442,.957,.117,.177,.122)
     orb(milk,s*.349,.489,.985,.057,.064,.052)
     orb('#963e3e',s*.152,.356,1.267,.062,.06,.051)
     wire(0,rail,front,s*.234,.318,.922,.042,rose)
    }
    part('p',honey,0,.935,.939,.158,.532,.174,.187)
    orb(c,0,-.387,-.791,.449,.814,.413,.698)
    orb(cream,0,-.618,-.983,.327,.439,.328,.697)
   }else{
    orb(cream,0,-.294,.136,1.427,.468,2.022)
    cir(c,0,-.078,.132,1.447,.103,2.071)
    cir(honey,0,-.038,.059,1.281,.073,1.841)
    cir(wood,0,.027,-.197,.911,.089,.668)
    orb(c,0,.034,-.783,.939,.334,.143)
    wire(-.39,rail,front,.39,rail,front,.081,cedar)
    for(const s of [-1,1])wire(.369*s,.032,.175,.366*s,rail,front,.063,cedar)
    orb(honey,0,.316,.829,.765,.741,.726)
    orb('#ff7437',0,.246,1.171,.497,.178,.356)
    for(let s of [-1,1]){
     orb(ink,s*.204,.39,1.106,.108,.144,.111)
     orb(milk,s*.218,.426,1.155,.052,.059,.044)
     orb('#ff7465',s*.292,.302,1.057,.134,.081,.087)
     orb(honey,s*.688,-.161,.04,.204,.417,.752,-.177)
     for(let j=0;j<3;j++)orb(milk,s*(.42+j*.088),-.361,-.603-.218*j,.184,.083,.238)
    }
    cir(c,0,.608,.818,.678,.148,.652)
    orb(c,0,.717,.793,.526,.273,.536)
    orb(honey,0,.867,.766,.129,.152,.13)
   }
   finish(true)
   return body
  }
  // Other seats carry miniature harbour bears. Their happy faces, paws
  // and sailor collars are built as one rigid batch per vehicle.
  function friend(id,c){
   const body=carriage(id,c)
   start()
   const fur='#e39148'
   orb(c,0,.279,0,.577,.556,.496)
   orb(cream,0,.479,.072,.633,.147,.543)
   orb(fur,0,.834,.03,.891,.833,.741)
   for(let s of [-1,1]){
    orb(fur,s*.337,1.129,0,.332,.322,.282)
    orb('#f7b89c',s*.329,1.139,.087,.224,.218,.174)
    orb(ink,s*.159,.846,.37,.077,.104,.097)
    orb(fur,s*.291,.341,.251,.22,.218,.226)
    orb(cedar,s*(id==='lantern'?.373:.172),.069,.21,.226,.211,.233)
   }
   orb(cream,0,.744,.361,.29,.204,.166)
   orb(ink,0,.787,.437,.079,.069,.051)
   body.add(finish(true))
   return body
  }
  function passengers(id,index,pair){
   const key=id+index+(pair?'+':'')
   if(!fleet.has(key)){
    const body=carriage(id,colours[index]),friends=[]
    for(let i=0;i<(id==='boat'?1:2);i++)friends.push(friend(id,colours[(i+index+1)%3]))
    // A wider shell, two successive ponies or a hinged pair of duck hulls.
    // Scale just the cabin timber so hats, shoes and arm reach keep their size.
    if(pair&&id==='wheel'){
     for(const mesh of Object.values(body.batches))mesh.scale.x=1.661
     body.pairSeat={other:body,first:-.698,second:.698}
    }
    if(pair&&id==='lantern'){
     const other=carriage(id,sea)
     friends.push(other)
     body.pairSeat={other}
    }
    if(pair&&id==='boat'){
     const other=carriage(id,sea)
     start()
     for(const z of [-.493,.421]){
      wire(.572,-.079,z,1.041,-.079,z,.097,deep)
      box(honey,.807,-.047,z,.193,.064,.189)
     }
     body.add(finish(true))
     body.add(other)
     other.position.set(1.613,0,0)
     body.pairSeat={other}
    }
    let wake
    if(id==='boat'){
     wake=start()
     for(let side of [-1,1])for(let j=0;j<7;j++){
      const u=(pair?1.626:.83)-.071*j,v=.034*j*j
      orb(j%2?milk:'#acfff5',side*u,.031+v*.13,-.331-.135*j,.121,.121,.145)
      orb('#b5fff7',side*((pair?1.463:.657)+j*.054),.018,-.176-.087*j,.125,.046,.141)
     }
     finish(true)
    }
    fleet.set(key,{body,friends,wake})
   }
   return fleet.get(key)
  }
  // A view beyond the existing waterfront opens up from the wheel. Keep
  // the high-rise silhouettes, tiny windows and banks of cloud at different
  // depths so the view changes naturally as the cabin climbs.
  let bay,clouds,twinkle,sunsets,mill,sail
  function skyline(){
   bay=start()
   for(let j=-14;j<=14;j++){
    const x=24+j*1.31,y=.14+1.61*Math.abs(Math.sin(j*1.36))
    const c=['#529db8','#88c8d9','#68b4ce'][Math.abs(j%3)]
    box(c,x,y*.5-.33,-17.4,1.297,y+.67,.92)
    box('#92d6e3',x,y+.051,-17.4,1.341,.116,.987)
    if(j%4===2)box(c,x,y+.159,-17.41,.69,.33,.631)
    for(let k=0;k<3;k++)for(let a=0;a<4;a++)if(y>.297*a-.21){
     const lit=(a+k+j)%4===0
     part(lit?'bu':'b',lit?'#ffebac':'#b0e2e5',x-.398+.391*k,y-.119-.302*a,-16.92,.192,.16,.059)
    }
    if(j%6===0){
     const u=x-2
     leaf('#3d9e9d',u,-.38,-14.6,9.391,2.214,3.445)
     leaf('#67b79c',u+1.414,-.377,-14.23,6.079,1.612,2.419)
    }
   }
   for(let i=0;i<55;i++)box(i%5?'#b2ffff':'#fff3b1',8+i*.627,-.543,-14+3.22*Math.cos(i*1.397),.51+.31*Math.sin(i),.053,.112)
   // The three things on the observation ticket have real counterparts
   // on the far shore. Small offshore islands keep the walking paths open.
   at(32.82,-.584,-7.764,()=>{
    leaf('#478598',0,.04,0,3.915,1.282,2.213)
    leaf('#5cbe82',.03,.239,-.228,3.742,1.154,1.958)
    for(let i=0;i<4;i++){
     const w=1.327-i*.121
     cir(i%2?cream:'#e7453e',0,.925+i*.533,0,w,.554,w)
    }
    box(cedar,0,.935,.663,.472,.732,.093)
    cir(blue,0,1.873,.562,.329,.129,.329,Math.PI/2)
    cir('#a5ecff',0,1.873,.642,.232,.054,.232,Math.PI/2)
    cir(deep,0,2.906,0,1.193,.174,1.196)
    part('cu','#fff69b',0,3.294,0,.757,.667,.758)
    for(let j=0;j<6;j++)cir(blue,.383*Math.cos(j*tau/6),3.252,.383*Math.sin(j*tau/6),.053,.662,.053)
    part('p',rose,0,3.839,0,1.185,.554,1.154)
    orb(honey,0,4.189,0,.207,.208,.2)
   },0,-.181)
   at(18.409,-.581,-7.51,()=>{
    leaf('#4fbe7d',0,0,0,4.027,1.024,2.66)
    box(cream,0,1.011,-.861,2.337,1.675,1.391)
    part('p',blue,0,2.114,-.852,3.496,1.04,2.464)
    for(const s of [-1,1])box(wood,s*.754,.88,.097,.188,1.682,.263)
   })
   finish(true)
   mill=start(18.409,.759,-7.161)
   for(let i=0;i<16;i++)at(0,0,0,()=>{
    wire(0,0,0,0,1.369,0,.104,wood)
    box(cedar,0,1.187,0,.506,.192,.281)
    if(!(i%2))box('#fa9850',0,1.305,0,.363,.163,.341)
    orb(honey,0,1.191,.151,.084,.083,.071)
   },0,0,i*tau/16)
   cir(wood,0,0,.086,.501,.462,.501,Math.PI/2)
   finish(true)
   sail=start()
   orb(rose,0,-.522,0,2.067,.548,.858)
   box(blue,0,-.342,0,1.989,.101,.642)
   cir(cedar,0,.473,0,.063,1.834,.063)
   for(let i=0;i<8;i++){
    const w=.868-i*.105
    box(cream,-w*.5,-.009+.176*i,0,w,.182,.056)
    if(i<6)box('#fafcff',w*.394,.033+i*.168,.017,w*.792,.181,.055)
   }
   box(pink,.201,1.364,0,.414,.198,.064)
   finish(true)
   clouds=start()
   for(let j=-6;j<=6;j++){
    const x=25+j*3.697,y=5.413+1.501*Math.sin(j*2.261)
    for(let k=-1;k<=1;k++)orb(milk,x+k*.543,y-.21*k*k,-18.634,.979+.244*Math.sin(j+k),1.07-.404*k*k,.592)
    orb('#d5f8ff',x,y-.367,-18.64,2.254,.391,.492)
   }
   finish(true)
   twinkle=start()
   for(let j=0;j<138;j++){
    const x=23+17.566*Math.sin(j*1.419),y=3.82+4.141*Math.sin(j*7.993)
    const a=.119+.1*Math.cos(j*2.045)
    part('bu',cream,x,y,-18.116,a,.03,.034)
    part('bu',milk,x,y,-18.11,.032,a,.032)
   }
   finish(true)
   sunsets=[[0xe6fbff,0x6dccff],[0xffde92,0xad81be],[0x885499,0x1a2b59]].map(([low,high],i)=>{
    start()
    function tint(j){
     let c=0
     for(const b of [0,8,16])c+=Math.round(((low>>b)&255)*(1-j)+((high>>b)&255)*j)<<b
     return c
    }
    part('bu',high,24,15,-19.467,111,23,.107)
    for(let j=0;j<68;j++)part('bu',tint(j/67),24,-.537+.158*j,-19.336,111,.16,.104)
    const c=tint(.414)
    const colour=i===2?'#ffedae':'#fff5c1'
    part('su',colour,20.73,3.788,-19,1.626,1.626,.28)
    if(i===2)part('su',c,21.036,3.95,-18.828,1.348,1.348,.212)
    return finish(true)
   })
  }
  // The carousel rim lights up in the same six positions as the memory
  // puzzle. Only the handles below the riders carry a vertical pole.
  let stalks,bulbs=[]
  function lightMerry(){
   stalks=start(10,0,9)
   cir(honey,0,4.226,0,.66,2.483,.66)
   for(let i=0;i<6;i++){
    const a=i*tau/6
    if(i%2)cir(honey,1.729*Math.sin(a),4.19,1.729*Math.cos(a),.11,2.61,.11)
    for(let j=0;j<5;j++){
     const v=(i*5+j)*tau/30
     part('su',j%2?cream:'#ffdb56',2.721*Math.sin(v),.442,2.721*Math.cos(v),.104,.104,.104)
    }
   }
   finish(true)
   for(let i=0;i<6;i++){
    const x=(i-2.5)*.391,a=.451+x*.393
    start(2.692*Math.sin(a),.204,2.692*Math.cos(a))
    part('su',[pink,sea,violet,sea,violet,pink][i],0,0,0,.343,.326,.343)
    part('su',cream,0,.042,0,.331,.157,.331)
    const light=finish(true)
    stalks.add(light);bulbs.push(light)
   }
  }
  let prior=null,pack=null,x=0,z=0
  return (t,ride)=>{
   const id=ride?.id,spin=id==='wheel',round=id==='lantern',float=id==='boat'
   ticket.visible=!spin
   if(spin&&!bay)skyline()
   if(bay){
    mill.visible=sail.visible=bay.visible=!!spin
    mill.rotation.z=t*.519
    sail.position.set(21.622+2.393*Math.sin(t*.208),.051*Math.sin(t*1.962),-9.297)
    sail.rotation.z=.075*Math.cos(t*1.821)
    clouds.visible=spin&&ride.sky!==2
    clouds.position.x=Math.sin(t*.223)*1.207
    twinkle.visible=spin&&ride.sky===2
    twinkle.position.y=.114*Math.sin(t*1.03)
    sunsets.forEach((g,i)=>g.visible=spin&&ride.sky===i)
   }
   const fresh=prior!==ride
   if(fresh||pack?.index!==ride?.seat){
    if(pack){
     for(const car of [pack.body,...pack.friends])car.visible=false
     if(pack.wake)pack.wake.visible=false
    }
    pack=ride?passengers(id,ride.seat,ride.pair):null
    if(pack){
     pack.index=ride.seat
     for(const car of [pack.body,...pack.friends])car.visible=true
    }
    prior=ride
   }
   const sailing=1-(ride?.dock?.progress||0)
   const track=ride?rideTrack(ride):t
   ring.rotation.z=spin?track*parkRate.wheel:t*.187
   cabins.forEach((seat,i)=>{
    const a=i*tau/12+ring.rotation.z
    const car=!spin?null:i===9?pack.body:i===1?pack.friends[0]:i===5?pack.friends[1]:null
    seat.visible=!car
    const u=wheelX+radius*Math.cos(a),v=wheelY+radius*Math.sin(a)
    if(car){
     car.position.set(u,v-.296,wheelZ+1.229)
     car.rotation.z=ride.still?0:.028*Math.sin(t*1.86+i)*sailing
    }else{
     seat.position.set(u,v,wheelZ+.14)
     seat.rotation.z=S.calm?0:.061*Math.sin(t*1.86+i)
    }
   })
   merry.rotation.y=round?track*parkRate.lantern:t*(S.n>=9?.621:.32)
   palms.visible=!round||Math.cos(merry.rotation.y+.445)>.06
   canopy.rotation.y=merry.rotation.y+(round?.123:0)
   canopy.position.y=round?2.019:0
   if(round&&!stalks)lightMerry()
   if(stalks){
    stalks.visible=round
    stalks.rotation.y=merry.rotation.y
    bulbs.forEach((lamp,i)=>lamp.visible=round&&ride.matches.includes(i))
   }
   ponies.forEach((pony,i)=>{
    const a=i*tau/6+merry.rotation.y
    const car=!round?null:i===0?pack.body:i===2?pack.friends[0]:i===4?pack.friends[1]:i===5?pack.friends[2]:null
    pony.visible=!car
    const obj=car||pony,r=car?1.957:1.729
    obj.position.set(r*Math.sin(a)+10,(car?1.678:1.492)+.194*Math.sin(t*2.66+i)*sailing,r*Math.cos(a)+9)
    obj.rotation.y=a+Math.PI/2
   })
   if(float){
    const q=track*parkRate.boat,elapsed=t-(pack.last??t)
    const gain=ride.still||ride.leaving||fresh||elapsed<0?1:1-Math.exp(-7*elapsed)
    const open=sailing*gestureEase(t,0,.86)
    const x1=1.157*Math.sin(q)+(ride.cell%4-1.5)*.429*open-.56*(1-open)
    const z1=.607*Math.cos(q)+(Math.floor(ride.cell/4)-1.5)*.255*open+.424*(1-open)
    x+=(x1-x)*gain;z+=(z1-z)*gain;pack.last=t
    const duckX=22+x*(ride.pair?.635:1),duckZ=21.89+z*(ride.pair?.616:1)
    pack.body.position.set(duckX,.662+.019*Math.sin(t*2.257)*sailing,duckZ)
    pack.body.rotation.set(.033*Math.sin(t*1.62)*sailing,q+Math.PI/2,.056*Math.sin(t*2.26)*sailing)
    if(ride.pair)pack.body.translateX(-.8065)
    const wake=pack.wake
    wake.visible=true
    wake.position.set(duckX,.295,duckZ)
    wake.rotation.y=pack.body.rotation.y
    wake.scale.set(1,.802+.432*Math.sin(t*7.07),.864+.141*Math.sin(t*4.98))
    // Keep the second duck on the opposite bank.
    const u=pack.friends[0]
    u.visible=!ride.pair
    u.position.set(22-1.732*Math.sin(q),.656+.024*Math.sin(t*2.07),21.89-1.219*Math.cos(q))
    u.rotation.y=q-Math.PI/2
    u.scale.setScalar(.774)
   }
   ducks.forEach((duck,i)=>{
    duck.visible=!float
    const a=t*.571+Math.PI*i
    duck.position.set(22+1.843*Math.cos(a),.281+Math.sin(t*2.23+i)*.022,21.89+1.011*Math.sin(a))
    duck.rotation.y=Math.atan2(-1.843*Math.sin(a),1.011*Math.cos(a))
    duck.rotation.z=Math.sin(t*2.33)*.049
   })
   return pack?.body
  }
 }
}
