// A single orthographic stage places both the sculpted and pixel table at
// the same coordinates. All portraits use the player's current saved clothes.
const teaSet=(()=>{
 const pitch=.422,s=Math.sin(pitch),c=Math.cos(pitch),focus=1.79/c
 const place=(x,y,z)=>[640+x*100,539+100*(z*s-y*c)]
 const spots=[[-4.85,3.728],[-2.437,4.611],[0,4.948],[2.437,4.611],[4.85,3.728]]
 const palette=['#e6594b','#2775c9','#19925c','#9957b0','#cf5436']
 const seats=(i,duo)=>{
  const a=hideaways[i]
  const seat=(x,z,gaze,player,look,china)=>({x,z,gaze,player,look:{...look,propSet:null},china})
  return [
   seat(duo?-3.693:-2.121,0,1,0,lifeStyle(),'#da5340'),
   seat(duo?0:2.121,duo?-.232:0,duo?0:-1,-1,{little:a.index},'#249665'),
   ...(duo?[seat(3.693,0,-1,1,crew.look(),'#287cdd')]:[])
  ]
 }
 function mood(g,index,clock){
  const {actorTime,age,calm}=clock
  const order=g.orders[index]||0,fresh=age>=0&&age<3.45
  const host=g.seats[index].player===-1
  const beat=age-(host?.137:.079*index)
  const smooth=(a,b)=>gestureEase(beat,a,b)
  const pulse=(a,b,c,d)=>smooth(a,b)-smooth(c,d)
  const lift=fresh?pulse(.04,.69,1.568,2.29):0
  const taste=fresh?pulse(.611,.967,1.344,1.751):0
  const joy=fresh?pulse(1.341,1.967,2.661,3.246):0
  const mouth=fresh?pulse(.491,.824,1.319,1.516):0
  const nod=fresh?lift*Math.sin(beat*5.6)*.047:0
  const talk=host&&!calm&&!fresh?Math.max(0,Math.sin(actorTime*.849+.42)):0
  const look=calm?0:(host?Math.sin(actorTime*.611+(index+1))*.16:-.046*Math.cos(actorTime*1.017))
  const time=calm?0:actorTime+index*.735
  const f=feeling('chat',1)
  f.grin=joy
  f.nod=.141*lift-(order?.003:.098)*taste+nod+talk*Math.cos(time*11.812)*.019
  f.tilt=(index%2?-.124:.153)*joy
  f.lean=.075*lift-.082*joy
  f.squint=.543*taste
  f.voice=.89*mouth+talk*(.526+.448*Math.sin(10.53*time))
  f.cradle=lift
  const motion={feel:f,seated:true,tea:true,turn:look*(1-lift),wave:0,cheer:0,walk:0,stride:0}
  return {fresh,lift,taste,joy,mouth,order,motion,time}
 }
 const cam={s,c,focus}
 return {place,spots,palette,seats,mood,cam}
})()

