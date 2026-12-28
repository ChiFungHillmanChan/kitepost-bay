// Locomotion and gestures belong to the current scene, never to a saved slot.
let waveStarted=-1e6,cheerStarted=-1e6,findStarted=-1e6
const courierMotion={walk:0,stride:0,turn:0}
function waveAmount(lag=0){
 return handGesture((performance.now()-waveStarted)/1000-lag).wave
}
function startGesture(cheer){
 if(modal.open||travelTimer)return
 greetings.dismiss(0)
 players.send({type:'emote',tag:cheer?'cheer':'wave'})
 stop();S.theta=0
 findStarted=-1e6
 waveStarted=cheer||S.calm?-1e6:performance.now()
 cheerStarted=!cheer||S.calm?-1e6:performance.now()
 if(S.calm)toast(cheer?t('Hooray!','太好了！'):t('Hello, neighbours!','街坊們好！'))
}
function greetTown(){startGesture(false)}
function cheerTown(){startGesture(true)}
function tuckLabel(){
 greetings.dismiss(0)
 if(S.calm)return
 waveStarted=cheerStarted=-1e6
 findStarted=performance.now()
}
// A trailing perch in the air. Ease across when an obstacle changes sides,
// but start beside the player immediately on arrival or when called back.
function dotRoost(){
 if(currentField())return {x:35.68,z:19.64,y:1.41}
 if(S.room)return {x:28.12,z:14,y:1.84}
 if(S.d===2&&S.pier)return {x:17.729,z:26.94,y:3.272}
 return {x:S.d>=6?17.17:22.83,z:edgeZ(S.d)+(S.d>=6?4.16:-.7),y:1.27}
}
function followDot(m,dt){
 if(S.n<3||S.dotRest){m.dot=null;return}
 const side=valid(S.x-1.323,S.z-.191)?-1:1
 const x=S.x+side*1.323,z=S.z-.191
 const bird=m.dot
 if(S.calm||!bird||Math.hypot(bird.x-S.x,bird.z-S.z)>4){
  m.dot={x,z,side,bank:0,rise:0}
  return
 }
 const ease=1-Math.exp(-dt*10)
 bird.bank+=(Math.max(-1,Math.min(1,bird.x-x))-bird.bank)*ease
 bird.x+=(x-bird.x)*ease
 bird.z+=(z-bird.z)*ease
 bird.side=side
 const close=1-gestureEase(Math.hypot(S.x-bird.x,S.z-bird.z),.6,1.28)
 bird.rise=close*1.68+m.reach*.72+m.jump*.38
}

// A half-cycle is one footfall. The short toy legs move at a brisk trot in
// town and a gentler pace inside. Only actual travel advances the phase.
function moveCourier(ts,dt,distance){
 const m=courierMotion,theta=S.theta||0
 if(m.owner!==S||m.d!==S.d||m.room!==S.room||m.pier!==S.pier||m.calm!==S.calm){
  Object.assign(m,{owner:S,d:S.d,room:S.room,pier:S.pier,calm:S.calm,yaw:theta,walk:0,stride:0,turn:0,drive:0,dot:null})
  waveStarted=cheerStarted=findStarted=-1e6
 }
 const moving=distance>0
 m.pace=S.room?2.05:2.16
 m.unit=S.room?.88:.663
 const delta=distance*Math.PI/m.pace
 const contact=Math.floor((m.stride+Math.PI/2)/Math.PI)
 const next=Math.floor((m.stride+delta+Math.PI/2)/Math.PI)
 m.foot=contact===next?0:next%2?1:-1
 if(m.foot)sfx('step')
 m.stride=(m.stride+delta)%(Math.PI*2)
 const power=!S.calm&&moving?1:0
 m.walk+=(power-m.walk)*(1-Math.exp(-dt*(power?24:19)))
 // Release the arms a little later than the feet when easing to rest.
 m.drive+=(power-m.drive)*(1-Math.exp(-dt*10))
 if(!moving&&m.walk<.001)m.walk=m.stride=0
 if(!power&&m.drive<.001)m.drive=0
 const change=Math.atan2(Math.sin(theta-m.yaw),Math.cos(theta-m.yaw))
 m.yaw+=change*(S.calm?1:1-Math.exp(-dt*16))
 const bank=Math.max(-1,Math.min(1,change))
 m.turn+=((S.calm?0:bank)-m.turn)*(1-Math.exp(-dt*17))
 const pose=handGesture((ts-waveStarted)*.001,(ts-cheerStarted)*.001)
 const age=(ts-findStarted)*.001
 pose.reach=gestureEase(age,0,.18)-gestureEase(age,.35,.71)
 pose.fold=gestureEase(age,.25,.5)-gestureEase(age,.52,.88)
 // Walking wins immediately. Fade out a raised arm over the next few
 // frames, without restarting the gesture after the next stop.
 if(moving){
  waveStarted=cheerStarted=findStarted=-1e6
  for(const key in pose)pose[key]=(m[key]||0)*Math.max(0,1-dt*13)
 }
 Object.assign(m,pose)
 greetings.sample(0,ts,m,moving)
 followDot(m,dt)
 bayFox.sample(m,ts,dt)
}

