// Three-dimensional scenes for the counter wall. The pixel painter
// rasterises the same shapes and the same pivots at the same positions.
function beadCabinet(j){
 const {k,id,draw,local,dot,gem,disc,friend,sides,peach,cream,gold,wood,red,rose,milk,sky,blue,dark,mint,green,turq}=j
 const {box,orb,wire,cir,part}=k
 const cafe=id==='cafe'
 local(()=>{
  box(cafe?red:blue,0,-.954,.236,4.026,.877,.138)
  box(cafe?gold:mint,0,-.54,.321,4.02,.119,.202)
  if(cafe)for(let i=0;i<9;i++){
   const u=(i-4)*.448,c=i%2?milk:red
   box(c,u,1.212,.288,.446,.344,.159)
   orb(c,u,1.064,.297,.442,.253,.183)
  }
  for(let i=0;i<6;i++)gem(i%2?cream:gold,-1.684+.669*i,-.962,.353,.209,.242)
 })
 draw(-1.209,.145,.393,()=>friend(cafe?18:12),t=>[0,.053*Math.sin(t*2.512),0,-.216,0,.071*Math.sin(t*2.512)],1.294)
 if(cafe){
  for(const i of [0,1,2])draw(-.168+.824*i,-.63,.522,()=>{
   cir(blue,0,.061,0,.61,.089,.482)
   cir(cream,0,.177,0,.165,.316,.165)
   orb(sky,0,.336,0,.71,.349,.356)
   for(let h=0;h<2+i%2;h++){
    const c=[rose,mint,gold,wood][i+h]
    orb(c,.048*(h%2?1:-1),.523+.316*h,.011,.658,.488,.477)
    for(let s of sides)dot(h%2?red:cream,s*.132,.534+.311*h,.242,.063)
   }
   const y=1.108+i%2*.31
   dot(red,0,y,.062,.193)
   wire(0,y,.069,.125,y+.149,.079,.043,green)
  },t=>[0,0,0,-.061,.04*Math.cos(t*2.8+i),.057*Math.sin(t*2.8+i)])
 }else{
  local(()=>{
   box(dark,.742,.074,.209,1.371,1.394,.129)
   orb(dark,.742,.48,.271,2.138,.699,.251)
   box(gold,.746,-.521,.319,1.613,.139,.186)
   for(let i=-2;i<=2;i++)gem(cream,.744+.475*i,1.113,.358,.162,.228)
  })
  draw(.742,.668,.504,()=>{
   // Single strand. Both ends meet the shoulders at the clasp.
   let last
   for(let i=-6;i<=6;i++){
    const u=.943*Math.sin(i*.251),v=-Math.cos(i*.251)*.996
    if(last)wire(...last,u,v,0,.056,gold)
    last=[u,v,0]
    if(i===0){
     gem(gold,0,v,.03,.217,.554,.18)
     gem(gold,0,v,.063,.539,.221,.18)
     dot(milk,0,v,.155,.084)
    }else if(i%2===0)gem(i>0?turq:peach,u,v,.013,.203,.314,.235)
    else dot(i%3?milk:rose,u,v,.02,.232)
   }
  },t=>[0,0,0,-.11,.108*Math.sin(t*2.17),.133*Math.sin(t*2.17)])
 }
}


