// Real Three.js transform groups, synthetic colours, no WebGL context.
// Each animal must settle back to a single motion-free pose after a greeting.
const fs=require('node:fs'),assert=require('node:assert/strict')
const js=n=>fs.readFileSync(n+'.js','utf8')
const {T}=Function('window',js('three-bundle')+'\nreturn window')({})
const body=['voyages','hideaways','little','rig'].map(js).join('\n;\n')
const {characterRig,mirrorMotion,islanderMood,poseCharacter,hideaways}=Function('T',body+'\nreturn {characterRig,mirrorMotion,islanderMood,poseCharacter,hideaways}')(T)
const skip=()=>{}
const blank={start:skip,finish:()=>new T.Group(),box:skip,cir:skip,orb:skip,leaf:skip,part:skip,wire:skip,patch:skip,at:(x,y,z,f)=>f()}
const stamps=new Set()
let frames=0,extras=0
for(const a of hideaways){
 const n=a.index,rig=characterRig(blank,{little:n,courier:true})
 const pose=(s,t,still=false)=>{
  const m=mirrorMotion(s,t,still)
  poseCharacter(rig,t,m.stride,m.wave,-.37,still,m.walk,m)
  rig.updateMatrixWorld(true)
  frames++
  const out=[]
  rig.traverse(j=>{
   assert.ok(j.matrixWorld.elements.every(Number.isFinite),a.name+' '+s+' invalid transform')
   if(still)out.push(...j.matrixWorld.elements)
  })
  return out
 }
 const calm=pose('still',0,true)
 const sample=[]
 for(const s of ['still','chat','wave','walk','sing','dream','hug','dance','wow','cheer','thank']){
  let last
  for(let i=0;i<=625;i+=2){
   const t=i/100,cues=Object.values(islanderMood(n,t,mirrorMotion(s,t,false)))
   if(last&&s==='still')for(let j=0;j<cues.length;j++)assert.ok(Math.abs(cues[j]-last[j])<.14,a.name+' pulse jumps')
   if(s==='still'&&i%50===0)sample.push(cues.map(v=>Math.round(100*v)))
   pose(s,t)
   last=cues
  }
  for(let t of [.05,1,5.781])assert.deepEqual(pose(s,t,true),calm,a.name+' drift after '+s)
 }
 if(rig.charm||rig.wingL||rig.tail)extras++
 stamps.add(JSON.stringify(sample))
}
assert.equal(stamps.size,10)
assert.ok(extras>=9)
console.log({residents:stamps.size,extras,frames})
