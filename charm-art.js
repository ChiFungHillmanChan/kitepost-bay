// Model space is centred on the face of the charm. A retaining ring at
// y=1.57 hangs from the courier's pack. Both renderers use these parts.
function hangingCharm(kit,pattern){
 const {i,base,B,C}=pattern
 const {at,orb,box,cir,wire}=kit
 const brass='#ffbe34',ink='#492539',cream='#fff2be',shine='#fffef4',brown='#814430',ice='#ccf8fe'
 const red='#ed394f',blue='#1d63bc',teal='#189a83',pink='#ff8ca0',mint='#81efa7',lilac='#938af8'
 const half=Math.PI/2
 const bar=(c,x,y,z,u,v,w,r)=>wire(x,y,z,u,v,w,r,c)
 const dot=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
 const disk=(c,x,y,z,w,h=w,t=.125)=>cir(c,x,y,z,w,t,h,half)
 const ring=(x,y,z,w,h,d,c,from=0,to=Math.PI*2)=>{
  let a=x+w*Math.cos(from),b=y+h*Math.sin(from)
  for(let n=1;n<=12;n++){
   const t=from+(to-from)*n/12,u=x+w*Math.cos(t),v=y+h*Math.sin(t)
   bar(c,a,b,z,u,v,z,d);a=u;b=v
  }
 }
 const spark=(x,y,z,r,c=brass)=>{
  box(c,x,y,z,.32*r,r,.16*r,0,0,-.21)
  box(c,x,y,z,r,.32*r,.16*r,0,0,-.21)
  box(cream,x,y,z+.046*r,.49*r,.49*r,.12*r,0,0,.475)
 }
 const eye=(x,y,z,r=.164)=>{
  orb(ink,x,y,z,r,r*1.31,.089)
  dot(shine,x-.022,y+r*.25,z+.044,r*.43)
 }
 ring(0,1.58,0,.236,.218,.096,brass)
 dot(cream,-.171,1.72,0,.09)
 cir(brown,0,1.193,0,.137,.371,.113)
 cir(brass,0,1.312,0,.285,.153,.282)
 switch(i){
 case 0:{ // A lantern bound like a book, with scalloped covers.
  const metal=C?brass:ice
  for(const s of [1,-1]){
   box(brown,s*.647,.206,0,.22,1.92,1.11)
   box(base,s*.635,.206,0,.29,1.893,1)
   for(let n of [-1,0,1])box(cream,s*.761,.205+.471*n,0,.081,.102,1.04)
   at(0,0,0,()=>{
    box(base,0,.19,.472,1.499,1.881,.214)
    box(cream,0,.155,.586,1.332,1.75,.081)
    box(base,0,.156,.611,1.241,1.644,.081)
    if(B){
     box(brown,0,.178,.62,.801,.796,.124,0,0,.785)
     box(brass,0,.178,.642,.738,.73,.147,0,0,.785)
     box(cream,0,.178,.682,.587,.59,.107,0,0,.785)
    }else{
     disk(brown,0,.176,.651,1.061)
     disk(brass,0,.176,.671,.977)
     disk(cream,0,.176,.694,.816)
    }
    spark(0,.134,.782,.494)
    for(let side of [-1,1])for(let k of [-1,1])dot(brass,.473*side,.19+k*.635,.682,.111)
   },0,s>0?0:Math.PI)
  }
  for(const y of [-.744,1.096]){
   box(brown,0,y,0,1.784,.177,1.296)
   box(brass,0,y+.015,0,1.827,.093,1.347)
  }
  bar(brown,0,-.788,0,0,-1.354,0,.104)
  orb(metal,0,-1.219,0,.447,.492,.412)
  cir(metal,0,-1.381,0,.53,.116,.531);dot(brown,0,-1.472,0,.14)
  break
 }
 case 1:{ // Cup, raised feet, handle and choice of topping.
  const cocoa='#70383c'
  ring(.783,-.083,0,.627,.617,.245,base)
  at(.739,.085,.099,()=>{
   if(C){
    box(cocoa,0,.596,0,.268,1.361,.262)
    for(let j=0;j<4;j++)box(brown,0,.181+.281*j,0,.291,.206,.291)
   }else{
    disk(brown,0,.64,0,.809,.809,.176)
    disk('#f5ae52',0,.64,0,.757,.747,.227)
    for(let x of [-1,1])for(let y of [-1,1])dot(brown,x*.138,.64+y*.126,.137,.081)
   }
  },.063,-.311,-.386)
  cir(cream,-.135,-.966,0,1.364,.363,1.324)
  orb(base,-.135,-.312,0,1.918,1.73,1.827)
  cir(base,-.135,.08,0,1.892,.738,1.838)
  cir(shine,-.135,.433,0,2.036,.211,1.974)
  cir(cocoa,-.135,.548,0,1.794,.096,1.715)
  if(B){
   for(let j=0;j<4;j++){
    orb(j%2?shine:cream,-.116+Math.sin(j*3)*.29,.594+.179*j,.087,1.61-j*.365,.486,1.535-.359*j)
   }
  }else for(let [x,z] of [[-.54,.182],[.142,.449],[.19,-.283]])cir(shine,x,.786,z,.579,.598,.571,.35,.3,x)
  for(let n of [-1,1]){
   eye(-.135+n*.369,-.144,.871)
   orb(pink,-.135+n*.507,-.317,.791,.268,.154,.105)
  }
  ring(-.135,-.289,.899,.146,.143,.079,ink,Math.PI,2*Math.PI)
  spark(-.135,-.161,-.908,.635,cream)
  break
 }
 case 2:{
  orb(base,0,0,0,2.317,1.925,1.738)
  orb(cream,0,-.794,.265,1.614,.593,1.19)
  orb(ink,0,-.575,.636,1.525,.608,.632)
  orb(red,0,-.723,.87,.799,.27,.198)
  if(C){
   cir(brown,0,.84,.024,.558,.332,.551)
   orb(brass,0,1.056,.025,.38,.613,.385)
  }else for(let s of [-1,1]){
   orb(base,s*.399,1.033,.14,.312,1.22,.287,0,0,-s*.745)
   orb(brass,s*.455,1.094,.264,.127,.801,.151,0,0,-s*.745)
  }
  for(let s of [-1,1]){
   orb(brass,s*.889,.63,-.214,.667,.756,.682)
   orb(base,s*.89,.669,.013,.506,.573,.448)
   for(let j=0;j<5;j++){
    const a=j*.48
    dot(cream,s*(.32+.784*Math.sin(a)),-.297-.766*Math.cos(a),.287,.434)
   }
   disk(brass,s*.511,.272,.729,1.064)
   disk(cream,s*.511,.272,.783,.909)
   if(B)ring(.511*s,.191,.908,.275,.244,.129,ink,.1,Math.PI-.1)
   else{
    disk(ink,s*.459,.24,.878,.625)
    dot(shine,s*.46-.114,.376,.935,.197)
   }
   orb(cream,.536*s,.755,.656,.926,.208,.245,0,0,s*.252)
   orb(cream,s*.382,-.273,.918,.921,.421,.294)
   box(shine,s*.313,-.491,.923,.214,.23,.172)
  }
  dot(red,0,-.109,1.016,.552)
  spark(0,.798,.939,.393)
  break
 }
 case 3:{
  const color=C?brass:ice
  for(const s of [-1,1])orb(base,-1,.312*s,0,.59,1.133,.433,0,0,.746*s)
  orb(base,.204,.037,0,2.46,1.953,1.828)
  orb(cream,.374,-.51,.022,1.837,1.068,1.576)
  for(let s of [-1,1]){
   const z=s*.803
   dot(ink,.738,.177,z,.263)
   dot(shine,.791,.227,z+s*.112,.099)
   orb(pink,.797,-.12,z,.306,.162,.096)
   orb(blue,-.192,-.184,z,.916,.446,.396,0,0,.37)
   for(let j=0;j<3;j++){
    const x=-.43+.239*j,y=-.26+.09*j
    if(B)dot(cream,x,y,s*.995,.138)
    else bar(ice,x,y+.117,s*.995,x+.111,y-.131,s*.994,.094)
   }
   if(C&&s===1)continue
   const x=C?.137:s*.287
   bar(blue,x*.57,.494,0,x,1.112,0,.083)
   dot(color,x,1.177,0,C?.553:.359)
  }
  for(let s of [-1,1])orb(red,1.386,-.068+s*.089,0,.216,.188,.52)
  break
 }
 case 4:{
  cir(brown,0,.836,0,.16,.694,.16)
  box(ink,0,-.474,0,2.6,.424,1.212)
  box(brass,0,-.368,0,2.724,.121,1.308)
  cir(base,.484,.071,0,1.258,1.396,1.255,0,0,half)
  disk(ice,.582,.065,.655,.285)
  orb(brass,1.169,.045,0,.211,.837,.848)
  orb(cream,1.256,.045,0,.182,.65,.642)
  cir(ink,.782,.747,0,.301,.669,.301)
  cir(base,.782,1.008,0,.548,.292,.544)
  cir(brass,.782,1.109,0,.577,.086,.578)
  box(base,-.619,.348,0,1.239,1.422,1.218)
  for(let s of [-1,1]){
   box(brass,-.613,.49,.602*s,.971,.805,.095)
   box(ice,-.613,.49,.62*s,.829,.691,.112)
   box(brass,-.613,.49,.68*s,.093,.691,.087)
   if(B)for(let n of [-1,0,1]){
    disk(ink,.868*n,-.798,.53*s,.822,.801,.416)
    disk(base,.868*n,-.798,.712*s,.655,.646,.115)
    for(let a=0;a<3;a++)box(brass,.868*n,-.798,.793*s,.636,.07,.071,0,0,a*1.047)
    dot(cream,.868*n,-.798,.819*s,.205)
   }else{
    for(let n of [-1,1])bar(blue,n*.921,-.595,.537*s,n*.921,-.986,.537*s,.199)
    box(ice,.079,-1.049,.537*s,2.695,.198,.175)
    bar(ice,1.344,-1.054,.537*s,1.583,-.742,.537*s,.192)
   }
  }
  if(C){
   orb(ice,-.631,1.067,0,1.397,.742,1.397)
   box(brass,-.623,1.048,0,1.544,.138,1.384)
  }else cir(ink,-.63,.928,0,1.463,1.433,.463,half)
  break
 }
 case 5:{
  const handle=C?brown:ice
  cir(teal,0,-.881,0,2.469,.256,2.025)
  cir(cream,0,-.71,0,2.771,.158,2.255)
  cir(brown,0,-.656,0,2.401,.103,1.877)
  for(let n=0;n<6;n++)cir(base,0,-.48+n*.191,0,1.955-.09*n,.321,1.629-.07*n)
  cir(brown,0,.597,0,1.602,.245,1.333)
  for(let n=0;n<7;n++){
   const r=n/7*Math.PI*2
   orb(brown,.657*Math.cos(r),.426,.553*Math.sin(r),.334,.431+.171*Math.sin(r*3),.313)
  }
  orb(shine,0,.721,0,1.188,.483,.956)
  for(let n of B?[-1,0,1]:[-.62,.62]){
   const x=n*.491,y=.983-.068*Math.abs(n)
   dot(B?blue:red,x,y,0,B?.471:.643)
   dot(B?lilac:pink,x-.083,y+.084,B?.172:.274,.125)
   if(B)spark(x,y,.221,.171,lilac)
   else bar(teal,x,y+.164,0,.069,1.422,0,.063)
  }
  bar(handle,.819,-.711,.128,1.324,.448,.128,.113)
  orb(handle,1.37,.526,.142,.473,.693,.231,0,0,-.338)
  orb(C?'#cc8050':blue,1.38,.536,.239,.302,.494,.085,0,0,-.338)
  for(let s of [-1,1])eye(s*.443,-.152,.731)
  dot(cream,0,-.234,.838,.166)
  break
 }
 case 6:{
  box(brown,0,.092,0,1.732,1.732,.168,0,0,.785)
  box(base,0,.092,.027,1.613,1.613,.217,0,0,.785)
  for(let sign of [-1,1]){
   bar(cream,sign*1.258,.093,-.136,0,.089,-.142,.049)
   for(let s of [-1,1]){
    bar(sign<0?brass:cream,sign,.11,.161,sign*.123,.09+s*.916,.163,.061)
    if(s<0)continue
    const outer=B?shine:ink
    orb(outer,.408*sign,.496,.212,B?.263:.452,B?.728:.464,.285,0,0,-sign*.437)
    if(B)orb(pink,.408*sign,.496,.292,.121,.496,.169,0,0,-sign*.437)
    if(!C){
     bar(brass,0,-.821,0,.221*sign,-1.379,.034,.109)
     bar(red,.221*sign,-1.379,.034,.491*sign,-1.623,.081,.146)
    }
   }
  }
  bar(cream,0,1.3,-.144,0,-1.116,-.144,.076)
  orb(shine,0,.099,.243,1.579,1.22,.531)
  for(let s of [-1,1]){
   if(!B)orb(ink,s*.348,.124,.46,.469,.528,.223,0,0,s*.26)
   eye(s*.348,.136,.562)
   dot(shine,s*.353,.17,.63,.09)
   orb(pink,s*.344,-.101,.499,.229,.134,.11)
  }
  orb(B?pink:ink,0,-.028,.532,.171,.121,.129)
  if(C)for(let n=0;n<3;n++){
   for(let s of [-1,1])orb(n%2?red:brass,s*.132,-1-.231*n,.114,.351,.212,.149,0,0,.523*s)
   dot(cream,0,-1-.231*n,.152,.137)
  }
  break
 }
 case 7:{
  box(ink,0,.047,0,2.469,1.938,1.155)
  box(base,0,.047,0,2.385,1.876,1.269)
  box(base,0,.047,0,2.578,1.743,1.035)
  for(let s of [-1,1]){
   box(cream,0,.611,.597*s,2.114,.465,.213)
   box(ink,0,.611,.665*s,1.921,.327,.153)
   for(let n=-3;n<=3;n++)box(n===2?red:mint,.216*n,.609,.755*s,.106,n%2===0?.227:.121,.05)
  }
  if(B){
   box(ink,0,-.276,.619,1.943,.931,.231)
   box(cream,0,-.277,.721,1.806,.802,.131)
   box(brown,0,-.225,.775,1.506,.521,.091)
  }
  for(let s of [-1,1]){
   if(B){
    disk(ink,.439*s,-.228,.817,.454)
    disk(brass,.439*s,-.228,.865,.275)
   }else{
    disk(shine,.551*s,-.276,.631,.944)
    disk(ink,.551*s,-.276,.694,.814)
    disk(lilac,.551*s,-.276,.769,.566)
    disk(ink,.551*s,-.276,.84,.302)
   }
   box(ink,s*.793,-.993,0,.45,.271,.791)
   cir(s<0?brass:red,s*.707,1.024,0,.448,.231,.458)
   if(C){
    box(ink,s*1.27,.712,0,.129,1.229,.416)
    orb(brass,s*1.307,.126,0,.517,1.264,1.145)
    bar(ink,s*1.27,1.303,0,0,1.303,0,.139)
   }else if(s>0){
    bar(cream,.801,.962,-.166,1.337,1.613,-.052,.097)
    dot(red,1.33,1.601,-.052,.292)
   }
   for(let n=0;n<4;n++)box(ink,s*.586,-.452+.159*n,-.636,.735,.084,.096)
  }
  break
 }
 case 8:{
  disk(brass,0,0,0,2.723,2.723,.52)
  disk(base,0,0,0,2.542,2.542,.599)
  for(let s of [1,-1]){
   for(let n=0;n<15;n++){
    const a=n*Math.PI*2/15
    dot(cream,1.143*Math.cos(a),1.143*Math.sin(a),.321*s,.096)
   }
   at(0,0,0,()=>{
    if(B){
     disk(cream,-.08,-.046,.363,1.708)
     disk(base,.236,.205,.418,1.469)
     eye(-.585,-.142,.441,.179)
     orb(pink,-.529,-.326,.453,.243,.134,.079)
    }else{
     orb(cream,-.094,-.023,.344,1.613,1.593,.349)
     for(let n of [-1,1]){
      eye(n*.324-.105,-.059,.516)
      orb(pink,n*.364-.1,-.212,.512,.21,.135,.045)
     }
     for(let [x,y,d] of [[-.463,.405,.18],[-.286,.453,.112],[.104,-.565,.161]])disk(brass,x,y,.474,d,d,.083)
    }
    if(C){
     spark(.641,.322,.606,.815)
     spark(.179,.772,.584,.404)
     spark(.727,-.318,.585,.336)
    }else spark(.653,.574,.566,.902)
   },0,s>0?0:Math.PI)
  }
  break
 }
 case 9:{
  orb(base,0,.265,0,1.616,1.613,1.441)
  orb(base,0,-.782,0,1.298,1.085,1.146)
  orb(cream,0,-.721,.263,1.142,.916,.805)
  for(let s of [-1,1]){
   orb(brass,s*.56,1.03,0,.311,.961,.299,0,0,-s*.523)
   orb(base,s*.761,.614,0,.615,.389,.235,0,0,s*.419)
   eye(s*.327,.42,.686,.203)
   orb(pink,s*.521,.246,.572,.257,.162,.103)
   if(C){
    for(let n=0;n<3;n++){
     const x=s*(.839+n*.227),y=.071+n*.138
     orb(ink,x,y-.471,-.164,.617,1.262,.266,0,0,-s*.563)
     orb(brass,x,y-.471,-.114,.535,1.198,.244,0,0,-s*.563)
    }
   }else{
    orb(mint,s*.991,-.147,-.276,.899,1.956,.414,0,0,-s*.8)
    bar(teal,s*.594,-.523,-.065,1.49*s,.313,-.065,.064)
   }
   orb(base,s*.497,-.632,.248,.324,.618,.456,0,0,s*.649)
   dot(base,s*.394,-1.254,.193,.48)
   if(!B)orb(red,s*.118,-.81,.662,.263,.51,.119,0,0,-s*.686)
  }
  orb(cream,0,.088,.63,1.067,.606,.652)
  for(let s of [-1,1])dot(ink,s*.162,.202,.946,.096)
  if(B)spark(0,-.821,.66,.612,red)
  break
 }
 }
}
function pixelCharm(pattern,turn=0){
 const c=document.createElement('canvas')
 c.width=c.height=144
 portPixels(c.getContext('2d'),null,null,72,123,{charm:pattern,rad:turn*Math.PI/2})
 return c
}
