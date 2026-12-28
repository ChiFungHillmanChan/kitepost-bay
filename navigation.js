// Positions are metres on the same north-up map in both renderers.
// Indoor tiles are two metres square. Tile 0 is the north-west corner.
// On the promenade the two frontages flank the square. Both lots are
// always occupied. Their greens, paths, cutaways and doors move together.
const frontLots=[3.65,36.35],promenadeZ=22
const quayTrees=[[1.48,14.28,.69],[38.52,14.28,.69],[6.32,23.75,.429],[33.68,23.75,.429]]
const doors = {
 post:[7.5,13.1,'Post office','郵局'],
 bakery:[32.5,13.1,'Bakery','麵包店'],
 get cottage(){return [frontLots[S?.life?.workshop?.plot?1:0],promenadeZ,'My cottage','我的小屋']},
 get jobs(){return [frontLots[S?.life?.workshop?.plot?0:1],promenadeZ,'Job centre','職業中心']}
}
const roomName=id=>shoreRooms.room(id)?who(shoreRooms.room(id)):id==='glasshouse'?glassHouse.label():outdoor(id)?who(outdoor(id)):venue(id)?who(venue(id)):t(doors[id][2],doors[id][3])
const fixtures={
 post:[[1,'mail',3],[7,'album'],[21,'counter',2],[24,'gifts']],
 bakery:[[0,'oven',2],[5,'shop',3],[25,'picnic',2],[31,'stall']],
 jobs:[[0,'police',2],[3,'paint',2],[6,'doctor',2],[25,'awards'],[31,'clubdesk']],
 cottage:[[0,'wardrobe'],[7,'desk']]
}
function footprint(cells){
 const X=cells.map(i=>i%8),Z=cells.map(i=>i>>3)
 return {x:13+Math.min(...X)+Math.max(...X),z:11+Math.min(...Z)+Math.max(...Z),
  w:2*(1+Math.max(...X)-Math.min(...X)),d:2*(1+Math.max(...Z)-Math.min(...Z))}
}
function roomProps(){
 if(shoreRooms.here())return shoreRooms.props()
 if(S.room==='glasshouse')return glassHouse.props()
 if(currentField())return [...fieldObstacles(currentField()),...fieldAnimals(currentField())]
 if(venue(S.room))return venueProps(venue(S.room))
 return (fixtures[S.room]||[]).map(([i,kind,w=1])=>{
  const cells=Array.from({length:w},(_,k)=>i+k)
  return {kind,i,cells,...footprint(cells)}
 })
}
function roomObjects(){
 const props=roomProps()
 if(S.room==='cottage')for(const [index,v] of (lifeStyle().floor||[]).entries()){
  props.push({kind:'furniture',index,cells:v.cells,...footprint(v.cells)})
 }
 return props
}
function enterRoom(id){
 if(outdoor(id))return enterField(outdoor(id))
 const shore=shoreRooms.room(id)
 if((!shore&&id!=='glasshouse'&&!doors[id]&&!venue(id))||travelTimer||activeRide)return
 const d=shore?.d||venue(id)?.d||0
 if(S.d!==d)return travel(d,()=>enterRoom(id))
 stop();S.room=id;S.x=20;S.z=20.8;S.theta=id==='glasshouse'||shore?0:Math.PI
 if(save())closePanel()
}
function exitRoom(outside=false){
 if(currentField())return leaveField(outside)
 const room=venue(S.room)||shoreRooms.here()
 if(S.room==='glasshouse'){
  if(outside!==true)return enterRoom('cottage')
  S.room='cottage'
 }
 if(!doors[S.room]&&!room)return
 const r=room?.parent?venues[room.parent]:room
 if(r!==room&&outside!==true){
  const p=venueProps(r).find(v=>v.kind==='inside')
  stop();Object.assign(S,{room:r.id,x:p.x,z:p.z+p.d/2+1,theta:0})
  if(save())closePanel()
  return
 }
 const [x,z]=r?[r.x,r.z]:doors[S.room]
 stop();Object.assign(S,{x,z:z+1.1,room:'',theta:0})
 if(save())closePanel()
}
let solids=[],walkGrid
function terrain(){
 solids=[]
 function rect(x1,x2,z1,z2){solids.push([x1,x2,z1,z2])}
 function block(x,z,w=1.26,d=w){rect(x-w/2,x+w/2,z-d/2,z+d/2)}
 function bench(x,z){block(x,z,3.32,1.5)}
 function fence(x,X,z){rect(x-.38,X+.38,z-.43,z+.43)}
 if(S.pier){
  // Both ride footprints stop at the painted queue line. Keep the gap open.
  rect(0,19.39,0,15.999);rect(21.61,40,0,15.999)
 }else if(S.room){
  for(const p of roomObjects())block(p.x,p.z,p.w+.24,p.d+.24)
  workingRooms.border(block)
 }else{
  // Shore, structural props, rails and tree trunks. Grass and flowers are walkable.
  if(S.d===0){
   rect(3.15,11.85,7.42,13.55);rect(28.15,36.85,7.42,13.55)
   rect(17.48,22.52,2.45,7.9)
   for(const x of frontLots)rect(x-2.68,x+2.68,promenadeZ-3,promenadeZ+.44)
   if(lifeStyle().displays[1])block(24.92,21.1,2.36)
   block(finds[0].x,finds[0].z,1.89,1.53);block(finds[4].x,finds[4].z,2.1,.95);bench(finds[2].x,finds[2].z)
   block(15,8,1);block(24,10,1);block(28,13,2.42,1.43)
   for(let x of [2,5,8,12,15,24,27,31,36,39])block(x,3.2)
   for(const [x,z] of quayTrees)block(x,z)
   for(let x of [13.8,26.8]){block(x,5.96);block(x===13.8?11.84:x,22.7,2.5,1.42)}
   for(let x of [1.5,38.6])block(x,9.5,.9,7.8)
   for(let x of [5.05,9.94,30.05,34.95])block(x,13.5,2.65,1.35)
  }else if(S.d===1){
   rect(8.4,14.62,17.8,22.73);rect(14,19.41,8.2,11.2)
   for(let [a,b] of [[1.3,6.1],[7.84,15.75],[20.58,21.97]])rect(15,18,a,b)
   for(let x of [3.6,7.5,11.3,26,30,34,38])for(let z of [3.71,8.24,12.4])if(x!==26||z!==12.4)block(x,z)
   for(let x of [3.7,6.7,32,35,37.9])block(x,22)
   fence(29,35,16.1);fence(8,15,25);bench(22,5);bench(25,10)
   block(16.4,19.35,1.9,1);block(8,13,2,1.75);block(26,21,2.2,1.25)
  }else if(S.d===2){
   rect(7.73,13.82,19.55,24.1);rect(28.93,33.72,10.1,13.6);rect(24.55,34.5,4.72,9.34)
   fence(25,35,9.6);fence(4,14,15);bench(18,11)
   block(10,9,5.53,5.53);block(22,21.89,6.58,4.92)
   for(let x of [4,8,12,16,20,35,38])block(x,4)
   for(let x of [3.91,15,28.5,34])block(x,22,.98)
   for(let [x,z] of [[24,4],[5,17],[12,16]])block(x,z,2.1,.95)
  }else if(dayTrip()){
   tourWalls(block,dayTrip())
  }else if(S.d>=4){
   islandTerrain(block,S.d)
  }else{
   rect(17.19,22.81,2.91,8.64);block(19,25,2.05,.97);block(6,17,2.05,.97)
   bench(13,10);bench(9,20);fence(4.4,14,24.1);fence(25,35.6,24.1)
   block(29,17,8,1.86);block(16,6,2.11,2.05);block(31,20,2.11,2.05);block(27,12)
   for(let x of [2,6,10,14,26,30,34,38]){block(x,3);block(x-1,6)}
   for(let x of [3,5,35,38])for(let z of [12,21.55])block(x,z)
  }
  for(let n of npcs)if(n.d===S.d)block(n.x,n.z,1.77,1.55)
  for(let x of [17.85,22.15])block(x,30.5)
 }
 walkGrid=null
 if(!valid(S.x,S.z)||S.room&&!reachableFromDoor()){
  if(S.pier){S.x=20;S.z=22.5;S.theta=Math.PI;return}
  S.x=!S.room&&S.d===2?16.33:20;S.z=S.room?20.8:S.d===2?18:20.5;S.theta=0
 }
}
function withinGround(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return false
 if(S.pier)return x>=1&&x<=39&&z>=13&&z<=26.5
 if(currentField())return x>=4.65&&x<=35.35&&z>=7.49&&z<=25.42
 if(S.room){
  if(x<12.42||x>27.58||z<10.42||z>21.58)return false
 }else{
  const pier=Math.abs(x-20)<=2.48&&z>=edgeZ(S.d)-.97
  if(x<1.1||x>38.9||z<1.3||z>31.52||!pier&&!onShore(S.d,x,z,.54))return false
 }
 return true
}
function valid(x,z){
 if(!withinGround(x,z))return false
 for(const a of solids)if(x>=a[0]&&x<=a[1]&&z>=a[2]&&z<=a[3])return false
 return true
}
// Swept segments keep fast keyboard steps and smoothed routes on the same terrain.
function clearStep(x,z,u,v){
 // Intersect the entire segment with each solid. Even a short segment can
 // cut a corner of the boat pond between two valid ground samples.
 const dx=u-x,dz=v-z
 for(const [left,right,back,front] of solids){
  if(Math.max(x,u)<left||Math.min(x,u)>right||Math.max(z,v)<back||Math.min(z,v)>front)continue
  // With one constant coordinate, overlap of the bounds suffices.
  if(!dx||!dz)return false
  const enter=Math.max(0,((dx>0?left:right)-x)/dx,((dz>0?back:front)-z)/dz)
  const leave=Math.min(1,((dx>0?right:left)-x)/dx,((dz>0?front:back)-z)/dz)
  if(enter<=leave)return false
 }
 // When entering the pier from either side the last point of the beach
 // must still be on land. The pier itself extends beyond the coastline.
 if(!S.room&&!S.pier&&dx&&Math.max(z,v)>=edgeZ(S.d)-.97){
  for(const side of [20-2.48,20+2.48]){
   const t=(side-x)/dx
   if(t<=0||t>=1)continue
   const at=z+dz*t
   if(at>=edgeZ(S.d)-.97&&!onShore(S.d,side,at,.54))return false
  }
 }
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)*25))
 for(let i=1;i<=n;i++)if(!withinGround(x+dx*i/n,z+dz*i/n))return false
 return true
}
function reachableFromDoor(){
 if(currentField())return true
 const blocked=new Set(roomObjects().flatMap(o=>o.cells)),seen=new Set([43])
 const at=Math.floor((S.x-12)/2)+8*Math.floor((S.z-10)/2)
 for(const i of seen){
  if(at===i)return true
  for(let j of [i-8,i+8,i-1,i+1])if(j>=0&&j<48&&Math.abs(j%8-i%8)<=1&&!blocked.has(j))seen.add(j)
 }
 return false
}
// Flood from the nearest visible half-metre nodes. When a prop is solid,
// choose the closest reachable spot. Reduce the route to clear sight lines.
function path(x,z,from=S){
 if(clearStep(from.x,from.z,x,z))return [[x,z]]
 if(!walkGrid){
  walkGrid=new Uint8Array(81*65)
  for(let j=0;j<walkGrid.length;j++)walkGrid[j]=+valid(j%81/2,Math.floor(j/81)/2)
 }
 const seen=new Uint8Array(walkGrid.length),list=[]
 const a=Math.round(from.x*2),b=Math.round(from.z*2)
 for(let u=a-1;u<=a+1;u++)for(let v=b-1;v<=b+1;v++){
  const j=u+v*81
  if(walkGrid[j]&&clearStep(from.x,from.z,u/2,v/2)){list.push([u,v,-1]);seen[j]=1}
 }
 let best=-1,cost=Infinity
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]
 for(let p=0;p<list.length;p++){
  const [u,v]=list[p],dist=(u-x*2)**2+(v-z*2)**2
  if(dist<cost){best=p;cost=dist;if(dist<.26)break}
  for(let [du,dv] of dirs){
   const j=u+du+81*(v+dv)
   if(!walkGrid[j]||seen[j]||(du*dv&&(!walkGrid[j-du]||!walkGrid[j-81*dv])))continue
   seen[j]=1;list.push([u+du,v+dv,p])
  }
 }
 const chain=[],result=[]
 while(best>=0){const [u,v,k]=list[best];chain.unshift([u/2,v/2]);best=k}
 if(chain.length&&clearStep(...chain.at(-1),x,z))chain.push([x,z])
 let start=[from.x,from.z]
 for(let j=0;j<chain.length;){
  let end=chain.length-1
  while(end>=j&&!clearStep(...start,...chain[end]))end--
  if(end<j)break
  start=chain[end];result.push(start);j=end+1
 }
 return result
}
// In the front street view, two children a metre apart in depth can
// still cover one another. Prefer visible, side-by-side conversation
// spots, then diagonals and finally a reachable gap in a tight lane.
// The route planner still decides whether each candidate is reachable.
function chatSpots(person,visitor,reach){
 const crowd=[...players.here(),...npcs.filter(n=>n.d===S.d),S,...crew.on?[crew]:[]]
  .filter(v=>v!==person&&v!==visitor)
 const from=visitor||person
 const space=(x,z,v)=>Math.hypot(x-v.x,.42*(z-v.z))
 const points=[]
 for(const r of [2.24,1.87,2.58,1.47,2.95]){
  if(r>=reach-.065)continue
  for(const a of [0,-.22,.26,-.58,.58,-.92,.92,-1.34,1.34])for(const s of [-1,1]){
   const x=person.x+r*s*Math.cos(a),z=person.z+r*Math.sin(a)
   if(!valid(x,z)||!clearStep(person.x,person.z,x,z))continue
   const across=Math.abs(x-person.x)
   const sight=Math.min(2.27,space(x,z,person),...crowd.map(p=>space(x,z,p)))
   let rank=10*Math.max(0,2.08-sight)+6*Math.max(0,1.95-across)
   rank+=Math.hypot(x-from.x,z-from.z)*.175+Math.abs(r-2.24)*.7+Math.abs(z-person.z+.42)*.74
   // Also avoid a walker who has already picked a resting place.
   for(const p of crowd)if(p.route?.length){
    const [u,v]=p.route.at(-1)
    rank+=4*Math.max(0,1.97-Math.hypot(u-x,.42*(v-z)))
   }
   points.push([rank,[x,z]])
  }
 }
 return points.sort((a,b)=>a[0]-b[0]).map(pair=>pair[1])
}
function approach(o){
 if(o.front)return o.front
 if(o.en)return [o.x+(S.x<o.x?-1.94:1.94),o.z+.83]
 if(o.kind==='furniture'){
  const options=[],blocked=new Set(roomObjects().flatMap(v=>v.cells))
  for(const i of o.cells)for(let j of [i+8,i-1,i+1,i-8]){
   if(j<0||j>47||Math.abs(j%8-i%8)>1||blocked.has(j))continue
   const p=footprint([j])
   if(!path(p.x,p.z).at(-1)?.every((v,k)=>Math.abs(v-[p.x,p.z][k])<.06))continue
   options.push(p)
  }
  const p=options.sort((a,b)=>distance(a)-distance(b))[0]
  if(p)return [p.x,p.z]
 }
 return ({
 I01:[finds[0].x+.82,finds[0].z+1.51],I02:[12.4,14.57],I03:[finds[2].x+.28,finds[2].z+1.4],I04:[27.65,14.65],I05:[finds[4].x,finds[4].z+.73],
 I06:[26,19.7],I07:[15,9.55],I08:[24,11.49],I09:[20.21,27],
 I10:[31,18.4],I11:[18.92,13.43],I12:[12,23.5],I13:[12,6.55],I14:[25,11.55],
 I15:[26,22.52],I16:[8,14.55],I17:[22,6.6],I18:[18.42,19],
 I19:[5,18.46],I20:[28.5,10.25],I21:[12,24.7],I22:[21,18.7],I23:[28,24],I24:[18,12.5],
 I25:[30,14.65],I26:[12,17.55],I27:[24,5.47],I28:[19,26.53],I29:[9,21.59],I30:[26,18.5],
 I31:[31,21.59],I32:[13,11.59],I33:[22,10.51],I34:[6,18.46],I35:[27,13.59],I36:[16,7.66]
 })[o.id]||[o.x,o.z]
}
function walk(o,fn=null){
 if(modal.open||travelTimer||activeRide)return
 midwayPlay.closeBar()
 if(S.pier&&(o.act||o.en))return walkBridge(false,()=>walk(o,fn))
 if(o.wall)return fn?.()
 stop(true);$('tip').style.opacity=0
 const [x,z]=approach(o)
 target={o,fn,owner:S,slot,d:S.d,room:S.room,pier:!!S.pier};route=path(x,z)
 if(crew.on&&fn&&o.kind==='ride')pairBoarding.approach(target,x,z)
}
// A deep counter and a side door can be less than a tile apart. Use
// the marked standing point for picking a station with either keyboard,
// keeping the actual object distance for pickups and route completion.
function aimDistance(o,actor=S){
 const d=distance(o,actor)
 if(o.kind==='exhibit'&&d<3.7){
  const gap=Math.hypot(o.front[0]-actor.x,o.front[1]-actor.z)
  return gap<.96?gap-1.19:d+.02
 }
 if(!S.room||!o.kind||!o.front||d>=3.7)return d
 const gap=Math.hypot(o.front[0]-actor.x,o.front[1]-actor.z)
 return gap<1.25?gap-1.25:d
}
function nearest(){
 const near=markers.slice().sort((a,b)=>aimDistance(a.o)-aimDistance(b.o))[0]
 const child=streetBar.beside(S,near?.o)
 if(child)return streetBar.meet(child)
 if(near&&flightSchool.tool(near.o)&&aimDistance(near.o)<0){
  stop(true);S.theta=Math.atan2(near.o.x-S.x,near.o.z-S.z)
  return near.fn()
 }
 if(near&&distance(near.o)<3.7)walk(near.o,near.fn)
 else if(currentField()?.float)festival.guide()
 else if(S.room)walkTo('exit')
 else journal()
}
function distance(o,actor=S){
 const dx=Math.abs(o.x-actor.x),dz=Math.abs(o.z-actor.z)
 // Approach a wide swing or drum set from its edge, including with P2.
 if(o.kind?.startsWith('decor'))return Math.hypot(Math.max(0,dx-o.w*.5+1),Math.max(0,dz-o.d*.5+1))
 return Math.hypot(dx,dz)
}
// Cross on foot. The second leg starts only if the player reaches the
// bridge, so manual movement still cancels an automatic route cleanly.
function changeBoardwalk(toPier,after){
 if(S.d!==2||S.room||activeRide||travelTimer)return
 stop();midwayPlay.closeBar()
 if(toPier)Object.assign(S,{pier:true,x:20,z:22.5,theta:Math.PI})
 else {delete S.pier;Object.assign(S,{x:3.66,z:16.33,theta:Math.PI/2})}
 if(!save())return
 refresh()
 if(after)after()
}
function walkBridge(toPier,after){
 const gate=markers.find(m=>m.o.id===(toPier?'pier':'backBeach'))
 if(gate)walk(gate.o,()=>changeBoardwalk(toPier,after))
}
function walkTo(id){
 if(activeRide||travelTimer)return
 closePanel()
 if(S.d===2&&!S.room){
  if(!S.pier&&isPierRide(id))return walkBridge(true,()=>walkTo(id))
  if(S.pier&&!isPierRide(id)&&id!=='backBeach')return walkBridge(false,()=>{if(id!=='pier')walkTo(id)})
 }
 const m=markers.find(m=>m.b.dataset.pin===id)
 if(m)walk(m.o,m.fn)
}
// Foot-operated entrances. Test the direction and the short approach strip,
// not proximity alone. Loading a save or walking across a shop front is safe.
function threshold(o){
 if(o.id==='pier')return [3.26,16.35,-1,0,.87]
 if(o.id==='backBeach')return [20,25.4,0,1,1.59]
 if(o.id==='exit')return [20,currentField()?24.77:21.22,0,1,1.61]
 if(o.yardDoor)return [o.x,7.99,0,-1,1.19]
 if(o.fair)return
 if(outdoor(o.id))return S.d%2?[36.99,17,1,0,1.4]:[3.01,17,-1,0,1.4]
 if(Object.hasOwn(lensNotes,o.id))return
 if(o.id==='gate')return [20,29.32,0,1,1.47]
 if(o.id==='trail')return S.d%2?[2.52,17,-1,0,1.35]:[37.48,17,1,0,1.35]
 if(!S.room&&(Object.hasOwn(doors,o.id)||venue(o.id)||shoreRooms.room(o.id)))return [o.x,o.z+.87,0,-1,.92]
 if(o.isleBoard)return [o.x,o.z+.94,0,-1,.81]
 if(o.kind==='parcel'||o.kind==='exhibit')return
 if(S.room==='glasshouse'&&o.kind==='windowSeat')return [14.639,19.63,-1,0,.701]
 if(S.room==='glasshouse'&&o.kind==='postbox')return [25.558,19.63,1,0,.701]
 if(o.kind?.startsWith('decor')){
  const k=o.x<20?1:-1
  return [o.x+k*(o.w/2+.54),o.z,-k,0,o.d*.46]
 }
 if(o.kind&&o.kind!=='furniture'&&o.front){
  if(o.id==='boat')return [21,24.96,0,-1,1.41]
  return [o.x,o.kind==='ride'?o.front[1]+.21:o.z+o.d/2+.53,0,-1,Math.max(.91,o.w?o.w*.46:1.38)]
 }
 if(S.d>=4&&!o.local&&o.front&&o.id!=='friend')return [o.x,o.z+.94,0,-1,1.16]
}
let lastPortal=''
function crossThreshold(oldX,oldZ,dx,dz,actor=S){
 if(!S.walkIn||modal.open||travelTimer)return false
 for(const {o,fn} of markers){
  const point=threshold(o)
  if(!point)continue
  const [x,z,nx,nz,halfWidth]=point
  const along=(actor.x-x)*nx+(actor.z-z)*nz
  const side=Math.abs((actor.x-x)*nz-(actor.z-z)*nx)
  const id=slot+'-'+S.d+'-'+S.room+'-'+o.id
  if((actor===S?lastPortal:crew.lastPortal)===id){
   if(along<-.24||side>halfWidth+.19){if(actor===S)lastPortal='';else crew.lastPortal=''}
   else continue
  }
  if(side>halfWidth||dx*nx+dz*nz<=0)continue
  const prior=(oldX-x)*nx+(oldZ-z)*nz
  if(prior>.59||along<0&&prior+dx*nx+dz*nz<0)continue
  // The proposed step may be beyond the door collision. Dock on its safe side.
  if(along<0&&valid(x,z)&&clearStep(actor.x,actor.z,x,z)){actor.x=x;actor.z=z}
  if(actor===S)lastPortal=id;else crew.lastPortal=id
  if(flightSchool.tool(o)){
   if(actor===S)stop(true);else crew.reset()
  }else stop()
  actor.theta=Math.atan2(nx,nz)
  if(crew.on&&o.kind==='ride')walk(o,fn)
  else fn()
  return true
 }
 return false
}
// Drag the ground to steer continuously with a mouse, pen or single thumb.
// Taps still take the shortest path. The first movement past the dead zone
// owns the pointer until release, including when a threshold opens a panel.
const steering={pointer:null,x:0,y:0,dx:0,dz:0,drag:false,skip:false}
function endSteering(){
 const g=steering
 if(g.drag)g.skip=true
 g.pointer=null;g.drag=false;g.dx=g.dz=0
 $('stick').hidden=true
}
function beginSteering(){
 document.addEventListener('pointerdown',e=>{
  const g=steering
  // A guest may already own the first touch on the blue controls. The
  // first free finger on the ground still belongs to the courier.
  if(e.button!==0||g.pointer!==null||!e.isPrimary&&!(crew.on&&e.pointerType==='touch'))return
  if(e.target!==$('world')||modal.open||travelTimer||activeRide)return
  g.skip=false
  midwayPlay.closeBar()
  g.pointer=e.pointerId;g.x=e.clientX;g.y=e.clientY
  e.target.setPointerCapture(e.pointerId)
 })
 document.addEventListener('pointermove',e=>{
  const g=steering
  if(g.pointer!==e.pointerId)return
  const dx=e.clientX-g.x,dz=e.clientY-g.y,len=Math.hypot(dx,dz)
  if(!g.drag&&len<10)return
  g.drag=true
  target=null;route=[]
  for(const k of keys)if(!crew.on||!k.startsWith('arrow'))keys.delete(k)
  $('tip').style.opacity=0
  g.dx=len>6?dx/len:0;g.dz=len>6?dz/len:0
  const stick=$('stick')
  stick.hidden=false;stick.style.left=g.x+'px';stick.style.top=g.y+'px'
  stick.firstElementChild.style.transform='translate('+g.dx*Math.min(31,len)+'px,'+g.dz*Math.min(31,len)+'px)'
 })
 function release(e){
  if(steering.pointer!==e.pointerId)return
  const moved=steering.drag
  endSteering()
  if(moved)storeState()
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,release)
 window.addEventListener('blur',endSteering)
}
function advance(dt){
 if(activeRide)return false
 const arrow=k=>!crew.on&&keys.has('arrow'+k)
 let dx=+(keys.has('d')||padDirections.has('d')||arrow('right'))-+(keys.has('a')||padDirections.has('a')||arrow('left'))
 let dz=+(keys.has('s')||padDirections.has('s')||arrow('down'))-+(keys.has('w')||padDirections.has('w')||arrow('up'))
 if(steering.drag){dx=steering.dx;dz=steering.dz}
 const step=dt*(S.room?6.7:8.6),oldX=S.x,oldZ=S.z
 if(dx||dz){
  target=null;route=[]
  const l=Math.hypot(dx,dz)
  S.theta=Math.atan2(dx,dz)
  if(clearStep(S.x,S.z,S.x+step*dx/l,S.z))S.x+=step*dx/l
  if(clearStep(S.x,S.z,S.x,S.z+step*dz/l))S.z+=step*dz/l
  if(crossThreshold(oldX,oldZ,step*dx/l,step*dz/l))return false
  return oldX!==S.x||oldZ!==S.z
 }
 if(!target)return false
 if(target.owner!==S||slot!==target.slot||S.d!==target.d||S.room!==target.room||!!S.pier!==target.pier){
  target=null;route=[];return false
 }
 if(!route.length){
  if(target.pair&&!pairBoarding.ready(target))return false
  const {o,fn}=target;target=null
  if(fn)S.theta=Math.atan2(o.x-S.x,o.z-S.z)
  if(!storeState()){
   refresh()
   toast(t('Couldn’t save the walk. Try again.','未能儲存這段路，請重試。'))
   return false
  }
  if(fn&&distance(o)<(o.kind?3.85:2.85))fn()
  return false
 }
 let [x,z]=route[0];dx=x-S.x;dz=z-S.z
 const l=Math.hypot(dx,dz)
 if(l>.001)S.theta=Math.atan2(dx,dz)
 if(l<=step){S.x=x;S.z=z;route.shift()}
 else{S.x+=step*dx/l;S.z+=step*dz/l}
 // For ground taps check only the intended final step. Routes to a named
 // target must pass other doors without opening a shop along the way.
 if(!target.fn&&!target.o.id&&!route.length&&crossThreshold(oldX,oldZ,S.x-oldX,S.z-oldZ))return false
 return true
}