// Each neighbour has an occasional small task and turns to greet a nearby
// courier. A player's wave or cheer takes priority over the autonomous cue.
function neighbourMotion(time,role,x,z){
 if(S.calm)return {role}
 const dance=greetings.partner(role,x,z)
 if(dance)return dance
 const phase=time+role*1.31
 const nearby=o=>(1-gestureEase(Math.hypot(o.x-x,o.z-z),3.8,5.3))*gestureEase(o.z-z,-1.2,-.2)
 const primary=nearby(S),secondary=crew.on?nearby(crew):0
 const one=Math.max(waveStarted,cheerStarted),two=crew.lastWave()
 const latest=Math.max(primary?one:-1e6,secondary?two:-1e6)
 const active=latest>=0&&performance.now()-latest<2710
 const guest=secondary>0&&(!primary||(active?two>one:
  Math.hypot(crew.x-x,crew.z-z)+.06<Math.hypot(S.x-x,S.z-z)))
 const near=guest?secondary:primary
 const cue=active?(guest?two:one):-1e6
 const reply=(performance.now()-cue)*.001-.26-(role%3)*.09
 const speed=role===3?.8:role===6?1.13:1
 const local=(phase*speed)%(9+role*.38)
 const pose=handGesture(local)
 if(role===1&&wharf.state().airborne)return {...handGesture(wharf.state().q*2.14),role,near:1,gesture:0}
 if(near&&reply>0&&reply<2.2){
  const answer=handGesture(reply*speed)
  const mix=near*(gestureEase(reply,0,.18)-gestureEase(reply,1.8,2.2))
  for(const key in pose)pose[key]+=(answer[key]-pose[key])*mix
 }
 const gesture=(gestureEase(local,3.5,4.12)-gestureEase(local,5.05,5.67))*(1-pose.wave)
 return {...pose,role,near,guest,gesture,workPhase:local-3.5}
}
// A waterfront garden surrounds each interior without covering the usable floor.
function terrace(kit){
 const {box,cir,leaf,orb,wire,at,cream,gold,red,wood,cedar,milk}=kit
 // The landing is shared. The two quays beyond it tell the story of the room.
 workYard.borders(kit,S.room)
 for(const sign of [-1,1]){
  for(let j=0;j<8;j++){
   const x=20+sign*(10.82+Math.sin(j*3.76)*2.91),z=16.1+j*1.49
   box('#a1fff3',x,-.933,z,.873,.031,.134)
  }
  // Tethered paper lanterns at the exit.
  at(20+sign*2.345,0,22.31,()=>{
   cir(cedar,0,-.032,0,.278,1.899,.28)
   cir(cream,0,.668,0,.34,.161,.342)
   orb(red,0,1.119,0,.689,.794,.65)
   cir(gold,0,1.115,0,.723,.095,.686)
   cir(cedar,0,1.524,0,.32,.104,.33)
   orb('#ffefab',-.112,1.316,.219,.179,.15,.174)
  })
 }
 for(let j=0;j<4;j++){
  box(cedar,20,-.105-j*.114,22.526+j*.39,4.093,.238,.42)
  box(j%2?wood:'#e89e50',20,.033-j*.114,22.493+j*.39,4.086,.096,.407)
  for(let sign of [-1,1])box(cream,20+sign*1.712,.092-j*.114,22.5+j*.39,.09,.045,.107)
 }
}
// One set of local motions per scene. Bodies and wings have their own pivots,
// and ignore the player while stationary if reduced motion is selected.
function streetDetails(kit,start,finish){
 const {box,cir,orb,leaf,part,wire,cream,milk,red,gold,ink,cedar}=kit
 const spin=[],dust=[]
 if(!S.room){
  // A ribbon-tailed butterfly or a little star moth drifts near each lane.
  for(let i=0;i<3;i++){
   const col=['#ff7942','#ffca24','#6ff4fa','#fd8076','#ffc534','#ffdc56'][S.d]||dayTrip()?.bright
   const bug=start()
   orb(ink,0,0,0,.131,.133,.414)
   for(let s of [-1,1])wire(s*.032,.032,.124,s*.093,.118,.232,.029,ink)
   finish(true)
   const wings=[]
   for(let s of [-1,1]){
    const wing=start()
    orb(i===2?'#fff7e1':col,.214*s,0,.052,.413,.123,.344)
    orb(i===2?col:milk,.146*s,.007,-.139,.237,.094,.217)
    orb(i===2?col:milk,.281*s,.062,.062,.105,.049,.096)
    bug.add(finish(true));wings.push(wing)
   }
   spin.push({bug,wings})
  }
  if(S.d===0||S.d===4||S.d===5)for(let j=0;j<12;j++){
   const bit=start()
   if(S.d===5){
    part('ou',j%3?'#fff6ad':'#a1f8ff',0,0,0,.147,.311,.13)
    part('ou',milk,0,0,0,.273,.117,.121)
   }else orb(j%3?'#ffafbd':'#fff4d9',0,0,0,.117,.056,.244)
   dust.push(finish(true))
  }
 }
 const steps=[]
 for(let j=0;j<6;j++){
  const trace=start()
  const color=S.room?'#d59556':S.d===5?'#fff2a9':'#fff7c8'
  part('cu',color,0,0,.039,.169,.021,.244)
  part('cu',color,0,0,-.132,.143,.021,.104)
  trace.visible=false
  steps.push(finish(true))
 }
 let next=0
 return (t,moving,dt)=>{
  for(let [i,{bug,wings}] of spin.entries()){
   const phase=t*(.7+i*.06)+i*5.3
   const u=[12.71,28.011,21.59][i]+Math.cos(phase)*1.193
   const v=[20.88,18.815,13.82][i]+Math.sin(2*phase)*1.167
   const near=Math.max(0,1-Math.hypot(u-S.x,v-S.z)/2.3)
   bug.position.set(u,.864+.233*Math.sin(phase*6)+(S.calm?0:near*1.67),v)
   bug.rotation.y=Math.atan2(-Math.sin(phase),2*Math.cos(phase*2))
   const angle=.579+.527*Math.cos(t*12+i)
   wings[0].rotation.z=-angle;wings[1].rotation.z=angle
  }
  for(let [i,v] of dust.entries()){
   const q=(t*.198+i*.387)%1
   v.position.set(3.74+i*2.98+Math.cos(t*1.358+i)*.72,.36+(1-q)*3.91,12.73+Math.sin(i*2.12)*6.946+q*2.38)
   v.rotation.y=t*3.683+i
   v.rotation.z=t*2.984+i
   v.scale.setScalar(Math.sin(Math.PI*q))
  }
  if(moving&&!S.calm&&courierMotion.foot){
   const stamp=steps[next]
   const cx=Math.cos(S.theta),sz=Math.sin(S.theta),s=courierMotion.foot
   const y=S.room?.112:!S.d&&Math.hypot(S.x-20,S.z-17)<3?.258:S.z>edgeZ(S.d)-1?.205:.129
   stamp.position.set(S.x+cx*s*.163,y,S.z-sz*s*.163)
   stamp.rotation.y=S.theta
   stamp.born=t
   next=(next+1)%steps.length
  }
  for(let stamp of steps){
   const age=t-(stamp.born??-10)
   stamp.visible=age>=0&&age<.483&&!S.calm
   if(stamp.visible)stamp.scale.setScalar(1.21-.98*age/.483)
  }
 }
}

