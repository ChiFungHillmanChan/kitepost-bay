// A stitched mailer, a biscuit, a compass and a braided blanket.
// They're horizontal reliefs below the oldest floor decal (.107 m).
const workroomArt=(()=>{
 const sea='#2285bb',deep='#104578',night='#233a5b',foam='#88dbe7',gold='#ffad28',honey='#ffdf60',rust='#993738',cherry='#e93b50',salmon='#fb8666',berry='#bc3f58',paper='#fff7ee',vanilla='#ffe8a7',wheat='#e77834',tea='#1f686e',pool='#20ada3',mint='#8defb4',lilac='#a882dc'
 const sides=[-1,1],tau=2*Math.PI,half=Math.PI/2
 function carpet(k,i,dark,trim){
  const {at,cir,box,orb,part,ink,cream,wire}=k
  at(20,0,16.5,()=>{
   const rect=(c,y,w,d,x=0,z=0,a=0)=>box(c,x,y,z,w,.014,d,0,a)
   const ring=(c,y,w,d=w,x=0,z=0)=>cir(c,x,y,z,w,.014,d)
   const seam=(color,x,z,a)=>{
    for(let j=0;j<9;j++)rect(color,.087,.226,.062,x+.392*j*Math.cos(a),z+.392*j*Math.sin(-a),a)
   }
   if(!i){
    // Airmail border with a stitched pair of flaps and a wax seal.
    rect(deep,.02,9.626,4.936)
    rect(cream,.033,9.472,4.788)
    for(const s of sides){
     for(let j=-9;j<=9;j++)rect(j%2?cherry:sea,.046,.307,.421,j*.477,2.161*s,-.438)
     for(let j=-2;j<=2;j++)rect(j%2?cherry:sea,.046,.289,.419,s*4.497,j*.696,1.077)
    }
    rect(deep,.055,8.675,4.038)
    rect('#509ed4',.063,8.573,3.927)
    for(const s of sides){
     rect('#246cb4',.075,4.813,.124,s*2.151,-.842,.489*s)
     rect(foam,.076,3.172,.089,s*2.785,1.252,-s*.45)
     for(let j=0;j<11;j++)rect(paper,.088,.245,.046,(.239+j*.355)*s,.457-j*.189,.489*s)
    }
    ring(rust,.076,1.808,1.83,0,.314)
    ring(cherry,.083,1.633,1.649,0,.314)
    rect(honey,.093,.812,.831,0,.288,.7854)
    rect(paper,.097,.153,.783,0,.277)
   }else if(i===1){
    const round=(c,y,w,d,x,z)=>orb(c,x,y,z,w,.017,d)
    ring(rust,.023,10.387,5.736)
    ring('#f46a4c',.032,10.233,5.631)
    for(let j=0;j<32;j++){
     const a=j*tau/32,x=4.596*Math.sin(a),z=2.337*Math.cos(a)
     ring(j%2?vanilla:paper,.043,.926,.803,x,z)
     ring(j%2?cherry:salmon,.055,.286,.269,x,z)
    }
    ring(berry,.056,9.165,4.748)
    ring('#f96652',.062,8.946,4.537)
    ring(rust,.066,4.83,3.557)
    ring('#f49e40',.074,4.598,3.342)
    ring('#ffc55b',.083,4.181,2.965,0,-.099)
    for(let j=-1;j<=1;j++)rect(cream,.093,.217,1.161-j*j*.166,j*.915,-.708,-.441)
    for(let s of sides){
     ring(cream,.074,.649,.626,s*3.17,-.21)
     ring(cherry,.081,.526,.51,s*3.176,-.2)
     rect('#7eb842',.084,.336,.181,s*3.339,-.511,-s*.539)
     ring(ink,.094,.179,.271,.769*s,.29)
     ring(salmon,.094,.469,.189,1.164*s,.565)
     rect(rust,.096,.211,.058,s*.092,.555,s*.312)
    }
   }else if(i===2){
    const r=2.918
    for(let s of sides)for(let j=-2;j<=2;j++){
     const x=s*(3.613-.246*Math.abs(j)),z=j*.729
     rect(tea,.026,3.165,.754,x,z)
     rect(pool,.043,2.986,.641,x,z)
     for(let u=0;u<3;u++)rect(u%2?mint:cream,.058,.312,.312,x+s*(.809-.464*u),z,.7854)
    }
    for(let [n,c] of [tea,'#fcc161',cream,tea,pool].entries())ring(c,.038+n*.009,r*2-.216*n)
    for(let j=0;j<24;j++){
     const a=tau*j/24
     rect(j%6?cream:honey,.083,j%6?.091:.252,j%6?.211:.436,2.166*Math.sin(a),2.166*Math.cos(a),a)
    }
    for(let j=0;j<4;j++){
     const a=j*half-.46
     rect([cream,foam,cherry,foam][j],.087,.765,1.951,.881*Math.sin(a),.881*Math.cos(a),a)
    }
    ring(deep,.091,1.184)
    ring(gold,.096,.878)
    ring(cream,.101,.535)
   }else{
    const quilt=(c,y,w,d)=>{
     rect(c,y,w-1.4,d)
     rect(c,y,w,d-1.4)
     for(let s of sides)for(let u of sides)ring(c,y,1.4,1.4,s*(w*.5-.7),u*(d*.5-.7))
    }
    for(let [n,c] of [dark,cream,trim,dark,trim].entries())quilt(c,.023+n*.012,8.636-n*.201,5.122-n*.183)
    for(let s of sides){
     for(let j=-8;j<=8;j++){
      rect(j%2?cream:gold,.078,j%2?.125:.235,j%2?.272:.235,j*.39,s*1.956,j%2?-.528:.7854)
      rect(j%2?trim:dark,.039,.178,.312,j*.422,s*2.637)
     }
     // A pair of paw prints flank the player's 8 × 8 centrepiece.
     for(let j of [-1,1]){
      const x=s*(2.926+j*.293),z=j*.794
      ring(cream,.081,.51,.418,x,z)
      for(let u=-1;u<=1;u++)ring(cream,.082,.193,.204,x+.223*u,z-.459+u*u*.07)
     }
    }
   }
  })
 }
 function north(k,room){
  const {box,orb,part,cir,leaf,wire,at,cedar,wood}=k,v=workingRooms.staff[room],{i,x:C}=v
  const accent=[sea,cherry,pool][i],dark=[deep,rust,tea][i],light=[foam,vanilla,mint][i],wall=['#ffde9f','#ffdaae','#a9dcd3'][i]
  const disk=(c,x,y,z,d,w=.113)=>cir(c,x,y,z,d,w,d,half)
  const round=(c,x,y,z,w,h,d,a=0)=>part('q',c,x,y,z,w,h,d,0,0,a)
  const bead=(c,x,y,z,w=.196)=>orb(c,x,y,z,w,w,w)
  const card=(x,y,z,c,s=1)=>at(x,y,z,()=>{
   round(paper,0,0,0,1.032,.642,.123)
   for(let d of sides)wire(0,-.049,.083,.451*d,.257,.083,.063,c)
   disk(gold,0,-.035,.102,.189,.062)
  },-.168,0,.046,s)
  // A real recess behind the counter. The staff's eyes are about 1.5 m
  // above their tools. Keep the entire nod clear of the striped lintel.
  box(dark,C,2.342,8.378,3.572,4.912,.163)
  round(cedar,C,2.857,8.482,3.53,3.928,.312)
  round(i===1?'#df8d54':'#52b4b8',C,2.85,8.562,3.215,3.765,.327)
  for(let d of sides){
   box(wood,C+d*1.664,2.336,9.065,.186,4.722,1.501)
   box(cedar,C+d*1.621,2.504,10.035,.251,4.955,.303)
   for(let y of [1.694,4.241])box(gold,C+d*1.621,y,10.055,.32,.121,.331)
   // Horizontal shelves and a row of supplies behind each shoulder.
   for(let n=0;n<3;n++){
    const x=C+1.198*d,y=1.513+n*.867
    box(wood,x,y,8.913,.846,.134,.521)
    if(i===1){
     cir(n%2?mint:paper,x,y+.263,8.983,.367,.458,.362)
     cir(n%2?sea:cherry,x,y+.524,8.983,.381,.121,.382)
     disk(n%2?paper:wheat,x,y+.27,9.166,.166)
    }else if(i===2){
     for(let j=-1;j<=1;j++)box([wheat,paper,deep][(n+j+1)%3],x+.183*j,y+.287,8.976,.175,.477,.342,0,0,.023*j)
    }else card(x,y+.26,8.969,accent,.621)
   }
   const a=d<0?11.711:C+1.711,b=d<0?C-1.71:28.289,x=(a+b)*.5,w=b-a
   box(wall,x,2.282,9.786,w,4.66,.311)
   box(dark,x,.625,9.96,w,1.287,.072)
   box(wood,x,1.293,10.046,w,.14,.336)
   for(let j=0;j<w*1.968;j++){
    const u=a+(j+.5)/Math.ceil(w*1.968)*w
    box(j%2?accent:dark,u,.637,10.027,w/Math.ceil(w*1.968)-.026,1.127,.086)
    if(j%3===1)box(light,u,2.831,9.962,.062,2.979,.037)
   }
   for(let y of [.092,4.569])box(dark,x,y,9.938,w+.074,.194,.403)
   box(accent,x,4.691,9.898,w+.142,.188,.562)
   box(paper,x,4.514,10.198,w+.041,.085,.148)
   box(wood,20+d*8.087,2.193,10.042,.276,4.566,.31)
   round(gold,20+d*8.087,4.562,10.101,.464,.381,.488)
  }
  const cap=room==='bakery'?5.357:5.224
  for(let n=0;n<10;n++){
   const a=-1+n/5,b=a+.2,r=h=>cap-.59*h*h
   wire(C+1.846*a,r(a),9.084,C+1.846*b,r(b),9.084,.371,dark)
   wire(C+1.846*a,r(a)-.051,9.267,C+1.846*b,r(b)-.051,9.267,.121,gold)
  }
  box(dark,C,.591,10.174,3.411,1.29,.866)
  box(accent,C,.638,10.546,3.129,1.105,.404)
  for(let j=-3;j<=3;j++)box(j%2?light:paper,C+.431*j,.591,10.767,.146,.152,.062,0,0,.786)
  box(cedar,C,1.061,10.561,3.499,.236,1.331)
  round('#efaa61',C,1.217,10.501,3.573,.163,1.584)
  for(let s of sides)round(honey,C+1.444*s,1.293,10.829,.217,.092,.211)
  counterStaff.model(k,v)
  function fanlight(x,w,h,paint=accent){
   const z=10.008,y=3.234
   round(wood,x,y,z,w+.264,h+.258,.17)
   round('#6cc7eb',x,y,z+.063,w,h,.152)
   for(let j=0;j<4;j++){
    const col=j%2?'#81b743':'#388269'
    leaf(col,x+w*(j-1.5)*.226,y-h*.326,z+.114,w*.291,h*(j%2?.229:.394),.184)
   }
   for(let j=-1;j<=1;j++)orb(paper,x-.169*w+j*.301,y+h*.157-j*j*.071,z+.127,.536,.255,.119)
   for(let s of sides)box(paper,x+w*.234*s,y,z+.202,.076,h,.079)
   box(paper,x,y+.067,z+.216,w,.109,.064)
   box(wood,x,y-.516*h,z+.202,w+.371,.156,.416)
   const count=Math.max(3,Math.round(.977*w)*2+1),step=(w+.236)/count
   for(let j=0;j<count;j++){
    const u=x+(j+.5-count/2)*step,col=j%2?paper:paint
    box(col,u,4.354,z+.381,step+.006,.176,.681,.306)
    orb(col,u,4.249,z+.653,step+.036,.324,.242)
   }
  }
  if(!i){
   // The three post horns light up to match the apple, kite boat and
   // shell sent at the counter. A letter runs along the brass conduit.
   fanlight(25.91,3.216,1.912)
   const x=12.97
   for(let j=0;j<5;j++)for(let d of sides){
    const y=1.665+.539*j
    box(j%2===0?sea:cherry,x+.557*d,y,10.037,.511,.384,.135,0,0,-.285)
    box(paper,x+.557*d,y-.237,10.054,.549,.178,.128,0,0,-.273)
   }
   for(let j=0;j<3;j++){
    const y=2.339+j*.307
    wire(x,y,10.219,x,y+.3,10.219,.175,'#ba642e')
   }
   round(cedar,17.21,3.502,10.112,5.733,1.615,.319)
   round(deep,17.21,3.511,10.281,5.482,1.404,.212)
   for(let j=0;j<3;j++){
    const x=15.478+1.717*j,done=wharf.earned(j)
    const a=3.526,c=wharf.inks[j]
    round(done?gold:wood,x,a,10.402,1.363,1.13,.205)
    round(done?paper:vanilla,x,a,10.507,1.202,.958,.147)
    if(!j){
     for(let s of sides)orb(cherry,x+s*.11,a-.042,10.627,.455,.538,.297)
     box(cedar,x,a+.215,10.628,.071,.284,.083,0,0,-.324)
     leaf(pool,x+.153,a+.294,10.657,.29,.13,.149,0,0,.419)
     bead(paper,x-.175,a+.055,10.779,.091)
    }else if(j===1){
     part('t',sea,x,a-.237,10.628,.578,.264,.27,0,0,Math.PI)
     box(cedar,x,a+.089,10.646,.055,.531,.06)
     for(let s of sides)part('p',s<0?salmon:paper,x+.198*s,a+.07,10.621,.349,.478,.133)
    }else{
     for(let j=-2;j<=2;j++)orb(j%2?berry:lilac,x+.155*j,a+.023-.047*j*j,10.632,.229,.618-.062*Math.abs(j),.213,0,0,-.372*j)
     bead(paper,x,a-.173,10.741,.212)
    }
    disk(done?pool:'#7e4b3f',x+.52,a-.394,10.693,.367)
    if(done)for(let s of sides)box(paper,x+.518+s*.045,a-.393,10.755,.054,s>0?.207:.119,.068,0,0,-s*.616)
   }
   for(let j=0;j<2;j++){
    const y=4.216+j*.244
    wire(12.93,y,10.246,20.242,y,10.246,.141,gold)
    for(let x of [13.987,16.273,18.011,20.155])cir(wood,x,y,10.245,.204,.121,.2,0,0,half)
   }
   motion(k,12.975,3.229,10.73,()=>card(0,0,0,cherry,.869),(g,t)=>{
    const f=(t*.167+.228)%1,p=Math.max(0,Math.min(1,(f-.129)*1.345)),h=Math.min(1,f*9,(1-f)*10)
    g.position.x=12.975+7.099*p
    g.position.y=3.229+1.331*Math.min(1,f/.127,(1-f)/.124)
    g.scale.setScalar(h);g.rotation.z=-.121+.23*Math.sin(f*7.51)
   })
   for(let d of sides){
    cir(cedar,C+1.223*d,1.458,10.484,.447,.337,.439)
    disk(gold,C+1.225*d,1.529,10.661,.167)
    for(let j=0;j<3;j++)box([paper,cherry,foam][j],C+1.221*d+(j-1)*.116,1.699,10.473,.071,.624,.084,0,0,.296*(1-j))
   }
  }else if(i===1){
   // Firebox and flour shelf. Keep a gap over the oven for saved buns.
   const x=14.057
   box(cedar,x,3.375,10.04,2.71,2.531,.409)
   for(let j=0;j<5;j++)for(let t=0;t<4;t++){
    const u=x+(t-1.5)*.632,y=2.543+j*.474
    box(['#d65342','#ef7e46','#cd5137','#e86a44'][(j+t*3)%4],u,y,10.247,.583,.421,.167)
   }
   for(let y of [4.697,4.956])box(y<4.8?rust:berry,x,y,9.911,2.854,.221,.932)
   for(let d of sides){
    const u=x+1.592*d
    wire(u,4.891,10.227,u,3.657,10.228,.108,cedar)
    disk(gold,u,3.543,10.321,.396)
    disk(vanilla,u,3.542,10.395,.283)
    for(let j of [-1,0,1])disk(wood,u+j*.072,3.512,10.479,.029)
   }
   fanlight(22.434,2.513,2.04)
   round(wood,26.071,2.839,10.116,3.533,3.024,.293)
   round('#86412e',26.073,2.885,10.297,3.273,2.795,.205)
   for(let j=0;j<3;j++){
    const y=1.773+j*.806
    box(wheat,26.079,y,10.489,3.528,.124,.671)
    for(let n=0;n<5;n++){
     const x=24.846+n*.611
     if(j===2){
      const c=[cherry,'#ffaf2d',pool,berry,foam][n]
      round(c,x,y+.341,10.521,.49,.527,.45)
      cir(paper,x,y+.633,10.521,.471,.137,.456)
      disk(vanilla,x,y+.331,10.737,.251,.037)
      box(c,x,y+.346,10.797,.113,.119,.068,0,0,.786)
     }else{
      orb(wheat,x,y+.272,10.523,.456,.437,.526)
      orb('#efa445',x,y+.361,10.529,.418,.32,.512)
      for(let j of sides)box(vanilla,x+j*.097,y+.442,10.692,.055,.048,.196,.73,-.27)
     }
    }
   }
   for(let j=-3;j<=3;j++)orb(j%2?cherry:paper,26.069+.476*j,4.314,10.342,.551,.369,.724,.391)
   for(let s of sides){
    const x=C+1.29*s
    part('t',s<0?paper:salmon,x,1.545,10.419,.393,.501,.397,Math.PI)
    for(let j=-1;j<=1;j++)at(x,1.724,10.466,()=>{
     box(wheat,0,.219,0,.064,.623,.071)
     for(let f=0;f<3;f++)for(let a of sides)leaf(gold,a*.055,.352+f*.084,0,.086,.159,.109,0,0,-a*.541)
    },.21*j,0,.41*j)
   }
  }
  else{
   const c=23.197
   for(let j=0;j<3;j++){
    const x=[13.724,20.423,26.376][j],d=[deep,berry,rust][j]
    const color=[sea,'#f29033','#e83c54'][j],y=3.117
    round(cedar,x,y,10.096,2.691,2.342,.268)
    round(d,x,y,10.22,2.48,2.193,.17)
    round(paper,x,y+.251,10.323,2.352,1.553,.158)
    // A small pennant and three stitched rosettes above each desk.
    for(let n=0;n<3;n++){
     const u=x+.759*(n-1),won=S.jobs?.wins?.[dutyBook.cases[j][n]]
     for(let s of sides)box(won?cherry:wood,u+.06*s,2.65,10.591,.161,.396,.103,0,0,.332*s)
     disk(won?gold:wood,u,2.818,10.629,.541)
     disk(won?honey:vanilla,u,2.818,10.707,.424)
     if(won)box(color,u,2.826,10.797,.203,.208,.053,0,0,.786)
    }
    if(j===0){
     disk(sea,x,3.524,10.491,1.137)
     disk(foam,x,3.524,10.559,.894)
     for(let n=0;n<5;n++)at(x,3.522,10.665,()=>part('p',gold,0,.182,0,.479,.566,.179),0,0,n*tau/5)
    }else if(j===1){
     orb('#f7be64',x,3.558,10.583,1.253,.851,.186,0,0,.203)
     for(let j=-1;j<=1;j++)bead([pool,cherry,lilac][j+1],x+j*.329,3.678-j*j*.089,10.653,.251)
     wire(x-.696,3.114,10.778,x+.784,3.967,10.778,.127,tea)
     leaf(berry,x+.829,4.012,10.78,.347,.227,.242,0,0,.496)
    }else{
     for(let s of sides)orb(color,x+.177*s,3.521,10.594,.589,.954,.25,0,0,-s*.672)
     box(paper,x,3.572,10.769,.543,.137,.112)
     box(paper,x,3.572,10.769,.136,.554,.112)
    }
    for(let n=-2;n<=2;n++)part('q',n%2?paper:color,x+.566*n,4.295,10.364,.616,.33,.642,.361)
   }
   round(cedar,c,2.764,10.014,1.567,4.032,.477)
   round(night,c,2.592,10.246,1.326,3.461,.203)
   motion(k,c,3.495,10.535,()=>{
    wire(0,0,0,0,-1.525,0,.095,wheat)
    disk(gold,0,-1.61,.058,.485);disk(honey,0,-1.615,.127,.318)
   },(g,t)=>{g.rotation.z=.226*Math.sin(t*2.881)})
   disk(tea,c,3.916,10.544,2.39)
   disk(gold,c,3.916,10.624,2.178)
   disk(vanilla,c,3.916,10.687,1.931)
   for(let j=0;j<12;j++){
    const a=j*tau/12
    bead(j%3?tea:cherry,c+.801*Math.sin(a),3.916+.801*Math.cos(a),10.751,j%3?.122:.176)
   }
   for(let j=0;j<2;j++)motion(k,c,3.916,10.826+.055*j,()=>{
    const h=j?.461:.728
    round(j?cherry:tea,0,h*.458,0,j?.109:.079,h,.05)
   },(g,t)=>{g.rotation.z=j?1.289-t/73:-1.032-t/6.083})
   bead(gold,c,3.916,10.917,.256)
   for(let s of sides){
    const x=C+s*1.256
    for(let j=0;j<3;j++){
     box([sea,wheat,cherry][j],x,1.38+j*.184,10.454,.486,.178,.538,0,.191*j)
     box(vanilla,x+.029,1.391+j*.184,10.571,.412,.099,.386)
    }
   }
  }
 }
 function motion(k,x,y,z,draw,pose){
  if(!S.calm&&k.pivotAt)return k.pivotAt(x,y,z,draw,(g,t,still)=>pose(g,still?0:t))
  const g={position:{x,y,z},rotation:{x:0,y:0,z:0},scale:{s:1,setScalar(n){this.s=n}}}
  pose(g,0)
  k.at(g.position.x,g.position.y,g.position.z,draw,g.rotation.x,g.rotation.y,g.rotation.z,g.scale.s)
 }
 return {north,carpet,motion}
})()
