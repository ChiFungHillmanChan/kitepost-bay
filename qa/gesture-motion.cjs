// Exercise the actual joints without a canvas. Every costume uses this frame.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const {characterJoints,mirrorMotion,poseCharacter}=Function(read('rig')+'\nreturn {characterJoints,mirrorMotion,poseCharacter}')()
const j={}
for(const [name,parent,x,y,z] of characterJoints){
 const o=j[name]=new T.Group()
 if(parent)j[parent].add(o)
 o.position.set(x,y,z)
}
const rig={joints:j,smile:new T.Group(),mouth:new T.Group(),shade:new T.Group()}
function pose(id,age){
 const m=mirrorMotion(id,age,false)
 poseCharacter(rig,age,m.stride,m.wave,-.37,false,m.walk,m)
 j.root.updateMatrixWorld(true)
 for(const o of Object.values(j))assert.ok(o.matrixWorld.elements.every(Number.isFinite),id+' '+age+' invalid pose')
}
const loc=name=>j[name].getWorldPosition(new T.Vector3())
const log=p=>p.toArray().map(k=>k.toFixed(2)).join(' ')
const summary={}
for(const id of ['still','chat','wave','walk','cheer','dance','wow','thank','dream','sing','hug']){
 let lower=1,upper=-1,swing=0,v=0,prior
 for(let i=0;i<=300;i++){
  pose(id,i/100)
  const heights=[]
  for(const side of ['L','R']){
   const mt=j['shoe'+side].matrixWorld.elements
   const base=mt[13]-.057*mt[5]+.058*mt[9]-Math.hypot(.091*mt[5],.342*mt[9])
   heights.push(base)
  }
  lower=Math.min(...heights,lower)
  upper=Math.max(upper,Math.min(...heights))
  const h=loc('handR'),feet=loc('shoeR')
  if(prior){swing+=h.distanceTo(prior.h);v=Math.max(v,h.distanceTo(prior.h),feet.distanceTo(prior.feet))}
  prior={h,feet}
 }
 pose(id,.92)
 summary[id]=[log(loc('handR')),log(loc('head')),lower.toFixed(4),upper.toFixed(4),v.toFixed(3),swing.toFixed(2)]
 if(['dance','wow','thank','dream','sing','hug'].includes(id)){
  assert.ok(swing>.6,id+' no gesture')
  assert.ok(v<.22,id+' abrupt pose '+v)
  if(id==='hug'){
   const h=j.chest.worldToLocal(loc('handR'))
   assert.ok(h.x>.17&&h.x<.35&&h.z>.54,'hug paw '+log(h))
  }
  assert.ok(lower>.004&&upper<.006,id+' ungrounded shoes '+lower+' '+upper)
  assert.equal(mirrorMotion(id,.92,true).feel,undefined)
 }
}
console.log('right paw, head, lowest supporting foot, highest supporting foot, max 10 ms stride, paw distance')
console.log(summary)
