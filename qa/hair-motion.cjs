// Validate every swatch and test the hair under waving, walking, cheering
// and sitting. Motion changes the tips. Hair ties do not leave the scalp.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=n=>fs.readFileSync(n+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const source=['salon','rig'].map(read).join('\n;\n')
const {characterRig,mirrorMotion,posePassenger,poseCharacter,salon}=Function('T','skinCatalog','tailorItems',source+'\nreturn {characterRig,mirrorMotion,posePassenger,poseCharacter,salon}')(T,[],()=>({}))
const Vec=T.Vector3,nop=()=>{}
const brush={start:nop,finish:()=>new T.Group(),box:nop,cir:nop,orb:nop,leaf:nop,part:nop,wire:nop,patch:nop,at:(x,y,z,f)=>f()}
let steps=0,poses=0,maxTie=0,delta=0
for(let n=0;n<12;n++){
 const avatar={hairStyle:n,hair:salon.dyes[n],eyes:n%8,mouth:n%6,pin:n%6,glasses:n%2===0,rims:n%6,paint:n,iris:n%6}
 assert.ok(salon.validate({...avatar,hair:n}))
 const r=characterRig(brush,{avatar})
 const chain=new T.Group(),seat=new T.Group()
 chain.add(seat);seat.add(r)
 const locks=r.locks||[]
 assert.equal(locks.length,[4,6].includes(n)?2:n===10?1:0)
 const head=r.joints.head
 const base=locks.map(({tail})=>tail.position.clone())
 for(const id of ['walk','dance','chat','wave','cheer','thank','wow','hug','wheel','lantern','boat','ship','coaster']){
  const prev=[]
  let swing=0
  for(let f=0;f<=300;f++){
   const time=f/100
   if(['wheel','lantern','boat','ship','coaster'].includes(id)){
    chain.rotation.z=.75*Math.sin(time*2.82)
    seat.rotation.x=.6*Math.cos(time*2.93)
    seat.rotation.z=.4*Math.sin(time*3.57)
    posePassenger(r,{id,time,still:false,wave:.67,waveClock:time},Math.min(1,time/.55))
   }else{
    const m=mirrorMotion(id,time,false)
    poseCharacter(r,time,m.stride,m.wave,-.32,false,m.walk,m)
   }
   chain.updateMatrixWorld(true)
   for(let i=0;i<locks.length;i++){
    const {tail,pony,s}=locks[i]
    const origin=head.worldToLocal(tail.getWorldPosition(new Vec()))
    maxTie=Math.max(maxTie,base[i].distanceTo(origin))
    const tip=head.worldToLocal(tail.localToWorld(new Vec(pony?.615:.235*s,-.93,pony?-.28:0)))
    assert.ok(tip.toArray().every(Number.isFinite))
    if(prev[i]){
     const span=tip.distanceTo(prev[i])
     delta=Math.max(delta,span)
     swing+=span
    }
    prev[i]=tip
    steps++
   }
   poses++
  }
  if(locks.length)assert.ok(swing>.2,id+' '+n+' hair was static')
 }
}
assert.ok(maxTie<1e-9)
assert.ok(delta<.083)
console.log({poses,steps,maxTie,delta})
