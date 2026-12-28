// Follow the physical joints through the activities. A level tray is
// required even between contact frames, in the booth and on the stool.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=n=>fs.readFileSync(n+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const kit={start(){},finish(){return new T.Group()},orb(){},wire(){},part(){},leaf(){},box(){},cir(){},at:(x,y,z,f)=>f()}
const src=read('salon')+'\n;\n'+read('rig')
const {characterRig,poseCharacter,posePassenger,mirrorMotion,gullMotion}=Function('T','tailorItems','skinCatalog',src+'\nreturn {characterRig,poseCharacter,posePassenger,mirrorMotion,gullMotion}')(T,()=>({}),[])
const scenes=['still','wave','sit','walk','cheer','dance','wow','dream','sing','thank','hug','chat']
let frames=0,gulls=0,wrist=0,delta=0,amplitude=0,tilt=0,nearest=100,blink=0,open=0
for(let k=1;k<=7;k++){
 const r=k===7?null:characterRig(kit,{},k)
 const V=T.Vector3
 for(const scene of scenes){
  let last
  for(let n=0;n<=318;n++){
   const time=n/100,still=scene==='still'
   const m=mirrorMotion(scene,time,still,k)
   if(k===7){
    const perching=scene==='sit'
    const q=gullMotion(time,m,still,perching)
    assert.ok(Object.values(q).every(v=>typeof v==='boolean'||Number.isFinite(v)))
    if(perching)assert.ok(q.fold>.81&&q.foot===0&&!q.lift)
    if(still)assert.deepEqual(q,gullMotion(0,{},true))
    if(last)for(const key of ['wing','fold','foot','lift','open'])amplitude=Math.max(amplitude,Math.abs(q[key]-last[key]))
    last=q;gulls++;blink=Math.max(blink,q.lid);open=Math.max(open,q.open)
    continue
   }
   if(scene==='sit')posePassenger(r,{id:'wheel',time,still},1)
   else poseCharacter(r,time,m.stride,m.wave,-.111,still,m.walk,m)
   r.updateMatrixWorld(true)
   const j=r.joints,p=r.prop.getWorldPosition(new V())
   wrist=Math.max(wrist,p.distanceTo(j.handL.getWorldPosition(new V())))
   if(last)delta=Math.max(delta,last.distanceTo(p))
   last=p
   const up=new V(0,1,0).applyQuaternion(r.prop.getWorldQuaternion(r.prop.quaternion.clone()))
   const angle=Math.acos(Math.min(1,up.y))*180/Math.PI
   if(k===2){tilt=Math.max(tilt,angle);assert.ok(angle<6,scene+' tray '+angle)}
   if(k===3)assert.ok(angle<20,scene+' lamp '+angle)
   if(k===1){
    assert.equal(r.bentEar.parent,r.listener[1])
    assert.ok(r.bentEar.position.distanceTo(new V(.155,.793,.047))<1e-9)
   }
   if(k===6){
    const rotor=j.head.worldToLocal(r.turbine.getWorldPosition(new V()))
    nearest=Math.min(nearest,rotor.distanceTo(new V(-.351,.093,.774)))
   }
   frames++
  }
 }
}
console.log({frames,gulls,wrist,delta,tilt,nearest,amplitude,blink,open})
assert.ok(wrist<1e-8&&delta<.139&&nearest>.547)
assert.ok(amplitude<.218&&blink>.98&&open>.9)

