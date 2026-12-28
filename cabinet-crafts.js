// Working scale models for finished counters. Coordinates start at the
// centre of the backboard. j.draw stores moving parts separately, so a
// renderer can stop at the finished pose without a hidden timer.
function routeCabinet(j){
 const {id,local,draw,ink,wood,cream,milk,dark,gold,green,red,peach,sky,blue,rose,mint,gem,friend,k}=j
 const {part,wire,orb,box,at}=k
 const rail=id==='train',river=id==='water'
 const route=portJunction.follow(portJunction.required(id))
 const scale=.00657
 function pose(d){
  const [x,y,a]=route.position(d)
  return [(x-280)*scale,(192-y)*scale,-a]
 }
 local(()=>{
  if(rail){
   for(let i=0;i<4;i++){
    const u=-1.66+.371*i
    box(wood,u,-.917,.226,.066,.39,.087)
    part('o',i%2?green:red,u,-.724,.287,.427,.967,.262)
   }
  }else if(!river){
   for(let j=0;j<5;j++){
    box(milk,1.173+j%2*.237,1.199-j*.263,.225,j%2?.387:.566,.046,.107)
    if(j%2)orb(green,1.461,1.36-j*.415,.24,.422,.276,.168)
   }
  }
  // Segment both curves and straights at short intervals then lay the
  // sleepers or planks perpendicular to that same centre line.
  let [u,h]=pose(-55)
  for(let d=-39;d<route.total+73;d+=16){
   const [a,b,rad]=pose(d)
   wire(u,h,.211,a,b,.211,river?.294:.31,river?'#887637':wood)
   if(rail)box('#e28646',a,b,.29,.066,.395,.077,0,0,rad)
   else if(!river)box('#ffc85b',a,b,.292,.09,.332,.09,0,0,rad)
   else wire(u,h,.338,a,b,.338,.238,'#36d7ee')
   u=a;h=b
  }
  if(rail)for(const sign of [-1,1]){
   let prev
   for(let d=-55;d<route.total+73;d+=16){
    const [u,v,rad]=pose(d),p=[u-.103*Math.sin(rad)*sign,v+.103*Math.cos(rad)*sign,.341]
    if(prev)wire(...prev,...p,.055,cream)
    prev=p
   }
  }
 })
 // Hide single-use foam and steam before the next particle emerges.
 // A tiny non-zero scale keeps the normal matrix invertible in WebGL.
 const particle=(f,power=1)=>{
  const p=Math.min(1,Math.max(0,(Math.min(f,1-f)-.031)*3.144))
  return .00001+power*p*p*(3-2*p)
 }
 if(river){
  for(let j=0;j<7;j++)draw(0,0,.469,()=>orb(milk,0,0,0,.188,.089,.127),(t,still)=>{
   const a=still?(j+.688)/7:((t*.246+j/7)%1)
   const [u,v,angle]=pose((route.total+75)*a-35)
   return [u,v,0,0,0,angle,particle(a)]
  })
  draw(-1.652,.866,.511,()=>{
   for(let i=0;i<4;i++)box(gold,0,0,0,.653,.08,.077,0,0,.78539*i)
   orb(dark,0,0,.081,.263,.269,.111)
  },t=>[0,0,0,0,0,-2.258*t])
  return
 }
 const position=(t,still)=>still?.782:.5-.5*Math.cos(.9975*t)
 draw(0,0,.45,()=>{
  if(rail){
   box(ink,0,0,0,.653,.357,.116)
   box(red,0,0,.043,.588,.282,.093)
   box(gold,-.159,0,.097,.206,.323,.076)
   orb(dark,.176,0,.144,.178,.179,.177)
   box(cream,.302,0,.068,.067,.152,.069)
  }else friend(1)
 },(t,still)=>{
  const [u,h,rad]=pose(position(t,still)*route.total)
  return [u,h,0,rail?0:-.4,0,rail?rad:Math.sin(4.174*t)*.16,rail?1:.61]
 })
 if(rail)for(let j=0;j<2;j++)draw(0,0,.643,()=>orb(milk,0,0,0,.184,.158,.178),(t,still)=>{
  const d=still?.54:(j*.5+t*1.691)%1
  const [u,h]=pose(position(t-.23*d,still)*route.total+21)
  return [u-j*.168*d,h+.272*d,0,0,0,0,particle(d,1.09)]
 })
}

