// A finished job changes the display over that same counter. Stamps
// already belong to a profile. No second save field or reward on redraw.
const tableRewards=(()=>{
 const ink='#352438',dark='#47325a',red='#e44841',peach='#fe7751',cream='#fff3ce',milk='#fffdf0',green='#65c65c',gold='#ffbe24',plum='#9463d1',blue='#36519c',sky='#8debfa',rose='#ffa3c2',mint='#74e2b6',wood='#893c37',turq='#257d85'
 const sides=[-1,1]
 const palettes={
  shell:[blue,'#31b7c9'],cafe:[wood,'#ffccdf'],
  candy:[wood,'#ffd7ad'],robot:[dark,'#6383c3'],forge:[wood,'#fa8d43'],
  bell:[blue,'#69b8ea'],stage:[wood,'#982654'],dojo:[turq,'#bdecad'],
  press:[wood,'#f4a836'],signal:[dark,'#23345c'],library:[dark,'#6b50a2'],
  tea:[wood,'#ffbf50'],oven:[wood,'#ffe689'],nursery:[turq,'#86db9d'],
  gallery:[wood,'#ffdcc2'],loom:[dark,'#6d5391'],camp:[wood,'#e9a260'],
  air:[dark,plum],sled:[blue,'#96d6ff'],dive:[blue,'#2088a1'],
  workshop:[wood,'#219db7'],train:[wood,'#f8ba6d'],water:['#3f7456','#acd757'],
  hospital:['#157777','#98f1d4'],hotel:[blue,'#ffbe60'],lost:[wood,'#feebbf'],
  aquarium:['#273f72','#207faf'],palace:[dark,'#493a8a']
 }
 const visible=r=>!!r&&Object.hasOwn(palettes,r.id)&&!!worldClear(r)
 function scene(k,r,x){
  const {at,box,orb,part,wire}=k
  const {id}=r
  const [trim,bg]=palettes[id]
  const z=10.121,y=3.774
  // Callers build these scenes in absolute room coordinates, with a
  // single pivot per moving group in either painter.
  const gem=(c,u,h,v,a,b,d=.123)=>part('o',c,u,h,v,a,b,d)
  const dot=(c,u,h,v,s)=>orb(c,u,h,v,s,s,.83*s)
  const draw=(u,h,v,paint,act,scale=1)=>{
   const X=x+u,Y=y+h,Z=z+v
   if(k.pivotAt&&S.detail&&!S.calm){
    k.pivotAt(X,Y,Z,paint,(g,t,still)=>{
     const [a=0,b=0,d=0,rx=0,ry=0,rz=0,s=1]=act(still?0:t,still)
     g.position.x=X+a;g.position.y=Y+b;g.position.z=Z+d
     g.rotation.x=rx;g.rotation.y=ry;g.rotation.z=rz;g.scale.setScalar(scale*s)
    })
   }else{
    const [a=0,b=0,d=0,rx=0,ry=0,rz=0,s=1]=act(0,true)
    at(X+a,Y+b,Z+d,paint,rx,ry,rz,s*scale)
   }
  }
  const disc=(c,u,h,v,w,b=w,d=.106)=>orb(c,u,h,v,w,b,d)
  function friend(i,coat){
   const [fur,accent,band]=portVisitors[i].colors
   const horns=i===5||i===11,fox=i===1||i===10,cat=i===13,seal=i===8,chick=[4,6,7].includes(i)
   const ears=!chick&&!seal&&i!==2&&i!==12
   for(let s of sides)if(ears){
    const a=fox||cat?.44:i?.37:.19,b=fox||cat?.694:i?.387:.738
    if(fox||cat)gem(fur,.303*s,.237,.021,a,b,.256)
    else orb(i===3?accent:fur,.34*s,.312,.035,a,b,.241,0,0,-s*(i===14?1.19:.21))
    if(i!==3)orb(i===11?wood:rose,.34*s,.348,.127,a*.55,b*.601,.105,0,0,-s*.267)
    if(horns){
     wire(.182*s,.29,.051,.193*s,.608,.055,.068,accent)
     wire(.199*s,.469,.052,.291*s,.577,.055,.074,accent)
    }
   }
   orb(fur,0,0,0,.97,.811,.561)
   if(i===18){
    for(let s of sides)part('t',gold,s*.188,.437,.04,.157,.264,.182)
    orb(accent,-.231,.238,.191,.34,.238,.205,0,0,.371)
    for(let j=0;j<5;j++)dot(milk,.276+.102*Math.cos(j*1.257),.311+.086*Math.sin(j*1.257),.221,.114)
    dot(gold,.276,.313,.267,.119)
   }
   if(i===6||i===7)disc(milk,0,-.071,.206,.766,.564,.198)
   else if(!chick)disc(cream,0,-.142,.235,fox?.744:.471,.331,.162)
   for(let s of sides){
    if(i===2)orb(fur,.215*s,.258,.054,.365,.355,.286)
    if(i===3||i===7)orb(accent,.203*s,.058,.251,.266,.288,.147,0,0,s*.368)
    const h=i===2?.223:.073,u=s*.192
    disc(ink,u,h,.337,.121,.149)
    dot(milk,u-.014,h+.033,.392,.047)
    disc(rose,s*.309,-.072,.246,.162,.091)
    orb(fur,s*.34,-.313,.355,.211,.203,.183)
   }
   if(chick)gem(gold,0,-.067,.391,.233,.187,.204)
   else if(i===17||i===18){
    disc(i===17?'#f57074':'#ff9c95',0,-.132,.355,i===17?.308:.471,i===17?.169:.26)
    for(let s of sides)dot(ink,s*.07,-.119,.418,.057)
   }
   else if(i===2)orb(dark,0,-.073,.317,.25,.063,.05)
   else disc(i===11?red:ink,0,-.064,.347,.137,.094)
   box(coat||band,0,-.389,.253,.975,.161,.141)
   box(milk,.079,-.408,.326,.078,.141,.083)
  }
  function skyMark(i){
   const c=[gold,'#ff8434',plum,'#ffed53',milk,rose][i]
   if(i===0){
    disc(gold,0,0,0,.831)
    disc(bg,.126,.101,.035,.717)
   }else if(i===1){
    for(let j=0;j<8;j++){
     const a=j*Math.PI/4
     gem(gold,.414*Math.cos(a),.414*Math.sin(a),0,.13,.184)
    }
    orb('#ffbb27',0,0,0,.624,.623,.22)
   }else if(i===2){
    orb('#ef9bdd',0,0,0,.709,.703,.31)
    orb(sky,0,-.065,.119,1.137,.124,.122,0,0,.31)
   }else if(i===3){
    gem(gold,0,0,0,.553,1.003)
    gem(cream,0,0,.021,.938,.479)
   }else if(i===4){
    for(let j=-1;j<=1;j++)orb(c,j*.225,-.091*Math.abs(j),0,.523,j?.449:.716,.288)
   }else{
    for(let j=-1;j<=1;j++)box(j?gold:peach,-.122,j*.112,.056,.673,.106,.095,0,0,.364)
    orb(rose,.228,.097,.128,.547,.553,.307)
   }
   dot(milk,-.115,-.107,.19,.072)
  }
  function swimmer(i){
   const c=[peach,rose,green,gold,sky,plum][i]
   if(i===0||i===4)gem(i?blue:red,-.36,0,0,.294,.392,.177)
   orb(c,0,0,0,.582,i===3?.582:.461,.268)
   if(!i)for(let j of [-1,1])box(milk,-.06+j*.09,0,.124,.064,.353,.057)
   if(i===1||i===5)for(let j=-1;j<=1;j++)orb(c,j*.142,-.202,0,.105,.328,.157,0,0,j*.273)
   if(i===2){
    disc(turq,-.062,.054,.093,.471,.362)
    for(let j of sides)orb(green,j*.202,-.175,.064,.163,.29,.142,0,0,j*.624)
    dot(mint,.242,.064,.019,.324)
   }
   if(i===3)for(let j=0;j<6;j++)gem(peach,.286*Math.sin(j*1.047),.263*Math.cos(j*1.047),0,.125,.147)
   if(i===4){
    for(let s of sides)orb(milk,s*.054,.287,0,.073,.166,.074,0,0,-s*.496)
    disc(cream,.052,-.116,.083,.399,.194)
   }
   dot(ink,.171,.05,.142,.097)
   dot(rose,.192,-.056,.13,.069)
  }
  function panel(){
   box(trim,0,0,0,4.265,3.072,.206)
   box(bg,0,0,.111,4.026,2.789,.114)
   for(let s of sides){
    box(gold,0,s*1.432,.13,4.324,.107,.144)
    for(const j of sides)dot(cream,j*2.032,s*1.321,.217,.138)
   }
  }
  at(x,y,z,panel)
  const j={k,id,x,y,z,local:fn=>at(x,y,z,fn),draw,gem,dot,disc,friend,swimmer,skyMark,ink,dark,red,peach,cream,milk,green,gold,plum,blue,sky,rose,mint,wood,turq,trim,bg,sides}
  if(r.game==='echo')return echoCabinet(j)
  if(r.game==='weight')return weightCabinet(j)
  if(r.game==='beads')return beadCabinet(j)
  if(r.game==='type')return editionCabinet(j)
  if(r.game==='serve')return supperCabinet(j)
  if(r.game==='mosaic')return textileCabinet(j)
  if(r.game==='maze')return trailCabinet(j)
  if(r.game==='path')return routeCabinet(j)
  if(['hospital','hotel','lost'].includes(id)){
   const snowy=id==='hotel',ward=id==='hospital'
   for(let j=0;j<6;j++){
    const u=snowy?j%2*1.99-.995:(j%3-1)*1.302
    const h=snowy?(Math.floor(j/2)-1)*.901:(j<3?.663:-.663)
    const i=snowy?guestHouse.residents[j]:ward?j:12+j,coat=portVisitors[i].colors[2]
    const span=snowy?.698:.88
    at(x+u,y+h,z,()=>{
     if(ward){
      disc(milk,0,.081,.176,1.18,.928)
      box(coat,0,-.349,.328,1.231,.481,.144)
      box(milk,0,-.176,.376,1.194,.11,.075)
      for(let b of [-1,0,1])gem(cream,b*.408,-.367,.414,.204,.196)
     }else if(snowy){
      box(wood,0,.016,.174,1.856,.878,.115)
      box('#ffd674',0,.012,.221,1.69,.753,.074)
      for(let s of sides){
       box(red,s*.725,.107,.277,.251,.636,.106,0,0,s*.334)
       dot(gold,s*.72,.128,.332,.123)
      }
      box(milk,0,-.314,.309,1.881,.096,.365)
     }else{
      box('#d58846',0,-.003,.217,1.242,1.221,.106)
      box('#73d7ba',0,-.052,.263,1.129,1.052,.097)
      box(milk,0,-.537,.324,1.282,.083,.309)
      for(let j=-1;j<=1;j++)box(j?peach:milk,j*.398,.509,.306,.399,.191,.211)
     }
    })
    draw(u,h+(ward?.134:.011),.297,()=>friend(i,coat),t=>{
     const a=t*2.674+j*1.369
     return [.018*Math.cos(a),Math.sin(a)*.076,0,-.316,Math.cos(a)*.13,.138*Math.sin(a)]
    },span)
   }
  }else if(id==='palace'){
   const dots=[[-1.46,.49],[-.226,.823],[1.173,.57],[1.546,-.546],[.189,-.731],[-1.187,-.588]]
   dots.forEach(([u,h],i)=>{
    const [a,b]=dots[(i+1)%6]
    wire(u+x,h+y,z+.212,a+x,b+y,z+.212,.042,'#898aec')
    draw(u,h,.289,()=>skyMark(i),t=>[0,.062*Math.sin(t*1.859+i*3),0,-.23,0,.167*Math.cos(t*2.12+i),.914+.105*Math.cos(3.21*t+i)])
   })
   for(let i=0;i<14;i++)gem(i%2?sky:gold,x-1.82+i*.278,y+.93*Math.sin(i*4.231),z+.218,.096,.162)
  }else if(id==='aquarium'){
   for(let s of sides)for(let i=0;i<8;i++){
    const u=s*(.202+.239*i),h=.25+Math.sin(i*3.49)*.165
    orb(i%2?mint:green,x+u,y-1.36+h,z+.233,.143,h*2.31,.118,0,0,.231*s)
   }
   for(let i=0;i<6;i++){
    const u=(i%3-1)*1.25,h=i<3?.673:-.506
    draw(u,h,.305,()=>{
     for(let s of sides)at(.264*s,-s*.087,0,()=>swimmer(i),0,0,.065,s<0?.848:.732)
     dot(milk,.491,.284,.026,.071);dot(sky,.427,.369,.023,.091)
    },t=>{
     const a=t*2+i*3.287
     return [.108*Math.sin(a),.137*Math.cos(a),.06*Math.sin(.51*a),-.28,0,Math.cos(a+.46)*.146]
    })
   }
  }
 }
 function tap(px,py){
  const r=venue(S.room)
  if(!visible(r))return false
  const m=markers.find(v=>v.o.kind==='game')
  if(!m)return false
  const [a,b]=world.project(m.o.x-2.063,5.211,10.368)
  const [u,v]=world.project(m.o.x+2.063,2.384,10.561)
  if(px<a||px>u||py<b||py>v)return false
  walk(m.o,()=>{if(S.room===r.id&&visible(r))modelShelf(r)})
  return true
 }
 return {visible,scene,tap}
})()
