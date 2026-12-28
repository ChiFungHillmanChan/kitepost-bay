// Scenery shared by the map painter and the real-time scene. Thin markings
// are below the feet. Solid pieces in the playable area use fieldObstacles.
function fieldGate(k,p){
 const {at,box,cir,leaf,orb,wire}=k
 const w=beyond(p.d),s=fieldSign(p),flip=p.d%2?-1:1
 at(s.x,0,s.z,()=>{
  for(const i of [-1,1]){
   cir('#824931',i*.823,1.273,0,.179,2.551,.18)
   cir('#ffcb62',i*.825,1.873,0,.288,.184,.288)
   orb(w.deep,i*1.123,.366,-.022,.903,.918,1.085)
   leaf(w.bright,i*1.12,.793,.12,.478,.526,.501)
   cir('#ffd567',i*.821,2.457,-.017,.271,.271,.27)
  }
  box(w.deep,0,2.175,0,2.336,.762,.296)
  box(w.bright,0,2.561,0,2.557,.116,.48)
  box('#fff5ce',0,2.211,.178,.802,.406,.101)
  cir('#274060',0,2.211,.267,.339,.076,.34,1.571)
  cir('#65e1ff',0,2.211,.309,.227,.036,.23,1.571)
  for(const i of [-1,1])wire(-.664*flip,2.197,.188,-.493*flip,2.197+.139*i,.181,.056,'#fff7dc')
  for(let j=0;j<3;j++)cir(j%2?w.floor:'#ffe79b',0,.041,.085+j*.411,1.634,.07,.337)
 },0,flip*.881)
}
function fieldSet(k,p){
 const {box,cir,part,leaf,orb,wire,at}=k
 const w=beyond(p.d),idx=p.index,won=fieldCount(p)===3,marks=fieldCount(p)
 const [sky,soil,turf,light,trail,deep,edge,rock,wood]=[
  ['268981','9c5632','95d354','d6ed81','eec173','176245','4fb442','7c9270','8c4734'],
  ['294782','56aeeb','b5e5ff','f2ffff','83dbf7','3d6caf','62c7ed','a5c4f4','5372a5'],
  ['ec9066','7d3a37','efbb7c','ffe0a7','ffe4aa','932f32','dc5033','756885','914a30'],
  ['177ab5','d79461','ffe49a','fff3ba','edc276','119d9b','50d0cc','70b5bd','a1683c'],
  ['ca7047','884933','e9a453','ffe09b','fdd587','a13924','df6829','a27960','78372a'],
  ['70cee9','934849','fac27e','fff4bc','ffe2a2','ab4565','ef6987','b48666','6f373a'],
  ['438c8a','8d5835','a1d64d','e5ed82','e7c17e','226447','82b536','699682','6a4230'],
  ['322b62','3f345d','696697','a09cce','8483bd','403162','37e6ea','65598f','3f3f75'],
  ['44347d','906cce','c9c2ff','f0efff','a7a7ef','534180','8770d2','8272be','514090'],
  ['662550','452744','a97165','f5a55f','c48363','492943','de482b','71405a','572e3f']
 ][idx].map(c=>'#'+c)
 const milk='#fff9ec',gold='#ffbf36',honey='#ffdf71',red='#ef4535',ink='#352443',sea='#30c9d5',jade='#176e5e'
 const half=Math.PI/2,tau=Math.PI*2,sides=[-1,1]
 const dot=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
 const jewel=(...q)=>part('o',...q),cone=(...q)=>part('p',...q)
 const plate=(c,x,y,z,dx,dy=dx,d=.088)=>cir(c,x,y,z,dx,d,dy,half)
 const flat=(c,x,y,z,dx,dz=dx)=>cir(c,x,y,z,dx,.013,dz)
 const ripple=(x,z,dx,dz,c=light)=>flat(c,x,.034,z,dx,dz)
 const glow=(c,x,y,z,r)=>part('su',c,x,y,z,r,r,r)
 let seed=12041+idx*53
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function move(x,y,z,draw,pose){
  if(k.pivotAt)k.pivotAt(x,y,z,draw,pose)
  else at(x,y,z,draw)
 }
 function span(x,z,u,v,y,breadth,color,high=.041){
  box(color,(x+u)/2,y,(z+v)/2,Math.hypot(x-u,z-v)+.018,high,breadth,0,Math.atan2(z-v,u-x))
 }
 function petals(x,y,z,size,col){
  for(let i=0;i<5;i++)orb(col,x+Math.cos(i*1.257)*size*.47,y,z+Math.sin(i*1.257)*size*.47,size*.743,size*.349,size*.76)
  orb(gold,x,y+size*.152,z,size*.65,size*.466,size*.65)
 }
 function spray(x,z,r,c=edge){
  for(let j=-1;j<=1;j++)leaf(c,x+r*j*.29,.287*r,z+Math.abs(j)*r*.087,.257*r,(.917-.186*Math.abs(j))*r,.193*r,.137*j,0,-j*.643)
 }
 function mushroom(x,z,r,c){
  cir('#fff5d4',x,r*.42,z,r*.357,r*.885,r*.365)
  orb('#ffd6a2',x,r*.813,z,r*1.352,r*.274,r*1.302)
  orb(c,x,r*.951,z,r*1.39,r*.822,r*1.389)
  for(let j=0;j<5;j++){
   const angle=j*1.257
   orb(milk,x+Math.sin(angle)*r*.481,r*1.221,z+Math.cos(angle)*r*.494,r*.241,r*.152,r*.239)
  }
  orb(milk,x,r*1.315,z,r*.319,r*.148,r*.35)
 }
 function pine(x,z,r,coat=jade){
  cir(wood,x,r*.22,z,r*.144,r*.57,r*.142)
  for(let i=0;i<3;i++)cone(i%2?coat:edge,x,r*(.407+i*.182),z,r*(.727-i*.13),r*.667,r*(.724-i*.129))
 }
 function grove(x,z,r,cap){
  const c=cap||edge
  part('t',wood,x,r*.297,z,r*.24,r*.749,r*.248)
  for(const i of [-1,1]){
   wire(x,r*.299,z,x+r*.199*i,r*.623,z,r*.096,wood)
   leaf(i<0?deep:c,x+r*.238*i,r*.638,z,r*.632,r*.618,r*.651)
  }
  leaf(c,x,r*.816,z-.08,r*.709,r*.653,r*.721)
  leaf(light,x-r*.167,r*.897,z+.179*r,r*.31,r*.226,r*.344)
 }
 function icicles(x,z,r,c=rock){
  for(let i=-1;i<=1;i++){
   const a=r*(1-.42*Math.abs(i)),u=x+i*r*.25,v=z+Math.abs(i)*r*.136
   jewel(i?c:edge,u,a*.516,v,r*.458,a*1.511,r*.455,0,0,-.269*i)
   jewel(light,u-r*.082,a*.762,v+r*.111,r*.129,a*.614,r*.063,0,0,-.218*i)
  }
 }
 function trimCloud(x,y,z,r,c=milk){
  for(let j=-2;j<=2;j++)orb(c,x+j*r*.287,y+r*(.247-.067*j*j),z+(j%2)*r*.079,r*(.877-.172*Math.abs(j)),r*(.66-.095*Math.abs(j)),r*.616)
 }
 function coral(x,z,size,c){
  const branch=(u,y,v,h,r)=>{
   wire(x+u*size,y*size,z,x+v*size,h*size,z,r*size,c)
   dot(c,x+v*size,h*size,z,r*size)
  }
  branch(0,.01,0,1.01,.173)
  for(const i of sides){
   const h=i>0?.539:.32
   branch(0,h,.271*i,h,.142)
   branch(.271*i,h,.34*i,h+.37,.142)
   branch(.271*i,h+.211,.49*i,h+.256,.118)
   branch(.49*i,h+.244,.49*i,h+.414,.117)
  }
 }
 function signLight(x,y,z,c){
  orb(c,x,y,z,.716,.857,.711)
  for(const s of [-1,1])cir(gold,x,y+.367*s,z,.482,.108,.481)
  orb('#fff8dd',x-.121,y+.081,z+.319,.13,.218,.069)
  wire(x,y-.415,z,x,y-.773,z,.09,gold)
 }
 const theme={w,idx,won,marks,sky,soil,turf,light,trail,deep,edge,rock,wood,milk,gold,honey,red,ink,sea,jade,half,tau,sides,dot,jewel,cone,plate,flat,ripple,glow,move,span,petals,spray,mushroom,pine,grove,icicles,trimCloud,coral,signLight,rand}
 if(p.float)return festivalYard(k,p,theme)
 // Far ground and a continuous low ledge around the walkable area.
 box(sky,20,-2.45,14,177,.21,161)
 box(sky,20,-2.24,14,59.84,.172,58)
 box(deep,20,-1.24,16,32.53,1.84,19.702)
 box(soil,20,-.495,16,32.43,.718,19.622)
 box(turf,20,-.102,16,32.384,.194,19.543)
 const glaze=idx===1||idx===7||idx===8
 if(idx===2||idx===7){
  for(let j=0;j<8;j++){
   const z=7.22+j*2.46
   for(let i=0;i<12;i++){
    const x=5.42+i*2.649
    box((i+j)%2?turf:trail,x,.004,z,2.606,.011,2.419)
    if(idx===7&&j%2===1)for(let e of sides)flat(light,x+e*1.18,.016,z+.969,.092)
   }
  }
 }else{
  for(let j=0;j<64;j++){
   const x=5.23+rand()*29.61,z=7.371+rand()*16.929
   flat(j%5?light:trail,x,.003+j*.000141,z,.259+rand()*.642,.133+rand()*.382)
  }
 }
 // All three paths meet at the gate, but branch at different elevations.
 const width=idx===7?.335:idx===3?1.486:idx===1?2.483:1.953
 for(let j=0;j<3;j++){
  const n=p.notes[j],height=.017+j*.003,color=idx===7?'#b3faff':glaze?light:trail
  let start=[20,25.612]
  for(let step=1;step<=10;step++){
   const v=step/10,b=v*v*(3-2*v),x=20+(n.x-20)*b+Math.sin(v*Math.PI)*(idx%3-1)*1.225
   const z=25.612+(n.z-25.612)*v
   span(...start,x,z,height,width,color,.004)
   flat(color,x,height-.003,z,width)
   start=[x,z]
  }
  flat(color,n.x,.031,n.z,3.592,2.752)
 }
 // Rim vegetation never covers the centre. The foreground drops away.
 for(let j=0;j<21;j++){
  const x=4.75+j*1.535
  if(Math.abs(x-20)<2.1)continue
  const r=.686+rand()*.413
  box(j%3?soil:rock,x,-1.225,25.78,1.534,1.61+rand()*.513,.541+rand()*.437)
  if(idx===2||idx===4||idx===7){
   const c=idx===7?sea:wood
   box(wood,x,.146,25.603,1.561,.184,.285)
   if(j%2===0){
    box(wood,x,.341,25.62,.251,.681,.292)
    box(c,x,.725,25.633,.398,.128,.411)
   }
  }else if(idx===8||idx===1)trimCloud(x,-.29,25.764,r*1.67)
  else if(idx===9)leaf(rock,x,-.029,25.51,r*1.943,r*.993,r)
  else if(idx===3)orb('#ffefac',x,-.031,25.649,2.241,r*.41,r+.58)
  else{
   leaf(j%2?edge:deep,x,-.012,25.563,2.127,r*.998,r+.376)
   if(j%3===0)petals(x,.413,25.43,.417,j%2?milk:w.bright)
  }
 }
 for(let i=0;i<7;i++)box(i%2?wood:soil,20,-.075,25.509+i*.402,3.982,.117,.38)
 for(const h of sides){
  for(const z of [25.57,27.81]){
   cir(wood,20+h*1.923,.124,z,.258,.944,.256)
   cir(gold,20+h*1.923,.609,z,.337,.152,.331)
  }
  wire(20+h*1.923,.396,25.57,20+h*1.923,.396,27.81,.117,wood)
  box(milk,20+h*.313,.032,24.988,.941,.051,.199,0,h*.623)
 }
 for(let i=0;i<3;i++){
  const x=20+(i-1)*.892
  box(ink,x,.021,26.31,.672,.058,.672,0,.785)
  jewel(observed(p.notes[i])?honey:rock,x,.183,26.32,.598,.594,.604)
 }
 // A few long highlights and tiny footprints along the way.
 if(S.detail)for(let i=0;i<71;i++){
  const x=5.093+29.4*rand(),z=7.778+16.317*rand()
  if(idx===1||idx===7||idx===8){
   span(x,z,x+.27,z-.207,.033,.059,light,.009)
   if(i%7===0)span(x,z+.141,x+.22,z-.024,.033,.056,light,.009)
  }else if(idx!==2&&idx!==9){
   for(let s of [-1,1])flat(i%3?edge:light,x+s*.083,.034,z,.072,.122)
  }
 }
 scenicLandmark(k,p,theme)
 paradeGate(k,p,theme)
 for(const o of fieldObstacles(p))fieldProp(k,o,theme)
 for(const n of p.notes){
  const x=n.x,z=n.z
  if(['ray','eel','fish','turtle','crab','beetle'].includes(n.shape)&&idx!==7||n.shape==='eel'||n.shape==='frog'){
   flat(rock,x,.047,z,2.724,2.12)
   flat(idx===9?'#de633a':'#79e6ef',x,.068,z,2.617,2.02)
   flat(idx===9?red:sea,x,.081,z,2.38,1.811)
   for(let i=0;i<3;i++)flat('#d6f9ff',x-.754+.173*i,.092,z-.426-i*.137,.317,.055)
  }
  flat(deep,x,.105,z,1.593,1.048)
  if(observed(n))for(let i=0;i<3;i++){
   const g=.485-i*.399
   jewel(honey,x+g,.154,z+.73+(.3-g*g)*.518,.238,.187,.311)
  }
  fieldCreature(k,n)
 }
}

