// The chart uses the island's own shoreline and three building plots.
// An orthographic souvenir view keeps the plan legible on small screens.
function modelInlet(k,w,triangle){
 const {box,part,at,cir,orb,wire,leaf}=k
 const {d,turf,roof,floor,deep,bright}=w
 const index=d-6
 const white='#fffbee',light='#ffefb7',sand='#ffcf77',black='#37243b',nut='#723b34',teal='#127c86',jade='#3e9558',leafy='#88dd55',sky='#84f4fd',sun='#ffaa10',pink='#fa5682',red='#e43234',royal='#3251a8',night='#27265a',milk='#fff6cf',sea='#21bfcf',peach='#ff9a6e'
 const snow=d===7,quay=d===8,pearls=d===9,autumn=d===10,sweets=d===11,garden=d===12,neon=d===13,cloud=d===14,ash=d===15
 const tau=2*Math.PI,both=[-1,1]
 const drum=(c,x,y,z,a,b,h=a)=>cir(c,x,y,z,a,b,h)
 const disk=(c,x,y,z,a,h=a)=>cir(c,x,y,z,a,.128,h,Math.PI/2)
 const point=(...v)=>part('p',...v)
 const dot=(c,x,y,z,a)=>orb(c,x,y,z,a,a,a)
 const cube=(c,x,y,z,a)=>box(c,x,y,z,a,a,a)
 const grounds=[turf,'#ecf8ff','#ffae5e','#6be1d2','#ffbd54','#ffadbd','#adcd67','#484891','#b7a3ff','#ba675e']
 const bottom=ash||neon?night:snow||cloud?'#8d91f5':pearls?teal:'#b45f39'
 const ground=grounds[index]
 const outline=coastline(d),caps=shoreCaps[d],tiers=[
  ['#2d86be',1.13,-.729],['#64ece1',1.102,-.604],[white,1.068,-.543],[bottom,1.049,-.467],
  [snow?sky:ash?'#ff7e2d':neon?'#62ebe2':sand,1.024,-.25],[ground,1,0]
 ]
 const u=x=>(x-20)*.264,v=z=>(z-13.5)*.264
 let previous
 for(const [color,s,y] of tiers){
  const row=outline.map(([x,z])=>[u(x)*s,y,v(z)*s])
  if(previous)for(let j=0;j<row.length;j++){
   const n=(j+1)%row.length
   triangle(color,row[j],row[n],previous[j])
   triangle(color,row[n],previous[j],previous[n])
  }
  if(!y)for(let j=0;j<caps.length;j+=3)triangle(color,...caps.slice(j,j+3).map(n=>row[n]))
  previous=row
 }
 function evergreen(x,z,h){
  cir(nut,x,h*.28,z,h*.178,.62*h,h*.178)
  for(let j=0;j<3;j++){
   const a=h*(.802-.14*j)
   point(j?jade:'#1d6650',x,h*(.42+.212*j),z,a,h*.58,a)
   point(snow?white:j===2?leafy:'#5bb744',x,h*(.51+.21*j),z,a*.835,h*.513,a*.862)
  }
 }
 function spire(x,z,h){
  part('o',snow?sky:neon?pink:ash?'#ff8b19':'#d183d0',x,.395*h,z,.356*h,h,.382*h)
  part('o',white,x-.056,.572*h,z+.134*h,.078*h,h*.248,h*.061)
 }
 function sweetTree(x,z,h,b){
  cir(nut,x,h*.345,z,.184,h*.716,.18)
  const c=autumn?b?red:'#ff8e21':sweets?b?'#f3788c':'#a977db':b?'#319d6b':'#1a8758'
  const e=autumn?b?'#fb6b29':sun:sweets?b?'#ffa7aa':'#f5adf1':b?'#75ca39':'#55be85'
  leaf(c,x,h*.604,z,.884*h,.754*h,.86*h)
  leaf(e,x+.086,h*.784,z,.722*h,h*.648,.681*h)
  dot(b?light:white,x-.212*h,h*.871,z+.291*h,.14*h)
 }
 const summit=(x,z,h,c)=>{
  point(c,x,h*.498,z,h*.946,h,h*.937)
  point(snow?white:ash?sun:sky,x,h*.847,z,h*.419,h*.426,h*.419)
 }
 function crown(x,z,h,flag){
  if(d===6||snow&&flag%2===1)return evergreen(x,z,h)
  if(snow)return spire(x,z,h)
  if(autumn||sweets)return sweetTree(x,z,h*.82,flag%2)
  if(garden){
   for(const s of both){
    const H=h*(s<0?.73:1)
    cir(jade,x+s*.157,H/2,z,.253,H,.255)
    for(let l=0;l<3;l++)cir(leafy,x+s*.157,H*(l+.576)/3,z,.292,.113,.297)
    for(let e of both)leaf(e===1?leafy:jade,x+.137*s+.226*e,H-.257,z,.637,.242,.248,0,0,e*.67)
   }
   return
  }
  if(quay||neon){
   const c=flag%2?roof:deep
   box(c,x,h*.451,z,.995,h,.971)
   box(neon?pink:red,x,h*.952,z,1.127,.232,1.127)
   for(let i=1;i* .513<h-.12;i++)for(let s of both)box((flag+i)%2?light:sun,x+s*.205,.513*i-.027,z+.505,.269,.229,.103)
   return
  }
  if(pearls){
   cir(nut,x,h*.369,z,.201,h*.81,.204)
   for(let i=0;i<6;i++){
    const a=i*tau/6
    leaf(i%2?jade:leafy,x+.425*Math.sin(a),h*.753,z+.436*Math.cos(a),.473,.275,1.363,.27,a)
   }
   dot(sun,x-.048,h*.627,z+.164,.373)
   return
  }
  if(cloud){
   for(let j=-1;j<=1;j++)orb(j?'#ffefe6':white,x+j*.447,h*(j?.254:.487),z,1.266,h*(j?.578:.845),1.423)
  }else spire(x,z,h)
 }
 // Distinctive skyline behind each little centre.
 if(ash){
  part('t',night,-2,1.575,-2.72,3.02,3.25,2.5)
  part('t','#ff6138',-2,3.091,-2.72,2.298,.409,1.959)
  drum(sun,-2,3.287,-2.72,1.711,.171,1.297)
  for(let i=-1;i<=1;i++)point(i?red:sun,-2+i*.493,3.684,-2.698,.495,i?.842:1.491,.501,0,0,-i*.369)
 }
 for(let j=0;j<=8;j++){
  const x=(j-4)*1.066,z=-2.526+.19*Math.cos(j*4.571)
  const h=2.723+.933*Math.cos((index+j)*3.38)
  if(ash&&j>=1&&j<=3)continue
  if(snow&&j<4)summit(x,z,h*1.238,roof)
  else if(garden&&j%2===1)summit(x,z,h,jade)
  else crown(x,z,h,j)
 }
 for(const s of both){
  crown(4.498*s,.261,s===1?1.901:1.966,1)
  if(!quay&&!neon)crown(3.798*s,1.99,1.123,0)
  else{
   const x=4.42*s
   drum(nut,x,.77,1.267,.112,1.62)
   for(let j=0;j<2;j++){
    orb(j&&neon?sky:bright,x,.731+j*.663,1.269,.548,.63,.612)
    drum(sun,x,.993+j*.663,1.277,.414,.111)
   }
  }
 }
 // Roads and promenade, with a small extension for the flight gate.
 drum(floor,0,.026,1.337,5.85,.059,3.099)
 drum(deep,0,.066,1.337,2.201,.035)
 drum(light,0,.092,1.337,1.946,.035)
 if(d===6||garden){
  const x=d===6?-1.758:1.854
  for(let j=0;j<8;j++)drum(sea,x+.22*Math.sin(j*1.346),.09,-.616+j*.543,.794,.057,1.048)
  for(let j=-2;j<=2;j++)box(j%2?nut:'#c6753c',x+j*.293,.157,1.037,.299,.13,.984)
 }
 box(nut,0,-.286,3.718,1.446,.414,1.733)
 for(let j=0;j<5;j++)box(j%2?'#d68640':'#ffb862',0,-.014,3.082+j*.326,1.491,.17,.309)
 for(let s of both)for(let j of [3.22,4.373]){
  drum(nut,s*.658,.121,j,.221,.64)
  dot(sand,s*.659,.477,j,.293)
 }
 for(let j=0;j<7;j++){
  const a=j*tau/7
  const c=j%2===0?white:bright
  dot(c,1.005*Math.sin(a),.113,1.337+1.013*Math.cos(a),.121)
 }
 const sc=.271
 at(-20*sc,.097,1.337-17*sc,()=>portGuild(k,w).pavingPattern(deep),0,0,0,sc)
 if(autumn)for(let i of both){
  box(nut,0,.085,2.508+.196*i,6.864,.058,.117)
  for(let l=-7;l<=7;l++)box(sand,l*.438,.126,2.52,.122,.034,.594)
 }
 for(const s of both)for(let l=0;l<4;l++){
  const x=(2.327+l*.273)*s,z=2.431+.303*Math.cos(l*1.63)
  const c=ash?'#ee872c':d===10?'#c44527':sweets?'#ea5979':snow?sky:jade
  leaf(c,x,.215,z,.759,.618,.726)
  dot(l%2?sun:white,x,.514,z+.093,.234)
 }

 // Match the dominant shapes of the real rooms, enlarged like a child's
 // folded paper map, so even an unfamiliar building has a recognisable job.
 function house(r){
  const centre=r.j===1,x=u(r.x),z=v(r.z),b=centre?3.039:2.134,h=centre?1.954:1.247
  const c=[deep,roof,bright][r.j]
  const cream=neon||ash?night:light
  const slope=(y,color=c,span=b+.189,cap=false)=>{
   for(const s of both){
    box(nut,s*span*.251,y,-.686,span*.614,.254,1.996,0,0,-s*.537)
    box(color,s*span*.256,y+.134,-.673,span*.614,.128,2.059,0,0,-s*.537)
    if(cap)box(white,s*span*.246,y+.241,-.696,span*.603,.146,2.129,0,0,-s*.537)
   }
  }
  at(x,.072,z,()=>{
   box(nut,0,.172,-.689,b+.217,.342,1.772)
   box(cream,0,h/2+.105,-.722,b,h,1.636)
   box(c,0,.22,.087,b+.057,.171,.181)
   const gate=centre?.863:.588
   box(c,0,h*.401,.095,gate+.16,h*.774,.289)
   box(black,0,h*.312,.195,gate,h*.594,.212)
   box(centre?red:nut,0,h*.278,.217,gate-.13,h*.557,.182)
   for(let s of both){
    const wall=b*.341*s
    box(c,wall,h*.543,.147,.481,.71,.266)
    box(neon?sky:deep===c?sun:sea,wall,h*.537,.211,.347,.506,.182)
    box(white,wall,h*.639,.242,.282,.131,.15)
    if(centre)dot(sun,.113*s,.475,.356,.164)
    box(!sweets?nut:pink,b*.462*s,h*.5,.079,.112,h,.164)
   }
   box(white,0,.12,.43,gate+.417,.21,.493)
   if(quay||garden||r.id==='palace'){
    for(let j=0;j<(centre?3:1);j++){
     const y=h+.254+.615*j,t=b+.391-.544*j,col=garden?roof:cloud?royal:red
     box(j?cream:deep,0,y,-.687,t,.236,2.067-j*.273)
     for(let m=0;m<3;m++)box(m===2&&garden?deep:col,0,y+.165+m*.123,-.716,t*(1.035-.119*m),.157,2.156-j*.29-m*.25)
     for(let s of both)box(sun,s*t*.493,y+.282,-.68,.317,.152,1.817-j*.249,0,0,s*.543)
    }
    for(const s of both){
     orb(red,.388*b*s,h-.271,.367,.418,.546,.445)
     drum(sun,.388*b*s,h-.54,.377,.287,.189)
    }
   }else if(ash||neon){
    const band=ash?deep:roof
    for(let i=0;i<2;i++)box(i?band:bright,0,h+.164+i*.217,-.725,b+.372-i*.056,.23,1.974)
    if(ash){
     for(let j=-1;j<=1;j++)box(c,.337*b*j,h+.532,.041,.447,.693,.457)
     for(let s of both)point(roof,b*.475*s,h+.758,-.641,.871,1.638,.896)
    }else{
     drum(black,0,h+.492,-.811,b*.926,.292,1.411)
     for(const s of both){
      drum(sun,.36*b*s,h+.754,-.736,.077,.687)
      orb(pink,.36*b*s,h+1.103,-.736,.308,.29,.327)
     }
    }
   }else if(sweets||cloud||pearls){
    orb(c,0,h+.317,-.774,b+.14,1.398,1.783)
    for(let j=-2;j<=2;j++){
     const q=(j*2+4)/8
     const g=sweets?white:pearls?sky:milk
     orb(j%2?g:bright,b*.191*j,h+.483-.136*Math.abs(j),.052,.25*b,.571,.716)
     if(sweets)dot(pink,(q-.5)*b*.789,h+.95-.163*Math.abs(j),-.091,.312)
    }
    if(r.id==='aquarium'){
     box(teal,0,.84,.171,b,.646,.259)
     for(let i of both)disk(white,i*.39,.85,.347,.281)
    }
   }else if(r.id==='bell'){
    drum(deep,0,h+.831,-.558,1.533,1.991)
    drum(white,0,h+1.689,-.552,1.873,.326)
    point(royal,0,h+2.363,-.544,1.981,1.142,1.955)
    disk(sun,0,h+.981,.259,1.269)
    disk(cream,0,h+.978,.369,1.061)
    wire(0,h+1.303,.431,0,h+.891,.431,.104,black)
    wire(0,h+.885,.443,.323,h+.885,.443,.098,black)
   }else{
    slope(h+.583,c,b+.198,snow)
    if(d===6)for(let j=-2;j<=2;j++)box(j%2?cream:roof,j*b*.19,h+.064,.265,b*.193,.301,.644)
    if(r.id==='train'){
     for(let s of both){
      box(red,s*b*.394,h+.561,-.75,.482,1.691,.608)
      box(nut,s*b*.39,h+1.385,-.75,.648,.254,.831)
     }
    }
   }
   const emblem=[['LOG','NEST','WING'],['SKI','FLAKE','BELL'],['BUN','PAPER','DRUM'],['RAY','SHELL','FIN'],['TICKET','TRAIN','CABIN'],['COOKIE','CAKE','CANDY'],['KITE','PANDA','LOTUS'],['ROBOT','NEON','RADIO'],['SILK','PLANET','AIRSHIP'],['GEM','FLAME','MASK']][index][r.j]
   if(r.id==='hospital'){
    disk(white,0,h+1.02,.156,1.732)
    disk(red,0,h+1.018,.324,1.527)
    for(let l=0;l<2;l++)box(white,0,h+1.021,.427,l?.389:1.098,l?1.098:.393,.077)
   }else if(r.id==='hotel'){
    box(royal,0,h+.853,.251,1.721,1.454,.238)
    at(0,h+.289,.442,()=>wordModel(k,emblem),0,0,0,.455)
   }else if(r.id==='press'){
    box(black,0,h+.909,.232,1.928,1.312,.328)
    box(white,0,h+.885,.446,1.746,1.106,.322)
    for(let s of both)wire(s*.803,h+1.347,.632,0,h+.838,.634,.121,red)
    disk(sun,0,h+.936,.74,.407)
   }else if(r.id!=='bell'){
    const size=centre?.687:.472
    const balcony=neon||ash?.735:.903
    box(deep,0,h+.289,.476,3.104*size,.226,1.115)
    box(sun,0,h+.374,.482,3.158*size,.093,1.109)
    at(0,h+.416,balcony,()=>wordModel(k,emblem),0,.075*(1-r.j),0,size)
   }
  },0,r.j===1?0:(1-r.j)*.138)
 }
 for(const r of w.rooms)house(r)
}
const reliefArt=(()=>{
 const art=[]
 function draw(w){
  const i=w.d-6
  if(!art[i]){
   const cv=document.createElement('canvas')
   cv.width=392;cv.height=268
   const c=cv.getContext('2d')
   portPixels(c,null,null,196,165,{inlet:w})
   art[i]=cv.toDataURL()
  }
  return art[i]
 }
 const img=w=>'<img src="'+draw(w)+'" width="392" height="268" alt="">'
 return {draw,img}
})()

