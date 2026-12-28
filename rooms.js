// Furniture for thirty walkable rooms. A centre aisle connects the door to
// the counter. The delivery and display bays share their cells with navigation.
function fitRoom(k,guild,w,r,paint,counter){
 const {at,box,cir,orb,leaf,wire,part,shield}=k
 const {deep,bright,roof,d}=w
 const {j,id,game,service}=r
 const {lamp,face,clock,imp,penguin,cub,fanShell,mushroom,flag,flower,dumpling,theBell,cupcake,signboard,stackLogs,consolePad,flightShip}=guild
 const mint='#53c997',blue='#4984ce',navy='#384060',dark='#36233e',glass='#77def5',brass='#db882f',tile='#ffedc9',gold='#ffb82b',lemon='#ffe16f',milk='#fffef2',rose='#ff8786',red='#e94449',pink='#fba1bb',wood='#ae643a',tan='#eaa863',nut='#783d29',grass='#6ab43e',leafy='#24764f',plum='#91539f'
 const sky=d===7?'#d4e6ff':d===9?'#7de3ef':d===13?'#433b89':d>=14?'#8372c0':'#5acede'
 const sides=[-1,1],half=Math.PI/2,tau=4*half
 const gem=(...p)=>part('o',...p)
 const disk=(c,x,y,z,diam,h=diam,t=.12)=>cir(c,x,y,z,diam,t,h,half)
 const spots=venueProps(r),[gameSpot,serviceSpot,portal,guide,delivery,display]=spots
 const x=delivery.x,z=delivery.z
 function pennant(x,y,z,size=1){
  const colors=pennantPixels(w),s=size/8
  box(counter,x,y,z,size+.358,size+.349,.116)
  box(gold,x,y,z+.08,size+.207,size+.212,.132)
  box(milk,x,y,z+.14,size+.101,size+.105,.094)
  colors.forEach((c,i)=>part('bu',c,x+(i%8-3.5)*s,y+(3.5-(i>>3))*s,z+.201,s+.003,s+.003,.081))
 }
 function bottle(c,x,y,z,h=.74){
  cir(c,x,y+h*.363,z,h*.542,h*.72,h*.524)
  cir(milk,x,y+h*.44,z,h*.558,h*.26,h*.547)
  cir(c,x,y+h*.795,z,h*.25,h*.28,h*.265)
  cir(nut,x,y+h*.931,z,h*.313,h*.126,h*.314)
  box(c,x,y+h*.46,z+h*.28,h*.149,h*.16,.039)
 }
 function letter(x,y,z,s=1){
  at(x,y,z,()=>{
   box(nut,0,0,0,1.226,.806,.097)
   box(milk,0,0,.052,1.16,.736,.092)
   for(let i of sides){
    wire(.57*i,.361,.106,0,-.017,.109,.058,red)
    wire(.57*i,-.349,.102,.22*i,.091,.101,.042,tan)
   }
   disk(red,0,-.036,.137,.22)
   gem(gold,0,-.032,.21,.127,.121,.073)
  },0,0,0,s)
 }
 function plant(x,y,z,h=1){
  at(x,y,z,()=>{
   part('t',paint,0,.324,0,.979,.71,.977,Math.PI)
   cir(tile,0,.684,0,1.097,.187,1.077)
   cir(nut,0,.78,0,.962,.054,.972)
   for(let i=0;i<5;i++){
    let a=i*tau/5
    leaf(i%2?grass:leafy,Math.sin(a)*.29,1.29,Math.cos(a)*.27,.686,.968,.648,.627*Math.cos(a),0,-.586*Math.sin(a))
   }
   flower(0,1.648,0,j===2?lemon:rose,1.14)
  },0,0,0,h)
 }
 function table(x,z,h=1.06,wid=1.852,dep=3.16,c=counter){
  for(let i of sides)for(let j of sides)box(c,x+(.5*wid-.184)*i,h*.453,z+(.5*dep-.188)*j,.212,h*.95,.209)
  box(wood,x,h-.181,z,wid,.217,dep)
  box(c,x,h-.064,z,wid+.084,.132,dep+.086)
 }
 function chest(x,y,z,c,s=1){
  at(x,y,z,()=>{
   box(nut,0,.396,0,1.434,.818,.911)
   box(c,0,.392,.057,1.337,.731,.92)
   box(tile,0,.557,.06,1.449,.11,.967)
   for(let i of sides){
    box(nut,i*.432,.428,.05,.177,.861,.991)
    box(gold,i*.431,.433,.582,.183,.194,.061)
   }
   box(nut,0,.885,.043,.594,.188,.16)
   box(gold,0,.882,.079,.433,.127,.181)
   box(tile,0,.416,.56,.281,.211,.149,0,0,.327)
  },0,0,0,s)
 }
 function monitor(x,y,z,s){
  at(x,y,z,()=>{
   box(counter,0,.077,0,.878,.155,.51)
   box(navy,0,.361,0,.193,.657,.187)
   box(navy,0,.898,0,1.783,1.063,.289)
   box('#134558',0,.934,.13,1.621,.842,.14)
   const pts=[[-.699,.93],[-.424,.93],[-.277,1.091],[-.176,.92],[-.084,.939],[.026,.687],[.137,1.231],[.21,.923],[.396,.92],[.52,1.023],[.577,.925],[.729,.925]]
   for(let j=1;j<pts.length;j++)wire(...pts[j-1],.213,...pts[j],.213,.051,mint)
   lamp(gold,.606,.478,.136,.061)
  },0,0,0,s)
 }
 function luggage(x,z){
  // The hotel stores bags on a wheeled brass trolley. Suite 23 has the bed.
  at(x,0,z,()=>{
   for(let u of sides)for(let s of sides){
    disk(nut,u*.716,.232,s*1.247,.407)
    disk(brass,u*.716,.238,s*1.247+.063,.207)
   }
   box(brass,0,.491,0,1.919,.171,3.365)
   box('#b0294a',0,.583,0,1.787,.094,3.182)
   for(let b of sides){
    const u=b*.831
    for(let i of sides){
     wire(u,.576,i*1.45,u,2.23,i*1.45,.092,gold)
     wire(u,2.23,i*1.45,u,2.647,i*.911,.099,gold)
     lamp(brass,u,2.211,i*1.45,.162)
    }
    wire(u,2.647,-.911,u,2.647,.911,.106,gold)
    wire(u,.955,-1.44,u,.955,1.44,.079,brass)
   }
   for(let i of sides)wire(-.836,2.62,i*.928,.836,2.62,i*.928,.079,brass)
   chest(0,.622,-.779,navy,.992);chest(.039,1.456,-.716,rose,.774)
   chest(0,.622,.789,mint,1.017)
   for(let i=0;i<3;i++)box(i%2?tile:milk,0,1.588+i*.173,.739,1.099,.158,.711,0,0,i*.031)
   at(.671,2.151,1.414,()=>{
    wire(0,0,0,-.222,.348,0,.041,navy)
    box(tile,0,-.151,.061,.559,.535,.098)
    box(rose,0,-.161,.124,.399,.133,.033)
    lamp(gold,0,.06,.138,.087)
   },0,0,-.178)
  })
 }
 function bed(x,z,clinic){
  const col=clinic?mint:'#5e89d6',stripe=clinic?tile:rose
  for(let u of sides){
   for(let v of sides){
    cir(nut,x+u*.86,.688,z+v*1.705,.137,1.382,.144)
    lamp(gold,x+u*.86,1.393,z+v*1.705,.223)
   }
   box(counter,x,.883,z+u*1.732,1.814,.683,.112)
  }
  box(nut,x,.542,z,1.86,.231,3.532)
  box(milk,x,.797,z,1.798,.38,3.451)
  for(let i of sides)orb(milk,x+i*.351,1.061,z-1.151,.972,.366,.741)
  box(col,x,1.013,z+.599,1.849,.191,2.182)
  box(tile,x,1.124,z-.294,1.884,.101,.316)
  box(stripe,x,1.236,z+1.73,1.687,.14,.118)
  for(let j=-1;j<=1;j++)for(let i=0;i<3;i++)box(stripe,x+j*.48,1.119,z+.243+i*.486,.222,.029,.223,0,.784)
  if(clinic){
   monitor(x,.997,z-1.835,.867)
   for(let u of [0,1])box(red,x,.886,z+1.846,.136,.581,.13,0,0,u*half)
   for(let u of sides)disk('#3d3a47',x+.68*u,.229,z+1.617,.329)
  }else{
   pennant(x,1.781,z-1.709,.745)
   lamp(gold,x,1.157,z+1.854,.182)
  }
 }
 function keyring(x,y,z,n=.95){
  disk(gold,x,y,z,.556*n);disk(nut,x,y,z+.07,.255*n)
  box(gold,x,y-.472*n,z,.116*n,.719*n,.162)
  box(gold,x+.105*n,y-.734*n,z,.314*n,.129*n,.157)
 }
 function stationTools(x){
  // The second bench always tells you what its shortcut does.
  const y=1.557,z=11.372
  switch(service){
   case 'doctor':
    monitor(x-.714,1.553,11.27,1.043)
    for(let j=0;j<3;j++)bottle([rose,grass,gold][j],x+.39+.544*j,1.56,11.561,j===1?.812:.654)
    return
   case 'paint':case 'studio':
    for(let s of sides)wire(x-.642+s*.727,1.537,11.639,x-.642,3.112,11.178,.114,wood)
    pennant(x-.636,2.367,11.544,1.134)
    for(let i=0;i<3;i++)bottle([red,glass,gold][i],x+.549+.482*i,y,z,.589)
    return
   case 'closet':
    for(let u of sides)wire(x+u*1.639,y,11.176,x+u*1.639,3.11,11.176,.086,brass)
    wire(x-1.673,3.11,11.176,x+1.673,3.11,11.176,.086,brass)
    for(let j=-1;j<=1;j++){
     const u=x+j*.999,c=[paint,rose,bright][j+1]
     box(c,u,2.213,z,.666,1.007,.25)
     for(let s of sides){
      wire(u,2.893,z,u+.349*s,2.609,z,.07,nut)
      box(c,u+.341*s,2.464,z,.295,.414,.286,0,0,.52*s)
     }
     box(tile,u,1.853,z,.699,.083,.284)
     wire(u,3.116,11.192,u,2.856,z,.061,nut)
     gem(milk,u,2.281,z+.153,.279,.279,.076)
    }
    return
   case 'police':
    chest(x-.747,1.529,11.321,navy,1.038)
    disk(nut,x+.886,2.314,z,1.111);disk(glass,x+.886,2.314,z+.076,.922)
    wire(x+1.219,1.958,z,x+1.668,y,z,.183,wood)
    return
   case 'music':
    theBell(x,y,z,.852)
    for(let u of sides)theBell(x+u*1.223,y,z,.58)
    return
   case 'album':case 'journal':
    letter(x-.691,y+.563,z,1.294)
    for(let i=0;i<4;i++)box(i%2?roof:bright,x+.887,y+.112+i*.206,z,1.138,.181,1.064,0,.213*i)
    return
   case 'shop':case 'market':
    for(let j=-1;j<=1;j++){
     const u=x+j*1.176
     if(d===9)fanShell(u,y+.098,z,.351)
     else cupcake(u,y,z,.456)
    }
    return
   case 'buns':
    for(let j=-1;j<=1;j++){
     cir(tan,x+j*1.116,y+.119,z,1.043,.294,1.04)
     dumpling(x+j*1.116,y+.229,z,.684)
    }
    return
   case 'park':case 'flight':
    if(service==='flight')flightShip(x,y+1.094,z,.847)
    else{
     penguin(x-.728,y,z,.704)
     flag(x+.749,y,z,red)
    }
    return
   case 'badges':
    for(let j=-1;j<=1;j++)signboard(x+j*1.17,y+.528,z,.41,paint,w.rooms[j+1].id)
    return
   default:
    box(tan,x,y+.388,z,1.774,.841,1.088)
    for(let s of sides)box(roof,x+s*.477,y+1.072,z,1.239,.199,1.298,0,0,-s*.529)
    box(nut,x,y+.287,z+.59,.411,.65,.131)
    for(let s of sides)plant(x+s*1.36,y,z,.48)
  }
 }

 function deliveryBay(){
  // Each prop sits on a 2 × 4 m footprint and faces the free aisle.
  switch(id){
  case 'workshop':
   table(x,z,1.032,1.96,3.526,wood)
   for(let i=-1;i<=1;i++)box(i?tan:'#f5bd68',x+.496*i,1.089,z,.463,.117,3.213,0,i*.063)
   for(let i=0;i<4;i++)box(wood,x,1.202+.195*i,z-1.042,1.634,.186,.516,0,.091*i)
   box(navy,x,1.284,z+.712,1.291,.189,.343,0,.56)
   box(gold,x-.602,1.315,z+1.084,.436,.211,.511,0,.56)
   break
  case 'hospital':bed(x,z,true);break
  case 'gallery':case 'camp':case 'loom':
   for(let s of sides){
    wire(x+s*.783,.042,z-.351,x,2.888,z-.816,.109,wood)
    wire(x+s*.643,.017,z-1.283,x,2.766,z-.795,.109,wood)
   }
   pennant(x,1.767,z-.481,1.381)
   if(id==='loom')for(let i=-2;i<=2;i++){
    const c=[mint,gold,rose,blue,tan][i+2]
    cir(c,x+i*.344,.442,z+.781,.329,.629,.326)
    for(let s of sides)cir(wood,x+i*.344,.443+s*.312,z+.78,.373,.099,.37)
   }
   else if(id==='camp'){
    box(nut,x,.741,z+1.165,.107,1.58,.111)
    cir(navy,x,1.585,z+1.054,.421,1.488,.418,0,0,1.17)
    orb(glass,x-.642,1.86,z+1.048,.331,.341,.377)
    for(let s of sides)wire(x,1.299,z+1.114,x+s*.621,.075,z+1.105,.109,nut)
   }else{
    for(let j=-1;j<=1;j++){
     const u=x+j*.559
     cir([red,blue,gold][j+1],u,.529,z+1.184,.493,.837,.494)
     cir(milk,u,.959,z+1.179,.545,.079,.542)
     wire(u,.94,z+1.17,u+.211*j,1.765,z+1.166,.085,nut)
     orb([red,blue,gold][j+1],u+.237*j,1.78,z+1.166,.221,.333,.217)
    }
   }
   break
  case 'sled':
   for(let s of sides){
    box(red,x+s*.741,.227,z,.173,.243,3.611)
    wire(x+s*.741,.224,z+1.728,x+s*.746,.467,z+1.987,.164,red)
    box(nut,x+s*.751,.51,z,.133,.565,2.731)
   }
   for(let i=-3;i<=3;i++)box(i%2?brass:tan,x,.808,z+i*.41,1.724,.143,.374)
   penguin(x,.91,z-.234,.827)
   break
  case 'hotel':luggage(x,z);break
  case 'bell':
   for(let s of sides)box(counter,x+.821*s,1.176,z,.148,2.512,.647)
   box(nut,x,2.394,z,2.042,.193,1.106)
   theBell(x,.447,z,.974)
   penguin(x,0,z+1.302,.61)
   break
  case 'tea':case 'oven':case 'cafe':case 'candy':
   table(x,z,1.154,1.827,3.198,paint)
   for(let i=-1;i<=1;i++){
    const u=x+.087*i,v=z+1.036*i
    cir(milk,u,1.259,v,1.136,.109,1.1)
    if(id==='tea'){
     for(let j=0;j<3;j++)cir(j===1?nut:tan,u,1.354+j*.089,v,.99,.126,.981)
     dumpling(u,1.565,v,.713)
    }else if(id==='oven'){
     for(let j=0;j<3;j++){
      const p=u+.26*Math.sin(j*tau/3),q=v+.257*Math.cos(j*tau/3)
      cir(tan,p,1.389,q,.511,.18,.516)
      for(let l=0;l<3;l++)orb(nut,p+Math.cos(l*tau/3)*.139,1.481,q+Math.sin(l*tau/3)*.134,.094,.053,.103)
     }
    }else if(id==='cafe')cupcake(u,1.31,v,i===0?.663:.426)
    else{
     bottle([red,gold,pink][i+1],u,1.322,v,1.07)
     for(let side of sides)lamp(side<0?red:rose,u+side*.441,1.457,v,.348)
    }
   }
   for(let i of sides)disk(nut,x+i*.638,.246,z+1.733,.437)
   break
  case 'press':case 'air':case 'library':
   table(x,z,.808,1.836,3.241,wood)
   if(id==='air')flightShip(x,1.891,z-.687,.528)
   else for(let i=0;i<5;i++){
    box([paint,red,plum,blue,leafy][i],x,1.008+i*.231,z-.731,1.221,.217,1.171,0,-.093*i)
    box(milk,x-.068,1.013+i*.236,z-.709,1.126,.133,1.188,0,-.093*i)
   }
   for(let i=0;i<3;i++)letter(x,1.63-.166*i,z+.371+i*.374,1.24)
   break
  case 'stage':case 'dojo':
   for(let j of sides){
    cir(nut,x,.367,z+.721*j,1.485,.263,1.482)
    cir(red,x,.973,z+.721*j,1.329,1.044,1.336)
    for(let i=0;i<9;i++)lamp(gold,x+.653*Math.cos(i*tau/9),1.26,z+.721*j+.652*Math.sin(i*tau/9),.115)
    cir(gold,x,1.46,z+.721*j,1.452,.161,1.451)
    cir(tile,x,1.569,z+.721*j,1.347,.107,1.344)
    for(let s of sides)wire(x+s*.486,1.666,z+.721*j-.281,x-s*.486,1.699,z+.721*j+.274,.087,nut)
   }
   break
  case 'aquarium':case 'dive':case 'shell':case 'water':
   for(let i=0;i<4;i++)box([nut,tan,tile,glass][i],x,.296+i*.222,z,2.031-.147*i,i===0?.581:.173,3.751-.156*i)
   for(let i=-1;i<=1;i++){
    const v=z+i
    if(id==='shell')fanShell(x,1.102,v,.404)
    else if(id==='water'){
     cir(leafy,x+.19*i,1.057,v,.993,.082,.909)
     flower(x+.198*i,1.162,v,i?milk:pink,1.106)
    }else if(id==='dive'){
     const u=x+.226*i
     orb(leafy,u,1.272,v,.94,.567,.877)
     orb(grass,u,1.205,v+.417,.55,.394,.484)
     face(u,1.249,v+.624,.424)
     for(let s of sides)orb(mint,u+.417*s,1.119,v+.149,.314,.193,.387)
    }else{
     const u=x+.218*i
     orb(i?rose:gold,u,1.242,v,.878,.574,.384)
     lamp(navy,u+.221,1.247,v+.157,.129)
     gem(brass,u-.46,1.267,v,.386,.487,.423)
     for(let l=1;l<=3;l++)lamp(milk,u+.427,1.325+.237*l,v,.119)
    }
   }
   break
  case 'lost':case 'train':
   table(x,z,.545,1.883,3.666,navy)
   for(let i=-1;i<=1;i++)chest(x,.578,z+1.087*i,[rose,tan,mint][i+1],1.041)
   chest(x,1.545,z-.536,blue,.791)
   break
  case 'nursery':
   for(let u of sides)for(let j=0;j<4;j++){
    const z0=z-1.374+j*.836
    cir(leafy,x+.833*u,.594,z0,.145,1.155,.149)
    cir(mint,x+.833*u,.955,z0,.178,.146,.179)
   }
   for(let s of sides)box(wood,x+s*.849,.804,z-.077,.145,.139,3.104)
   cub(x,.133,z-.655,.945)
   for(let i=0;i<5;i++)wire(x-.687,.27,z+.42+.157*i,x+.637,.264+i*.079,z+.631+.139*i,.178,grass)
   break
  case 'robot':case 'signal':
   table(x,z,1.146,1.747,3.293,navy)
   monitor(x,1.162,z-.9,1.076)
   for(let i=-1;i<=1;i++){
    const u=x+.465*i
    cir(navy,u,1.613,z+.652,.351,.936,.356)
    cir([mint,rose,gold][i+1],u,1.671,z+.652,.356,.628,.36)
    cir(tile,u,2.069,z+.652,.212,.147,.211)
   }
   break
  case 'arena':case 'keep':case 'forge':
   for(let j=0;j<3;j++)cir(j===1?gold:counter,x,.233+j*.133,z-.598,1.892-j*.164,.218,1.814-j*.113)
   if(id==='arena')consolePad(x,1.459,z-.574,.742)
   else imp(x,.634,z-.56,.77,id==='forge')
   if(id==='forge')signboard(x,1.039,z+1.031,.655,deep,'forge')
   else lanternsSmall(x,z+1.019)
   break
  case 'palace':
   for(let i=-2;i<=2;i++)orb(milk,x+.36*(i%2),.483,z+i*.594,1.451,1.253,1.059)
   for(let i=-1;i<=1;i++)gem(i?lemon:gold,x+.393*i,1.71+(i===0?.511:0),z+i*.794,.657,.972,.66)
   break
  }
 }
 function lanternsSmall(x,z){
  cir(nut,x,.581,z,1.034,1.11,.999)
  cir(gold,x,.967,z,1.151,.134,1.154)
  orb(lemon,x,1.333,z,.911,.87,.909)
  for(let s of sides)box(nut,x+s*.44,1.455,z,.095,.93,.124)
  part('p',paint,x,2.037,z,1.368,.777,1.372)
  lamp(gold,x,2.469,z,.191)
 }

 function decorate(){
  // A guide's niche, little side display, threshold mat and glazed transom.
  const u=guide.x
  if(r.j===1){
   box(counter,u,3.663,10.074,3.788,3.268,.154)
   box(tile,u,3.688,10.144,3.512,3.137,.137)
   for(let i of sides){
    const c=id==='hospital'?mint:paint
    for(let h=0;h<3;h++)orb(h%2?c:roof,u+i*(1.316+.158*h),3.873,10.399,.423,2.766,.394,0,0,i*.094)
    box(gold,u+i*1.472,3.868,10.47,.629,.144,.598)
   }
  }
  if(r.j===1||id==='train')clock(u,4.095,10.284,.817)
  else pennant(u,4.084,10.233,1.177)
  if(r.j!==1){
   const mail=spots[6].x
   box(nut,mail,3.491,10.124,1.854,2.878,.179)
   box(tile,mail,3.486,10.208,1.716,2.624,.126)
   for(let j=0;j<3;j++)letter(mail,2.76+j*.772,10.373,.777)
   plant(mail,.052,11.108,.87)
  }
  const centre=Math.abs(portal.x-20)<4.7
  const toDoor=centre?12.73:13.314
  for(let i=0;i<3;i++)box(i===1?milk:paint,portal.x,.089+i*.005,toDoor,3.145-i*.166,.004,(centre?1.37:2.467)-i*.151)
  for(let j=0;j<(centre?1:2);j++)for(let i of sides)box(milk,portal.x+.211*i,.121,toDoor+(centre?0:(j-.5)*.668),.611,.022,.106,0,-.477*i)
  for(let i of sides)for(let j=0;j<2;j++){
   const z=11.899+2.02*j
   box(counter,20+8.143*i,2.053-.492*j,z,.293,2.367-.783*j,2.031)
   box(tile,20+8.143*i,2.224-.527*j,z,.334,1.771-.709*j,1.817)
   for(let l=-1;l<=1;l++)box(paint,20+8.143*i,2.326-.508*j,z+.469*l,.375,1.514-.698*j,.28)
  }
  for(let i=0;i<9;i++)for(let s of sides){
   const x=20+s*(5.477+2.174*Math.sin(i*.381))
   const z=21.588-.589*i
   box(paint,x,.029,z,.412,.011,.308,0,i*.273)
  }
  for(let i=-3;i<=3;i++){
   const col=i%2?paint:counter
   box(col,20+i*2.219,5.93,10.128,2.14,.142,.759)
   box(gold,20+i*2.219,5.979,10.462,2.106,.119,.141)
  }
  shield(delivery.x,delivery.z,1.058,3,deliveryCount(w)>r.j?()=>roomLetter(k,w,r,x,z):deliveryBay)
  const {x:a,z:b}=display
  shield(a,b,1.04,3.161,()=>{
   if(secretDoor(r))hideoutDoor(k,secretDoor(r),a,b)
   else if(id==='hospital'){
    table(a,b,.707,1.523,1.547,mint)
    box(milk,a,1.174,b,1.402,.881,1.249)
    box(rose,a,1.613,b,1.487,.086,1.32)
    for(let i of [0,half])box(red,a,1.227,b+.638,.156,.578,.096,0,0,i)
    for(let i=-1;i<=1;i++)bottle([blue,gold,rose][i+1],a+i*.47,1.663,b,.664)
    for(let i of sides)disk(navy,a+i*.521,.207,b+.711,.326)
   }else if(id==='hotel'||id==='lost')chest(a,.091,b,rose,1.278)
   else if(d===7)penguin(a,.08,b,.869)
   else if(id==='workshop')stackLogs(a,.094,b,2)
   else if(d===9)fanShell(a,.14,b,.614)
   else if(d===11)cupcake(a,.02,b,.719)
   else if(id==='nursery')cub(a,.081,b,.89)
   else if(d===13)imp(a,.179,b,.791,true)
   else if(d===15||d===8)lanternsSmall(a,b)
   else plant(a,.035,b,1.202)
  })
  // Balcony planters sit behind the picture stands.
  for(let s of sides){
   const u=20+9.38*s,z=14.835
   box(nut,u,.084,z,1.436,.712,1.453)
   box(gold,u,.403,z,1.53,.144,1.556)
   if(d===6)mushroom(u,.471,z,1.113)
   else if(d===14)gem(lemon,u,1.327,z,1,1.073,1)
   else plant(u,.422,z,.687)
  }
 }
 // The deeper counters have a working back bench as well as the front
 // surface. The contents follow the actual job and local delivery story.
 function tier(x,second){
  const name=second?service:id
  box(counter,x,.816,11.147,3.835,1.531,1.917)
  box(wood,x,1.608,11.19,3.898,.154,1.99)
  box(gold,x,1.692,11.18,3.953,.067,2.043)
  box(tile,x,1.739,11.182,3.859,.071,1.957)
  for(let i of sides){
   box(counter,x+i*1.803,1.104,12.092,.273,1.153,.871)
   orb(gold,x+i*1.803,1.717,12.028,.281,.29,.281)
  }
  const y=1.779,z=11.439
  switch(name){
   case 'workshop':
    for(let i=-2;i<=2;i++){
     const h=1.114+.362*Math.cos(i*3.85)
     box(i%2?wood:tan,x+.568*i,y+h/2,11.202,.465,h,.329,0,0,.117)
     disk(nut,x+.568*i,y+h*.723,11.425,.091)
    }
    break
   case 'hospital':
    // Reception sign-in tray, phone handset, coiled cord and little pen.
    for(let i=0;i<3;i++){
     box(mint,x-1.057,y+.158+i*.21,z,1.19,.096,.762)
     box(milk,x-1.061,y+.249+i*.202,z+.05,1.043,.083,.701)
     box(leafy,x-1.06,y+.179+i*.2,z+.433,1.238,.141,.092)
    }
    at(x+.613,y+.19,z,()=>{
     box('#287680',0,0,0,1.194,.38,.737)
     box(milk,0,.229,.146,.667,.171,.443,.52)
     for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)box(navy,i*.17,.293+j*.047,.363-j*.099,.119,.059,.072,.38)
     wire(-.431,.52,-.201,.431,.52,-.201,.202,navy)
     for(let u of sides)orb(navy,.427*u,.483,-.161,.322,.299,.379)
     for(let j=0;j<9;j++)orb(navy,.535+j*.047,.343+.147*Math.cos(j*.609),-.178+.051*(j%2),.102,.12,.117)
    })
    break
   case 'doctor':
    for(let j=-1;j<=1;j++)at(x+j*1.096,y,11.239,()=>{
     box(j?mint:rose,0,.368,0,.951,.748,.737)
     box(milk,0,.595,.027,.976,.147,.78)
     box(milk,0,.243,.401,.57,.276,.102)
     for(let i of [0,1])box(red,0,.253,.463,.083,.237,.044,0,0,i*half)
     box(j?counter:red,0,.843,0,.358,.137,.107)
    })
    break
   case 'hotel':
    for(let j=-1;j<2;j++)chest(x+j*1.091,y,z,[rose,leafy,blue][j+1],.68)
    break
   case 'sled':
    for(let j=-1;j<2;j++){
     for(const s of sides){
      box([rose,mint,blue][j+1],x+j*1.12+s*.172,y+.728,z,.231,1.491,.129,0,0,-s*.229)
      box(milk,x+j*1.12+s*.292,y+1.247,z+.023,.236,.12,.156,0,0,-s*.229)
     }
    }
    break
   case 'music':case 'dojo':
    for(let j=0;j<8;j++){
     const h=.43+j*.102
     cir(j%2?lemon:tan,x-1.398+j*.401,y+h/2,z,.261,h,.251)
     cir(nut,x-1.398+j*.401,y+h,z,.171,.03,.171)
    }
    break
   case 'tea':case 'buns':case 'market':
    for(let j=-1;j<=1;j++)at(x+j*1.102,y,z,()=>{
     const amount=j===0?4:2
     for(let i=0;i<amount;i++){
      cir(nut,0,i*.217+.06,0,.945,.095,.923)
      cir(tan,0,i*.217+.176,0,.916,.162,.907)
     }
     if(d===11)cupcake(0,.227*amount,0,.397)
     else dumpling(0,.227*amount,0,.548)
    })
    break
   case 'stage':
    for(let i of sides){
     cir(red,x+i*.81,y+.419,z,1.289,.809,1.29)
     for(let j of [0,1])cir(gold,x+i*.81,y+.097+j*.693,z,1.331,.087,1.329)
     cir(milk,x+i*.81,y+.872,z,1.204,.089,1.197)
    }
    break
   case 'aquarium':
    for(let i=-1;i<=1;i++)fanShell(x+i*1.126,y,z,.427)
    break
   case 'flight':case 'police':case 'train':case 'camp':
    for(let i=-1;i<=1;i++){
     chest(x+i*1.183,y,z,[tan,blue,red][i+1],.721)
     if(!i)chest(x,y+.618,z,grass,.584)
    }
    break
   case 'water':
    for(let i=-1;i<=1;i++)plant(x+i*1.186,y,z,.703)
    break
   case 'signal':case 'studio':case 'badges':
    for(let i of sides)monitor(x+i*.87,y,z,.931)
    break
   case 'forge':
    for(let i=-2;i<=2;i++)gem(i%2?glass:rose,x+i*.593,y+.402,z,.472,.874+Math.cos(i)*.41,.464)
    break
   default:
    for(let i=-2;i<=2;i++)bottle([rose,grass,gold,blue,mint][i+2],x+i*.552,y,z,.863+(i%2)*.203)
  }
 }
 function primary(x){
  if(id==='workshop'){
   stackLogs(x-1.084,1.579,11.119,2)
   for(let j=0;j<3;j++)box(tan,x+.706,1.677+j*.186,11.248,1.952,.163,.731,0,.174*j)
   box(nut,x+.742,2.203,11.301,1.067,.117,.213,0,-.533)
   box(navy,x+.223,2.207,11.034,.281,.351,.591,0,-.533)
  }else if(id==='dive'||id==='aquarium'||id==='water')return false
  else if(id==='bell')for(let i=-1;i<=1;i++)theBell(x+i*1.249,1.62,11.171,.642+.109*i)
  else if(id==='train'){
   box(wood,x,1.637,11.345,3.751,.16,.984)
   box(roof,x-.558,2.11,11.383,2.181,.656,.812)
   box(roof,x+.623,2.477,11.383,1.171,1.368,.903)
   box(gold,x+.623,3.201,11.383,1.372,.163,1.048)
   box(glass,x+.604,2.746,11.859,.814,.594,.068)
   cir(navy,x-1.151,2.603,11.38,.326,.684,.326)
   for(let i=-1;i<=1;i++){
    disk(nut,x-.138+i*1.005,1.981,11.917,.538)
    disk(gold,x-.138+i*1.005,1.981,11.996,.273)
   }
  }else if(id==='forge'||id==='candy'){
   box(counter,x,1.73,11.277,1.461,.234,.548)
   wire(x,1.763,11.327,x,3.35,11.327,.15,nut)
   wire(x-1.354,3.013,11.327,x+1.354,3.013,11.327,.113,brass)
   for(let i of sides){
    const u=x+i*1.086
    for(let j of sides)wire(u,3.021,11.318,u+j*.429,2.066,11.317,.046,nut)
    cir(gold,u,2.081,11.317,1.037,.174,.987)
    gem(id==='candy'?rose:glass,u,2.46,11.316,.537,.66,.446)
   }
  }else if(id==='palace')for(let i=-1;i<=1;i++)gem(i?glass:gold,x+1.072*i,2.166+i*.104,11.261,.861,1.089,.88)
  else if(id==='air')flightShip(x,2.745,11.235,.699)
  else if(id==='sled')for(let s of sides)penguin(x+s*.676,1.554,11.378,.647)
  else if((id==='lost'||id==='hotel')&&worldClear(r)){
   // All six keys or cases have gone. Open the guest book and ring for tea.
   for(let s of sides){
    box(nut,x+s*.411,1.581,11.322,.89,.163,.819,0,0,s*.117)
    box(milk,x+s*.406,1.662,11.322,.823,.136,.81,0,0,s*.117)
    for(let j=-1;j<=1;j++)box(blue,x+s*.404,1.74,11.329+.193*j,.534,.028,.059,0,0,s*.117)
   }
   cir(nut,x+1.377,1.574,11.211,.698,.128,.688)
   orb(brass,x+1.377,1.689,11.211,.534,.48,.534);lamp(gold,x+1.377,1.992,11.211,.155)
   plant(x-1.42,1.538,11.24,.83)
  }else if(id==='lost')for(let i=-1;i<=1;i++)chest(x+1.12*i,1.604,11.184,[rose,blue,tan][i+1],.752)
  else if(id==='camp'||id==='loom'||id==='gallery'){
   for(let i of sides)wire(x+i*.619-.528,1.569,11.377,x-.458,3.106,11.184,.094,nut)
   pennant(x-.493,2.36,11.41,1.264)
   for(let i=0;i<3;i++)cir([red,blue,gold][i],x+.673+i*.449,1.812,11.498,.415,.519,.408)
  }else return false
  return true
 }
 // The wall behind the counter is visible from the door. Every display
 // refers to something you can actually do here.
 function wall(x){
  if(tableRewards.visible(r)){tableRewards.scene(k,r,x);return true}
  if(id==='library')return false  // real book stacks
  const swatch=[red,gold,glass,mint,plum,pink]
  const panel=(c,b=counter)=>{
   box(b,0,0,0,4.267,3.077,.206)
   box(c,0,0,.103,4.03,2.806,.114)
   for(let a of sides)box(brass,0,1.424*a,.182,4.306,.107,.133)
  }
  const stamp=(id,x,y,s,z=.243)=>portMark(id,(i,j,n,c)=>part('bu',c,x+(i+n/2-4.5)*s/9,y+(4-j)*s/9,z,n*s/9+.006,s/9+.005,.061))
  function digit(n,x,y){
   const grid=['','010110010010111','111001111100111','111001111001111'][n]
   for(let i=0;i<15;i++)if(grid[i]==='1')part('bu',navy,x+(i%3-1)*.064,y+(2-(i/3|0))*.079,.389,.068,.085,.061)
  }
  function rack(bags){
   panel(nut)
   ;[12,13,21,23,31,32].forEach((n,i)=>{
    const u=(i%3-1)*1.319,v=i<3?.679:-.609
    box(counter,u,v,.204,1.223,1.237,.119)
    box(tile,u+.26,v+.148,.292,.599,.632,.078)
    digit(n/10|0,u+.137,v+.148);digit(n%10,u+.387,v+.148)
    if(bags)chest(u-.298,v-.361,.366,swatch[i],.441)
    else keyring(u-.298,v+.347,.428,.772)
   })
   for(let v of [-1.302,-.016,1.314])box(tan,0,v,.343,4.178,.106,.428)
  }
  function forge(oven){
   panel('#582c41',brick)
   for(let j=0;j<6;j++)for(let i=0;i<5;i++){
    const u=(j%2?i-2:i-1.5)*.826
    if((Math.abs(u)<1.284&&j<4)||(Math.abs(u)<.84&&j===4)||u>1.86)continue
    box((i+j)%2?'#c95343':brick,u,.46*j-1.128,.225,.772,.416,.138)
   }
   for(let i=-3;i<=3;i++){
    const u=.312*i,h=1.04-.128*Math.abs(i)+.356*(i%2===0)
    part('o',i%2?red:'#ff8224',u,-.608,.339,.658,h,.37,0,0,-i*.147)
    gem(lemon,u,-.757,.521,.371,.656,.128)
   }
   box(navy,0,-.989,.324,2.759,.174,.609)
   if(oven){
    box(wood,0,.164,.371,2.344,.143,.524)
    for(let i=-1;i<=1;i++){
     disk(tan,i*.736,.537,.381,.558,.571)
     for(let j=0;j<3;j++)disk(nut,i*.736+.133*Math.sin(j*2.1),.534+.128*Math.cos(j*2.1),.455,.111)
    }
   }else stamp('forge',0,.47,1.712,.611)
  }
  function fishTank(){
   panel('#2568ad')
   for(let v=0;v<3;v++)box(['#2079ac','#2298bf','#39c6cd'][v],0,-.923+v*.919,.19,4.003,.929,.082)
   for(let s of sides)for(let i=0;i<4;i++){
    const h=.523+.53*(i%3)
    orb(i%2?mint:rose,s*(1.779-.29*i),-1.262+h/2,.318,.245,h,.183,0,0,-s*Math.sin(i)*.34)
   }
   for(let i=0;i<4;i++){
    const u=[-.979,.197,.086,1.221][i],v=[.412,-.481,.913,.261][i],s=i%2?1:-1
    orb(i===2?lemon:gold,u,v,.414,.934,.51,.257)
    gem(red,u-.459*s,v,.381,.362,.573,.238)
    orb(navy,u+.239*s,v+.036,.526,.081,.094,.071)
    for(let f of sides)box(milk,u-.066+f*.142,v,.533,.072,.377,.044,0,0,s*.116)
    if(i!==2)for(let j=0;j<2;j++)disk(milk,u+s*(.552-.061*j),v+.392+j*.292,.332,.11+.065*j)
   }
  }
  const brick='#a34332'
  function corner(kite){
   const c=kite?rose:gold
   panel(milk)
   for(let s of sides){
    let u=1.579*s
    for(let i=-1;i<=1;i++){
     const v=.807*i
     cir(leafy,u,v,.216,.188,.818,.204)
     cir(grass,u,v+.32,.217,.243,.098,.246)
     for(let n of sides)leaf(grass,u+.216*n,v+.164,.236,.608,.166,.123,0,0,.723*n)
    }
   }
   if(id==='water'){
    disk(blue,0,-.52,.201,2.376,.973)
    for(let i=-1;i<=1;i++){
     disk(mint,.753*i,-.477-.223*(i%2),.254,.808,.351)
     flower(i*.71,-.342-.249*(i%2),.311,i?pink:lemon,.603)
    }
    stamp('water',0,.589,1.241)
   }else{
    stamp(id,0,.176,2.341)
    if(kite)for(let i=0;i<4;i++)box(i%2?red:c,-.263*i,-.534-i*.198,.299,.328,.142,.073,0,0,.795)
    else for(let i=0;i<3;i++)gem(i%2?pink:rose,(i-1)*.366,-1.078,.251,.219,.214,.107)
   }
  }
  function nightSky(moon){
   panel(moon?'#383675':'#366a9b')
   for(let i=0;i<17;i++){
    const u=-1.776+i*.217,v=1.096*Math.sin(i*9.336+.277)
    if(Math.abs(u)<.914&&v>-.581)continue
    gem(i%2?milk:lemon,u,v,.252,.117,.191,.127)
   }
   if(moon){
    stamp('palace',.404,.092,2.137)
    const stars=[[-1.793,.979],[-1.148,.893],[-.738,.413],[-1.112,-.177],[-1.573,-.147],[-1.721,-.902]]
    stars.forEach(([u,v],i)=>{
     if(i)wire(u,v,.295,...stars[i-1],.295,.056,glass)
     lamp(lemon,u,v,.376,.237)
    })
   }else{
    for(let i of sides)for(let j=-1;j<=1;j++)orb(milk,1.426*i+j*.313,i*.768,.29,.697,j?.298:.683,.273)
    stamp('air',0,.089,2.524,.386)
   }
  }
  at(x,3.774,10.121,()=>{
   switch(id){
   case 'workshop':
    panel(tan)
    for(let j=0;j<4;j++)for(let i=0;i<9;i++)disk(nut,i*.435-1.746,j*.679-1.011,.179,.086)
    wire(-1.651,.961,.295,-1.213,-1.093,.296,.176,nut)
    box(navy,-1.575,.685,.317,.971,.383,.238,0,0,.179)
    box(wood,-.217,.802,.264,.609,.642,.242)
    box(nut,-.203,.802,.368,.287,.282,.111)
    box(glass,-.207,-.291,.247,.517,1.678,.153)
    for(let i=0;i<7;i++)box(glass,.07,.361-i*.216,.243,.159,.176,.146,0,0,.785)
    box(gold,1.197,-.081,.229,.61,2.274,.157,0,0,-.331)
    for(let i=0;i<7;i++)box(nut,1.203+.092*i-.133,.872-.269*i,.322,.238,.048,.067,0,0,-.331)
    break
   case 'hospital':
    panel(milk,leafy)
    disk(mint,0,0,.221,2.487)
    for(let a of [0,half])box(milk,0,0,.304,.734,1.826,.126,0,0,a)
    for(let s of sides){
     const u=s*1.528
     bottle(s>0?rose:glass,u,-1.155,.366,.963)
     box(leafy,u,.532,.259,.612,1.067,.114,0,0,s*.307)
     for(let i of [0,half])box(tile,u,.532,.379,.116,.488,.114,0,0,i)
    }
    break
   case 'gallery':
    for(let i=-1;i<=1;i++){
     const u=i*1.431,v=i?-.284:.219
     for(let a of sides)wire(u+a*.576,v+.801,.101,u,1.348,.071,.053,nut)
     box(wood,u,v,.106,1.328,1.965,.171)
     box(gold,u,v,.196,1.226,1.872,.131)
     box(i?tile:milk,u,v,.244,1.068,1.722,.11)
     stamp(['camp','gallery','water'][i+1],u,v,1.026,.338)
    }
    break
   case 'sled':
    panel(navy)
    for(let i=-2;i<=2;i++){
     const u=.734*i,c=swatch[i+2]
     box(c,u,-.129,.227,.446,2.217,.15)
     disk(c,u,.964,.247,.446)
     box(milk,u,.347,.332,.437,.112,.077,0,0,.452)
     box(milk,u,.614,.332,.437,.112,.077,0,0,.452)
     box(navy,u,-.34,.355,.312,.667,.178)
     box(tile,u,-.207,.441,.363,.117,.13)
    }
    break
   case 'hotel':rack(false);break
   case 'bell':
    panel('#334a84')
    for(let i=-3;i<=3;i++){
     const u=i*.541,h=1.246-.267*(i%3)
     wire(u,1.366,.324,u,.929,.323,.047,milk)
     cir(i%2?lemon:glass,u,.922-h*.5,.329,.248,h,.229)
     cir(i%2?gold:blue,u,.922-h,.328,.334,.156,.323)
     gem(milk,u,.612-h,.323,.219,.386,.207)
    }
    break
   case 'tea':
    panel(nut)
    for(let i=0;i<4;i++){
     const u=(i-1.5)*.968
     box(i%2?tile:red,u,.133,.194,.827,2.154,.121)
     for(let y of [1.14,-.957])box(gold,u,y,.269,.848,.117,.087)
     stamp(['tea','oven','cafe','tea'][i],u,.567,.756,.304)
     for(let j=0;j<=i;j++)box(i%2?red:milk,u,-.048-.206*j,.267,.462,.092,.068)
    }
    break
   case 'press':
    panel('#266474')
    for(let a of sides){
     const u=.941*a
     box(milk,u,0,.213,1.637,2.364,.09,0,0,a*.113)
     box(red,u,.848,.277,1.38,.251,.075)
     stamp(a<0?'stage':'train',u-.312,.197,.821,.326)
     for(let i=0;i<6;i++)box(navy,u+(i<3?.418:0),.523-i*.274,.333,i<3?.533:1.277,.083,.061)
    }
    break
   case 'stage':
    panel('#46224a')
    stamp('stage',0,.088,2.173)
    for(let s of sides)for(let i=0;i<3;i++){
     const u=s*(1.853-.16*i)
     orb(i%2?'#b41b36':red,u,.486,.309,.686,2.197,.317,0,0,.496*s)
     orb(red,u,-.914,.288,.546,1.099,.317,0,0,-.476*s)
     box(lemon,u,-.402,.478,.497,.19,.226)
    }
    break
   case 'aquarium':fishTank();break
   case 'dive':
    panel(navy)
    stamp('dive',0,.281,1.85)
    for(let s of sides){
     const u=s*1.437
     box(mint,u,.698,.249,.442,1.029,.153)
     box(leafy,u,.695,.326,.284,.72,.112)
     part('t',glass,u,-.381,.303,.952,1.621,.329)
     for(let v of sides)wire(u+v*.363,-1.148,.458,u+v*.202,.21,.448,.052,blue)
    }
    break
   case 'shell':
    panel('#175681')
    for(let i=0;i<13;i++){
     const v=i*Math.PI/12,u=-1.797+i*.299
     lamp(i%3?milk:gold,u,.963-.906*Math.sin(v),.3,.293)
    }
    fanShell(0,-1.064,.344,.544)
    for(let i of sides)stamp('shell',i*1.414,-.549,.992,.394)
    break
   case 'lost':rack(true);break
   case 'train':case 'camp':{
    panel(id==='train'?milk:'#84d5ee')
    for(let i=0;i<4;i++){
     const u=i*1.001-1.503,h=1.053+(i%3)*.631
     part('p',i%2?leafy:grass,u,h/2-1.342,.207,1.407,h,.263)
     part('p',milk,u,.826*h-1.336,.244,.484,h*.359,.25)
    }
    const track=[[-1.817,-.653],[-1.16,.083],[-.592,.046],[-.097,-.522],[.652,-.484],[1.317,.422],[1.738,.667]]
    track.forEach(([u,v],i)=>{
     if(i)wire(...track[i-1],.397,u,v,.397,.133,red)
     disk(navy,u,v,.454,.311);disk(lemon,u,v,.522,.181)
    })
    if(id==='camp')stamp('camp',-1.196,.713,1.086,.56)
    else {stamp('train',-1.433,.802,.917,.549);box(navy,1.217,-1.062,.441,1.079,.222,.082)}
    break
   }
   case 'oven':forge(true);break
   case 'cafe':
    panel('#4b2853')
    for(let i=-1;i<=1;i++){
     const u=i*1.231
     part('t',milk,u,-.578,.326,1.005,.842,.319,Math.PI)
     disk(milk,u,-1.047,.385,.763,.177)
     for(let j=0;j<2+i;j++)disk(swatch[(3*j+i+5)%6],u,-.061+j*.352,.401-j*.077,.848,.578)
     lamp(red,u+.196,.534+.34*i,.514,.246)
    }
    break
   case 'candy':
    panel(rose)
    for(let i=-1;i<=1;i++){
     const u=i*1.248,v=i?-.092:.53
     box(milk,u,-.66,.282,.119,1.177,.167)
     disk(milk,u,v,.286,1.249)
     disk(i?mint:red,u,v,.356,1.106)
     for(let q=0;q<17;q++){
      const a=q*.516,t=q*.025
      disk(milk,u+t*Math.cos(a),v+t*Math.sin(a),.432,.169+t*.14)
     }
    }
    break
   case 'dojo':case 'nursery':case 'water':corner(id==='dojo');break
   case 'robot':case 'signal':{
    panel(navy)
    const signal=id==='signal'
    for(let i of sides){
     for(let j=-1;j<=1;j++){
      const u=.765*j,c=j?mint:pink
      wire(i*.76,u*.533,.255,i*1.05,u*.533,.255,.063,c)
      wire(i*1.05,u*.533,.255,i*1.491,u,.255,.063,c)
      wire(i*1.491,u,.255,i*1.713,u,.255,.063,c)
      lamp(j?glass:gold,i*1.713,u,.26,.259)
     }
    }
    box(dark,0,0,.364,2.174,2.218,.126)
    stamp(signal?'signal':'robot',0,.043,2.01,.463)
    for(let i=-3;i<=3;i++)box(i%2?pink:glass,i*.331,-1.174,.293,.228,.194,.117)
    break
   }
   case 'arena':case 'keep':
    panel(id==='arena'?navy:'#431f52')
    for(let s of sides){
     const u=1.444*s,c=s<0?gold:glass
     box(c,u,.403,.227,.838,1.54,.102)
     part('o',c,u,-.391,.23,1.165,1.176,.145)
     gem(navy,u,.281,.317,.663,.867,.13)
     stamp(s<0?'arena':'keep',u,.258,.613,.439)
     for(let i=0;i<4;i++)lamp(i%2?lemon:rose,s*(.522+i*.341),-1.203,.328,.148)
    }
    imp(0,-.877,.401,.746,true)
    break
   case 'loom':
    panel(plum)
    for(let i=-6;i<=6;i++){
     const u=i*.306,v=-1.102+.086*Math.abs(i)
     box(swatch[(i+6)%6],u,(1.03+v)/2,.215,.302,1.03-v,.138)
     wire(u,v,.237,u,v-.265,.269,.07,lemon)
     gem(milk,u,v-.316,.278,.118,.147,.079)
    }
    for(let s of sides)box(wood,0,1.188*s,.322,4.053,.162,.187)
    disk(navy,0,.128,.323,1.974)
    stamp('palace',0,.148,1.603,.439)
    break
   case 'palace':nightSky(true);break
   case 'air':nightSky(false);break
   case 'forge':forge(false);break
   }
  })
  return true
 }
 return {decorate,primary,stationTools,tier,wall,sky}
}
