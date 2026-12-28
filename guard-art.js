// The Beacon and twin-colour bat spirits live on the plaza ground plane.
// Build once per trip, then move only the wings, body, shadow and two bolts.
function guardModels(k,start,finish){
 const {part,orb,cir,wire,box,leaf}=k,w=dayTrip()
 const dark='#32244d',violet='#693896',honey='#ffbf3b',ivory='#fff8da'
 const mark=(col,i,x,y,z,size)=>part(i?'ou':'su',col,x,y,z,size,size,.23)
 function bat(i,boss){
  const c=patrol.side[i],beyond=['#663976','#354688','#762836','#2d5677','#743d4b','#773c78','#32505b','#4f3689','#44478e','#822844'][w.d-6]
  start()
  orb(boss?dark:beyond,0,0,0,1.36,1.3,1.06)
  orb(boss?beyond:violet,0,-.051,.183,1.174,1.088,.84)
  orb(dark,0,.051,.337,1.212,.825,.706)
  orb('#3c2554',0,.087,.398,.99,.696,.682)
  for(const s of [-1,1]){
   // Tiny splayed claws and curved golden horns.
   leaf(dark,s*.34,-.4,.116,.36,.56,.51,0,0,s*.35)
   orb(w.bright,s*.374,-.499,.317,.241,.19,.221)
   part('p',honey,s*.556,.531,-.024,.372,.56,.39,0,0,-s*.921)
   part('p',ivory,s*.717,.756,-.033,.21,.463,.216,0,0,s*.231)
   orb('#ff7493',s*.398,.055,.627,.207,.105,.114)
   part('su',ivory,s*.223,.156,.676,.27,.279,.145,0,s*.31,s*.416)
   orb('#232349',s*.193,.144,.752,.101,.132,.053)
   orb(ivory,s*.15,.197,.779,.053,.052,.044)
   box('#261738',s*.24,.302,.708,.334,.088,.083,0,s*.255,s*.427)
   part('p',ivory,s*.127,-.121,.703,.116,.176,.101,0,0,Math.PI+s*.096)
   if(boss){
    leaf(honey,s*.435,-.401,.401,.299,.174,.21,0,0,-s*.421)
    wire(.381*s,-.424,.464,.16*s,-.532,.574,.047,honey)
   }
  }
  part('t',c,0,-.427,.072,1.109,.235,.944)
  mark(dark,i,0,-.389,.621,.426)
  mark(c,i,0,-.389,.698,.36)
  mark(ivory,i,0,-.375,.749,.2)
  if(boss){
   cir(honey,0,.618,0,.849,.193,.846)
   part('t','#ffcf47',0,.74,0,1.009,.244,1.009,Math.PI)
   for(let a=0;a<6;a++){
    const x=.388*Math.sin(a*Math.PI/3),z=.388*Math.cos(a*Math.PI/3)
    part('p',honey,x,.919,z,.347,.374,.266)
    orb(a%2?w.bright:ivory,x,1.093,z,.131,.131,.131)
   }
   mark(dark,i,0,.848,.464,.379);mark(c,i,0,.848,.546,.264)
  }else{
   leaf(w.bright,0,.496,.185,.37,.36,.527,-.479,0,-.621)
   orb(ivory,-.079,.574,.344,.115,.099,.098)
  }
  const core=finish(true),wings=[]
  for(const s of [-1,1]){
   start(s*.472,.033,-.071)
   const z=boss?.151:0
   leaf(dark,s*.34,.027,z,.866,.471,.15,0,0,s*.531)
   for(let j=0;j<3;j++){
    const a=s*(.238+j*.199),b=-.15+j*.123
    part('o',dark,a,b,z,.444,.579,.122,0,0,s*.387)
    part('o',j%2?beyond:c,a,b+.03,z+.073,.334,.399,.079,0,0,s*.387)
   }
   wire(0,0,z+.099,s*.664,.343,z+.073,.086,dark)
   wire(s*.652,.331,z+.074,s*.864,.39,z+.087,.083,dark)
   orb(honey,s*.675,.343,z+.067,.129,.139,.128)
   const wing=finish(true);core.add(wing);wings.push(wing)
  }
  return {core,wings}
 }
 start(20,0,16.378)
 cir(dark,0,.121,0,1.515,.231,1.515)
 cir(honey,0,.253,0,1.331,.129,1.331)
 part('t',dark,0,.433,0,1.305,.434,1.305)
 cir(honey,0,.682,0,1.163,.117,1.163)
 part('su','#ffdf5a',0,1.34,0,1.15,1.72,1.15)
 for(let j=0;j<6;j++){
  const x=.55*Math.sin(j*Math.PI/3+.53),z=.55*Math.cos(j*Math.PI/3+.53)
  wire(x,.69,z,x,1.938,z,.064,'#ad5442')
  orb('#ff7953',x,.638,z,.138,.289,.138)
 }
 for(let i=0;i<2;i++)mark(patrol.side[i],i,i?.322:-.322,1.39,.502,.274)
 cir(honey,0,1.886,0,1.293,.12,1.293)
 part('p',w.deep,0,2.2,0,1.64,.571,1.637)
 orb(honey,0,2.487,0,.244,.323,.248)
 part('ou',ivory,0,2.805,0,.345,.583,.345)
 finish(true)
 const sets=[[bat(0,false),bat(1,false)],[bat(0,true),bat(1,true)]],shadows=[],tails=[]
 for(let i=0;i<2;i++){
  start();part('cs','#553049',0,0,0,1.511,.014,1.246);shadows.push(finish(true))
  tails.push(Array.from({length:4},(_,j)=>{
   start();const r=.443-j*.092
   part('su',patrol.side[i],0,0,0,r,r,r)
   if(!j){
    part('ou',ivory,0,0,0,.22,.942,.226)
    part('ou',ivory,0,0,0,.942,.226,.22)
   }
   return finish(true)
  }))
 }
 return r=>{
  if(!r)return
  const time=S.calm?0:r.time
  for(const set of sets)for(const q of set)q.core.visible=false
  for(let j=0;j<2;j++){
   const m=r.imps[j]
   const shade=shadows[j]
   shade.visible=!!m?.hp
   if(m){
    const spark=!S.calm&&m.flash>time,boost=spark?Math.max(0,(m.flash-time)/.29):0
    const {core,wings}=sets[+m.boss][m.color],sc=m.boss?1.384:1
    core.visible=!!m.hp||spark
    shade.position.set(m.x,.117,m.z)
    shade.scale.setScalar(sc)
    core.position.set(m.x,1.318*sc+.131*Math.sin(time*4.27+j)+.455*boost,m.z)
    core.scale.setScalar(m.hp?sc*(1-.177*boost):boost)
    core.rotation.set(-.214+.07*Math.sin(time*4.31),-.174*m.sign,boost*1.57*m.sign+.106*Math.cos(3.31*time+j))
    wings.forEach((g,i)=>g.rotation.z=(i?1:-1)*(.16+.503*Math.sin(13*time+j)))
   }
   tails[j].forEach((g,i)=>{
    const s=r.shots[j]
    g.visible=!!s
    if(s){g.position.set(...patrol.pathPoint(s,i*.117));g.rotation.z=time*12}
   })
  }
 }
}

