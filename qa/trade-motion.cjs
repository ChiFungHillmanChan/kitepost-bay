// Isolate the wrist from the changing local shoulder transform. An envelope,
// lamp, tray, pear, trowel or spinner must never drift away from its grip.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const {characterJoints,mirrorMotion,poseCharacter}=Function(read('rig')+'\nreturn {characterJoints,mirrorMotion,poseCharacter}')()
const j={}
for(const [name,parent,x,y,z] of characterJoints){
 const node=j[name]=new T.Group()
 if(parent)j[parent].add(node)
 node.position.set(x,y,z)
}
const prop=new T.Group(),watch=new T.Group()
j.handL.add(prop)
watch.base=watch.position.clone()
prop.add(watch)
const rig={joints:j,prop,tradeAccent:watch,smile:new T.Group(),mouth:new T.Group(),shade:new T.Group()}
let frames=0,maximum=0
for(let k=1;k<=6;k++){
 rig.trade=k
 const hand=new T.Vector3(),anchor=new T.Vector3(),last=new T.Vector3(),rot=prop.quaternion.clone()
 let low=9,high=0,angle=0
 for(let n=0;n<=960;n++){
  const t=n/120,m=mirrorMotion('chat',t,false,k)
  poseCharacter(rig,t,0,m.wave,-.37,false,0,m)
  j.root.updateMatrixWorld(true)
  prop.getWorldPosition(anchor);prop.getWorldQuaternion(rot)
  j.handL.getWorldPosition(hand)
  assert.ok(anchor.distanceTo(hand)<1e-8)
  if(n>0)maximum=Math.max(maximum,anchor.distanceTo(last))
  last.copy(anchor)
  if(m.gesture>.8)high=Math.max(high,hand.y)
  if(!m.gesture&&!m.wave)low=Math.min(low,hand.y)
  const y=new T.Vector3(0,1,0).applyQuaternion(rot)
  angle=Math.max(angle,Math.acos(Math.min(1,y.y))*180/Math.PI)
  assert.ok(hand.x<-.56)
  frames++
 }
 console.log(k,{low,high,angle})
 assert.ok(high-low>.08)
 if(k===2)assert.ok(angle<6)
 if(k===3)assert.ok(angle<20)
}
console.log({frames,maximum})
assert.ok(maximum<.07)