// Costumed visitors trace an oval around Tess. They are scenery, so never
// block a walking route or cover the courier. Both views use the same path.
const paradeLooks=['44444','22222','33333'].map((code,i)=>dressed({
 avatar:{hair:['#713923','#352645','#4b291e'][i],skin:['#fab473','#b86f44','#ffcf8e'][i],hairStyle:i+1}
},code))
// The inner lane bends around a visitor before they reach the courier.
// The whole path fits between the bench, the boat pier, the fence and
// Tess's apron. Never remove a walker for crossing a line of sight.
const paradeTracks=[]
function paradeDetour(s,c,x,z){
 const dx=x-20,dz=z-15.29
 const rx=dx/5.08,rz=dz/3.17
 const radius=Math.hypot(rx,rz)
 if(radius<.735||radius>1.53)return 0
 const radial=Math.hypot(dx,dz)*(radius-1)/radius
 const arc=Math.hypot(s-rx/radius,c-rz/radius)*4.21
 const weight=(1-gestureEase(arc,.79,3.39))*(1-gestureEase(radial,.4,1.71))
 return (radius<.846?-.22:1.57)*weight
}
function parkGuests(time){
 const now=S.calm?0:time
 return paradeLooks.map((look,i)=>{
  const angle=now*.411+Math.PI*2/3*i+.23
  const s=Math.sin(angle),c=Math.cos(angle)
  const first=paradeDetour(s,c,S.x,S.z)
  const second=crew.on?paradeDetour(s,c,crew.x,crew.z):0
  const lane=Math.abs(first)>=Math.abs(second)?first:second
  const track=paradeTracks[i]??={}
  const delta=now-track.t
  const active=track.owner===S&&!S.calm&&track.calm===false&&delta>=0&&delta<.29
  const amount=active?1-Math.exp(-delta*13):1
  const shift=active?track.shift+(lane-track.shift)*amount:lane
  const x=20+s*(5.08-shift),z=15.29+c*(3.17-shift)
  const dx=S.x-x,dz=S.z-z
  const reply=(performance.now()-Math.max(waveStarted,cheerStarted,crew.on?crew.lastWave():-1e6))*.001-.19*i-.12
  const motion=handGesture(S.calm?-1:reply>0&&reply<1.65?reply:(now+i*2.1)%12)
  const pace=1.092
  const dist=active?Math.hypot(x-track.x,z-track.z):0
  const stride=active?(track.stride+dist*Math.PI/pace)%(2*Math.PI):angle+i
  const heading=active?(dist>.00001?Math.atan2(x-track.x,z-track.z):track.heading):Math.atan2(5.08*c,-3.17*s)
  const change=heading-track.course
  const course=active?track.course+Math.atan2(Math.sin(change),Math.cos(change))*amount:heading
  Object.assign(track,{x,z,course,heading,stride,t:now,shift,owner:S,calm:S.calm})
  // The head and shoulders turn further than the feet when waving.
  const turn=Math.atan2(dx,dz)-course
  const glance=1.58*Math.sin(turn)*motion.wave
  const yaw=course+.237*glance
  Object.assign(motion,{stride,pace,unit:.532,walk:S.calm?0:1,yaw,turn:.424*glance})
  return {x,z,yaw,look,motion,visible:true}
 })
}
function tapParade(px,py){
 for(const guest of parkGuests(prevTime)){
  if(!guest.visible)continue
  const [x,y]=world.project(guest.x,.96,guest.z)
  if(Math.hypot(x-px,y-py)>Math.max(12,Math.abs(world.project(guest.x,0,guest.z)[1]-y)))continue
  greetTown()
  return true
 }
 return false
}