function guardSprites(k,r){
 const {uu,vv,box,oval,line,shadow,shine}=k
 const w=r.w,tm=S.calm?0:r.time
 const dark='#2d1a4b',honey='#ffc444',cream='#fffecb'
 const u=20*uu,v=Math.round(16.378*vv)
 shadow(u,v,13,5)
 oval(u,v-3,10,4,dark);box(u-6,v-7,13,6,dark);box(u-7,v-8,15,2,honey)
 oval(u,v-15,7,9,'#ff9733');oval(u,v-16,5,8,'#ffe26d')
 for(const s of [-1,1]){
  box(u+s*6,v-23,1,15,dark)
  box(u+s*6-1,v-11,3,5,'#da493c')
 }
 oval(u-3,v-16,2,2,patrol.side[0]);oval(u+3,v-16,2,2,patrol.side[1])
 for(let i=1;i<7;i++)box(u-2*i,v-30+i,4*i+1,1,i===6?honey:w.deep)
 shine(u,v-31)
 for(const m of r.imps){
  if(!m.hp)continue
  const x=Math.round(m.x*uu),y=Math.round(m.z*vv),c=patrol.side[m.color]
  const a=m.boss?1.372:1,b=y-Math.round(a*15+Math.sin(tm*4.37+m.i)*2)
  const X=q=>x+Math.round(q*a),Y=q=>b+Math.round(q*a),d=q=>Math.max(1,Math.round(q*a))
  const dot=(u,v,rx,ry,f)=>oval(X(u),Y(v),d(rx),d(ry),f)
  const block=(u,v,r,h,f)=>box(X(u),Y(v),d(r),d(h),f)
  shadow(x,y,d(10),d(4))
  for(const s of [-1,1]){
   const flap=Math.round(3*Math.sin(13*tm+m.i))
   for(let j=0;j<3;j++){
    const p=s*(8+j*3),q=2-j*2+flap
    line(X(5*s),Y(-1),X(p),Y(q-3),dark,3)
    dot(p,q,3,4,dark);dot(p,q,2,2,j%2?w.roof:c)
    if(j===2)dot(p+s,q-4,1,1,honey)
   }
   dot(5*s,6,2,3,dark);dot(5*s,7,1,1,honey)
   line(X(4*s),Y(-4),X(8*s),Y(-8),dark,3)
   line(X(5*s),Y(-4),X(9*s),Y(-9),honey,2)
   block(9*s,-11,2,3,cream)
  }
  dot(0,0,9,8,dark);dot(0,-1,8,7,'#643895');dot(0,-1,7,5,dark)
  for(const s of [-1,1]){
   dot(3*s,-1,2,2,cream);block(3*s,-1,1,2,dark)
   line(X(s),Y(-3),X(s*5),Y(-5),dark,2)
   block(s*6-1,2,2,1,'#ff78a0');block(2*s,2,1,2,cream)
  }
  block(-5,5,11,2,c)
  if(m.color)for(let j=-3;j<=3;j++)block(-3+Math.abs(j),6+j,7-2*Math.abs(j),1,cream)
  else dot(0,6,3,3,cream)
  dot(0,6,1,1,c)
  if(m.boss){
   block(-5,-11,11,5,honey);block(-5,-8,11,1,'#ff7c23')
   for(const j of [-4,0,4]){block(j-1,-13,3,3,honey);block(j,-14,1,2,cream)}
   dot(0,-9,1,1,c)
  }else dot(0,-7,2,2,w.bright)
  if(!S.calm&&m.flash>tm)shine(X(-7),Y(-7))
 }
 for(const s of r.shots)if(s)for(let j=2;j>=0;j--){
  const [x,y,z]=patrol.pathPoint(s,j*.167)
  oval(x*uu,z*vv-11*y,4-j,4-j,patrol.side[s.i])
  if(!j)shine(x*uu,z*vv-11*y)
 }
}
