// The two mills share one phase convention. A paddle at angle zero dips
// straight down. The windmill starts on a diagonal to leave the doorway clear.
function millWheelPhase(d,t,calm=S.calm,n=S.n){
 if(d===1)return n<4?0:calm?1.172:t*.64
 return .556-(n>=11&&!calm?t*.581*bayWind():0)
}
// Follow a single scoop. It takes a leaf uphill, tips it into the lower pool,
// then a new leaf arrives from upstream while the first passes under the ford.
function waterLeaf(angle){
 const f=(angle/(2*Math.PI)%1+1)%1
 let x=17,y=.241,z=10.934,tilt=0,scale=1
 const scoop=a=>[17+2.489*Math.sin(a),2.76-2.489*Math.cos(a)]
 if(f<.3){
  ;[x,y]=scoop(angle)
  tilt=-.717+f*2.13
 }else if(f<.461){
  const [u,v]=scoop(.6*Math.PI),p=(f-.3)/.161
  x=u-.781*p-1.275*p*p
  y=v+1.427*p+(.241-v-1.427)*p*p
  z+=1.496*p
  tilt=-.078+p*3.47
 }else if(f<.692){
  const p=(f-.461)/.231,[u]=scoop(.6*Math.PI)
  x=u-2.056-.621*p-.446*Math.sin(p*Math.PI)
  z=12.43+3.687*p
  tilt=3.392+.584*p
  scale=Math.min(1,(1-p)*8)
 }else{
  const p=(f-.692)/.308
  z=1.255+9.679*p
  x=17-.684*(1-p)-.326*Math.sin(p*2*Math.PI)
  y=.241+.03*p
  tilt=-.717+1.734*Math.sin(p*Math.PI)
  // The near end of the wheel hides the incoming leaf, then the cup lifts it.
  scale=Math.max(0,Math.min(1,p*8,(Math.abs(z-6.882)-.809)*4))
 }
 return {x,y,z,tilt,scale,f}
}
function millSails(k,side){
 const {box,orb,part,at,cir,wire,milk,cream,cedar,gold,wood}=k
 const purple='#775395',lilac='#ab73c6',coral='#eb5f50',light='#ffba69'
 const done=S.n>=11,square=side===0?2:0
 const pin=(x,y,z,w,col)=>cir(col,x,y,z,w,.074,w,Math.PI/2)
 const spindle=col=>box(col,1.97,.394,.016,3.367,.129,.225)
 for(let i=0;i<4;i++)at(0,0,0,()=>{
  const trim=i%2?purple:coral
  const mended=i===square||i===(square+2)%4
  // Crossed braces and a slim edging support the fabric even before repair.
  wire(.39,-.163,0,1.636,-.645,0,.059,cedar)
  box(cedar,1.858,.434,-.068,3.715,.174,.265)
  spindle(wood)
  box('#dc8850',2.265,-.652,.015,2.803,.133,.122)
  for(let j=0;j<5;j++){
   const x=.966+.528*j
   if(!mended||done||j<2||j===4){
    box(j===4?trim:j===0?'#fbe0ac':cream,x+.245,-.124,.042,.513,1.058,.13)
    box(j===4?i%2?lilac:light:milk,x+.251,.202,.126,.5,.097,.049)
   }else{
    for(const s of [-1,1])part('p','#edbd82',x+.236,-.11+s*.411,.025,.489,.356,.121,0,0,s===1?Math.PI:0)
   }
  }
  for(let j=0;j<=5;j++){
   box(j===5?cedar:'#b96d44',.956+.528*j,-.118,.123,.076,1.259,.117)
   if(S.detail)pin(.956+.528*j,.415,.215,.093,gold)
  }
  if(done&&mended){
   if(i===square){
    for(let s of [-1,1])at(2.47+s*.284,-.127,.251,()=>{
     box('#a24143',0,0,0,.529,.57,.099)
     box(coral,0,0,.061,.457,.487,.073)
     pin(0,0,.114,.201,milk)
     if(S.detail)for(let j of [-1,1])box(cream,.199*j,.212*j,.096,.145,.032,.047,0,0,-.708)
    },0,0,.084*s)
   }else{
    part('p','#185f6b',2.478,-.145,.261,1.181,.869,.129)
    part('p','#189f99',2.478,-.156,.299,1.034,.709,.143)
    for(let s of [-1,1])pin(2.478+s*.172,-.304,.389,.211,milk)
   }
  }else if(!mended){
   box(trim,2.482,-.108,.187,.508,.508,.142,0,0,.785)
   box(gold,2.482,-.108,.282,.273,.273,.067,0,0,.785)
  }
  for(const x of [.849,3.676])box(gold,x,.421,.071,.098,.221,.283)
 },0,0,i*Math.PI/2)
 cir(cedar,0,0,-.327,1.434,1.469,1.434,Math.PI/2)
 pin(0,0,.427,1.361,purple)
 pin(0,0,.483,1.173,gold)
 pin(0,0,.539,.91,'#98464a')
 for(let i=0;i<8;i++)at(0,0,.624,()=>{
  orb(i%2?'#ffe286':cream,.311,0,0,.274,.191,.205)
 },0,0,i*Math.PI/4)
 orb(gold,0,0,.743,.491,.492,.403)
 orb(milk,-.083,.079,.917,.09,.091,.065)
}
function millCups(k){
 const {box,orb,cir,at,wire,part,milk,cream,cedar,gold,wood}=k
 const copper='#d37638',maple='#ffb653',teal='#117f82',wet=S.n>=4
 for(let i=0;i<12;i++)at(0,0,0,()=>{
  for(const s of [-1,1]){
   const r=1.882,z=.498*s
   box(wood,0,-1.095,z,.187,1.859,.163)
   box(cedar,0,-1.911,z,.364,.347,.224)
   wire(0,-r,z,.5*r,-.86603*r,z,.226,copper)
   if(S.detail)wire(0,-1.618,z,.809,-1.402,z,.085,cedar)
   cir(gold,0,-1.881,z+s*.141,.138,.111,.138,Math.PI/2)
  }
  // The metal lip of every third scoop catches the sun. Brass bands
  // emphasise the individual cups without a dense grid across the gap.
  box(cedar,0,-2.207,0,.781,.399,1.186)
  box(i%2?copper:wood,0,-2.244,.474,.781,.331,.453)
  box(maple,0,-2.368,.021,.816,.161,1.463)
  box(i%3===0?teal:'#ef8d3d',0,-2.149,.669,.797,.206,.167)
  for(const s of [-1,1])box(i%3?gold:cream,.273*s,-2.256,.723,.061,.347,.096)
  if(S.detail&&wet)box('#62dedf',0,-2.25,-.619,.582,.105,.065)
 },0,0,Math.PI*i/6)
 cir(cedar,0,0,0,1.331,1.51,1.331,Math.PI/2)
 cir('#166e70',0,0,.759,1.292,.212,1.292,Math.PI/2)
 cir(cream,0,0,.882,1.042,.164,1.042,Math.PI/2)
 part('e',gold,0,-.054,.961,.496,.692,.341)
 part('v','#4ca858',.183,.273,.999,.167,.378,.158,0,0,-1.154)
 orb(milk,-.113,-.142,1.117,.068,.134,.056)
}

