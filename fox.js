// The fox is an airborne pet. Position, glide, wingbeat and tricks are
// local to the open scene. The three adopted colours and bows use Bay Club.
const bayFox=(()=>{
 const tint=['','#fc9c46','#53cfca','#f085a9']
 const tip=['','#cb5328','#1f8895','#bc476d']
 const bows=['','#ffd034','#f34756','#8284e3']
 const awake=()=>!!(S.club?.pet&&(!S.club.rest||S.room==='cottage'||S.room==='glasshouse'))
 const wardrobe=(c=S.club,eat=false)=>({pet:c.pet,style:c.style,full:c.full,...(eat?{bite:c.snacks?.at(-1)}:{})})
 const sig=()=>S.club?.pet?[S.club.pet,S.club.rest,S.club.style,S.club.full]:null
 // Hysteresis on the closest safe side keeps the fox from switching
 // shoulders while both players pass each other at a doorway.
 function spot(m,f){
  let best=-1e6,point
  const gap=S.room&&!currentField()?1.829:1.578
  const pref=m.dot?-m.dot.side:1
  for(let i=0;i<12;i++){
   const a=Math.PI*i/6
   const x=S.x+gap*Math.cos(a),z=S.z+gap*Math.sin(a)*1.087
   let rank=Math.abs(Math.cos(a))*1.08-.38*Math.sin(a)
   if(pref*Math.cos(a)>.55)rank+=.24
   if(!valid(x,z))rank-=4
   if(crew.on)rank-=Math.max(0,2.164-Math.hypot(x-crew.x,z-crew.z))*4.1
   if(m.dot)rank-=Math.max(0,1.868-Math.hypot(x-m.dot.x,z-m.dot.z))*3.5
   if(f)rank-=.26*Math.hypot(x-f.x,z-f.z)
   if(rank>best){best=rank;point={x,z}}
  }
  return point
 }
 let request=null
 function celebrate(flip=false){
  request={owner:S,flip}
 }
 function sample(m,now,dt){
  if(!awake()||patrol.active()||activeRide){m.fox=null;request=null;return}
  const rest=S.club.rest
  let f=m.fox
  if(f&&(f.room!==S.room||f.d!==S.d||f.pier!==S.pier||f.owner!==S||f.rest!==rest||f.pet!==S.club.pet))f=m.fox=null
  const {x,z}=rest?(S.room==='glasshouse'?{x:13.436,z:15.73}:{x:24.836,z:10.877}):spot(m,f)
  if(!f)f=m.fox={room:S.room,d:S.d,pier:S.pier,owner:S,pet:S.club.pet,rest,x,z,yaw:0,bank:0,moving:0,start:-1e6}
  if(request&&!modal.open){
   if(request.owner===S){f.start=now;f.flip=request.flip}
   request=null
  }
  const dx=x-f.x,dz=z-f.z,dist=Math.hypot(dx,dz)
  const cut=S.calm||dist>5||rest,mix=cut?1:1-Math.exp(-dt*9.2)
  // The first reduced-motion frame must already be the resting pose.
  // Do not feed the last gliding step back into the head turn.
  if(cut){
   f.x=x;f.z=z;f.moving=0;f.bank=0
   f.yaw=rest?-.33:Math.max(-.96,Math.min(.96,.248*(S.x-x)))
  }else{
   f.x+=dx*mix;f.z+=dz*mix
   f.moving+=(Math.min(1,dist*.98)-f.moving)*mix
   const turn=Math.max(-.96,Math.min(.96,.248*(S.x-f.x)+dx*1.06))
   f.yaw+=(turn-f.yaw)*mix
   f.bank+=(Math.max(-.337,Math.min(.337,-dx*.28))-f.bank)*mix
  }
  f.age=(now-f.start)/1000
  const c=act(S.calm?0:now/1000,f.age,f.flip,f.moving,rest,m.wave>.54||m.feel?.hug>.6)
  const near=Math.hypot(f.x-S.x,f.z-S.z)
  const high=rest?0:1-gestureEase(near,.409,1.58)
  f.action=c
  f.height=rest?(S.room==='glasshouse'?1.68:2.714):1.034+high*1.953+c.rise
  f.fade=!rest&&near<.711&&f.z>S.z+.044
 }
 function act(t,age,flip,motion,nap,hello=false){
  const still=S.calm,beat=still?0:Math.sin(t*3.73)
  const delight=age>=0&&age<1.61
  const leap=delight&&!still&&!nap?Math.sin(Math.PI*Math.min(1,age/.998)):0
  const roll=flip&&!nap&&!still?Math.PI*2*gestureEase(age,.108,.897):0
  return {t,nap,motion,beat,roll,flap:still||nap?0:Math.sin(t*12.52)*(.661+motion*.366),
   rise:nap?0:.118*beat+motion*.33+leap*.877,leap,
   sleep:nap||!still&&Math.abs(t%4.67-3.115)<.094,
   smile:!nap&&(delight||hello),hearts:delight&&!nap,still}
 }
 function poseAt(action,t,mirror=false){
  const trick=action==='flip'||action==='cheer'
  const cheerful=action==='hug'||action==='eat'||trick||action==='sing'
  const age=cheerful?t%(mirror?2.75:8):4
  const a=act(S.calm?0:t,age,trick,+(!S.calm&&['dance','walk'].includes(action)),action==='dream',action==='wave'&&t%2.73<1.61)
  if(action==='eat'){
   a.bite=stillBite(a.t);a.leap=0;a.rise=.046*a.beat;a.sleep=false;a.smile=a.hearts=a.bite>.4||S.calm
  }
  return a
 }
 function stillBite(time){
  if(S.calm)return .674
  const phase=time%2.68
  return (gestureEase(phase,.24,1.018)-gestureEase(phase,1.89,2.61))*(.857+.143*Math.cos(phase*15.88))
 }
 function figure(k,c){
  const {at,box,cir,orb,part,wire,start,finish}=k
  const honey=tint[c.pet],dark=tip[c.pet],bow=bows[c.style],ivory='#fff5d9',milk='#fffdf9',blush='#ff8e88',pink='#fa5276',gold='#ffb52b',ink='#36213b'
  const sides=[-1,1],cone=(...a)=>part('p',...a),gem=(...a)=>part('o',...a)
  function attach(parent,x,y,z,paint){
   const g=start(x,y,z)
   paint()
   finish(true)
   if(parent)parent.add(g)
   return g
  }
  const fox=attach(null,0,0,0,()=>{
   orb(honey,0,-.193,-.083,.907,.821,1.022)
   orb(ivory,0,-.188,.184,.752,.749,.708)
   for(let s of sides)orb(dark,.269*s,-.499,-.129,.298,.306,.446,-.382)
  })
  const ears=[],wings=[],paws=[]
  const head=attach(fox,0,.389,.163,()=>{
   orb(honey,0,0,0,1.565,1.219,1.321)
   for(let s of sides){
    // Broad muzzle, soft cheek fur and three little whisker dots.
    orb(ivory,s*.228,-.242,.431,.862,.591,.447,0,0,s*.169)
    for(let j=0;j<2;j++)cone(honey,s*(.713-.075*j),-.121-j*.15,.193,.284,.416,.27,0,0,-s*(1.17+.24*j))
    orb(blush,s*.496,-.144,.529,.233,.106,.1)
    for(let j=0;j<2;j++)orb(milk,s*(.444+.05*j),-.139,.579,.027,.049,.031,0,0,-s*.167)
    wire(0,-.304,.689,s*.078,-.346,.651,.034,ink)
    wire(s*.078,-.346,.651,s*.141,-.298,.641,.032,ink)
    orb(dark,.317*s,.217,.565,.139,.042,.043,0,0,s*.278)
   }
   orb(ink,0,-.206,.673,.209,.142,.102)
   orb('#b87572',-.029,-.179,.72,.048,.026,.018)
   for(let j=-1;j<=1;j++)orb(j?honey:ivory,j*.113,.529,.143,.209,.29,.391,.18,.26,-.266)
  })
  const eyes=attach(head,0,0,0,()=>{
   for(let s of sides){
    const x=.327*s
    orb(ink,x,.012,.603,.196,.263,.111)
    orb('#965651',x,-.042,.644,.131,.103,.039)
    orb(milk,x-.027,.069,.654,.076,.078,.033)
    orb(ivory,x+.035,-.039,.666,.026,.027,.013)
   }
  })
  const lids=attach(head,0,0,0,()=>{
   for(let s of sides)for(let v of sides)wire(.327*s,.039,.652,s*.327+v*.099,-.034,.622,.044,ink)
  })
  const joy=attach(head,0,-.353,.642,()=>orb(pink,0,0,0,.113,.095,.037))
  for(const s of sides){
   ears.push(attach(head,.483*s,.355,-.061,()=>{
    cone(dark,0,.24,0,.711,.988,.587)
    cone(honey,0,.209,.052,.72,.905,.573)
    cone(blush,0,.27,.191,.471,.642,.322)
    cone(ivory,0,.148,.292,.329,.286,.217)
   }))
   wings.push(attach(fox,.394*s,-.023,-.286,()=>{
    for(let j=-1;j<=1;j++){
     const l=.61-j*.096
     orb('#c1dcff',l*.53*s,-.117*j,0,l+.07,.214,.314,0,0,s*(.262-j*.131))
     orb(milk,l*.501*s,-.117*j+.03,.043,l,.18,.296,0,0,s*(.262-j*.131))
    }
   }))
   paws.push(attach(fox,.306*s,-.127,.25,()=>{
    orb(honey,.036*s,-.144,.097,.269,.482,.309,-.439)
    orb(ivory,.053*s,-.309,.207,.293,.276,.302)
    orb(blush,.053*s,-.315,.347,.131,.113,.043)
   }))
  }
  if(bow)attach(fox,0,-.197,.573,()=>{
   for(let s of sides){
    orb(bow,s*.124,0,0,.308,.228,.113,0,0,s*.411)
    box(bow,s*.063,-.117,-.009,.083,.236,.063,0,0,s*.314)
   }
   orb(c.full>=9?gold:milk,0,0,.064,.183,.158,.116)
   orb(bow,0,.011,.118,.087,.095,.052)
  })
  const tail=attach(fox,0,-.264,-.396,()=>{
   orb(dark,.237,.057,-.246,.775,.427,.421,0,.72,.13)
   orb(honey,.641,.303,-.458,.59,.933,.592,0,-.618,-.663)
   orb(ivory,.826,.552,-.442,.421,.493,.466,0,-.649,-.244)
   cone(ivory,.91,.716,-.444,.403,.543,.412,0,0,-.489)
  })
  const hearts=attach(fox,0,1.706,0,()=>{
   for(let s of sides)orb(pink,s*.112,0,0,.298,.453,.179,0,0,-s*.663)
   gem(gold,.341,.179,0,.128,.204,.098)
  })
  const snack=c.bite==null?null:attach(fox,0,-.12,.68,()=>{
   produce(k).fruit(c.bite,0,0,0,.637)
  })
  return Object.assign(fox,{head,eyes,lids,ears,wings,paws,tail,hearts,joy,snack})
 }
 function pose(fox,a,pitch,yaw=0,bank=0){
  const {beat,t,still,sleep,nap,leap,smile,motion,flap,roll}=a
  const idle=still?0:Math.sin(t*2.11)
  fox.rotation.set(.155*motion,yaw,bank+roll)
  fox.head.rotation.set(pitch+.053*beat+(nap?.281:0)-leap*.216,.116*idle-.21*yaw,.053*idle+(nap?.21:0)-.16*bank)
  fox.eyes.visible=!sleep&&!smile
  fox.lids.visible=!fox.eyes.visible;fox.lids.rotation.z=nap?Math.PI:0
  fox.joy.visible=smile
  fox.hearts.visible=a.hearts
  fox.hearts.rotation.z=.107*beat
  fox.tail.rotation.set(.127*beat,.345*idle-.277*motion,nap?-.66:.131*beat-.16*motion)
  for(let j=0;j<2;j++){
   const s=2*j-1
   fox.ears[j].rotation.set(.147*beat-.18*motion,0,-s*(.446+.095*idle+.286*Number(nap)-.094*leap))
   fox.wings[j].rotation.set(.116*beat,-s*(.156+.27*motion),s*(nap?-.89:.19+.724*flap))
   fox.paws[j].rotation.set(-.116*beat+.55*motion-(smile?.67:0),.248*s,s*(beat*.129+.116+.551*leap))
  }
  if(fox.snack){
   // Grip follows the centre of the two pads through the whole lift.
   const nib=a.bite||0,q=.396+.599*nib,side=.164+.071*nib
   for(let j=0;j<2;j++)fox.paws[j].rotation.set(-q,(1-j*2)*side,0,'YXZ')
   const y=-.309*Math.cos(q)+.207*Math.sin(q)
   const z=.309*Math.sin(q)+.207*Math.cos(q)
   fox.snack.position.set(0,-.127+y+.019,.25+z*Math.cos(side)+.053*Math.sin(side)+.137)
   fox.snack.rotation.z=-.152+.098*nib
   fox.head.rotation.x=pitch+.113+.209*nib
  }
 }
 function restingSpot(k){
  const {box,orb}=k
  box('#924a36',24.836,2.041,10.671,2.233,.141,1.17)
  for(let i of [-1,1])box('#ad5b3a',24.836+i*.767,1.874,10.537,.123,.342,.521)
  orb('#ee6270',24.836,2.126,10.724,1.984,.348,1.19)
  orb('#ffcf5b',24.836,2.27,10.762,1.782,.211,1.063)
 }
 function arrive(k){
  if(!awake()||patrol.active())return
  const actor=figure(k,S.club)
  const scale=S.room?.633:.572
  actor.scale.setScalar(scale)
  let shadow
  if(!S.club.rest){
   k.start();k.part('cs','#413642',0,0,0,1.087,.017,.712)
   shadow=k.finish(true)
  }
  return {actor,shadow}
 }
 function draw(o,state){
  if(!o)return
  const {actor,shadow}=o,f=state
  const shown=!!f&&!activeRide&&!patrol.active()&&f.pet===S.club?.pet&&f.rest===S.club.rest
  actor.visible=shown
  if(shadow)shadow.visible=shown&&!f.rest
  if(!shown)return
  const shift=!f.rest&&floorboards.inside(S.room)?floorboards.level(f.x,f.z):0
  actor.position.set(f.x,f.height+shift,f.z)
  if(shadow){
   shadow.position.set(f.x,S.room?.056+shift:.179,f.z)
   shadow.scale.setScalar(1.113-Math.min(.518,f.height*.123))
  }
  pose(actor,f.action,-.354,f.yaw,f.bank)
 }
 return {awake,wardrobe,sig,sample,celebrate,poseAt,pose,figure,restingSpot,arrive,draw,tint,tip,bows}
})()

