// Forest, snowfield and lantern street. The fox, penguin and lion have
// their own silhouettes, ear shapes and expressions at hand and street scale.
function woodlandLetters(c,id){
 const {at,box,cir,orb,part,leaf,wire,half,tau,sides,disk,bead,gem,cone,paint,curve,tuft,star,eyes,note,feet,drive,ending}=c
 const {brass,gold,sun,pale,milk,rose,red,wine,maple,peach,wood,nut,sand,mint,teal,pine,lime,green,ink,navy,blue,sky,ice,sea,lilac,berry,pink}=c
 function fern(asleep=false){
  // Broad russet face, folded white fur, eyebrows and cream ear lining.
  const fur='#ef7229'
  for(const i of sides){
   cone(fur,i*.494,.529,-.077,.608,.791,.527,0,0,-i*.327)
   cone('#ffc69d',i*.524,.598,.031,.383,.527,.363,-.027,0,-i*.327)
  }
  orb(fur,0,.022,0,1.533,1.289,1.232)
  for(const i of sides){
   orb(fur,i*.517,-.099,.082,.649,.611,.694,0,0,i*.127)
   orb(milk,i*.345,-.224,.252,.835,.529,.661,0,0,i*.306)
   leaf(milk,i*.699,-.17,.23,.349,.313,.402,0,0,-i*.237)
   orb(milk,i*.308,.263,.522,.147,.065,.054,0,0,.226*i)
  }
  eyes(0,.078,.569,1.075,asleep,false)
  for(const i of sides)orb(rose,.516*i,-.095,.526,.196,.106,.083)
  orb(milk,0,-.178,.501,.566,.409,.399)
  orb(ink,0,-.086,.691,.208,.139,.116)
  for(const i of sides)curve(nut,[[0,-.143,.697],[i*.054,-.223,.688],[i*.137,-.187,.674]],.028,true)
  tuft(.572,.43,.39,sun,.726)
  for(let j=-1;j<=1;j++)leaf(peach,.122*j,.512,.33,.138,.362,.143,.652,.214,-.189)
 }
 function cot(made){
  box(wood,0,.477,0,1.931,.189,2.465)
  for(const s of sides){
   box(nut,0,.585,s*1.214,1.914,.461,.124)
   box(sand,0,.607,s*1.26,1.796,.316,.129)
   for(const j of sides){
    cir(nut,j*.926,.557,s*1.219,.175,.941,.175)
    cir(wood,j*.926,.634,s*1.219,.188,.569,.189)
    bead(gold,j*.926,1.046,s*1.219,.198)
    disk(pale,j*.714,.608,s*1.261+.057,.096)
   }
  }
  for(let i=-3;i<=3;i++)box(i%2?sand:'#ffd58c',0,.573,.328*i,1.835,.131,.312)
  if(!made)return
  box(milk,0,.736,0,1.901,.323,2.269)
  for(let i of sides)orb(ice,.318*i,.923,-.729,1.202,.447,.786)
  box(teal,0,.937,.545,1.932,.125,1.228)
  for(let j of [0,half])box(red,0,.616,1.357,.098,.316,.077,0,0,j)
 }
 function branch(x,y,z,s=1,autumn=false){
  at(x,y,z,()=>{
   wire(0,0,0,.032,.716,0,.072,nut)
   for(let j=-1;j<=1;j++)for(let i of sides){
    const col=autumn?(i>0?gold:peach):j===0?green:i>0?mint:lime
    orb(col,i*.179,.528+j*.256,0,.235,.517,.173,0,0,-i*.84)
   }
  },0,0,x>0?-.13:.155,s)
 }
 if(id==='workshop'){
  cot(false)
  for(const s of sides){
   wire(s*.91,1.035,-1.217,s*.845,1.53,-1.201,.131,wood)
   box(wood,s*.579,1.366,-1.17,1.054,.191,.165,0,0,-s*.296)
   branch(.684*s,1.273,-1.061,.613)
  }
  drive(0,1.304,-1.027,()=>at(0,0,0,()=>fern(),0,0,0,.643),
    (p,t)=>[0,.032*Math.sin(t*2),0,-.1,.097*Math.sin(t*2),.052*Math.cos(t*2)])
  // A little plane leaves curls of pine along the smooth plank.
  box(pale,0,.711,.316,1.861,.156,.398)
  for(let i=0;i<3;i++)box(wood,0,.793,.254+i*.085,1.767,.012,.019)
  drive(-.624,.862,.316,()=>{
   box(nut,0,0,0,.643,.133,.391)
   box(red,0,.118,0,.538,.165,.368)
   bead(gold,.182,.219,0,.216)
   box(navy,-.102,.24,0,.121,.376,.311,0,0,-.348)
   box(sand,-.234,.261,0,.107,.469,.297,0,0,-.154)
  },p=>[1.212*p,.026*Math.sin(p*Math.PI),0])
  for(let j=0;j<4;j++)curve(peach,Array.from({length:12},(_,i)=>{
   const a=.81*i,r=.029+.009*i
   return [-.49+j*.277+Math.cos(a)*r,.772+Math.sin(a)*r,.826+i*.009]
  }),.052)
  return
 }
 if(id==='hospital'){
  cot(true)
  if(ending){
   for(let i of sides)wire(.92*i,.655,-1.212,.92*i,2.596,-1.212,.105,wood)
   box(nut,0,2.358,-1.221,1.971,1.031,.126)
   box(pale,0,2.347,-1.153,1.834,.917,.086)
   for(let j=-2;j<=2;j++)branch(j*.328,1.977,-1.014,j%2?.607:.787)
  }
  orb(mint,0,1.044,.454,1.756,.493,1.414)
  drive(0,1.408,-.379,()=>at(0,0,0,()=>fern(!ending),0,0,0,.981),
   (p,t)=>[0,.034*Math.cos(t*2.37)+(ending?.191*p:0),0,-.34-.033*Math.sin(t*2.37),ending?.173*Math.cos(2.32*t):0,ending?.167*Math.sin(t*2.32):-.094])
  drive(0,1.163,.65,()=>{
   orb(teal,0,0,0,1.991,.594,1.147)
   orb(mint,0,.058,.011,1.935,.599,1.126)
   orb(milk,0,.274,-.346,1.978,.241,.438)
   for(const i of sides)orb(milk,i*.443,.341,-.319,.368,.279,.342)
   for(let j=-1;j<=1;j++)star(j*.484,.255,.329,sun,.154)
   for(let j of sides)bead(rose,j*.756,.239,.203,.128)
  },(p,t)=>[0,-.092*(1-p)+.017*Math.sin(2.37*t),.179*(1-p),.277*(p-1)])
  return
 }
 if(id==='gallery'){
  for(const s of sides){
   wire(.933*s,.033,.284,.571*s,2.585,-.349,.145,nut)
   wire(.696*s,.036,-1.023,.672*s,1.821,-.162,.128,wood)
  }
  box(nut,0,1.677,-.404,2.316,1.89,.172)
  box(gold,0,1.687,-.304,2.172,1.761,.125)
  box(sky,0,1.696,-.225,2.061,1.652,.091)
  disk(sun,.553,2.149,-.164,.436)
  for(let j of [-1,0,1]){
   leaf(green,j*.531,1.266,-.144,.883,.771,.214)
   branch(j*.758,1.093,.007,j?.995:1.231)
  }
  at(-.113,1.491,.227,()=>fern(),0,0,-.091,.736)
  box(wood,0,.782,-.106,2.39,.141,.71)
  for(let i=-1;i<=1;i++){
   cir([blue,green,sun][i+1],i*.672,.283,.762,.566,.496,.56)
   cir(milk,i*.672,.524,.762,.608,.111,.606)
   cir([blue,green,sun][i+1],i*.672,.589,.762,.541,.036,.541)
  }
  drive(.083,.563,.675,()=>{
   wire(0,0,0,0,1.117,0,.116,nut)
   cir(gold,0,1.127,0,.223,.264,.227)
   orb(lime,0,1.391,0,.291,.47,.217)
   cone(green,0,1.683,0,.237,.379,.192)
  },p=>[0,.15*p,0,-.191,0,-.488+.925*p])
  return
 }
 function pebble(x,y,z,s,cap=red,yaw=0,happy=false){
  at(x,y,z,()=>{
   for(const i of sides)orb(peach,.261*i,.134,.084,.485,.243,.662,0,i*.224)
   orb(navy,0,.781,0,1.136,1.255,1.016)
   orb(milk,0,.766,.184,.971,1.035,.934)
   for(const i of sides)orb(navy,.547*i,.928,.093,.256,.779,.423,.432,0,i*(happy?.784:.338))
   orb(navy,0,1.581,0,1.437,1.337,1.24)
   for(const i of sides)orb(milk,.228*i,1.492,.237,.844,1.043,.924)
   eyes(0,1.571,.684,.918,happy)
   orb(gold,0,1.395,.694,.421,.186,.289)
   orb(maple,0,1.334,.698,.286,.081,.169)
   cir(cap,0,1.06,0,1.217,.193,1.193)
   box(cap,.287,.789,.582,.259,.477,.122,0,0,.096)
   box(sun,.297,.649,.592,.266,.062,.131,0,0,.096)
   at(0,2.032,0,()=>{
    orb(cap,0,.147,0,1.106,.82,.979)
    cir(cap,0,.028,0,1.312,.218,1.14)
    bead(milk,0,.628,0,.307)
    star(0,.122,.573,sun,.136)
   },0,0,.163)
  },0,yaw,0,s)
 }
 if(id==='sled'){
  for(const i of sides)for(let j=-1;j<=1;j++){
   orb(ice,i*.947,.094,-j*.748,.688,.203,.79)
   orb(milk,i*.958,.149,-j*.733,.564,.183,.637)
  }
  drive(0,0,-.156,()=>{
   for(const s of sides){
    const u=s*.731
    wire(u,.114,-.89,u,.115,.793,.156,red)
    curve(red,[[u,.115,.793],[u,.198,1.011],[u,.491,1.094],[u,.628,.973],[u,.66,.746]],.141,true)
    box(wood,u,.306,0,.112,.381,1.38)
   }
   for(let j=-2;j<=2;j++)box(j%2?maple:sand,0,.481,j*.378,1.728,.126,.332)
   pebble(0,.54,-.084,.802)
   curve(brass,[[-.694,.652,.763],[0,.834,.948],[.691,.652,.763]],.046)
  },p=>[0,0,.313*p,0,.069*Math.sin(tau*p)])
  return
 }
 if(id==='hotel'){
  box(blue,0,1.313,-.805,2.29,2.556,.257)
  box(navy,0,1.303,-.641,1.845,2.517,.104)
  box(sky,0,1.304,-.568,1.563,2.334,.081)
  for(const i of sides){
   box(pale,.961*i,1.318,-.551,.144,2.51,.254)
   bead(gold,.961*i,2.597,-.56,.231)
  }
  box(nut,0,.169,0,2.346,.281,2.264)
  box(red,0,.328,0,1.907,.061,2.164)
  pebble(-.176,.358,.264,.715,pink,-.08)
  disk(gold,0,2.695,-.585,.862)
  for(let i of sides)disk(navy,i*.163,2.695,-.514,.197)
  drive(-.859,1.304,-.413,()=>{
   box(berry,.836,0,0,1.657,2.379,.177)
   for(let i of sides){
    box(lilac,.835,i*.576,.087,1.411,.984,.104)
    box(gold,.835,i*.576,.141,1.298,.863,.081)
    box(berry,.835,i*.577,.193,1.151,.706,.068)
   }
   bead(gold,1.469,-.012,.194,.209)
   for(let i of sides)disk(milk,.835+.216*i,.599,.245,.254)
  },p=>[0,0,0,0,-1.12-.527*p])
  return
 }
 if(id==='bell'){
  for(const s of sides){
   const x=s*1.119
   box(navy,x,1.268,-.704,.177,2.429,.295)
   box(ice,x,2.381,-.704,.263,.237,.373)
   gem(lilac,x,2.649,-.704,.347,.514,.331)
  }
  box(navy,0,2.46,-.695,2.412,.169,.359)
  drive(0,2.415,-.617,()=>{
   orb(gold,0,-.549,0,.917,.964,.889)
   part('t',gold,0,-.781,0,1.177,.584,1.178)
   cir(brass,0,-1.024,0,1.247,.136,1.235)
   cir(sun,0,-.967,0,1.231,.071,1.25)
   bead(wood,0,-1.189,0,.281)
   star(0,-.796,.537,milk,.151)
  },p=>[0,0,0,0,0,(p-.5)*1.058])
  for(let i of sides)pebble(i*.711,.045,.133,.684,i>0?lilac:red,-i*.334,true)
  pebble(0,.025,.743,.486,sea,0,true)
  return
 }

 function lion(s){
  at(0,0,0,()=>{
   // Painted pearl, curling brows, beard and broad, articulated jaw.
   orb(red,0,0,0,1.817,1.366,1.193)
   for(let i of sides){
    orb(gold,i*.734,.471,-.011,.613,.711,.497,0,0,-i*.442)
    orb(pink,i*.802,.501,.184,.377,.453,.202,0,0,-i*.449)
    orb(milk,i*.435,.158,.502,.85,.821,.39)
    disk(red,i*.435,.149,.733,.624)
    disk(gold,i*.435,.154,.781,.546)
    disk(ink,i*.435,.161,.827,.415)
    disk(milk,i*.435-.033,.253,.88,.141)
    for(let j=0;j<6;j++){
     bead(sun,i*(.187+.153*j),.587-.044*(j-2)**2,.649,.246)
     bead(milk,i*(.792-.077*j),-.349-j*.101,.533,.236)
    }
    bead(gold,i*.763,-.207,.66,.253)
    orb(milk,.318*i,-.307,.694,.662,.208,.341,0,0,i*.26)
   }
   cone(sun,0,.814,.177,.287,.446,.316)
   disk(gold,0,.476,.697,.477)
   disk(sea,0,.476,.754,.328)
   star(0,.476,.805,pale,.12)
   orb(red,0,-.173,.857,.492,.281,.38)
   box(wine,0,-.519,.442,.963,.443,.497)
   box(gold,0,-.557,.598,.856,.161,.24)
   for(let i=-2;i<=2;i++){
    box(milk,i*.144,-.474,.722,.117,.109,.106)
    leaf(pale,i*.149,-.813,.451,.19,.376-.037*Math.abs(i),.216,0,0,.096*i)
   }
  },0,0,0,s)
 }
 if(id==='tea'){
  feet(red,.451)
  function basket(y){
   cir(wood,0,y,0,2.108,.388,1.883)
   for(let i of sides)cir(sand,0,y+.149*i,0,2.176,.087,1.986)
   cir(pale,0,y+.208,0,1.952,.051,1.768)
   for(let j=0;j<3;j++){
    const x=.537*Math.sin(j*tau/3),z=.474*Math.cos(j*tau/3)
    orb(milk,x,y+.457,z,.837,.577,.748)
    for(let q=0;q<5;q++){
     const a=q*tau/5
     orb(pale,x+.123*Math.sin(a),y+.706,z+.113*Math.cos(a),.133,.196,.267,.496,a)
    }
    bead(rose,x,y+.756,z,.139)
   }
  }
  basket(.648)
  drive(0,0,0,()=>basket(1.595),p=>[0,.314*p,-.219*p,.134*p])
  for(const i of sides)curve(pale,[[i*.644,2.715,-.112],[i*.718,2.81,-.151],[i*.63,2.926,-.208]],.052,true)
  return
 }
 if(id==='press'){
  feet(blue,.528)
  box(red,0,.781,0,2.318,.451,1.833)
  for(let i of sides){
   box(wine,i*.991,1.512,-.274,.237,1.522,.527)
   disk(gold,i*.994,1.543,.033,.228)
  }
  box(red,0,2.316,-.294,2.331,.594,.762)
  box(gold,0,2.353,.092,2.182,.291,.087)
  for(let i=-2;i<=2;i++)box(nut,i*.277,2.345,.155,.193,.151,.078)
  for(let i of sides)cir(navy,0,1.439,-.15+.349*i,.338,2.034,.319,0,0,half)
  drive(0,0,0,()=>{
   box(milk,0,1.543,.419,1.695,1.698,.073)
   box(red,0,2.226,.471,1.505,.181,.067)
   for(let i=0;i<5;i++)box(navy,.468,1.947-i*.17,.48,.553-(i===4?.23:0),.066,.052)
   at(-.304,1.569,.506,()=>lion(.371))
   for(let i=0;i<3;i++)box(ink,0,1.129-.151*i,.476,1.441-i*.066,.046,.04)
  },p=>[0,.475*p,.251*p,-.163*p])
  for(let q=-1;q<=1;q++)disk(q===0?red:sun,q*.376,.727,.951,.18)
  return
 }
 if(id==='stage'){
  cir(wine,0,.496,0,1.862,.832,1.842)
  cir(red,0,.522,0,1.893,.554,1.891)
  for(let s of sides)cir(gold,0,.517+.387*s,0,1.966,.143,1.978)
  cir(pale,0,.989,0,1.889,.106,1.907)
  for(let j=0;j<14;j++)bead(gold,.953*Math.sin(j*tau/14),.657,.954*Math.cos(j*tau/14),.145)
  runDance()
  function runDance(){
   drive(0,1.821,-.041,()=>{
    for(let j=-1;j<=1;j++)orb(j===0?gold:red,0,-.336+j*.201,-.291,1.662-.108*j,.634,1.107)
    lion(1.025)
   },p=>[0,.417*p,0,.063-.239*p,.229*Math.sin(tau*p),.144*Math.sin(tau*p)])
   for(const s of sides)wire(.862*s,.132,.659,.717*s,1.4,.737,.09,wood)
  }
 }
}

