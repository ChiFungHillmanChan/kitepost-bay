// The bamboo valley, signal harbour, cloud islands and ember keep.
function springLetters(c,id){
 const {at,box,cir,orb,part,leaf,wire,half,tau,sides,disk,bead,gem,cone,paint,curve,tuft,star,eyes,note,feet,drive,ending}=c
 const {brass,gold,sun,pale,milk,rose,red,wine,maple,peach,wood,nut,sand,mint,teal,pine,lime,green,ink,navy,blue,sky,ice,sea,lilac,berry,pink}=c
 function sprout(x,y,z,s=1){
  at(x,y,z,()=>{
   for(let j=0;j<3;j++){
    cir(green,0,.283+j*.574,0,.174,.591,.185)
    cir(pine,0,.546+j*.574,0,.207,.107,.208)
    cir(lime,0,.591+j*.574,0,.211,.038,.211)
    for(let i of sides)leaf(i>0?mint:lime,.155*i,.719+j*.574,-.038,.561,.167,.169,0,0,.695*i)
   }
  },0,0,.076,s)
 }
 function panda(){
  orb(ink,0,.641,0,1.549,1.251,1.226)
  orb(milk,0,.681,.13,1.411,1.122,1.219)
  for(let i of sides){
   bead(ink,i*.621,1.985,-.111,.585)
   disk(navy,i*.629,2.009,.134,.308,.292,.084)
   orb(ink,i*.554,.317,.414,.649,.64,.631)
   orb(rose,i*.543,.296,.711,.246,.187,.071)
   for(let j=-1;j<=1;j++)bead(rose,.536*i+.116*j,.443-.032*j*j,.672,.103)
  }
  orb(milk,0,1.519,0,1.938,1.471,1.49)
  for(let i of sides){
   orb(ink,.397*i,1.558,.677,.493,.597,.298,.051,0,i*.497)
   bead(milk,.358*i,1.633,.813,.127)
   bead(sky,.435*i,1.498,.815,.047)
   orb(rose,.681*i,1.353,.524,.287,.111,.113)
   orb(ink,.638*i,.959,.381,.434,.714,.623,.436,0,i*.531)
  }
  orb(ink,0,1.417,.772,.187,.143,.129)
  curve(nut,[[-.133,1.305,.727],[0,1.237,.724],[.123,1.291,.737]],.035,true)
  tuft(-.577,2.007,.399,rose,.793)
 }
 if(id==='dojo'){
  for(const s of sides)sprout(.847*s,.049,-.639,1.026)
  cir(wood,0,.071,0,1.995,.154,1.779)
  cir(green,0,.149,0,1.913,.098,1.766)
  drive(0,1.717,.061,()=>{
   curve(red,[[0,-.842,0],[.12,-1.103,.096],[-.128,-1.31,.244],[.19,-1.42,.372]],.043,true)
   for(let s of sides){
    gem(gold,.149*s,-1.183,.149,.349,.264,.146)
    gem(rose,.161*s,-1.394,.344,.307,.219,.138)
   }
   gem(wood,0,0,0,1.989,2.119,.113)
   gem(mint,0,0,.039,1.878,2.033,.152)
   gem(pale,0,.053,.109,1.403,1.629,.103)
   for(let j=0;j<2;j++)box(nut,0,.05,.163,.05,j?1.791:1.947,.047,0,0,j*half)
   at(.321,.118,.236,()=>note(0,0,0,.489),0,0,-.226)
   box(sun,-.314,.222,.189,.44,.376,.028,0,0,.521)
   for(let j=-1;j<=1;j++)box(teal,-.266+.109*j,.057-.066*j,.222,.035,.142,.031,0,0,.521)
  },(p,t)=>[.052*Math.sin(t),.382*p,.059*p,-.091,.22*(p-.5),.185*Math.sin(tau*p)])
  return
 }
 if(id==='nursery'){
  for(let i of sides)sprout(i*.798,0,-.624,i>0?1.119:.933)
  panda()
  drive(-.598,.863,.734,()=>at(0,0,0,()=>sprout(0,0,0,.66),0,0,-1.386),
   p=>[0,.199*p,.051*p,0,0,-.123+.092*p])
  return
 }
 if(id==='water'){
  for(let i=0;i<3;i++){
   const z=.654-i*.669,y=.417+i*.469
   box(nut,0,y*.5,z,2.359,y,.721)
   box(wood,0,y-.202,z+.11,2.413,.274,.594)
   for(let j=-2;j<=2;j++)box(teal,.466*j,y-.109,z+.384,.402,.206,.071)
   box(lime,0,y+.015,z,2.33,.113,.672)
   box(sea,0,y+.094,z,1.161,.093,.649)
   for(let j of sides)sprout(.814*j,y+.039,z,.287+i*.179)
   if(i===0)for(let j of sides)tuft(.797*j,.683,.94,j>0?pink:milk,.756)
  }
  // The stream leaves the top trough, falls, races along the middle
  // shelf and falls again. Two highlights follow the same stepped route.
  for(let i=0;i<2;i++){
   const h=1.454-.469*i,z=-.319+i*.669
   box(blue,0,h-.223,z,1.176,.477,.137)
   for(let j=-2;j<=2;j++){
    box(j%2?sky:sea,.217*j,h-.22,z+.061,.221,.496,.076)
    orb(ice,.211*j,h-.406,z+.079,.241,.161,.207)
   }
  }
  for(let i of sides)drive(i*.173,1.55,-.879,()=>{
   orb(milk,0,0,0,.196,.088,.206)
   bead(sky,-.109,.093,0,.136)
  },p=>{
   const f=i===1?p:Math.pow(p,1.2)
   const drop=q=>Math.min(1,Math.max(0,q))**2
   return [.061*Math.sin(tau*f),-.469*(drop((f-.271)/.126)+drop((f-.665)/.12)),1.783*f]
  })
  return
 }
 function robot(cyan=false){
  const shell=cyan?mint:sky
  box(navy,0,.676,0,1.136,1.119,.825)
  for(let i of sides){
   box(teal,.34*i,.171,.2,.51,.313,.808)
   box(shell,.656*i,.771,0,.267,.607,.453,0,0,.145*i)
   bead(gold,.671*i,.477,.057,.263)
  }
  box(blue,0,.848,.317,1.057,.654,.29)
  box(shell,0,1.609,0,1.764,1.15,1.102)
  box(teal,0,1.563,.464,1.818,.79,.241)
  box(ink,0,1.57,.603,1.521,.616,.118)
  for(let i of sides){
   disk(gold,i*.939,1.558,.096,.461,.433,.588)
   paint(sun,.387*i,1.664,.664,.119,.214,.067)
  }
  for(const j of [-1,0,1])paint(mint,.103*j,1.431+.053*j*j,.672,.112,.059,.049)
  cir(navy,0,2.317,0,.079,.381,.079)
  bead(red,0,2.526,0,.227)
 }
 if(id==='robot'){
  robot()
  for(let i of sides)drive(.238*i,.823,.544,()=>{
   box(ink,0,0,0,.411,.423,.194)
   paint(i>0?mint:sun,0,0,.074,.338,.337,.115)
   box(teal,0,.219,0,.113,.063,.135)
   for(let a of [0,half])box(navy,0,0,.149,.052,.193,.041,0,0,a)
  },p=>[0,0,(1-p)*.46])
  return
 }
 if(id==='arena'){
  cir(navy,0,.239,0,2.374,.463,1.97)
  cir(mint,0,.471,0,2.411,.113,1.998)
  at(-.523,.528,-.271,()=>robot(true),0,.457,0,.597)
  const joint=.567
  box(navy,.827,1.287,-.274,.127,1.553,.177)
  drive(joint,1.941,.145,()=>at(0,0,-.153,()=>{
   disk(gold,0,0,0,1.216,1.478,.127)
   disk(ice,0,0,.061,1.079,1.349,.097)
   for(let i of sides)box(milk,.102*i,0,.124,.072,.793,.064,0,0,-.404)
   bead(sun,0,-.027,.167,.227)
  }),p=>[0,0,0,0,-.497-.681*p])
  // Incidence and reflected ray end at the centre of the glass.
  const source=[-.523,2.036,-.271]
  const [dx,dy,dz]=[joint-source[0],1.941-source[1],.145-source[2]]
  wire(...source,joint,1.941,.145,.071,sun)
  drive(joint,1.941,.145,()=>{
   wire(0,0,0,0,0,1.081,.081,gold)
   star(0,0,1.067,sun,.147)
  },p=>{
   const a=-.497-.681*p,nx=Math.sin(a),nz=Math.cos(a)
   const dot=dx*nx+dz*nz
   // XYZ rotation applies yaw first. Elevation uses the remaining Z.
   const rx=dx-2*dot*nx,rz=dz-2*dot*nz
   return [0,0,0,-Math.atan2(dy,rz),Math.atan2(rx,Math.hypot(dy,rz)),0,.88]
  })
  return
 }
 if(id==='signal'){
  feet(navy,.373)
  box(navy,0,1.446,-.38,2.278,1.997,.769)
  box(ink,0,1.434,.027,2.156,1.863,.187)
  box(berry,0,2.411,-.29,2.438,.197,.984)
  for(let j=0;j<6;j++){
   const x=.653*(j%3-1),y=1.931-.784*Math.floor(j/3)
   const col=j%3?blue:red
   disk(teal,x,y,.173,.599)
   disk(col,x,y,.243,.506)
   if(j%3)gem(ice,x,y,.322,.244,.277,.084)
   else disk(pale,x,y,.32,.191)
  }
  drive(0,.586,.528,()=>{gem(sun,0,0,0,.357,.325,.19);bead(milk,0,.009,.069,.087)},p=>[-.652+1.304*p,0,0])
  drive(.929,1.413,.355,()=>star(0,0,0,sun,.124),p=>[0,0,0,0,0,p*tau,.065+.936*p])
  return
 }

 function crescent(x,y,z,s=1){
  at(x,y,z,()=>{
   // The two horns are made of solid segments. A change of camera
   // angle must not turn a moon-shaped seal back into a disc.
   for(let i=-6;i<=6;i++){
    const a=i*.357,sz=.087+.163*(1-i*i/42)
    bead(gold,-.37*Math.cos(a),.411*Math.sin(a),0,sz)
   }
   star(.179,.039,0,sun,.159)
  },0,0,-.309,s)
 }
 function mailbag(){
  box(wood,0,.594,0,1.634,1.09,.715)
  box(red,0,.63,0,1.656,1.031,.749)
  box(rose,0,.938,.062,1.744,.634,.832)
  for(let i of sides){
   box(nut,.516*i,.689,.383,.143,.983,.216)
   box(gold,.516*i,.647,.483,.211,.201,.084)
  }
  disk(ink,0,.849,.51,.665)
  crescent(0,.831,.58,.541)
 }
 if(id==='loom'){
  box(wood,0,.11,0,2.363,.192,1.869)
  for(let j of sides){
   box(nut,j*1.051,1.26,-.399,.165,2.54,.197)
   bead(gold,j*1.052,2.479,-.394,.243)
  }
  box(sand,0,2.338,-.381,2.043,.179,.218)
  for(let j=-2;j<=2;j++){
   const x=j*.133
   wire(x,2.37,-.231,x,1.037,-.231,.086,[berry,blue,milk,pink,lilac][j+2])
   for(let i=0;i<5;i++)box(i%2?sea:sun,x,1.328+.169*i,-.211+(i+j)%2*.073,.153,.126,.058)
  }
  at(0,.217,.423,mailbag,0,0,.045,.844)
  for(const j of sides)curve(nut,[[.684*j,1.113,.517],[.663*j,1.734,.444],[.421*j,2.131,.436],[0,2.195,.42]],.086,true)
  drive(-.613,1.589,.098,()=>{
   gem(pale,0,0,0,.967,.263,.299)
   cir(pink,0,0,0,.214,.388,.223,0,0,half)
  },p=>[p*1.226,.217*p,0,0,0,(p-.5)*.251])
  return
 }
 if(id==='palace'){
  orb(ice,0,.254,0,2.317,.445,1.826)
  for(let j=-1;j<=1;j++)orb(milk,.647*j,.439,.352,.971,.685,.926)
  at(0,.576,.236,mailbag)
  drive(0,1.443,-.261,()=>{
   note(0,0,0,1.215)
   disk(navy,0,-.027,.197,.811)
   crescent(0,-.043,.274,.714)
   for(let j of sides)star(.979*j,.383,0,sun,.152)
  },p=>[0,.907*p,0,0,0,.152*(p-.63)])
  return
 }
 if(id==='air'){
  for(let j=-2;j<=2;j++){
   orb(ice,.409*j,.298,-.581,.981,.611,.879)
   orb(milk,.404*j,.274,.544,.816,.587,.817)
  }
  drive(-.398,2.177,-.172,()=>{
   orb(maple,0,0,0,1.792,.968,.967)
   for(let j=-5;j<=5;j++){
    const size=1.018*Math.sqrt(1-.0157*j*j)
    cir(Math.abs(j)<2?red:pale,j*.115,0,0,size,.121,size,0,0,half)
   }
   gem(berry,-.813,.259,0,.523,.678,.224)
   for(let i of sides){
    gem(blue,-.714,-.017,i*.377,.581,.144,.65)
    wire(i*.441,-.363,0,i*.291,-.758,0,.047,nut)
   }
   box(wood,0,-.781,0,.756,.343,.529)
   box(gold,0,-.64,0,.813,.125,.606)
   for(let j=-1;j<=1;j++)disk(milk,j*.214,-.832,.262,.103)
   star(0,0,.541,sun,.164)
  },p=>[.77*p,.241*Math.sin(Math.PI*p),0,0,-.065,-.143*(p-.5)])
  drive(-.036,1.139,.117,()=>note(0,0,0,.639),p=>[.427*p,-.488*p,.216*p,0,.078,.301*Math.sin(tau*p)])
  return
 }
 function imp(x,y,z,s,color,scarlet=false){
  at(x,y,z,()=>{
   for(let i of sides){
    cone(gold,i*.502,1.598,0,.372,.689,.401,0,0,-i*.286)
    orb(ink,i*.29,.197,.052,.444,.313,.633)
    orb(color,i*.597,.611,.183,.342,.591,.337,.42,0,i*.242)
    leaf(scarlet?red:berry,.691*i,1.013,-.142,.444,.312,.348,0,0,i*.342)
   }
   orb(color,0,.697,0,1.127,1.071,.922)
   orb(pale,0,.678,.232,.799,.799,.585)
   cir(scarlet?gold:mint,0,.912,0,1.12,.211,1.121)
   orb(color,0,1.303,0,1.582,1.218,1.292)
   orb(ink,0,1.274,.197,1.359,.898,1.087)
   eyes(0,1.343,.692,1.04,false,false)
   for(let j of sides){
    orb(milk,.311*j,1.341,.722,.161,.231,.107)
    bead(rose,.481*j,1.194,.581,.096)
    cone(pale,.134*j,1.083,.664,.122,.167,.124,Math.PI)
   }
   curve(rose,[[-.227,1.173,.682],[0,1.122,.735],[.224,1.172,.682]],.038,true)
   gem(sun,0,1.76,.431,.189,.24,.074)
  },0,x>0?-.272:.27,0,s)
 }
 function firefly(x,y,z,s){
  at(x,y,z,()=>{
   orb(gold,0,0,0,1.156,1.124,.942)
   for(let i of [-1,0,1])cir(i?red:peach,0,i*.377,0,i?.834:1.173,i?.143:.108,i?.72:.962)
   cir(ink,0,.526,0,.639,.171,.557)
   gem(sun,0,0,.54,.344,.519,.095)
   for(let j=-1;j<=1;j++)wire(j*.12,-.441,0,j*.16,-.813,0,.077,red)
  },0,0,0,s)
 }
 if(id==='forge'){
  cir(navy,0,.236,0,1.833,.453,1.58)
  cir(gold,0,.461,0,1.978,.148,1.661)
  imp(.19,.534,-.233,.972,lilac)
  drive(-.342,.97,.619,()=>{
   for(let i=0;i<3;i++){
    const a=tau*i/3,b=a+tau/3
    wire(.978*Math.sin(a),-.895*Math.cos(a),0,.978*Math.sin(b),-.895*Math.cos(b),0,.177,gold)
    bead(brass,.978*Math.sin(a),-.895*Math.cos(a),0,.219)
   }
   for(let j=0;j<=12;j++)box(navy,0,.4-.094*j,0,1.491-.118*j,.125,.147)
   note(0,.002,.147,.584)
  },p=>[0,.201*p,0,0,.399*(p-.5),.052-.137*p])
  return
 }
 if(id==='keep'){
  for(let i=0;i<4;i++){
   box(i%2?berry:navy,0,.107+i*.194,.747-i*.463,2.061,.211+i*.369,.502)
   for(let s of sides)paint(gold,s*.783,.221+i*.379,.742-i*.463,.151,.04,.18)
  }
  imp(-.42,.591,.243,.684,rose,true)
  box(nut,.939,1.28,-.298,.159,2.499,.163)
  box(nut,.484,2.488,-.286,1.261,.137,.164)
  drive(.349,2.471,-.24,()=>{
   wire(0,0,0,0,-.314,0,.063,nut)
   firefly(0,-.728,0,.862)
  },p=>[0,0,0,0,0,-.357+.702*p])
  return
 }
 if(id==='library'){
  feet(wine,.507,2.21,2.01)
  for(let i of sides)imp(.537*i,.503,-.341,.739,i>0?red:lilac,i>0)
  box(nut,0,1.484,-.691,.118,2.163,.139)
  firefly(0,2.396,-.582,.588)
  for(const i of sides){
   at(0,.868,.473,()=>{
    box(teal,i*.546,0,0,1.081,.088,.852)
    box(pale,i*.508,.069,0,.993,.134,.791)
    for(let j=0;j<3;j++)box(wood,i*.513,.144,-.187+.143*j,.703,.023,.04)
   },.377,0,.197*i)
  }
  drive(0,.997,.513,()=>{
   box(milk,.411,.029,0,.857,.027,.717)
   for(let j=0;j<3;j++)box(navy,.439,.048,-.212+.134*j,.563,.018,.046)
   for(let j=0;j<3;j++)box(wood,.414,.01,-.212+.134*j,.557,.018,.046)
  },p=>[0,0,0,.377,0,.242+2.657*p])
 }
}