function weightCabinet(j){
 const {id,local,draw,gem,dot,disc,sides,friend,k,ink,dark,wood,gold,red,peach,rose,cream,milk,sky,mint,turq,plum,green,blue}=j
 const {box,orb,wire,part}=k
 const robot=id==='robot',forge=id==='forge'
 const beam=robot?dark:wood
 // The beam passes through level, then comes to rest, before it tips
 // the other way. The trays hang vertically from pins in that beam.
 const tilt=t=>.167*Math.sin(t*2.33)**3
 local(()=>{
  box(beam,0,-.019,.217,.195,2.102,.116)
  box(beam,0,-1.082,.302,1.386,.192,.196)
  box(gold,0,-.966,.323,1.198,.092,.171)
  for(let i=-2;i<=2;i++)disc(milk,.279*i,1.193,.229,.163)
  if(forge)for(let i=0;i<18;i++)gem(i%2?gold:red,-1.902+i*.224,-1.273,.203,.292,.722-i%3*.129)
  else if(robot)for(let s of sides){
   for(let i=0;i<4;i++)box(i===1?gold:mint,1.737*s,1.23-i*.184,.266,.219,.086,.086)
  }else for(let s of sides)for(let q=0;q<4;q++)disc(q%2?cream:red,s*(.822+.318*q),1.239,.229,.313,.359)
 })
 draw(0,.738,.387,()=>{
  box(beam,0,0,0,2.835,.162,.147)
  box(gold,0,0,.078,2.749,.071,.073)
  dot(gold,0,0,.171,.303)
  for(let s of sides)dot(cream,s*1.311,0,.184,.183)
 },t=>[0,0,0,0,0,tilt(t)])
 for(let s of sides)draw(s*1.311,.738,.428,()=>{
  for(let u of sides)wire(0,0,0,u*.485,-1.46,0,.044,cream)
  box(beam,0,-1.53,0,1.135,.144,.221)
  box(gold,0,-1.458,.069,1.168,.056,.177)
  if(robot){
   box(dark,0,-1.031,.021,.572,.811,.207)
   box(cream,0,-.592,.035,.265,.12,.131)
   for(let m=0;m<3;m++)box(s>0?mint:gold,0,-1.266+.231*m,.161,.439,.165,.099)
  }else if(forge){
   gem(gold,0,-.937,.064,.951,1.051,.234)
   gem(s>0?plum:red,0,-.941,.114,.725,.857,.245)
   gem(cream,0,-.93,.171,.307,.431,.243)
  }else{
   const c=s>0?sky:rose
   for(let u of sides)gem(c,u*.325,-1.108,.082,.32,.47,.194)
   dot(ink,0,-1.092,.062,.699)
   dot(c,0,-1.088,.111,.601)
   dot(milk,-.078,-.978,.337,.164)
  }
 },t=>[s*1.311*(Math.cos(tilt(t))-1),s*1.311*Math.sin(tilt(t))])
 draw(0,-.29,.41,()=>{
  if(robot){
   box(blue,0,0,0,1.167,.946,.314)
   box(ink,0,0,.159,1.012,.798,.14)
   wire(.23,.433,0,.322,.659,0,.064,sky)
   dot(rose,.322,.685,.016,.219)
   for(let s of sides){
    dot(gold,s*.594,0,0,.252)
    dot(sky,s*.243,.061,.278,.197)
    box(mint,s*.085,-.152,.248,.206,.065,.062,0,0,.313*s)
   }
  }else if(!forge)friend(17)
  else{
   for(let s of sides){
    part('t',gold,.316*s,.465,.08,.155,.51,.215,0,0,-.248*s)
    gem(red,.523*s,-.265,.12,.367,.65)
   }
   orb(turq,0,0,.073,1.142,.997,.553)
   disc(mint,0,-.197,.353,.699,.382)
   for(let s of sides){
    orb(ink,s*.255,.067,.316,.191,.071,.072,0,0,.18*s)
    dot(milk,s*.36,-.063,.329,.091)
    dot(ink,s*.093,-.172,.433,.069)
   }
   gem(gold,0,.244,.322,.144,.177)
  }
 },t=>[0,.046*Math.cos(t*2.33),0,-.181,0,.085*Math.sin(t*2.33)])
}