function trailCabinet(j){
 const {k,id,local,draw,swimmer,friend,gem,dot,disc,dark,gold,milk,blue,sky,rose,green,cream,red,peach,wood}=j
 const {orb,box,part,at,wire}=k
 if(id==='air'){
  local(()=>{
   for(let i=0;i<5;i++){
    const u=(i-2)*.79,h=Math.cos(i*2)*.915
    for(let s=-1;s<=1;s++)disc(cream,u+s*.195,h,.201,.528,s?.29:.462)
   }
   for(let i of [-1,1])gem(gold,i*1.664,1.07,.33,.324,.413)
  })
  for(let i of [-1,1])draw(i*.838,0,.478,()=>{
   for(const s of [-1,1])wire(s*.443,.257,0,s*.227,-.313,0,.041,dark)
   orb(i===1?blue:red,0,.307,0,1.439,.91,.577)
   disc(cream,0,.313,.079,.963,.898,.484)
   disc(i===1?blue:red,0,.32,.189,.403,.892,.332)
   gem(gold,0,.287,.407,.19,.322)
   box(wood,0,-.431,.057,.687,.227,.341)
   box(gold,0,-.344,.089,.74,.08,.381)
   at(0,-.167,.207,()=>friend(i===1?13:0),-.263,0,0,.374)
  },t=>[.163*Math.sin(2*t+i),i*.284*Math.cos(1.896*t),0,0,0,.113*Math.cos(t*2+i)])
 }else if(id==='dive'){
  local(()=>{
   for(let i=-5;i<=5;i++){
    const h=.328+.226*Math.cos(i*2.8)
    orb(i%2?peach:green,i*.365,h-1.436,.29,.312,h*2.34,.212,0,0,-i*.044)
    gem(cream,i*.344,h*2-1.293,.305,.09,.113)
   }
   for(let s of [-1,1])gem(gold,1.577*s,.967,.309,.354,.394)
  })
  for(let i of [-1,1])draw(.721*i,0,.533,()=>{
   swimmer(2)
   for(let l=1;l<=3;l++)dot(milk,.317+l*.058,.132+.113*l,.033,.039+l*.016)
  },t=>[.337*Math.cos(t*2),.611*Math.sin(1.73*t+i*.931),0,-.12,0,.296*Math.cos(1.73*t+i*.931)],1.83)
 }else{
  local(()=>{
   for(let i=0;i<4;i++){
    const u=-1.511+i,top=.282+Math.cos(i*3.7)*.227
    part('o',blue,u,top,.216,1.42,1.791,.323)
    part('o',milk,u,top+.4,.274,.742,1.018,.337)
   }
   wire(-2,.23,.311,2,-.957,.311,.471,sky)
   wire(-2,.438,.394,2,-.732,.394,.192,milk)
   for(let s of [-1,1])gem(gold,1.598*s,1.123,.307,.278,.349)
  })
  for(let i=0;i<2;i++)draw(0,0,.576,()=>{
   friend(i?7:6)
   box(i?blue:red,0,-.466,.394,1.269,.208,.291)
   box(wood,0,-.57,.398,1.443,.093,.339)
  },(t,still)=>{
   // A single pull cord holds both sleds the same distance apart.
   const u=(i?-.643:.643)+(still?0:.916*Math.sin(1.477*t+1))
   return [u,-u*.296+.091,0,-.14,0,-.286+.036*Math.sin(3.251*t+i)]
  },.777)
 }
}

function textileCabinet(j){
 const {k,id,local,draw,friend,gem,wood,dark,gold,milk,sky,rose,sides}=j
 const colors=stitchGames.theme(id,stitchGames.selected(id)),pattern=stitchGames.pattern(id)
 const {at,box,orb,wire}=k
 const gallery=id==='gallery',camp=id==='camp'
 local(()=>{
  box(dark,0,.091,.194,2.465,2.445,.149)
  box(colors[2],0,.093,.246,2.364,2.342,.124)
  box(colors[1],0,.094,.321,2.132,2.096,.095)
  // Keep square centres on a fixed pitch, including the blank squares.
  for(let j=0;j<25;j++){
   const u=(j%5-2)*.402,h=.094+(2-(j/5|0))*.401
   if(pattern[j]){
    box(colors[0],u,h,.399,.405,.405,.104)
    if(gallery)box(milk,u-.063,h+.095,.462,.151,.042,.02,0,0,.192)
    else if(camp)for(let s of sides)box(colors[2],u,h,.468,.315,.03,.01,0,0,s*.75)
    else box(colors[2],u,h+.104,.461,.045,.129,.021)
   }
  }
  if(!camp&&!gallery)for(let j=-4;j<=4;j++)box(j%2?gold:rose,.238*j,-1.21,.198,.133,.259,.104)
  for(let s of sides){
   for(let j=-4;j<=4;j++)box(milk,s*1.123,j*.233+.093,.318,.046,.126,.042)
   if(gallery)box(wood,s*.981,-1.213,.352,.165,.386,.213,0,0,s*.204)
   else gem(gold,s*1.628,.901,.35,.389,.52)
  }
 })
 draw(-1.617,-.526,.347,()=>friend(gallery?1:camp?15:7),t=>[0,.061*Math.sin(3.325*t),0,-.315,0,.163*Math.cos(2.45*t)],.761)
 draw(1.602,-.307,.322,()=>{
  if(gallery){
   box(wood,0,0,0,.139,1.378,.106)
   box(rose,0,.446,.047,.226,.224,.141)
   orb(colors[0],0,.717,.03,.305,.406,.279)
  }else if(camp){
   box(wood,0,-.341,0,.105,.588,.097)
   for(let i=0;i<3;i++)gem(colors[0],0,.216*i,.065,.657-.132*i,.777)
  }else{
   orb(gold,0,0,0,.579,.627,.308)
   orb('#6d5391',.105,.087,.131,.49,.53,.121)
  }
 },t=>[0,.104*Math.cos(3*t),0,-.08,0,.268*Math.sin(3*t)])
}