function fieldProp(k,o,t){
 const {at,box,cir,leaf,orb,part,wire}=k,{x,z,w,d,material:m}=o
 const {idx,wood,soil,rock,deep,edge,light,honey,milk,gold,red,sea,jade,half,sides,ink,dot,flat,jewel,cone,petals,spray,coral,trimCloud,mushroom,icicles}=t
 if(m==='water'||m==='lava'){
  const hot=m==='lava',c=hot?'#ff522b':sea
  const bridge=z>15
  // The gap in the solids and the planks coincide even at the narrowest ford.
  box(hot?rock:'#f5e595',x,.044,z,w+.278,.059,d+.06)
  box(c,x,.076,z,w,.052,d+.066)
  for(let i=1;i<21;i++){
   const u=x+Math.sin(4.27*i)*w*.333,v=z-d*.5+i*d/21
   flat(hot?gold:i%2?milk:'#92eff6',u,.108,v,i%3?.33:.529,.079)
  }
  for(const e of sides)for(let i=1;i<=6;i++){
   const v=z-d*.5+i*d/7
   leaf(i%2?rock:deep,x+e*w*.48,.123,v,.491,.371+(i%2)*.246,.817)
   if(!hot&&i%3===0)spray(x+e*w*.5,v,.736)
   if(hot&&i%2)jewel(red,x+e*w*.49,.575,v,.341,.888,.298)
  }
  if(!bridge)return
  const north=14.161,south=z-d/2
  box(c,x,.014,(north+south)/2,w,.052,south-north+.221)
  for(let i=0;i<12;i++){
   const v=north+(i+.5)*(south-north)/12
   box(i%2?soil:wood,x,.064,v,w+.317,.067,(south-north)/12-.026)
   for(const e of sides)flat(gold,x+e*w*.454,.105,v,.107)
  }
  for(const v of [north-.244,south+.254]){
   for(const e of sides){
    cir(wood,x+e*w*.369,.446,v,.189,.911,.189)
    cir(honey,x+e*w*.369,.921,v,.235,.163,.231)
   }
   wire(x-w*.369,.817,v,x+w*.368,.817,v,.108,wood)
   wire(x-w*.369,.387,v,x+w*.368,.387,v,.074,soil)
  }
  return
 }
 at(x,0,z,()=>{
  flat(deep,0,.049,0,w+.227,d+.157)
  if(m==='ice'||m==='ore'){
   for(const i of [-1,0,1])leaf(rock,w*.256*i,.441,.126*i*i,w*.537,1.047,d*.856)
   icicles(0,-.24,Math.min(w*.607,2.867),idx===1?'#85d8fb':'#fd7442')
   if(idx===1)orb(milk,.257,.761,d*.294,w*.543,.444,d*.349)
  }else if(m==='cloud')trimCloud(0,.351,0,w*.55,light)
  else if(m==='pool'){
   flat(light,0,.056,0,w*.947,d*.936)
   flat(sea,0,.079,0,w*.878,d*.859)
   flat('#a0f7f4',.102,.096,.014,w*.731,d*.629)
   for(let i=0;i<11;i++){
    const a=i*.571,u=Math.sin(a)*w*.46,v=Math.cos(a)*d*.446
    leaf(i%2?rock:deep,u,.21,v,w*.236,.425+(i%3)*.219,d*.242)
   }
   if(idx===3){
    coral(.42,-.34,1.225,'#ff7364')
    coral(-.79,-.586,.913,'#c461bb')
    petals(-.274,.134,.628,.343,'#f2cd42')
   }else{
    for(let h of sides){
     flat('#3eba83',h*.674,.123,.11*h,.877,.732)
     petals(h*.693,.216,.124*h,.439,'#ff98b4')
    }
   }
  }else if(m==='log'){
   const long=w>d
   at(0,.737,0,()=>{
    cir(wood,0,0,0,1.35,Math.max(w,d)*.873,1.34,0,0,half)
    for(let h of sides){
     const u=h*Math.max(w,d)*.448
     for(let i=0;i<4;i++)cir([soil,honey,wood,'#dda057'][i],u+h*i*.014,0,0,1.241-i*.242,.09,1.241-i*.242,0,0,half)
    }
    for(let i of [-1,0,1])orb(i?edge:deep,i*.811,.542,.152,1.347,.476,.867)
    for(let h of sides)mushroom(.472*h,.138,Math.abs(h+.253)*.612,idx?gold:red)
   },0,long?.078:1.432)
  }else if(m==='fungi'){
   mushroom(-.445,-.43,1.896,red)
   mushroom(.831,.425,1.217,'#ed9431')
   mushroom(-.937,.673,.735,'#eb5c83')
   spray(.371,.798,.941)
  }else if(m==='sweets'){
   for(let i=0;i<3;i++){
    const u=(i-1)*w*.255,h=i===1?1.821:1.165
    part('t',i%2?deep:soil,u,h*.396,0,w*.338,h*.787,w*.394,Math.PI)
    orb([milk,'#ff94aa','#ffd98c'][i],u,h*.84,.013,w*.361,h*.664,w*.379)
    dot(red,u,h*1.192,.013,.346)
    for(let j=0;j<5;j++)box([sea,red,milk][(j+i)%3],u+.458*Math.sin(j*2.187),h*(.91+.106*Math.cos(j)),.483,.093,.221,.079,.102,0,1.247*j)
   }
  }else if(m==='shell'){
   for(let j=-3;j<=3;j++){
    const a=j*.308
    orb(j%2?'#ff988c':'#ffb8b3',Math.sin(a)*1.023,1.237-j*j*.035,-.207,.685,2.279,.559,-.267,0,-a)
   }
   orb('#f05874',0,.212,.07,w*.942,.361,d*.827)
   orb('#ffbeb4',0,.34,.11,w*.885,.267,d*.713)
   dot(milk,0,.815,.339,1.131)
   dot('#b4f3ff',-.304,1.021,.739,.152)
  }else if(m==='coil'){
   const dia=Math.min(w,d)*.817
   cir(ink,0,.336,0,dia*.864,.768,dia*.864)
   cir(sea,0,1.106,0,dia*.56,1.792,dia*.56)
   for(let j=0;j<6;j++)cir(j%2?rock:deep,0,.541+j*.271,0,dia,.155,dia)
   orb('#ffc42d',0,2.133,0,dia*.713,.586,dia*.7)
   jewel(milk,0,2.536,0,.562,.796,.562)
  }else if(m==='drum'){
   cir(wood,0,.38,0,w*.733,.871,w*.73)
   cir(red,0,1.095,0,w*.858,.987,w*.858)
   for(let j=0;j<2;j++)cir(gold,0,.754+.791*j,0,w*.91,.138,w*.91)
   cir(milk,0,1.607,0,w*.816,.098,w*.816)
   for(let j=0;j<15;j++)dot(gold,Math.sin(j*.419)*w*.431,1.357,Math.cos(j*.419)*w*.431,.114)
   for(let h of sides)wire(h*.194,1.698,.148,h*.621,1.816,-.641,.139,wood)
  }else if(m==='vent'){
   box(wood,0,.858,0,w*.852,1.714,d*.779)
   box(gold,0,.929,.02,w*.867,1.3,d*.79)
   for(let j=0;j<4;j++)box(deep,0,.467+j*.288,d*.396,w*.757,.175,.211)
   for(let h of sides)box(jade,h*w*.224,2.001,0,w*.556,.219,d*.935,0,0,-h*.311)
   cir(gold,0,2.497,0,.234,d*.988,.234,half)
  }
 })
}