function echoCabinet(j){
 const {k,id,draw,local,friend,skyMark,sides,dot,disc,gem,ink,red,rose,peach,cream,milk,gold,wood,sky,mint,green,turq,blue,dark}=j
 const {box,orb,cir,at,wire,part}=k
 const stage=id==='stage',bell=id==='bell'
 local(()=>{
  if(stage){
   for(let i=-4;i<=4;i++)orb(i%2?peach:red,i*.427,1.22,.23,.573,.445,.241)
   for(let s of sides){
    box(red,s*1.818,.078,.222,.311,2.341,.157)
    box(gold,s*1.812,-.278,.302,.388,.169,.185)
    for(let i=0;i<3;i++)box(wood,s*(1.093+i*.154),-.854,.319,.111,.729,.181)
    cir(red,s*1.241,-.604,.353,.69,.639,.432)
    for(let i of sides)cir(gold,s*1.241,-.612+i*.266,.361,.728,.097,.446)
    cir(milk,s*1.241,-.262,.354,.693,.071,.453)
   }
   box(gold,0,-1.216,.323,4.036,.217,.211)
   box(wood,0,-1.002,.368,2.667,.197,.266)
  }else{
   for(let s of sides){
    if(bell)for(let m=0;m<5;m++)orb(m%2?milk:sky,s*(m*.426+.191),-1.298,.281,.756,.342+.193*(m%2),.198)
    else for(let i=0;i<4;i++){
     box(green,s*1.854,-.996+i*.644,.231,.158,.638,.154)
     box(turq,s*1.854,-1.266+i*.644,.239,.183,.074,.164)
     gem(i%2?green:turq,s*1.738,-1+i*.648,.217,.581,.267)
    }
   }
   box(bell?milk:turq,0,1.067,.234,3.859,.172,.193)
  }
 })
 if(stage){
  const jump=t=>.5-.5*Math.cos(t*4.183)
  draw(0,.112,.462,()=>{
   orb(red,0,0,0,1.512,1.243,.433)
   for(let s of sides){
    orb(gold,s*.626,.366,.039,.464,.541,.312,0,0,-.49*s)
    orb(rose,s*.65,.402,.161,.262,.334,.139)
    disc(milk,s*.361,.07,.195,.684,.675,.254)
    dot(red,s*.361,.083,.273,.532)
    disc(ink,s*.36,.087,.535,.392,.398,.109)
    dot(milk,s*.316,.174,.589,.12)
    for(let i=0;i<4;i++){
     dot(gold,s*(.198+i*.146),.425-.035*(i-1)**2,.311,.192)
     dot(milk,s*(.593-i*.075),-.255-i*.095,.293,.213)
    }
    orb(cream,s*.184,-.326,.37,.495,.188,.153,0,0,.148*s)
   }
   part('t',gold,0,.641,.114,.257,.405,.243)
   dot(gold,0,.381,.363,.367)
   dot(sky,0,.389,.472,.243)
   orb(red,0,-.196,.508,.414,.233,.194)
  },t=>[0,.183*jump(t),0,-.236*jump(t),.158*Math.sin(t*2.1),.144*Math.sin(t*4.183)])
  draw(0,-.451,.551,()=>{
   box(red,0,0,0,.933,.294,.171)
   for(let i=-2;i<=2;i++){
    box(milk,i*.141,.054,.114,.119,.103,.087)
    gem(cream,i*.155,-.241+.039*Math.abs(i),.011,.193,.445)
   }
  },t=>[0,-.069*jump(t),0,-.344*jump(t),.138*Math.sin(t*2.1),.147*Math.sin(t*4.183)])
  for(let s of sides)draw(s*1.239,.12,.518,()=>{
   wire(.274*s,0,0,-.1*s,.159,.036,.066,wood)
   dot(cream,-.1*s,.159,.116,.198)
  },t=>[0,-.411*jump(t+1.532*s),0,0,0,.462*s*jump(t)])
 }else{
  if(bell)draw(-1.132,-.216,.449,()=>friend(6),t=>[0,.13*Math.sin(t*2.983),0,-.23,0,.159*Math.sin(t*3.17)],1.373)
  else draw(-1.067,-.037,.444,()=>{
   wire(0,0,0,.152,-.941,.036,.039,wood)
   gem(red,.131,-.712,.089,.468,.206)
   for(let s of sides){
    orb(dark,s*.352,.116,.01,.419,1.041,.109,0,0,-.938*s)
    gem(sky,s*.462,.169,.067,.317,.404,.146)
    gem(dark,s*.136,-.342,.03,.194,.55,.158)
   }
   orb(cream,0,-.038,.113,.441,.674,.28)
   dot(ink,0,.231,.192,.543)
   for(let s of sides)dot(milk,s*.096,.294,.424,.086)
   gem(gold,0,.201,.446,.179,.135)
   dot(red,0,-.047,.278,.169)
  },t=>[0,.184*Math.cos(t*3.158),0,-.121,.119*Math.sin(t*3.276),.197*Math.cos(t*2.891)])
  for(let i=0;i<4;i++)draw(-.169+.524*i,1.077,.381,()=>{
   const h=1.709-.197*i
   wire(0,0,0,0,-h+.142,0,.045,bell?cream:wood)
   if(bell){
    part('t',i%2?sky:gold,0,.241-h,0,.454,.763,.473)
    cir(milk,0,-h,0,.493,.112,.412)
    dot(i%2?gold:red,0,-.155-h,.031,.183)
   }else{
    cir(i%2?green:turq,0,-h/2-.208,0,.315,h-.39,.296)
    for(let v of [-h,-h+.427,-.443])cir(gold,0,v,0,.367,.092,.342)
   }
  },t=>[0,0,0,0,0,.127*Math.sin(3.359*t-.985*i)])
 }
}


