// A tiny workshop of original signs and practical props. Both the WebGL
// instancer and the pixel painter use these dimensions and colour swatches.
function portGuild(k,w){
 const {at,box,cir,orb,leaf,part,wire,shield}=k
 const {d,deep,bright,roof,floor}=w
 const milk='#fffdf0',ivory='#fff1c4',navy='#34314e',nut='#804436',wood='#b56538',honey='#ffb636',lemon='#ffdd62',mint='#41cb94',jade='#19676b',rose='#fb7868',berry='#db3754',red='#f43d3a',ice='#8ce6f8',denim='#2b70b7',aubergine='#673857',lawn='#7bc448',fir='#257941',pink='#ffa8be'
 const tau=Math.PI*2,half=Math.PI/2,sides=[-1,1]
 const disk=(c,x,y,z,diam,h=diam,t=.12)=>cir(c,x,y,z,diam,t,h,half)
 const peak=(c,...p)=>part('p',c,...p)
 const gem=(c,...p)=>part('o',c,...p)
 const lamp=(c,x,y,z,r)=>{orb(c,x,y,z,r,r,r);orb(milk,x-r*.165,y+r*.19,z+r*.416,r*.188,r*.216,r*.144)}
 const bead=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
 const glass=(x,y,z,r)=>{
  disk(navy,x,y,z,2*r)
  disk(ice,x,y,z+.083,1.7*r)
  wire(x-r*.617,y-r*.17,z+.15,x+r*.182,y+r*.59,z+.15,r*.16,milk)
 }
 const face=(x,y,z,size,pale=false)=>{
  for(let side of sides){
   const u=x+side*size*.212,v=y-size*.131
   orb(pale?milk:navy,u,y,z,size*.11,size*.154,size*.122)
   bead(pale?ice:milk,u-.013,y+size*.023,z+size*.053,size*.041)
   orb(rose,x+side*size*.309,v,z-.025,size*.131,size*.072,size*.057)
   wire(x,v,z+.064,x+side*size*.068,y-size*.085,z+.064,.029*size,pale?milk:navy)
  }
 }
 const count=(n,fn)=>{for(let i=0;i<n;i++)fn(i,i*tau/n)}
 function flag(x,y,z,c=red){
  cir(nut,x,y+.82,z,.089,1.65,.089);bead(honey,x,y+1.696,z,.244)
  for(let i=0;i<5;i++)box(c,x+.166+i*.22,y+1.206+.021*i,z,.23,.708-.11*i,.086)
  gem(ivory,x+.361,y+1.217,z+.053,.259,.316,.071)
 }
 function clock(x,y,z,r){
  disk(nut,x,y,z,r*2.17)
  disk(honey,x,y,z+.08,r*2)
  disk(ivory,x,y,z+.144,r*1.81)
  count(12,(i,a)=>box(nut,x+r*.731*Math.sin(a),y+r*.731*Math.cos(a),z+.211,.086*r,(i%3?.134:.231)*r,.047,0,0,-a))
  wire(x-r*.283,y+r*.424,z+.227,x,y,z+.228,r*.127,navy)
  wire(x+r*.411,y+r*.356,z+.239,x,y,z+.24,r*.077,navy)
  bead(berry,x,y,z+.266,.163*r)
 }
 function mushroom(x,y,z,r,c=red){
  at(x,y,z,()=>{
   orb(ivory,0,.351,0,.704,.827,.652)
   orb(c,0,.702,0,1.309,.823,1.214)
   cir('#ffe2a6',0,.568,0,1.24,.079,1.164)
   count(5,(j,t)=>orb(milk,Math.sin(t)*.46,.903,Math.cos(t)*.414,.219,.107,.229))
   orb(milk,.029,1.074,0,.304,.095,.271)
   if(r>.75)face(0,.329,.329,.638)
  },0,0,0,r)
 }
 function chimney(x,y,z,colour,high=2.14){
  box(colour,x,y+high/2,z,.96,high,1.04)
  box(nut,x,y+high-.096,z,1.189,.344,1.266)
  box(ivory,x,y+high+.119,z,1.103,.134,1.19)
  box(navy,x,y+high+.191,z,.81,.042,.841)
  for(let i=0;i<4;i++){
   box(nut,x+(i%2?.131:-.222),y+high-.423-i*.353,z+.526,.306,.164,.056)
   box(ivory,x,y+high-.528-i*.362,z,1.014,.071,1.087)
  }
 }
 function stackLogs(x,y,z,amount=3){
  for(let j=0;j<amount;j++)for(let i=0;i<amount-j;i++){
   const u=x+(i-(amount-j-1)*.5)*.658,v=y+.344+.522*j
   cir(nut,u,v,z,.72,1.84,.72,half)
   disk('#e99753',u,v,z+.93,.616)
   disk(nut,u,v,z+1,.391)
   disk('#e6ab6b',u,v,z+1.074,.331)
   disk(nut,u+.022,v,z+1.142,.133)
  }
 }
 function flower(x,y,z,c,r){
  count(7,(i,t)=>orb(c,x+Math.sin(t)*r*.33,y+.089,z+Math.cos(t)*r*.33,r*.39,r*.341,r*.431))
  orb(honey,x,y+.159,z,r*.407,r*.341,r*.447)
 }
 function dumpling(x,y,z,r){
  at(x,y,z,()=>{
   orb(ivory,0,.328,0,1.18,.953,1.132)
   for(let j=0;j<7;j++){
    const a=j*tau/7
    wire(0,.819,0,.437*Math.cos(a),.651,.438*Math.sin(a),.058,'#e3b274')
   }
   face(0,.358,.534,1)
  },0,0,0,r)
 }
 function fanShell(x,y,z,s){
  at(x,y,z,()=>{
   for(let i=-3;i<=3;i++){
    const a=i*.402
    orb(i%2?rose:pink,Math.sin(a)*.86,Math.cos(a)*.892,-.27,.746,2.286,.622,0,0,-a)
    orb(ivory,Math.sin(a)*.93,Math.cos(a)*.948,-.019,.099,1.878,.124,0,0,-a)
   }
   for(let i=-2;i<=2;i++)orb(i%2?pink:rose,i*.461,.029,.29,1.034,.58,1.537,0,-i*.25)
   lamp(milk,0,.744,.581,1.23)
   orb('#c5e5fa',.24,.696,1.162,.298,.213,.111)
  },0,0,0,s)
 }
 function cub(x,y,z,s){
  at(x,y,z,()=>{
   for(let u of sides)bead(navy,.617*u,1.732,0,.66)
   orb(milk,0,1.196,.09,1.89,1.613,1.472)
   for(let u of sides){
    orb(navy,.386*u,1.302,.724,.438,.554,.224,0,0,-u*.577)
    bead(milk,.36*u-.021,1.373,.844,.113)
    orb(rose,.547*u,1.009,.717,.218,.117,.139)
    orb(navy,.544*u,.616,.599,.46,.674,.384,0,0,u*.44)
    bead(navy,.364*u,.227,.53,.471)
   }
   orb(navy,0,1.093,.839,.188,.14,.086)
   orb(milk,0,.429,.196,1.132,1,1.033)
   wire(-.54,.369,.795,.68,.856,.853,.111,fir)
   leaf(lawn,.739,1.021,.83,.507,.283,.23,0,0,.50)
  },0,0,0,s)
 }
 function penguin(x,y,z,s,light=false){
  at(x,y,z,()=>{
   const c=light?'#426f9a':navy
   orb(c,0,1,0,1.379,1.86,1.227)
   orb(milk,0,.786,.256,1.173,1.218,.877)
   for(let u of sides){
    orb(c,.667*u,.783,0,.26,.945,.407,0,0,u*.477)
    orb(milk,u*.232,1.249,.443,.557,.572,.287)
    lamp(navy,.263*u,1.323,.571,.138)
    orb(honey,u*.271,.118,.153,.446,.221,.596)
   }
   gem(honey,0,1.129,.662,.376,.256,.431)
   cir(berry,0,.924,0,1.423,.166,1.35)
   box(red,-.286,.72,.666,.179,.511,.096,0,0,-.346)
   part('t',denim,0,1.829,0,.924,.51,.804)
   cir(ice,0,1.639,0,1.162,.154,1.026)
   lamp(milk,0,2.179,0,.351)
  },0,0,0,s)
 }
 function theBell(x,y,z,s){
  at(x,y,z,()=>{
   peak('#e09531',0,.804,0,1.636,2.373,1.585)
   orb(honey,0,1.052,0,1.378,1.51,1.37)
   part('t',lemon,0,.682,0,1.629,.911,1.663)
   cir(nut,0,.276,0,1.798,.186,1.842)
   cir(honey,0,.389,0,1.82,.149,1.847)
   bead(nut,0,.084,0,.432)
   orb(milk,-.353,1.091,.582,.166,.276,.13)
   lamp(honey,0,1.919,0,.34)
  },0,0,0,s)
 }
 function snowpal(x,y,z,s){
  at(x,y,z,()=>{
   orb('#e2f1ff',0,.659,0,1.543,1.487,1.506)
   orb(milk,0,1.721,0,1.331,1.273,1.29)
   cir(berry,0,1.254,0,1.293,.236,1.262)
   box(berry,.275,.89,.722,.241,.747,.126,0,0,.261)
   cir(jade,0,2.346,0,1.035,.671,1.023)
   cir(jade,0,2.067,0,1.376,.181,1.389)
   cir(ice,0,2.201,0,1.049,.156,1.047)
   face(0,1.839,.578,1.1)
   peak('#ff842c',0,1.647,.846,.211,.63,.221,half)
   for(let i=0;i<3;i++)bead(navy,0,.947-i*.282,.742-i*.024,.156)
   for(let s of sides){
    wire(.493*s,.764,0,s*1.214,1.36,.127,.09,nut)
    wire(1.02*s,1.19,.047,s*.998,1.439,.112,.082,nut)
   }
  },0,0,0,s)
 }
 function cupcake(x,y,z,s){
  at(x,y,z,()=>{
   part('t',wood,0,.542,0,1.322,1.11,1.338,Math.PI)
   count(9,(i,t)=>wire(.43*Math.cos(t),.076,.43*Math.sin(t),.663*Math.cos(t),1,.663*Math.sin(t),.097,honey))
   for(let j=0;j<3;j++)orb([berry,pink,ivory][j],0,1.277+j*.319,0,1.639-j*.302,.953,1.624-j*.302)
   lamp(red,0,2.448,0,.531);wire(0,2.53,0,.28,2.926,0,.064,nut)
   leaf(fir,.415,2.811,0,.523,.224,.237,0,0,.242)
   face(0,1.28,.776,1.274,true)
  },0,0,0,s)
 }
 function imp(x,y,z,r,lit=false){
  at(x,y,z,()=>{
   const c=lit?'#8264c0':'#514376'
   orb(c,0,.772,0,1.579,1.416,1.281)
   for(let i of sides){
    leaf(c,i*.866,.695,0,.996,.614,.312,0,0,i*.541)
    gem(c,i*1.172,.82,0,.541,.791,.285,0,0,i*.723)
    peak(honey,i*.442,1.489,0,.421,.749,.418,0,0,-i*.418)
    orb(navy,.298*i,.843,.557,.292,.417,.172)
    bead(lemon,.298*i,.892,.646,.187)
    orb(rose,.416*i,.623,.541,.189,.089,.079)
    orb(navy,.396*i,.17,.234,.449,.338,.527)
   }
   gem(lit?ice:rose,0,1.126,.618,.244,.322,.161)
   for(let i of sides)wire(0,.599,.706,.118*i,.659,.631,.048,milk)
  },0,0,0,r)
 }
 function consolePad(x,y,z,s){
  at(x,y,z,()=>{
   for(let u of sides){
    orb(navy,u*.897,-.274,0,.93,1.667,.894,0,0,u*.357)
    orb(jade,u*.934,-.307,.054,.791,1.42,.804,0,0,u*.39)
   }
   box(navy,0,0,0,1.864,1.037,.861)
   box('#718cca',0,0,.085,1.817,.83,.821)
   box(navy,-.71,.013,.558,.587,.193,.19)
   box(navy,-.71,.013,.562,.187,.598,.193)
   for(let i=0;i<4;i++)lamp([red,lemon,ice,mint][i],.741+Math.sin(i*half)*.246,.037+Math.cos(i*half)*.236,.603,.204)
   for(let i of sides)box(ivory,.144*i,-.098,.546,.189,.066,.166,0,0,.399)
  },0,0,0,s)
 }

 function flightShip(x,y,z,r){
  at(x,y,z,()=>{
   orb('#ffe19c',0,0,0,3.684,1.929,1.979)
   for(let j=-2;j<=2;j++){
    const rad=Math.sqrt(1-(.327*j)**2)
    cir(j%2?berry:'#ed9645',.591*j,0,0,1.96*rad,.22,2.03*rad,0,0,half)
   }
   box(berry,1.659,.466,0,.869,.697,.166,0,0,.431)
   box(nut,0,-1.331,0,1.732,.736,.768)
   for(let u of sides)wire(.696*u,-1.296,0,.814*u,-.576,.11,.071,nut)
   for(let j=-1;j<=1;j++)glass(.49*j,-1.278,.431,.191)
   box(honey,0,-1.712,0,1.769,.131,.843)

  },0,0,0,r)
 }
 function tower(x,h,z,colour){
  for(let j=0;j<3;j++)cir(j===1?colour:navy,x,h+.129+j*.187,z,2.39-j*.167,.21,2.398-j*.167)
  for(let s of sides)box(nut,x+s*.746,h+1.492,z,.212,1.88,.278)
  theBell(x,h+.611,z,.92)
  peak(colour,x,h+3.223,z,2.697,2.29,2.698)
  peak(milk,x,h+3.758,z,1.662,1.522,1.664)
  lamp(honey,x,h+4.489,z,.308)
 }
 function signboard(x,y,z,size,c,mark){
  at(x,y,z,()=>{
   box(nut,0,0,0,2.475,2.118,.276)
   box(milk,0,0,.132,2.269,1.879,.192)
   box(c,0,0,.218,1.931,1.578,.114)
   portMark(mark,(u,v,n,col)=>part('bu',col,(u+n/2-4.5)*.163,(4-v)*.163,.317,n*.166,.167,.052))
  },0,0,0,size)
 }
 function buildingFinery(r,W,D,H,c,frame){
  const id=r.id,h=H+W*.246,x=W/2,z=-D*.5
  if(id==='workshop'){
   // Paired timber stacks, a brass saw blade and a smoke stack.
   chimney(-x+.97,H+.354,z,wood,2.246)
   for(let i=0;i<2;i++){
    const u=x-.794-i*1.077
    box(nut,u,H+.916+.477*i,z+.419,.22,.495,2.347)
    for(let j=-1;j<=1;j++)cir('#ba7141',u,H+1.079+.481*i,z+.293+.586*j,.526,1.383,.521,0,0,1.117)
   }
   const y=H+2.446
   count(16,(i,t)=>gem(ivory,.971*Math.cos(t),y+.971*Math.sin(t),-.24,.363,.526,.225,0,0,t-half))
   disk(nut,0,y,-.271,2.109);disk('#b8d7dd',0,y,-.155,1.983);disk(frame,0,y,-.028,.584)
   disk(honey,0,y,.031,.349)
   stackLogs(-x+.222,.069,.363,2)
  }
  if(id==='hospital'){
   for(let u of sides){
    for(let i=0;i<6;i++){
     box(jade,u*3.722,H+2.081,-1.641-i*.569,3.221,.156,.191)
    }
    // Nurses' balcony.
    for(let j=-2;j<=2;j++)box(frame,u*3.746+j*.528,H+.817,-1.079,.086,.577,.089)
    box(frame,u*3.729,H+1.116,-1.079,2.557,.103,.102)
   }
   for(let j=0;j<3;j++)cir([jade,milk,'#75c9bc'][j],0,H+.561+j*.064,z-.121,3.77-j*.326,.097,3.34-j*.269)
   for(let u of sides)box(milk,u*.582,H+.756,z-.121,.213,.081,1.574)
   box(milk,0,H+.756,z-.121,1.201,.081,.234)
   // Small rescue helicopter poised over the landing circle.
   orb('#fc6149',-.067,H+1.405,z,2.017,1.204,1.371)
   orb(ice,-.383,H+1.508,z+.187,1.563,.935,1.244)
   box(berry,1.009,H+1.674,z,1.456,.279,.299,0,0,.233)
   for(const a of [.691,-.882])box(nut,1.746,H+1.951,z+.199,.143,.928,.096,0,0,a)
   box(berry,.568,H+1.312,z+.487,1.081,.915,.41)
   for(let q=0;q<2;q++)box(milk,.56,H+1.395,z+.716,.13,.671,.051,0,0,q*half)
   for(let s of sides){
    box(navy,0,H+.843,z+.566*s,1.964,.098,.149)
    box(navy,s*.584,H+1,z+.446,.092,.339,.126)
   }
   box(nut,-.038,H+2.126,z,.125,.58,.108)
   const blades=()=>{for(let i=0;i<2;i++)box(navy,0,0,0,3.911,.106,.158,0,i*half+.074)}
   if(k.pivotAt)k.pivotAt(r.x-.033,H+2.348,r.z+z,blades,(g,t)=>g.rotation.y=t*4.771)
   else at(-.033,H+2.348,z,blades)
   bead(lemon,0,H+2.471,z,.311)
  }
  if(id==='gallery'){
   // Pots, daubs and five long-handled brushes.
   const cols=['#f67c7d','#477fcb','#d84648','#44bd9b','#fcbe42']
   for(let j=0;j<5;j++){
    const u=j-2
    wire(u*.182,h-.036,z,u*.513,h+1.195+Math.cos(j*5)*.352,z,.194,nut)
    const b=h+1.356+Math.cos(j*5)*.352
    peak(cols[j],u*.52,b,z,.483,.843,.456,0,0,-u*.146)
    cir(honey,u*.5,b-.369,z,.243,.29,.261,0,0,-u*.146)
   }
   for(let j=0;j<3;j++){
    cir(cols[j],-3.451+j*.567,.489,.484+j*.114,.648,.763,.679)
    cir(ivory,-3.451+j*.567,.879,.484+j*.114,.668,.117,.703)
   }
   orb('#e8b052',0,h+.604,-.441,3.651,1.84,.342,0,0,-.19)
   for(let j=0;j<5;j++)disk(cols[j],-1.236+j*.589,h+.721+.439*Math.sin(j*.936),-.119,.442)
   disk(nut,1.092,h+.351,-.163,.524)
  }
  if(id==='sled'){
   penguin(-1.716,h-.418,-.693,1.097)
   for(let i of sides){
    const v=3.116+i*.28
    box(i>0?berry:denim,v,.979,1.013,.401,2.973,.213,0,0,-.28+i*.154)
    box(milk,v+.203,1.767,1.137,.344,.275,.083,0,0,-.28+i*.154)
   }
   for(const u of sides)flag(u*(x-.219),H+.241,-1.99,u>0?denim:red)
  }
  if(id==='hotel'){
   chimney(3.416,h-1.371,-2.72,rose,1.723)
   for(let i=0;i<3;i++){
    const u=(i-1)*2.228,y=h-.357-Math.abs(i-1)*.681
    box(denim,u,y,-.214,1.468,1.528,1.903)
    glass(u,y+.19,.791,.523)
    for(let a of sides)box(milk,u+a*.39,y+.843,-.136,1.158,.278,1.994,0,0,-a*.637)
   }
   for(let i of sides)flag(i*3.344,h-1.218,-1.555,i===1?'#eb65ad':denim)
  }
  if(id==='bell'){
   tower(0,H+1.817,z,bright)
   for(let u of sides)theBell(u*1.96,H+1.087,-.216,.494)
  }
  if(id==='tea'){
   for(let i=0;i<5;i++)cir(i%2?nut:'#e5984c',0,H+1.512+i*.21,z,3.56,.237,3.582)
   for(let u of [-1,0,1])dumpling(.849*u,H+2.336,z+(u?-.483:.471),1.118)
   for(let u of sides){
    box(nut,3.128*u,1.931,.456,.751,2.63,.176)
    box(red,3.128*u,1.931,.562,.636,2.483,.111)
    for(let i=0;i<3;i++)gem(lemon,3.128*u,1.207+i*.701,.663,.42,.452,.122)
   }
  }
  if(id==='press'){
   clock(0,H+2.835,-.626,1.147)
   for(let u of sides){
    for(let i=0;i<3;i++)orb(ivory,u*(1.48+i*.52),H+2.637-i*.169,-1.312,1.311,.436,.393,0,0,u*.416)
    lanterns(u*x*.87,.023,.632,red,3)
   }
  }
  if(id==='stage'){
   const y=H+2.363
   orb(red,0,y,-1.571,4.269,2.367,2.634)
   for(let u of sides){
    orb(berry,.105+u*1.692,y+.521,-1.21,1.67,1.342,.724,0,0,u*.436)
    disk(nut,u*.978,y+.157,-.293,1.549)
    disk(ivory,u*.978,y+.157,-.174,1.396)
    disk(navy,u*.978,y+.157,-.039,.899)
    disk(milk,u*.978-.111,y+.283,.073,.35)
    count(6,(i,t)=>orb(lemon,u*1.03+Math.cos(t)*.849,y+.197+Math.sin(t)*.812,-.411,.435,.429,.344))
    orb(berry,.389*u,y-.426,.021,.739,.527,.638)
   }
   disk(honey,0,y+.995,-.578,.678);disk(mint,0,y+1.019,-.478,.435)
   for(let i=-4;i<=4;i++)orb(milk,.371*i,y-.994+.024*i*i,-.326,.457,.412,.446)
  }
  if(id==='aquarium'||id==='dive'){
   const size=id==='dive'?1.49:1.22
   const y=H+(id==='dive'?2.312:2.421)
   at(0,y,id==='dive'?-1.666:-1.091,()=>{
    if(id==='aquarium'){
     orb('#3eb0e7',0,0,0,3.876,2.246,2.553)
     orb('#d1faff',0,-.384,.267,3.719,1.536,2.295)
     for(let u of sides){
      leaf(denim,1.739*u,-.219,.433,1.644,.682,.871,0,0,.533*u)
      lamp(navy,.875*u,.178,1.119,.304)
      orb(rose,u*1.139,-.046,1.054,.438,.235,.168)
      wire(0,1.064,0,.386*u,1.768,0,.127,ice)
      lamp(ice,.666*u,1.966,0,.431)
     }
     for(let j=-2;j<=2;j++)box(denim,j*.331,-.681,1.374,.097,.437,.073,0,0,j*.139)
    }else{
     orb('#3bac8a',0,0,0,3.614,1.943,2.959)
     for(let i of sides)for(let j of sides)orb(mint,i*1.438,-.119,j*.88,1.181,.496,.746,0,.578*i*j)
     for(let i=-1;i<=1;i++)leaf(jade,i*.919,.634,0,1.242,.763,1.829)
     orb(lawn,0,.001,1.313,1.936,1.377,1.535)
     face(0,.157,2.006,1.72)
    }
   },0,0,0,size)
   for(let s of sides)for(let i=0;i<4;i++)lamp(i%2?ice:mint,s*(x-.628+.426*Math.sin(i*2.06)),H+i*.58,-.573,.317+.306*(i%2))
  }
  if(id==='shell')fanShell(0,H+1.564,-1.399,1.429)

  if(id==='lost'||id==='train'){
   if(id==='lost'){
    const y=h+.774
    for(let j=0;j<2;j++){
     const u=j*1.736-1.066
     box(nut,u,y,z,2.2,1.684,1.098)
     box(j?denim:wood,u,y,z+.11,2.047,1.479,1.048)
     box(nut,u,y+.925,z,.856,.469,.194)
     box(ivory,u,y+.916,z+.049,.541,.179,.233)
     for(let s of sides)box(ivory,u+.516*s,y,z+.077,.154,1.637,1.217)
     box(honey,u,y+.19,z+.677,.448,.397,.185)
    }
   }else{
    clock(0,H+2.105,.166,1.176)
    for(const s of sides){
     for(let j=0;j<3;j++)box(j===1?honey:jade,s*3.543,H+.23+j*.172,-1.361,3.83,.194,1.722)
     box(jade,3.72*s,H+1.38,-1.888,2.093,1.11,1.732)
     for(let j=-1;j<=1;j++)box(ice,s*3.72+j*.605,H+1.396,-1.001,.425,.769,.105)
     box(ivory,s*3.72,H+2.037,-1.888,2.343,.163,2.123)
    }
   }
  }
  if(id==='camp'){
   chimney(-2.024,h-1.261,z,berry,1.988)
   for(let u of sides){
    const x=u*3.742
    wire(x-.253,.257,.626,x+.411,3.733,.531,.123,nut)
    wire(x+.261,.257,.676,x-.417,3.733,.481,.127,nut)
    box(u>0?mint:berry,x,.911,.323,.8,1.46,.307)
    gem(ivory,x,.913,.532,.47,.474,.112)
   }

   flag(0,h,-2.347,red)
   stackLogs(x-.513,0,.436,2)
  }
  if(id==='cafe')cupcake(0,H+2.317,z,1.293)
  if(id==='oven'||id==='candy'){
   for(let j=0;j<3;j++){
    const x=(j-1)*1.899,y=H+2.314+(j===1?.674:0)
    if(id==='oven'){
     disk(nut,x,y,-1.517,2.201)
     disk('#e59949',x,y,-1.39,2.029)
     count(6,(l,a)=>lamp(nut,x+.659*Math.cos(a),y+.663*Math.sin(a),-1.263,.252))
     face(x,y,-1.276,1.223)
    }else{
     wire(x,H+.36,-1.424,x,y,-1.424,.163,milk)
     disk(j%2?mint:red,x,y,-1.384,2.167)
     disk(milk,x,y,-1.27,1.927)
     for(let l=0;l<28;l++){
      const a=l*.378,r=l*.027
      bead(j%2?mint:berry,x+Math.cos(a)*r,y+Math.sin(a)*r,-1.157,.269)
     }
    }
   }
  }
  if(id==='dojo'){
   for(let u of sides){
    const x=2.269*u
    gem(nut,x,H+1.52,-1.67,2.178,2.685,.543)
    gem(u>0?red:mint,x,H+1.52,-1.536,1.969,2.506,.521)
    gem(lemon,x,H+1.52,-1.266,.711,.942,.244)
    for(let l=0;l<3;l++)gem(l%2?ice:honey,x+(l+1)*.234*u,H+.361-l*.298,-.542,.466,.443,.242)
   }
  }
  if(id==='nursery'){
   cub(0,H+1.063,-.609,1.717)
   for(let u of sides)for(let i=-1;i<=1;i++){
    leaf(lawn,u*(2.656+i*.281),H+1.416,-1,1.998,.514,.755,0,0,u*i*.742)
   }
  }
  if(id==='water'){
   const u=2.267,y=H+1.644
   count(12,(j,a)=>{
    wire(u,y,-.522,u+Math.cos(a)*1.407,y+Math.sin(a)*1.41,-.522,.117,nut)
    box(wood,u+Math.cos(a)*1.26,y+Math.sin(a)*1.26,-.483,.279,.707,.978,0,0,a)
   })
   disk(honey,u,y,.051,.697);disk(nut,u,y,.136,.316)
  }
  if(id==='robot'){
   box('#6cd1eb',0,H+1.73,z,4.611,2.644,2.663)
   box(jade,0,H+1.712,z+1.357,4.069,2.164,.208)
   for(let u of sides){
    box(lemon,u*.986,H+1.812,z+1.49,.411,.716,.096)
    box(honey,u*2.561,H+1.749,z,.542,1.347,1.066)
    box(berry,u*1.354,H+1.308,z+1.493,.572,.195,.071)
   }
   box(mint,0,H+1.299,z+1.493,.681,.164,.072)
   box(jade,0,H+3.429,z,.191,.924,.156)
   lamp(red,0,H+3.961,z,.66)
  }
  if(id==='arena'&&!worldClear(r))consolePad(0,H+2.763,.348,1.422)
  if(id==='signal'){
   const x=-.228,y=H+.756
   for(let u of sides)wire(u*1.028,y,z,0,y+3.658,z,.177,navy)
   for(let j=0;j<4;j++)box(mint,x+.233,y+.658*j,z,1.99-j*.317,.151,.201)
   lamp(berry,0,y+3.541,z,.692)
   for(let s of sides)for(let j=0;j<2;j++){
    const r=1.063+j*.749
    for(let i=-3;i<=3;i++){
     const a=i*.193,b=a+.193
     wire(s*Math.cos(a)*r,y+3.648+r*Math.sin(a),z,s*Math.cos(b)*r,y+3.648+r*Math.sin(b),z,.194,lemon)
    }
   }
  }
  if(id==='loom'){
   for(let j=0;j<3;j++){
    const u=(j-1)*1.938,y=H+2.46+.469*Math.cos((j-1)*1.64)
    orb(wood,u,y,z,1.578,1.754,1.578)
    for(let i=-2;i<=2;i++)cir([pink,denim,'#9e78bf'][j],u,y+.21*i,z,1.631,.217,1.643)
    for(let s of sides)cir(ivory,u,y+s*.618,z,1.856,.192,1.827)
   }
  }
  if(id==='palace'){
   for(let l=0;l<21;l++){
    const a=l*.218+.883,r=.083+.447*Math.sin(l/20*Math.PI)
    bead(lemon,Math.cos(a)*1.427,H+3.401+Math.sin(a)*1.426,-1.376,2*r)
   }
   gem(ice,1.174,H+3.563,-1.276,.944,1.063,.511)
   for(let i=-3;i<=3;i++)orb(milk,i*.807,H+1.949+Math.sin(i)*.217,-.173,1.972,1.452,1.369)
  }
  if(id==='air'){
   if(k.pivotAt)k.pivotAt(r.x,H+3.21,r.z-.782,()=>flightShip(0,0,0,1.407),(g,t)=>{
    g.rotation.y=.246*Math.sin(t*.837)
    g.rotation.z=.07*Math.sin(1.347*t)
    g.position.y=H+3.21+.237*Math.sin(1.511*t)
   })
   else flightShip(0,H+3.21,-.782,1.407)
  }
  if(id==='forge'){
   for(let j=0;j<4;j++)box(j===1?navy:'#8891b1',0,H+.96+j*.49,z,[3.249,1.898,3.435,4.322][j],.584,1.398)
   peak('#9ba0b4',2.739,H+2.34,z,1.147,1.898,1.202,0,0,-half)
   wire(-2,H+.656,z+.337,-.866,H+4.372,z+.34,.366,nut)
   box(lemon,-1.01,H+3.663,z+.392,1.881,1.136,1.296,0,0,-.318)
   box(navy,-1.052,H+3.74,z+1.008,.426,1.109,.218,0,0,-.318)
  }
  if(id==='keep'){
   if(!worldClear(r))imp(0,h-.044,-.756,1.398)
   for(let s of sides){
    flag(s*(x-.143),H+4.124,-.686,s>0?red:mint)
    for(let j=0;j<3;j++)box(navy,s*(3.584-j*.843),H+2.353-j*.178,-.128,.522,1.036,.806)
   }
  }
  if(id==='library'){
   for(let s of sides){
    const a=s*.287
    for(let i=0;i<4;i++)box(i===0?berry:ivory,s*1.194,h+.138+i*.132,z,2.556,.154,2.871,0,0,a)
    for(let j=-2;j<=2;j++)box(aubergine,1.167*s,h+.684,z+.418*j,1.593,.044,.126,0,0,a)
   }
   for(let u of [-2.736,2.736])for(let i=0;i<4;i++)box([navy,rose,red,jade][i],u,H+1.137+i*.297,-1.461,1.539,.272,1.939,0,i*.149)
  }
  if(stampCount(w)===3)flag(-W*.36,H+1.96,-D*.264,bright)
 }
 function lanterns(x,y,z,c,n){
  for(let i=0;i<n;i++){
   const h=y+.811+i*.786
   orb(c,x,h,z,.764,.859,.724);cir(lemon,x,h-.291,z,.571,.08,.589)
   orb(rose,x-.119,h+.138,z+.308,.114,.186,.117)
  }
 }

 function pavingPattern(c){
  const x=20,z=17
  const ring=(col,u,v,r,depth=r,h=.061)=>cir(col,u,h,v,r,.006,depth)
  const band=(u,v,a,w,h,col,level=.072)=>box(col,u,level,v,w,.011,h,0,a)
  switch(d){
  case 6:
   count(5,(j,a)=>{
    ring(j%2?'#bada68':c,x+1.828*Math.sin(a),z+1.831*Math.cos(a),2.412,2.392)
    ring(ivory,x+1.721*Math.sin(a),z+1.717*Math.cos(a),1.946,1.946,.07)
   })
   ring('#eab84d',20,17,2.089,2.089,.086)
   break
  case 7:
   count(6,(j,a)=>{
    band(20,17,a,.193,6.415,c)
    for(let u of sides){
     const u0=2*Math.sin(a),v=2*Math.cos(a),end=a+u*.855
     band(20+u0+.462*Math.sin(end),17+v+.462*Math.cos(end),end,.181,1.088,c)
    }
   })
   ring(milk,20,17,1.41,1.41,.088)
   break
  case 8:case 12:
   count(8,(j,a)=>{
    const u=x+2.173*Math.sin(a),v=z+2.173*Math.cos(a)
    band(u,v,a+.78,1.566,1.566,c)
    band(u,v,a+.78,1.197,1.19,d===8?'#ffdf82':'#a8db67',.087)
   })
   ring(c,20,17,2.814);ring(floor,20,17,1.898,1.898,.086)
   if(d===8)band(20,17,.782,.973,.976,honey,.101)
   else for(let s of sides)ring(c,20,17+s*.59,.367,.367,.109)
   break
  case 9:
   for(let j=0;j<5;j++)for(let i=-6;i<7;i++){
    const r=3.404-.31*Math.abs(j-2)
    band(20+i*r/6,17+(j-2)*.849+.303*Math.sin(i*.775+j),.329*Math.cos(i*.775+j),.599,.142,j%2?milk:c)
   }
   break
  case 10:
   for(let i=-1;i<=1;i++){
    for(let j=0;j<2;j++)band(20-.969+.977*j+i,17+i*1.004,Math.PI/4,.241,2.339,c)
   }
   break
  case 11:
   count(12,(i,a)=>{
    for(let j=0;j<7;j++){
     const b=a+j*.084,r=.601+j*.378
     band(x+r*Math.sin(b),z+r*Math.cos(b),b+.2,.274+j*.074,.498,i%2?milk:c)
    }
   })
   ring('#ffb6a0',20,17,1.186,1.186,.077)
   break
  case 13:
   for(let s of sides){
    for(let i=-1;i<=1;i++){
     band(20+s*(1.602+i*.522),17+i*1.635,0,3.542,.196,i?c:ice)
     ring(i?c:ice,20+s*(3.246+i*.526),17+i*1.635,.434)
    }
   }
   for(const i of [0,1])band(20,17,i*.785,2.76,2.76,'#6165ad',.087)
   band(20,17,.785,1.984,1.983,honey,.101)
   break
  case 14:
   ring(c,20,17,6.28,6.28)
   ring(floor,21.1,16.41,5.27,5.27,.072)
   for(let j of [0,half])band(21.296,17.419,j,.373,2.226,honey,.091)
   break
  default:
   for(let i=0;i<4;i++)band(20,17,i*.785,3.614-i*.371,3.614-i*.371,[c,floor,c,floor][i],.063+.011*i)
   band(20,17,Math.PI/4,.898,.898,c,.121)
  }
 }
 function streets(){
  if(crew.on&&!patrol.active())for(const [i,[x,z]] of crew.twins(w).entries()){
   const won=S.tandems?.includes(w.id),col=i?denim:berry
   for(const [j,c] of [navy,won?lemon:milk,col].entries()){
    const diam=2.47-j*.225
    cir(c,x,.145+j*.022,z,diam,.025,diam)
   }
   // Four-pointed compass inlaid in the two stepping stones.
   for(let j=0;j<4;j++){
    const a=j*half,dx=Math.sin(a),dz=Math.cos(a)
    for(let n=0;n<5;n++)box(won?lemon:milk,x+dx*n*.17,.211,z+dz*n*.17,.72-.132*n,.013,.175,0,a)
    cir(milk,x+(dx+dz)*.57,.208,z+(dz-dx)*.57,.126,.015,.126)
   }
  }

  // Keep the front lawn level. Props sit within the two marked verge plots.
  for(let side of sides){
   const x=20+side*12.74,z=23.16
   const left=side<0
   shield(x,z,1.48,3.486,()=>{
    const complete=deliveryCount(w)
    const playbill=left?complete>=1:complete===3
    if(playbill)streetLetter(k,w,left?0:2,x,z)
    else if(d===6){
     if(left)stackLogs(x,.012,z,3)
     else{
      mushroom(x,.002,z,1.846)
      mushroom(x-.876,.08,z+.521,.91,honey)
      mushroom(x+.914,.08,z+.352,.82,rose)
     }
    }else if(d===7){
     if(left)snowpal(x,0,z,1.061)
     else{
      penguin(x,0,z,.921)
      penguin(x-1.043,0,z+.353,.624,true)
     }
    }else if(d===8){
     box(nut,x,.509,z,2.847,1.01,1.15)
     box(red,x,.816,z,2.873,.587,1.227)
     box(lemon,x,1.147,z,3.109,.113,1.348)
     for(let s of sides)lanterns(x+1.299*s,1.009,z,left?red:rose,2)
     if(left)for(let i=-1;i<=1;i++)dumpling(x+.59*i,1.208,z,.586)
     else theBell(x,1.289,z,.831)
    }else if(d===9){
     if(left)fanShell(x,.039,z,.96)
     else{
      for(let u of sides)box(nut,x+u*.834,.47,z,.17,.977,1.19)
      box(wood,x,1,z,2.856,.154,1.279)
      for(let j=0;j<3;j++)fanShell(x+(j-1)*.786,1.281,z,.288)
     }
    }else if(d===10){
     if(left)stackLogs(x,.038,z,3)
     else{
      for(let s of sides)box(s<0?berry:honey,x+.727*s,.828,z,.234,2.296,2.116,0,0,.762*s)
      for(let s of sides)wire(x+.201*s,1.757,z+1.048,x+s*1.557,.021,z+1.048,.125,ivory)
      flag(x,1.669,z,berry)
     }
    }else if(d===11){
     cupcake(x,.012,z-.176,left?.856:1.16)
     for(let u of sides)cupcake(x+u,.011,z+.189,.427)
    }else if(d===12){
     if(left)cub(x,.025,z,1.199)
     else for(let i=-1;i<=1;i++){
      cir(fir,x+.896*i,.139,z+.264*Math.cos(i*3),1.259,.102,1.168)
      flower(x+.896*i,.254,z+.265*Math.cos(i*3),i===0?pink:ivory,i?.987:1.429)
     }
    }else if(d===13){
     if(left)consolePad(x,1.231,z,.982)
     else imp(x,0,z,1.092,true)
    }else if(d===14){
     if(left)flightShip(x,1.69,z,.832)
     else{
      for(let i=-2;i<=2;i++)orb(milk,x+.445*i,.563,z,1.139,1.41-.361*Math.abs(i),1.103)
      for(let i=-1;i<=1;i++)gem(honey,x+.756*i,1.97-i*i*.561,z,.714,.927,.439)
     }
    }else if(d===15){
     imp(x,.116,z,1.053,left)
     for(let u of sides)gem(left?ice:honey,x+.955*u,.418,z+.3,.332,.671,.327)
    }
    const play=streetStage.pair(w.d)[+!left]
    if(streetStage.end(play)){
     const u=x+side*1.26,v=z+.46
     wire(u,.047,v,u,2.42,v,.092,nut)
     disk(milk,u,2.38,v,.227)
     for(let j=0;j<4;j++){
      const a=j*half+streetStage.end(play)*.345
      const px=u+Math.cos(a)*.421,py=2.38+Math.sin(a)*.421
      box([rose,lemon,mint,denim][j],px,py,v,.694,.394,.087,0,0,a+.43)
      box(milk,px,py,v+.044,.607,.089,.064,0,0,a-.151)
     }
     bead(honey,u,2.38,v+.116,.251)
    }
    if(S.detail&&!playbill){
     for(let j=0;j<8;j++){
      const u=x-1.557+.443*j,v=z+.689+Math.cos(j*1.74)*.145
      if(d===7||d===14)orb(milk,u,.149,v,.731,.387,.681)
      else if(d===6||d===12||d===10||d===9){
       leaf(d===10?'#91a441':lawn,u,.174,v,.813,.709,.771)
       flower(u,.439,v,j%2?ivory:d===10?rose:bright,.413)
      }else box(j%2?ivory:bright,u,.141,v,.411,.162,.348)
     }
    }
   })
  }
  if(d===6||d===12){
   for(const s of sides){
    for(let i=0;i<22;i++){
     const z=1.367+i*1.129,x=brookX(w,z)
     if(z>13.9&&z<19.78)continue
     leaf(i%2?'#7cb1a0':'#a7b789',x+s*(.848+.088*Math.sin(i)),.126,z,.452,.276,.59)
     if(i%4===0){
      cir('#5aaf6c',x+s*.489,.157,z,.589,.04,.621)
      flower(x+s*.493,.153,z,i%8===0?ivory:pink,.407)
     }
    }
   }
  }
 }
 return {buildingFinery,pavingPattern,streets,clock,face,flower,cub,dumpling,fanShell,penguin,imp,theBell,lanterns,mushroom,lamp,stackLogs,consolePad,flightShip,cupcake,flag,signboard}
}