// The paw and shoulder follow the cup. Solve the elbow from the actual
// forearm lengths so both fingers stay in contact through the sip.
function teaPaws(actor,lift,taste,joy,order){
 const {Vector3:V}=T
 const j=actor.joints
 // The contact point of the rim is the back edge. Adapt it to a long
 // muzzle, short beak or round face. Convert through the articulated head.
 const lip=actor.islander==null?new V(0,-.061,.879):new V(0,0,.035)
 j.chest.worldToLocal(actor.mouth.localToWorld(lip))
 const angle=(order?.064:-.283)*taste
 const rim=order?new V(0,.461,-.163):new V(0,.471,-.276)
 rim.applyAxisAngle(new V(1,0,0),angle)
 const y=.133+.328*lift,x=taste*lip.x
 const base=y+(lip.y-rim.y-y)*taste
 const z0=.876+.111*lift
 const z=z0+(lip.z-rim.z-z0)*taste
 const bendX=-.055-.053*lift
 for(const u of [-1,1]){
  const hand=u<0?'L':'R'
  const sh=j['shoulder'+hand],el=j['elbow'+hand],paw=j['hand'+hand]
  const shoulder=sh.position.set(u*(.488-.118*lift),.376+.161*lift+.081*taste+.052*joy,.209+.193*lift+.178*taste+.103*taste*Math.max(0,Math.min(1,(lip.z-.936)*6)))
  const target=new V(x+u*(.371-.084*lift),base+.169-(order?.132*lift:0)+.021*joy,z-.113-.095*taste)
  const dir=target.sub(shoulder)
  const first=el.position.length(),second=paw.position.length()
  const length=Math.min(dir.length(),first+second-.003)
  dir.normalize()
  const along=(first*first+length*length-second*second)/(2*length)
  const out=new V(.85*u,-.771,bendX)
  out.addScaledVector(dir,-dir.dot(out)).normalize()
  const arm=dir.clone().multiplyScalar(along).addScaledVector(out,Math.sqrt(Math.max(0,first*first-along*along)))
  const fore=dir.clone().multiplyScalar(length).sub(arm)
  sh.quaternion.setFromUnitVectors(el.position.clone().normalize(),arm.normalize())
  const q=el.quaternion.clone().setFromUnitVectors(paw.position.clone().normalize(),fore.normalize())
  el.quaternion.copy(sh.quaternion).invert().multiply(q)
  paw.quaternion.copy(q).invert()
  paw.rotateY(-u*.36)
  j['thigh'+hand].rotation.set(-1.447,-u*.131,u*.306)
  j['knee'+hand].rotation.x=1.296+.07*u*joy
 }
 return {x,y:base,z,angle}
}

function teaPose(actor,a,m,clock){
 const {time:t,lift,taste,order,joy,motion}=m
 const n=actor.islander
 poseCharacter(actor,t,0,0,-.207,clock.calm,0,motion)
 actor.rotation.y=a.gaze*(.229-.147*taste)+(clock.calm?0:.024*Math.sin(t))
 const j=actor.joints
 j.head.rotation.y+=a.gaze*.089*(1-taste)
 j.head.rotation.x+=.163*lift+(n===8||n===9||n===5?-.041:0)*taste
 j.chest.rotation.z+=.041*a.gaze*joy
 j.eyes.position.y-=.037*lift
 j.eyes.position.x+=.031*a.gaze*(1-lift)
 const dessert=order&&lift>.03
 if(n==null&&m.mouth>.77)actor.mouth.scale.y+=.216
 const pos=teaPaws(actor,lift,taste,joy,order)
 return {pos,dessert}
}

function teaCup(k,color){
 const {cir,orb,wire,part}=k
 const gilt='#f9b630',milk='#fff6de'
 cir(gilt,0,.035,0,.393,.065,.402)
 part('t',milk,0,.244,0,.603,.381,.603,Math.PI)
 cir(color,0,.353,0,.589,.154,.589)
 cir(gilt,0,.433,0,.63,.055,.63)
 cir(milk,0,.466,0,.608,.038,.608)
 cir('#bc651f',0,.481,0,.552,.027,.552)
 orb('#f9b943',-.09,.497,.149,.211,.013,.089,0,-.379)
 orb(gilt,0,.28,.288,.175,.163,.063)
 for(let j=0;j<5;j++){
  const a=j*1.2566
  orb(milk,.057*Math.sin(a),.282+.059*Math.cos(a),.324,.071,.096,.039,0,0,-a)
 }
 orb(gilt,0,.271,.355,.06,.065,.036)
 for(const u of [-1,1])wire(.271*u,.239,.011,.367*u,.309,.041,.068,color)
}