function editionCabinet(j){
 const {k,id,draw,local,friend,sides,gem,dot,disc,skyMark,ink,red,peach,cream,gold,milk,rose,wood,blue,sky,plum,mint,green,turq,dark}=j
 const {box,wire,orb,part,cir,at}=k
 if(id==='press'){
  // Left hand roller, paper in two colours, brass crank.
  local(()=>{
   box(wood,-.766,.946,.198,2.486,.236,.164)
   box(wood,-.751,-.926,.196,2.515,.227,.169)
   for(let s of sides){
    box(red,-.763+s*1.044,0,.217,.302,2.013,.221)
    dot(cream,-.763+s*1.061,.952,.276,.151)
   }
   for(let a of sides)cir(turq,-.785,.823*a,.424,.277,2.051,.316,0,0,Math.PI/2)
   orb(red,1.221,.571,.231,1.155,1.334,.238)
   for(let a of sides)box(cream,1.222,.576+.497*a,.359,.839,.095,.096)
   gem(gold,1.224,.56,.368,.617,.649)
  })
  draw(-.783,.013,.313,()=>{
   box(milk,0,0,0,1.703,1.902,.064)
   box(red,0,.592,.067,1.411,.192,.046)
   disc(peach,-.413,.044,.139,.497,.452)
   gem(cream,-.372,.127,.197,.226,.279)
   for(let i=0;i<6;i++)box(ink,i<3?.343:0,.304-.16*i,.078,i<3?.664:1.312,.072,.06)
  },t=>[0,.167*Math.sin(3.12*t)])
  draw(1.161,-.612,.373,()=>{
   for(let i=0;i<8;i++)at(0,0,0,()=>box(wood,0,.435,0,.192,.236,.119),0,0,i*.7854)
   disc(red,0,0,.061,.924,.923,.189)
   dot(gold,0,0,.159,.351)
   dot(milk,0,.296,.154,.174)
  },t=>[0,0,0,0,0,2.366*t])
 }else if(id==='signal'){
  local(()=>{
   for(let i=0;i<17;i++)dot(milk,1.914*Math.cos(i*1.62),1.299*Math.sin(i*2.731),.257,.072)
   box(blue,0,-1.204,.219,3.894,.419,.096)
   for(let a of sides){
    const x=1.407*a
    for(let s of sides)wire(x+s*.423,-1.232,.267,x,.386,.289,.093,cream)
    for(let i=0;i<4;i++)box(i%2?peach:red,x,-1.079+i*.357,.299,.847-.193*i,.114,.097)
    dot(sky,x,.409,.372,.338)
   }
  })
  draw(.247,.689,.372,()=>skyMark(0),t=>[0,.063*Math.sin(t*1.896),0,0,0,.114*Math.sin(t*2.07)])
  draw(-.629,.862,.366,()=>skyMark(3),t=>[0,.065*Math.cos(t*3.617),0,0,0,.246*t],.661)
  for(let s of sides)draw(0,0,.436,()=>{
   box(cream,0,0,0,.729,.473,.104)
   for(let a of sides)wire(.327*a,.187,.104,0,0,.109,.059,wood)
   dot(s>0?red:mint,0,-.019,.129,.149)
  },t=>{
   const f=2.09*t+(s===1?0:Math.PI)
   return [1.415*Math.cos(f),-.36+.592*Math.sin(f),.055*Math.cos(f),-.081,0,-.311*Math.sin(f)]
  })
 }else{
  // The lion sails across the sea. Keep volumes in the side shelves.
  local(()=>{
   box(sky,0,.163,.202,2.539,2.304,.083)
   disc(gold,.711,.779,.262,.561)
   for(let a of sides){
    const u=a*1.573
    box(wood,u,0,.228,.687,2.778,.143)
    for(let q=0;q<4;q++){
     const h=-1.303+.668*q
     box(cream,u,h,.293,.701,.105,.171)
     for(let i=-1;i<=1;i++){
      const c=[plum,peach,green,gold,sky,rose][q+i+1]
      box(c,u+.197*i,h+.311,.329,.176,.501,.142,0,0,.061*i)
      box(milk,u+.197*i,h+.433,.402,.145,.076,.041)
     }
    }
   }
   box(turq,0,-.852,.289,2.47,1.062,.124)
   for(let i=-2;i<=2;i++)orb(i%2?cream:blue,.471*i,-.904,.377,.657,.262,.203)
  })
  draw(0,0,.427,()=>{
   for(let a of sides)orb(wood,a*.363,-.497,.117,.888,.463,.182,0,0,.21*a)
   box(red,0,-.344,.136,1.713,.131,.161)
   wire(.569,-.414,.07,.569,.991,.124,.047,wood)
   gem(milk,.594,.489,.069,.517,.911,.093)
   box(red,.721,.945,.144,.401,.211,.062)
   for(let i=0;i<9;i++)dot(peach,-.261+.333*Math.cos(i*.698),.139+.339*Math.sin(i*.698),.181,.335)
   disc(gold,-.257,.151,.351,.745,.666,.19)
   for(let s of sides)dot(ink,-.251+s*.135,.212,.46,.109)
   disc(cream,-.256,.05,.449,.419,.232,.09)
   dot(ink,-.256,.094,.503,.091)
  },t=>[.177*Math.sin(t*1.677),.067*Math.cos(t*3.354),0,-.099,0,.095*Math.sin(t*3.354)])
 }
}

