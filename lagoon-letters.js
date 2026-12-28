// The reef, mountain line and dessert shop share a few workshop materials.
// Everything here is built at the same scale as the working room models.
function lagoonLetters(c,id){
 const {at,box,cir,orb,part,leaf,wire,half,tau,sides,disk,bead,gem,cone,paint,curve,tuft,star,eyes,note,feet,drive,ending}=c
 const {brass,gold,sun,pale,milk,rose,red,wine,maple,peach,wood,nut,sand,mint,teal,pine,lime,green,ink,navy,blue,sky,ice,sea,lilac,berry,pink}=c
 function turtle(x,y,z,s,angle=0,paper=false,col=green,trim=lime){
  at(x,y,z,()=>{
   if(paper){
    for(const j of sides)for(const i of sides)gem(col,.703*i,-.083,.451*j,.853,.262,.516,.181*j,-.632*j*i,-.159*i)
    part('t',trim,0,.121,-.077,1.494,.448,1.388)
    gem(col,0,.292,-.06,1.367,.439,1.354)
    box(pale,0,.182,.649,.153,.076,.661,0,.006,0)
    leaf(trim,0,.078,.846,.822,.683,.74)
    eyes(0,.092,1.171,.577,false,false)
    return
   }
   for(const j of sides)for(const i of sides)orb(mint,.706*i,-.124,.37*j,.943,.214,.432,.09*j,-j*i*.492,.146*i)
   orb(pale,0,-.083,0,1.392,.557,1.483)
   orb(teal,0,.114,-.052,1.551,.799,1.527)
   cir(lime,0,0,-.07,1.589,.112,1.519)
   for(let j=0;j<5;j++){
    const a=tau*j/5
    leaf(j%2?lime:green,Math.sin(a)*.437,.361,Math.cos(a)*.425-.052,.529,.252,.596,.523*Math.cos(a),a,-.485*Math.sin(a))
   }
   leaf(lime,0,.516,-.048,.634,.226,.64)
   orb(mint,0,.248,.792,1.159,.963,.897)
   orb(pale,0,.142,.924,.964,.609,.793)
   eyes(0,.321,1.234,.836)
   curve(pine,[[-.092,.176,1.31],[0,.105,1.321],[.094,.176,1.31]],.029,true)
   for(let x of [-.116,0,.116])bead(green,x,.711,.842,.071)
  },-.172,angle,0,s)
 }
 function reef(){
  cir(navy,0,.162,0,2.259,.276,1.916)
  cir(sea,0,.32,0,2.392,.108,2.038)
  cir(sky,0,.396,0,2.282,.044,1.976)
  for(const s of sides){
   at(.727*s,.426,-.445,()=>{
    const tint=s>0?maple:pink
    curve(tint,[[0,0,0],[.089*s,.553,0],[.043*s,1.028,0],[.114*s,1.349,.083]],.14,true)
    for(let i of sides)curve(tint,[[.037,.486,0],[i*.272,.658,.019],[.306*i,.941,.039]],.125,true)
   })
   for(let j=-1;j<=1;j++)leaf(j?teal:green,.975*s,.715,.231+j*.246,.294,.715+.188*j,.213,.377*j,.214,-s*.243)
  }
  for(let j=0;j<6;j++){
   const a=tau*(j+1)/14
   orb(j%2?pale:peach,Math.cos(a)*.973,.498,Math.sin(a)*.692,.389,.224,.288)
  }
 }
 if(id==='aquarium'){
  reef()
  box(navy,0,1.441,-.718,2.108,2.289,.188)
  box(blue,0,1.435,-.622,2.01,2.062,.114)
  for(let j=-1;j<=1;j++)box(sky,0,2.215+j*.134,-.557,1.951,.071,.038,0,0,.038*j)
  for(let i of sides)curve(pale,[[1.092*i,.314,.037],[1.092*i,2.384,.037],[.971*i,2.517,-.644]],.094,true)
  for(let j=0;j<4;j++)bead(ice,.422+.097*Math.sin(j),1.423+j*.244,.528,.083+.036*j)
  drive(0,1.259,-.14,()=>turtle(0,0,0,.707,.117),
   (p,t)=>[.132-.269*p,.49*p,.153*p,.069*Math.sin(t*2),-.285+.427*p,.126*Math.sin(t*2.71)])
  return
 }
 if(id==='dive'){
  reef()
  turtle(.13,.794,.147,.629,.282)
  drive(-.428,1.339,-.065,()=>{
   // A small drawn-up coil stays inside the scoop, clear of the flippers.
   for(let j=0;j<=14;j++){
    const a=tau*j/14,b=a+tau/14
    curve(pale,[[.592*Math.cos(a),.114*Math.sin(a),.382*Math.sin(a)],[.592*Math.cos(b),.114*Math.sin(b),.382*Math.sin(b)]],.071,true)
    if(j<14&&j%2===0)curve(sky,[[.592*Math.cos(a),.114*Math.sin(a),.382*Math.sin(a)],[.218*Math.cos(a),-.353,.211*Math.sin(a)],[0,-.486,0]],.032)
    if(j<14)curve(ink,[[.28*Math.cos(a),-.156+.18*Math.sin(a),.148],[.28*Math.cos(b),-.156+.18*Math.sin(b),.148]],.055)
   }
   wire(.582,.01,0,1.521,.439,.184,.084,navy)
   wire(1.287,.346,.139,1.568,.471,.195,.124,gold)
  },p=>[.12*p,1.011*p,0,-.079*p,0,.084*p])
  return
 }
 if(id==='shell'){
  feet(sea,.584)
  for(let i of sides){
   box(teal,i*1.101,1.596,-.525,.132,2.117,.132)
   bead(gold,i*1.103,2.697,-.525,.214)
  }
  box(teal,0,2.569,-.551,2.38,.155,.224)
  for(let i=-2;i<=2;i++){
   const u=.443*i
   box(i%2?rose:pale,u,2.506,-.414,.446,.18,.833,.252)
   disk(i%2?red:pale,u,2.374,.027,.455,.384,.137)
  }
  for(const i of sides)turtle(.493*i,.895,.088,.437,-.252*i,true,i>0?blue:pink,i>0?sky:rose)
  drive(0,2.376,-.049,()=>{
   wire(0,0,0,0,-.524,0,.037,gold)
   turtle(0,-.672,0,.65,.054,true,teal,lime)
  },(p,t)=>[0,0,0,-.173,1.863*(p-.5),.143*Math.sin(t*2)])
  return
 }
 function suitcase(x,y,z,s=1,buckled=true){
  at(x,y,z,()=>{
   box(nut,0,.655,0,2.184,1.281,1.211)
   box(peach,0,.678,.012,2.097,1.169,1.279)
   box(sand,0,.756,.023,2.073,.877,1.311)
   for(let i of sides){
    box(nut,.739*i,.633,0,.198,1.323,1.344)
    box(gold,.739*i,.743,.719,.285,.309,.113)
    box(nut,.739*i,.735,.794,.161,.186,.062)
    for(let s of sides){
     box(brass,1.002*i,.683+s*.512,.022,.23,.243,1.336)
     disk(sun,1.003*i,.682+s*.513,.715,.086)
    }
   }
   curve(wood,[[-.339,1.28,0],[-.338,1.53,0],[.333,1.53,0],[.334,1.273,0]],.164,true)
   if(buckled){disk(pale,0,.711,.698,.807);star(0,.728,.755,nut,.291)}
  },0,0,0,s)
 }
 if(id==='lost'){
  feet(wood,.43)
  suitcase(0,.436,-.134,.977)
  drive(-.114,1.947,.028,()=>{
   wire(0,0,0,.16,.17,.256,.052,ink)
   wire(.16,.17,.256,.613,.307,.271,.052,ink)
   at(.642,.433,.325,()=>{
    box(red,0,0,0,.993,1.257,.109)
    box(pale,0,0,.057,.877,1.143,.104)
    star(0,-.057,.164,nut,.341)
    disk(gold,0,.469,.118,.162)
   },0,0,-.147)
  },p=>[0,.263*p,0,0,0,.32*Math.sin(tau*p)])
  return
 }
 if(id==='train'){
  // Three stops. Silhouette, colour and order match the printed timetable.
  box(nut,0,.127,0,2.465,.237,1.973)
  for(let j=-3;j<=3;j++)box(wood,j*.351,.271,.329,.217,.104,1.096)
  for(let i of sides)box(navy,0,.343,.316+.393*i,2.403,.104,.093)
  box(teal,0,.792,-.717,2.422,1.347,.45)
  box(lime,0,1.467,-.692,2.467,.148,.58)
  box(ice,0,2.011,-.894,2.433,1.328,.131)
  cone(green,-.838,1.884,-.568,.744,.921,.522)
  cone(pine,-.831,2.329,-.573,.619,.834,.616)
  orb(sea,-.033,1.67,-.522,.906,.48,.48)
  for(let i=0;i<3;i++)box(ice,-.136+i*.097,1.611+.088*i,-.295,.273,.043,.072)
  for(let i of sides)box(red,.762+.185*i,1.914,-.535,.118,1.014,.494,0,0,.431*i)
  wire(.728,2.306,-.527,.728,2.721,-.527,.058,nut)
  box(gold,.513,2.627,-.514,.404,.17,.084)
  drive(-.603,.553,.305,()=>{
   for(const i of sides)for(const j of sides){
    disk(ink,.402*j,.011,.399*i,.407,.407,.124)
    disk(gold,.402*j,.011,.445*i,.22,.22,.086)
   }
   box(navy,0,.196,0,1.242,.205,.849)
   box(red,-.176,.606,0,.868,.776,.822)
   box(teal,-.189,1.036,0,.949,.167,.891)
   box(sky,-.144,.728,.423,.436,.329,.06)
   box(gold,.401,.459,0,.437,.372,.693)
   cir(ink,.39,.789,0,.214,.399,.212)
   cir(red,.388,.965,0,.317,.119,.315)
  },p=>[1.176*p,0,0])
  return
 }
 if(id==='camp'){
  box(navy,0,1.584,-.821,2.353,2.436,.142)
  box(ink,0,1.616,-.733,2.151,2.19,.091)
  for(let j=0;j<11;j++){
   const a=.077+j*3.114
   star(.84*Math.sin(a),1.583+.993*Math.cos(j*2.29),-.646,j%3?milk:sun,.05+.031*(j%3))
  }
  disk(gold,.447,2.28,-.624,.579)
  disk(ink,.547,2.358,-.57,.518)
  for(let j=0;j<3;j++){
   const a=tau*j/3
   wire(-.084,1.287,.223,.819*Math.sin(a),.043,.243+.716*Math.cos(a),.13,wood)
  }
  bead(brass,-.074,1.306,.256,.371)
  drive(-.046,1.433,.269,()=>{
   for(let [x,d,len,col] of [[-.786,.242,.393,nut],[-.517,.37,.372,gold],[-.059,.459,.693,blue],[.489,.624,.627,navy],[.804,.677,.205,gold],[.932,.514,.113,ice]]){
    cir(col,x,0,0,d,len,d,0,0,-half)
   }
  },p=>[0,0,0,0,-.286-.194*p,.092+.757*p])
  return
 }

 function cookie(x,y,z,s,tilt=0){
  at(x,y,z,()=>{
   cir(wood,0,0,0,1.564,.224,1.564)
   cir(peach,0,.059,0,1.538,.186,1.538)
   for(let j=0;j<10;j++){
    const radius=j%3?.577:.307,a=j*2.4
    orb(j%3?nut:milk,radius*Math.sin(a),.151,radius*Math.cos(a),.171,.089,.19)
   }
  },tilt,0,0,s)
 }
 function sundae(x,y,z,s){
  at(x,y,z,()=>{
   cir(blue,0,.084,0,1.064,.165,.996)
   cir(ice,0,.377,0,.319,.469,.341)
   part('t',sea,0,.919,0,1.729,.704,1.716,Math.PI)
   cir(ice,0,1.256,0,1.814,.188,1.814)
   for(let i=-2;i<=2;i++)bead(pale,.31*i,.948,.726-.056*i*i,.116)
   for(const j of sides)orb(j===1?rose:mint,.391*j,1.451,0,.997,.984,.992)
   orb(milk,0,1.891,.047,1.203,.928,1.061)
   for(let j=0;j<3;j++){
    orb(pink,.218*j-.208,1.498,.622,.126,.061,.166)
    bead(nut,.204*j-.214,1.995,.525,.116)
   }
   cookie(-.539,1.984,-.299,.565,1.081)
   wire(.583,1.531,0,.976,2.47,-.201,.162,maple)
   for(let i=1;i<5;i++){
    const x=.587+.071*i
    wire(x,1.531+.175*i,-.037*i,x+.023,1.597+.175*i,-.037*i,.172,pale)
   }
  },0,0,0,s)
 }
 if(id==='oven'){
  feet(wood,.708)
  cir(milk,0,.784,0,2.095,.131,1.87)
  cookie(0,.961,0,1)
  drive(0,1.08,0,()=>{
   // A hollow round cutter made of short curved metal sections.
   for(let j=0;j<24;j++){
    const a=tau*j/24
    box(ice,.86*Math.sin(a),.288,.86*Math.cos(a),.239,.588,.094,0,a)
    box(red,.862*Math.sin(a),.574,.862*Math.cos(a),.241,.09,.103,0,a)
   }
   curve(red,[[-.836,.559,0],[-.367,.843,0],[.367,.843,0],[.836,.559,0]],.142,true)
  },p=>[0,.985*p,0])
  return
 }
 if(id==='cafe'){
  box(navy,0,.341,0,2.264,.668,1.901)
  box(sky,0,.396,.15,2.295,.388,1.654)
  box(ice,0,.673,0,2.229,.119,1.872)
  box(blue,0,1.498,-.815,2.241,2.297,.312)
  box(sky,0,1.513,-.651,2.054,2.123,.128)
  for(const i of sides){
   box(ice,1.048*i,1.611,0,.185,1.981,1.851)
   for(let j=0;j<3;j++)box(milk,.641*i,2.191,-.571,.055,.415,.064,0,0,Math.PI*j/3)
  }
  sundae(0,.735,.257,.656)
  drive(0,2.598,-.693,()=>{
   box(ice,0,.008,.809,2.308,.21,1.69)
   box(blue,0,.064,1.66,2.339,.271,.137)
   box(gold,0,.128,1.781,.814,.138,.204)
  },p=>[0,0,0,-.51*(1-p)])
  return
 }
 if(id==='candy'){
  cir(red,0,.122,0,2.236,.211,1.911)
  cir(pale,0,.19,0,2.29,.178,2.01)
  sundae(0,.274,0,.882)
  drive(.104,2.331,.09,()=>{
   for(const i of sides)orb(red,i*.102,0,0,.448,.479,.475)
   bead(rose,-.104,.07,.217,.111)
   curve(nut,[[0,.111,0],[.033,.322,-.038],[.281,.552,-.096]],.06,true)
   leaf(lime,.252,.406,-.042,.521,.163,.204,0,0,-.266)
  },p=>[.266*(1-p),.323*(1-p),0,0,0,.584*(1-p)])
 }
}

