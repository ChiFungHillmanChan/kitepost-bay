// Independent seat dimensions and centreline checks. No browser or storage.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(name+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const {characterJoints,coasterTrack,pirateSeat,handGesture,posePassenger,rideTrack,stationReturn}=Function('T','parkArt',
 ['rig','pier3d','midway'].map(read).join('\n;\n')+
 '\nreturn {characterJoints,coasterTrack,pirateSeat,handGesture,posePassenger,rideTrack,stationReturn}')(T,{})
const j={},V=T.Vector3
for(const [name,parent,x,y,z] of characterJoints){
 const joint=j[name]=new T.Group()
 if(parent)j[parent].add(joint)
 joint.position.set(x,y,z)
}
const {root}=j,seat=new T.Group(),ship=new T.Group()
Object.assign(root,{joints:j,smile:new T.Group(),mouth:new T.Group(),shade:new T.Group()})
seat.add(root);ship.add(seat)
root.scale.setScalar(.663)
const samples={
 // period, bench, hip z, handle |x|, height, depth.
 wheel:[2*Math.PI/.406,.202,.049,.373,.548,.466],
 lantern:[2*Math.PI/.478,.205,-.035,.326,.476,.345],
 boat:[2*Math.PI/.626,.204,.022,.319,.482,.365],
 coaster:[14,.184,.047,.387,.489,.413],
 ship:[6.4,.199,.037,.382,.505,.425]
}
let frames=0,grip=0,gap=0,slip=0,maxShift=0,elbowStep=0,handStep=0
let low=10,high=-10,byAxle=0,rollStep=0,alignment=1
const at=(joint)=>seat.worldToLocal(joint.getWorldPosition(new V()))
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
for(const [id,[period,y,z,gx,gy,gz]] of Object.entries(samples)){
 const ride={id,p:{},wave:0,still:false,board:1}
 const last={}
 for(let part=0;part<=Math.ceil(period*120);part++){
  const t=ride.time=Math.min(part/120,period)
  ride.waveClock=t%3.219
  ride.wave=handGesture(ride.waveClock).wave
  const p=coasterTrack(t),boat=pirateSeat(t)
  ship.rotation.z=id==='ship'?boat.roll:0
  seat.rotation.set(0,0,0)
  if(id==='ship'){
   seat.position.set(0,-6.82,1.02)
   ship.position.set(30,8.9,12.25)
   byAxle=Math.max(byAxle,dist(seat.getWorldPosition(new V()),boat))
  }else if(id==='coaster'){
   seat.position.set(p.x,p.y,p.z)
   seat.rotation.set(p.pitch,p.yaw,p.roll,'YXZ')
   const prev=coasterTrack(t-.001),next=coasterTrack(t+.001)
   rollStep=Math.max(rollStep,Math.abs(p.roll-prev.roll))
   const dir=new V(next.x-prev.x,next.y-prev.y,next.z-prev.z).normalize()
   alignment=Math.min(alignment,dir.dot(new V(0,0,1).applyQuaternion(seat.quaternion)))
   for(let i=1;i<4;i++){
    const ahead=coasterTrack(t,i-1),behind=coasterTrack(t,i)
    const d=dist(ahead,behind)
    low=Math.min(d,low);high=Math.max(d,high)
   }
  }else seat.position.set(0,0,0)
  root.position.set(0,y-.594*.663,z)
  posePassenger(root,ride,1)
  ship.updateMatrixWorld(true)
  gap=Math.max(gap,dist(at(j.hips),{x:0,y,z}))
  for(const [side,sign] of [['L',-1],['R',1]]){
   const paw=at(j['hand'+side]),elbow=at(j['elbow'+side]),shoulder=j['shoulder'+side].position
   if(ride.wave===0||(id==='coaster'||id==='lantern'||id==='boat')!==(side==='L')){
    grip=Math.max(grip,dist(paw,{x:gx*sign,y:gy,z:gz}))
    maxShift=Math.max(maxShift,dist(shoulder,{x:.492*sign,y:.397,z:0}))
   }
   if(part){
    handStep=Math.max(handStep,dist(paw,last[side][0]))
    elbowStep=Math.max(elbowStep,dist(elbow,last[side][1]))
   }
   last[side]=[paw,elbow]
  }
  // At all phases of the cycle a return takes passenger and seat to
  // the correct platform even if they had already made several laps.
  const stop={id,board:1,time:t+period*8}
  stop.dock=stationReturn(stop)
  stop.dock.progress=1
  const dock=rideTrack(stop)
  const error=id==='ship'?Math.abs(pirateSeat(dock).roll):id==='coaster'?dist(coasterTrack(0),coasterTrack(dock)):
   Math.abs(Math.sin(dock*Math.PI/period))
  slip=Math.max(slip,error);frames++
 }
}
console.log({frames,grip,gap,slip,maxShift,handStep,elbowStep,low,high,alignment,byAxle,rollStep})
for(const v of [grip,gap,slip,byAxle])assert.ok(v<1e-6)
assert.ok(maxShift<.274&&handStep<.116&&elbowStep<.076)
assert.ok(low>1.94&&high<2.03)
assert.ok(alignment>.99&&rollStep<.001)