function teaFurniture(k,g){
 const {at,part,cir,box,orb,wire,leaf}=k
 const {w,ready,seats}=g
 const cedar='#7d3830',biscuit='#bd6533',milk='#fff4c9',cream='#fffdf1',honey='#ffb32e',leafy='#24915b',napkin=w.floor
 // Woven bench, supports and two hanging lights at the sides of the table.
 for(const u of [-1,1]){
  box(cedar,5.956*u,2.37,-2.111,.274,8,.232)
  box(biscuit,5.977*u,2.433,-2.134,.268,8,.311)
  for(let n=0;n<3;n++)box(honey,5.975*u,1.164+n*1.728,-2.133,.33,.171,.352)
  wire(5.97*u,2.371,-2.18,4.827*u,4.166,-2.164,.143,cedar)
  for(let j=0;j<7;j++){
   const x=(5.652+.459*Math.cos(j*1.19))*u
   const y=4.974-.263*j
   leaf(j%2?leafy:'#a5d851',x,y,-1.67,.479,.828,.426,0,.3*u,u*Math.sin(j*1.1))
  }
 }
 for(const a of seats){
  at(a.x,0,a.z-.6,()=>{
   for(let n=-2;n<=2;n++){
    box(cedar,.521*n,.953,0,.499,2.066-.092*n*n,.17)
    orb(biscuit,.521*n,1.92-.043*n*n,0,.504,.308,.19)
    orb(honey,.521*n,1.71-.043*n*n,.129,.088,.087,.086)
   }
   box(cedar,0,1.289,0,2.658,.269,.244)
   orb(a.china,0,1.063,.117,2.417,1.637,.302)
  })
 }
 // Polished cherrywood with a ribbon of pale gingham. The undercloth is
 // continuous. Threads at different heights prevent shimmering at 2x.
 box(cedar,0,.837,3.766,14.536,.416,5.592)
 box(biscuit,0,.951,3.766,14.518,.245,5.69)
 box(milk,0,1.065,3.766,14.5,.130,5.537)
 box(napkin,0,1.12,3.819,14.561,.064,5.528)
 for(let j=-9;j<=9;j++){
  box(milk,j*.828,1.155,3.821,.379,.008,5.533)
  box(milk,j*.828,.918,6.596,.379,.497,.021)
  for(let d=0;d<7;d++)box(cream,j*.828,1.164,1.358+d*.812,.382,.012,.375)
 }
 for(let j=0;j<7;j++)box(milk,0,1.157,1.358+j*.812,14.664,.011,.381)
 for(let j=-13;j<=13;j++){
  orb(cream,.504*j,.74,6.62,.644,.596,.12)
  orb(honey,j*.504,.65,6.68,.125,.139,.059)
 }
 box(cedar,0,1.068,6.626,14.323,.192,.051)
 for(let j=-16;j<=16;j++)box(honey,.394*j,1.06,6.679,.183,.036,.037)
 // Saucers, five scalloped settings and a spare spoon at each chair.
 for(const a of seats){
  const u=a.gaze||1
  cir(a.china,a.x,1.187,1.91,1.088,.039,1.01)
  cir(milk,a.x,1.209,1.91,.912,.03,.906)
  at(a.x-u*.713,1.218,2.068,()=>{
   orb('#f7ce79',0,0,-.327,.249,.102,.326)
   wire(0,0,-.31,0,0,.344,.051,honey)
   orb(cedar,0,0,.411,.105,.072,.246)
  },0,u*.396)
 }
 for(const [j,[x,z]] of teaSet.spots.entries()){
  const col=ready[j]?teaSet.palette[j]:'#9b836e'
  at(x,1.182,z,()=>{
   cir('#b27353',.035,-.003,.043,2.258,.022,2.069)
   cir(cream,0,.046,0,2.236,.084,2.211)
   cir(col,0,.093,0,2.16,.043,2.161)
   cir(milk,0,.122,0,2.03,.043,2.027)
   for(let i=0;i<18;i++){
    const a=i*Math.PI/9
    orb(cream,1.053*Math.sin(a),.089,1.06*Math.cos(a),.132,.063,.107)
   }
   if(!ready[j]){
    // Each unfilled place holds a folded envelope and a wax seal.
    at(0,.224,0,()=>{
     box('#e5b670',0,0,0,1.302,.121,.824)
     box(cream,0,.066,0,1.269,.096,.761)
     for(const u of [-1,1])wire(.604*u,.123,-.339,0,.128,.131,.035,'#c87b45')
     cir(w.bright,0,.166,.117,.294,.082,.304)
     orb(honey,-.034,.218,.098,.127,.047,.13)
    },.163,.117*(j-2))
   }
  },0)
 }
 for(const u of [-1,1])at(5.739*u,1.178,1.793,()=>{
  orb(w.deep,0,.436,0,.929,.9,.935)
  cir(honey,0,.803,0,.525,.172,.524)
  for(let j=-1;j<=1;j++){
   const h=1.992-.32*j*j,x=.318*j,z=-.081*j
   wire(0,.874,0,x,h,z,.052,leafy)
   leaf(leafy,x+.206*u,h-.374,z,.234,.566,.287,0,.23,-.735*u)
   for(let j=0;j<5;j++)orb(j%2?milk:cream,x+.172*Math.sin(j*1.257),h+.166*Math.cos(j*1.257),z,.243,.301,.191,0,0,-j*1.257)
   orb(honey,x,h,z+.092,.223,.21,.11)
  }
 })
}