// These fixtures stay inside the existing mill rail, tower and channel.
function orchardInlet(k){
 const {box,cir,orb,part,wire,at,pivotAt,shield,wood,cedar,gold,cream,milk}=k
 const mint='#15907c',paint='#37cad2',wet=S.n>=4
 shield(17,9.68,2.64,3.2,()=>{
  // The axle rests on both piers. A cap and a diagonal strut on each
  // side make the frame distinct from the smaller orange paddles.
  box(cedar,17,2.78,9.296,5.239,.393,.435)
  cir('#964b30',17,2.76,9.6,.72,.953,.72,Math.PI/2)
  for(let i of [-1,1]){
   const x=17+i*2.327
   box(wood,x,1.388,9.3,.343,2.736,.477)
   box(cedar,x,.476,9.578,.555,.932,1.173)
   box('#e49647',x,2.975,9.327,.567,.273,.732)
   box(mint,x,3.164,9.327,.481,.133,.635)
   wire(x,.748,9.312,17+i*1.157,2.761,9.312,.21,wood)
   wire(x,.492,10.664,x,2.98,9.307,.201,wood)
   for(let j of [1.049,2.53])box(gold,x,j,9.307,.382,.111,.523)
   orb(gold,x,3.347,9.292,.245,.267,.254)
  }
 })
 // Oak and brass headgate. It opens only on the first successful repair.
 for(let s of [-1,1]){
  const x=16.501+s*1.199
  box(cedar,x,.689,2.068,.241,1.256,.417)
  box(gold,x,1.363,2.065,.262,.176,.453)
  box(mint,x,1.471,2.065,.281,.081,.476)
 }
 box(wood,16.504,1.224,2.078,2.49,.163,.201)
 const h=wet?.869:.286
 for(let i=0;i<3;i++)box(i%2?'#dc944e':'#bb6a39',16.504,h+i*.207,2.067,2.146,.198,.154)
 for(let s of [-1,1])box(mint,16.506+s*.736,h+.214,2.183,.137,.616,.125)
 box(cream,16.504,h+.214,2.206,.354,.354,.107,0,0,.785)
 box(mint,16.504,h+.214,2.27,.194,.194,.08,0,0,.785)
 for(const [a,b] of [[6.232,7.49],[16.046,20.174]])for(const x of [15.149,17.852]){
  for(let z of [a,b]){
   cir(cedar,x,.289,z,.211,.502,.214)
   cir(gold,x,.597,z,.238,.137,.237)
  }
  if(a<8)box(wood,x,.394,(a+b)/2,.097,.126,b-a)
 }
 if(wet){
  // The raised tail water meets the bottom of the scoop.
  orb('#3ccce5',16.857,.108,10.413,2.18,.544,2.021)
  for(let s of [-1,1])orb('#bcfcff',16.86+s*.538,.274,10.745,.846,.197,.825)
  // A tongue of water and pear-white foam curl under the raised gate.
  for(let i=0;i<8;i++){
   box(i%2?'#33d2d7':paint,15.614+i*.254,.241,2.41,.267,.087,.941,.206)
   orb(i%3?milk:'#abedf1',15.584+i*.236,.17,2.814+.13*Math.cos(i),.465,.298,.401)
  }
  pivotAt(17,0,10.7,()=>{
   part('v','#156e48',0,0,0,.588,.997,.218)
   part('v','#91d930',0,0,.061,.492,.936,.185)
   wire(0,-.715,.089,0,.303,.091,.064,'#faff99')
   for(const j of [-1,1])wire(0,-.18,.091,.14*j,.082,.091,.031,'#ecff80')
   orb(milk,-.105,.164,.153,.095,.091,.076)
  },(g,t,calm)=>{
   const u=waterLeaf(millWheelPhase(1,t,calm))
   g.position.set(u.x,u.y,u.z)
   g.rotation.set(u.f>.46?-.99:-.246,0,u.tilt)
   g.scale.setScalar(u.scale);g.visible=u.scale>.01
  })
  pivotAt(17.329,.15,12.43,()=>{
   for(let i=0;i<11;i++){
    const a=i*Math.PI*2/11
    orb(i%3?milk:'#9efffa',.697*Math.cos(a),.027,.697*Math.sin(a),.316,.13,.316)
   }
  },(g,t,calm)=>{
   const p=(waterLeaf(millWheelPhase(1,t,calm)).f-.457)/.113
   g.visible=p>0&&p<1
   if(g.visible)g.scale.set(.481+p,Math.max(0,Math.sin(p*Math.PI))*.98,.481+p)
  })
 }
 if(S.n>=6){
  // Raised rain ribbon. The stripes arch above the ford without using
  // another map pin or going through the wind kite over the pears.
  shield(16.5,15.471,2.584,3.491,()=>{
   const hues=['#8265c4','#33ae91','#f9dd45','#ff8931','#f4506b']
   for(const i of [-1,1]){
    const x=16.487+i*1.419
    box(cedar,x,1.188,15.429,.119,2.208,.126)
    box(gold,x,2.221,15.428,.195,.274,.211)
    for(let j=-1;j<2;j++)orb(j%2?cream:milk,x+j*.254,2.307-.166*j*j,15.468,.574,.545,.506)
   }
   for(let j=0;j<hues.length;j++){
    const at=i=>[16.483+(.86+.124*j)*Math.sin(i),2.279+(.866+.12*j)*Math.cos(i),15.416]
    for(let i=-7;i<7;i++)wire(...at(i*.226),...at((i+1)*.226),.151,hues[j])
   }
   at(17.889,1.618,15.494,()=>{
    box(wood,0,0,0,.822,.567,.191)
    box(milk,0,0,.107,.78,.519,.113)
    for(let s of [-1,1])wire(0,-.095,.167,s*.35,.192,.167,.044,'#b04c41')
    box('#e94954',0,-.099,.186,.135,.135,.048,0,0,.785)
    box(mint,.223,.126,.165,.156,.191,.053)
   },-.483,-.133,.117)
  })
 }
}
function loftShelter(k){
 const {shield,cir,box,orb,at,part,wire,patch,pivotAt,wood,cedar,cream,milk,gold}=k
 const purple='#764991',leaf='#329a78',plum='#a76297',blue='#2d757e'
 for(let s of [-1,1])at(20,0,6,()=>{
  for(let j of [-1,1]){
   box(wood,j*.661,2.949,2.387,.213,1.128,.186)
   for(let i=0;i<4;i++)box('#fdbc66',j*.674,2.639+i*.191,2.491,.207,.066,.058)
  }
  box(cedar,0,2.283,2.37,1.59,.16,.337)
  box('#de893b',0,2.391,2.465,1.46,.168,.31)
  for(let i=-2;i<=2;i++){
   orb(leaf,i*.257,2.55,2.543,.385,.217,.291)
   if(i%2===0)orb(i?gold:milk,i*.253,2.633,2.601,.212,.189,.155)
  }
 },0,s*.496)
 // Roof has a short weathercock with a looped brass eye and tail feathers.
 cir(wood,20,8.889,6,.099,.918,.11)
 orb(gold,20,9.376,6,.238,.259,.236)
 if(S.n>=10||S.craft?.wind!=null){
  wire(19.02,9.103,6,20.958,9.103,6,.111,gold)
  part('p','#e54a44',18.961,9.103,6,.534,.651,.271,0,0,Math.PI*.5)
  for(let j of [-1,1])box(plum,20.926,9.1+j*.149,6,.502,.198,.163,0,0,j*.408)
 }
 for(let i=0;i<12;i++)at(20,0,6,()=>{
  box('#523073',0,6.084,2.552,1.195,.188,.198)
  part('q',i%2?'#8350ad':'#9668bb',0,6.241,2.536,1.32,.474,.311,.355)
  box(gold,0,6.196,2.691,.197,.197,.073,0,0,.785)
  if(S.detail){
   for(let j=0;j<3;j++){
    const r=2.494-.579*j
    wire(0,6.336+.554*j,r,0,6.858+.549*j,r-.531,.078,'#be8ccc')
   }
  }
 },0,i*Math.PI/6)
 // A cantilever carries the paper nest beside the axle, outside the blades.
 if(S.n<11)return
 const x=24.332,y=4.741,z=9.518,cover=S.festival
 shield(x,z,1.312,2.514,()=>{
  wire(21.538,5.483,6.257,x+.887,5.491,z+.248,.154,wood)
  wire(21.851,3.166,6.534,x,5.512,z,.155,cedar)
  for(let j of [-1,1])wire(x+j*.675,5.481,z-.241+j*.456,x+j*.685,y-.388,z+.063,.047,gold)
  at(x,y,z,()=>{
   part('t',cedar,0,-.489,0,1.738,.644,1.583,Math.PI)
   for(let i=0;i<4;i++)cir(i%2?wood:'#eb9847',0,-.724+i*.167,0,1.19+i*.19,.146,1.09+i*.192)
   for(let j=0;j<8;j++)at(0,0,0,()=>{
    box(cream,0,-.385,.798,.098,.397,.096,.324,0,-.374)
   },0,j*Math.PI/4)
   if(!cover){
    for(let j=-1;j<=1;j++)at(j*.516,.123-.102*j*j,.389-.179*j*j,()=>{
     box('#bf6f58',0,0,0,.701,.887,.046)
     box(cream,0,0,.033,.636,.813,.046)
     if(j===-1)part('v',leaf,0,.059,.137,.247,.442,.11,0,0,-.599)
     if(j===0){
      for(let s of [-1,1])box(blue,.117*s,.063,.083,.225,.225,.049,0,0,.787)
     }
     if(j===1){
      for(let s of [-1,1])wire(0,-.12,.098,.202*s,.211,.098,.087,purple)
     }
     box(wood,0,-.228,.081,.358,.063,.044)
    },-.208,.149*j,-j*.507)
   }else{
    at(0,.124,.387,()=>{
     box(purple,0,0,0,1.271,1.352,.243)
     box(cream,.054,.014,.118,1.074,1.209,.129)
     box(cover.color||blue,0,0,.207,1.217,1.341,.091)
     box(gold,-.484,0,.256,.078,1.283,.063)
     box(cream,.079,0,.269,.955,.953,.041)
     if(cover.patch)patch(cover.patch,.079,0,.302,.946)
     else{
      box('#dc504d',.079,0,.307,.601,.601,.051,0,0,.785)
      orb(gold,.079,0,.339,.281,.271,.115)
     }
     for(let s of [-1,1])cir(gold,-.544,.387*s,.296,.211,.073,.211,Math.PI/2)
    },-.353,-.283,-.153)
   }
  },-.152,-.086)
  pivotAt(x+.728,y+.709,z+.151,()=>{
   for(let s of [-1,1]){
    part('v',purple,.176*s,.063,0,.319,.538,.216,0,0,-s*.619)
    orb(gold,.199*s,.102,.094,.099,.118,.094)
    orb(plum,.137*s,-.095,-.029,.265,.184,.196)
    wire(.051*s,.113,0,.154*s,.286,.163,.033,cedar)
   }
   orb('#382b56',0,-.012,.067,.191,.392,.208)
   for(let j of [-1,1])orb(milk,j*.051,.069,.159,.062,.071,.057)
  },(g,t,calm)=>{
   g.position.x=x+.679+.268*Math.sin(t*1.262)
   g.position.y=y+.738+.143*Math.sin(t*3.045)
   g.rotation.z=-.084+.262*Math.cos(t*1.588)
   g.scale.x=calm?1:.834+.183*Math.sin(t*9.773)
  })
 })
}


// A smooth, local widening of the close camera. Include the repaired crown
// from the front without shrinking the courier on unrelated streets.
function millLook(d){
 if(!S.stroll||S.room||crew.on||(d!==1&&d!==3))return 0
 const x=d===1?17:20,z=d===1?11:8.53
 const left=Math.max(Math.abs(S.x-x)-3.322,Math.abs(S.z-z)-4.61)
 const t=Math.min(1,Math.max(0,1-left/4.723))
 return t*t*(3-2*t)
}