// The sailor family follows a long oval along the promenade. They answer
// the courier in size order, then turn back into line without a yaw snap.
function pierDucklings(time){
 const t=S.calm?0:time
 return [1,.79,.65].map((size,i)=>{
  const a=t*.292-i*.212+.36
  const x=20+12.8*Math.sin(a),z=20.45+1.47*Math.cos(a)
  const dx=S.x-x,dz=S.z-z
  const visible=!activeRide&&(Math.abs(dx)>1.14||dz>1.1||dz< -2.28)
  const u=(performance.now()-Math.max(waveStarted,cheerStarted))*.001-i*.21-.04
  const f=S.calm?0:Math.min(1,Math.max(0,u/1.34))
  const spin=Math.min(1,Math.max(0,(f-.2)/.6))
  const turn=Math.sin(Math.PI*f)**2
  const heading=Math.atan2(12.8*Math.cos(a),-1.47*Math.sin(a))
  const step=t*9.4-i*1.31
  const yaw=heading+6.283185*spin*spin*(3-2*spin)
  const tilt=S.calm?0:.148*Math.sin(step)+.089*turn
  const y=S.calm?0:.073*Math.abs(Math.sin(step))+.65*turn+.145*Math.sin(f*Math.PI*2)**2
  return {x,z,y,size,visible,tilt,yaw,turn}
 })
}
function tapDucks(px,py){
 for(const duck of pierDucklings(prevTime)){
  if(!duck.visible)continue
  const [x,y]=world.project(duck.x,duck.y+duck.size*.5,duck.z)
  const radius=Math.max(18,Math.abs(world.project(duck.x,duck.y,duck.z)[1]-y)*1.88)
  if(Math.hypot(px-x,py-y)>radius)continue
  greetTown()
  toast(t('Quack, quack… ta-da!','嘎嘎、嘎嘎……噔噔！'))
  return true
 }
 return false
}