function teaTheatre(g,tailor,buildProp,mirrorSize,disposeGroup){
 const theatre=new T.Scene()
 const camera=new T.OrthographicCamera(-6.4,6.4,3.6,-3.6,.1,80)
 const {focus,s,c}=teaSet.cam
 camera.position.set(0,focus+s*31,c*31);camera.lookAt(0,focus,0)
 const light=new T.DirectionalLight(g.phase===2?'#ffddb7':'#fff1d7',2.177)
 light.position.set(-4,9,6)
 const bounce=new T.DirectionalLight('#ffe591',.671);bounce.position.set(2.241,2.06,-5.331)
 const white=g.phase===2?'#d7dfff':'#fffaff'
 theatre.add(light,bounce,new T.HemisphereLight(white,'#fbced8',1.852))
 theatre.add(buildProp(k=>teaFurniture(k,g)))
 const plates=teaSet.spots.map(([x,z],j)=>{
  if(!g.ready[j])return null
  const obj=buildProp(k=>teaDish(k,g.v.steps[j].id))
  obj.position.set(x,1.328,z)
  obj.scale.setScalar(.661)
  obj.rotation.y=(2-j)*.087
  theatre.add(obj)
  return obj
 })
 const cast=g.seats.map((a,j)=>{
  const actor=characterRig(tailor,a.look,0)
  theatre.add(actor)
  actor.position.set(a.x,-.017,a.z)
  const tall=a.look.items?.[0]?.theme==='roles'
  actor.scale.setScalar(tall?1.116:1.185)
  const hand=buildProp(k=>teaCup(k,a.china))
  const extras=new Map()
  actor.joints.chest.add(hand)
  if(actor.pennant)actor.pennant.visible=false
  actor.shade.visible=false
  return {actor,hand,extras}
 })
 const lamp=buildProp(k=>{
  for(const u of [-1,1])k.at(u*5.604,3.42,-.9,()=>islandLantern(k,g.i),0,-.114*u,0,.864)
 })
 theatre.add(lamp)
 let done=false
 function paint(ctx,clock,moods){
  if(done)return
  const time=clock.actorTime
  for(const [i,r] of cast.entries()){
   const {actor,hand,extras}=r
   const a=g.seats[i],m=moods[i],{lift,taste,order}=m, j=actor.joints
   const {pos,dessert}=teaPose(actor,a,m,clock)
   const bowl=hand
   // The tumbler trades places with a little tasting plate. The main
   // dishes remain where they were so they can be shared many times.
   if(dessert&&!extras.has(order)){
    const miniature=buildProp(k=>{
     k.cir('#e69c2d',0,.026,0,.792,.093,.789)
     k.cir('#fff6d7',0,.08,0,.827,.047,.826)
     k.at(0,.116,0,()=>teaDish(k,g.v.steps[order-1].id),0,0,0,.207)
    })
    j.chest.add(miniature);extras.set(order,miniature)
   }
   bowl.visible=!dessert
   for(const [code,obj] of extras)obj.visible=!!dessert&&order===code
   const prop=dessert?extras.get(order):bowl
   prop.position.set(pos.x,pos.y,pos.z)
   prop.rotation.set(pos.angle,0,.031*lift*(1-taste)*a.gaze)
  }
  for(const [j,p] of plates.entries()){
   if(!p)continue
   const active=g.orders.includes(j+1)
   const lift=active?moods[0].lift:0
   p.position.y=1.329+.043*lift
   p.rotation.y=(2-j)*.087+(clock.calm?0:.126*lift*Math.sin(time*6.82))
  }
  const mirror=mirrorSize(1280,720)
  mirror.render(theatre,camera)
  ctx.drawImage(mirror.domElement,0,0)
 }
 function dispose(){
  if(done)return
  done=true
  disposeGroup(theatre)
 }
 return {paint,dispose,cast}
}