function supperCabinet(j){
 const {k,id,local,draw,friend,gem,dot,ink,gold,green,milk,sky,red,cream,peach,rose,turq,wood,sides}=j
 const {orb,box,cir,wire}=k
 const tea=id==='tea',nursery=id==='nursery'
 local(()=>{
  box(wood,0,-.734,.234,4.071,1.343,.132)
  box(tea?red:nursery?turq:rose,0,-.677,.283,4.013,1.241,.084)
  for(let i=-2;i<=2;i++){
   const u=.801*i
   box(i%2?cream:tea?red:nursery?green:peach,u,1.216,.291,.79,.321,.175)
   orb(i%2?cream:tea?red:nursery?green:peach,u,1.138,.279,.806,.297,.22)
  }
  for(let s of sides)for(let i=0;i<6;i++)gem(cream,s*(i*.346+.218),-1.154,.379,.181,.194)
 })
 for(let i=0;i<3;i++){
  const u=(i-1)*1.251
  draw(u,.396,.298,()=>friend(nursery?3:[0,16,1][i]),t=>[0,.034*Math.sin(t*2.7+.651*i),0,-.286,0,.084*Math.cos(t*2.675+i*.795)])
  draw(u,-.726,.511,()=>{
   orb(milk,0,-.048,0,1.031,.173,.577)
   if(tea){
    if(i===0){
     cir(wood,0,.061,0,.774,.258,.434)
     orb(cream,0,.321,0,.612,.432,.506)
     gem(rose,0,.494,0,.222,.148)
    }else if(i===1){
     cir(milk,0,.122,0,.564,.417,.559)
     cir(wood,0,.332,0,.481,.046,.503)
     box(turq,0,.113,.273,.39,.097,.037)
     orb(cream,.333,.138,0,.266,.256,.167)
    }else for(let i=0;i<2;i++){
     box(wood,0,.103+i*.16,0,.616,.114,.451,0,-.269)
     box(gold,0,.169+i*.166,0,.61,.096,.443,0,-.269)
    }
   }else if(nursery){
    if(!i){
     gem(green,0,.238,0,.412,.748,.407)
     for(let s of sides)orb(green,.145*s,.339,.057,.155,.372,.15,0,0,-s*.636)
    }else if(i===1){
     for(let a=-2;a<=2;a++)orb(a%2?rose:'#ff68af',.128*a,.214,.036,.212,.553,.273,0,0,-a*.418)
     dot(gold,0,.26,.201,.227)
    }else{
     orb(gold,0,.18,0,.616,.506,.511)
     cir(wood,0,.409,0,.496,.14,.523)
     box(milk,0,.222,.233,.479,.194,.032)
    }
   }else if(!i){
    orb('#d88645',0,.202,.047,.678,.501,.366)
    for(let j=0;j<5;j++)dot(wood,.176*Math.sin(j*1.559),.22+.091*Math.cos(j*1.559),.215,.11)
   }else if(i===1){
    for(let i=0;i<3;i++)box(i%2?rose:cream,0,.062+i*.141,.042,.638,.142,.337)
    gem(red,0,.539,0,.266,.285,.246)
   }else{
    gem(gold,0,.187,.117,.789,.343,.199)
    gem(gold,0,.187,.117,.427,.71,.189)
    dot(red,0,.207,.23,.193)
   }
  },t=>[0,.084*Math.sin(t*3.74+i*2),0,-.184,.096*Math.cos(t*2.138+i*2),0])
 }
}
