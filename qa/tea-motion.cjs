// Test the small and large muzzles with the bundled transform library.
// These cases need no GL renderer or private player data.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=n=>fs.readFileSync(n+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const source=['voyages','hideaways','little','salon','rig','invitations','tea-talk','tea-stage','tea-tray'].map(read).join('\n;\n')
const {characterRig,teaSet,teaPose,teaStories,teaTalk,teaDish,hideaways}=Function('T','skinCatalog','tailorItems',source+'\nreturn {characterRig,teaSet,teaPose,teaStories,teaTalk,teaDish,hideaways}')(T,[],()=>({}))
const V=T.Vector3,skip=()=>{}
const blank={start:skip,finish:()=>new T.Group(),box:skip,cir:skip,orb:skip,leaf:skip,part:skip,wire:skip,patch:skip,at:(x,y,z,fn)=>fn()}
let frames=0,sips=0,maxError=0,maxHand=0,maxDelta=0,cones=0
function checkPaint(v,...fields){
 assert.match(v,/^#[a-f0-9]{6}$/i)
 assert.ok(fields.length>=6&&fields.every(Number.isFinite))
 cones++
}
const art={part:(kind,...fields)=>checkPaint(...fields),box:checkPaint,cir:checkPaint,leaf:checkPaint,orb:checkPaint,
 at:(x,y,z,fn,...fields)=>{assert.ok([x,y,z,...fields].every(Number.isFinite));fn()},
 wire:(...fields)=>{const v=fields.pop();checkPaint(v,...fields)}}
for(const v of teaStories){
 assert.equal(v.steps.length,5)
 assert.equal(teaTalk[v.i].length,6)
 for(const b of v.steps){
  const count=cones
  teaDish(art,b.id)
  assert.ok(cones-count>8,b.en+' shapes')
 }
}
for(const face of [...hideaways.map(a=>({little:a.index})),{}]){
 const rig=characterRig(blank,face)
 for(const gaze of [-1,0,1]){
  const seat={gaze,player:gaze===0?-1:1}
  for(const order of [0,3]){
   const sample={seats:[seat],orders:[order]}
   let last=null
   for(let j=0;j<=355;j++){
    const t=j/100
    const clock={actorTime:t+.327,age:t,calm:false}
    const m=teaSet.mood(sample,0,clock)
    const {pos,dessert}=teaPose(rig,seat,m,clock)
    rig.updateMatrixWorld(true)
    const q=rig.joints.chest
    const v=new V(pos.x,pos.y,pos.z)
    const right=q.worldToLocal(rig.joints.handR.getWorldPosition(new V()))
    const left=q.worldToLocal(rig.joints.handL.getWorldPosition(new V()))
    maxHand=Math.max(maxHand,v.distanceTo(right),v.distanceTo(left))
    if(last)maxDelta=Math.max(maxDelta,last.distanceTo(right))
    last=right
    if(m.taste>.99999){
     const rim=dessert?new V(0,.461,-.163):new V(0,.471,-.276)
     const lip=face.little==null?new V(0,-.061,.879):new V(0,0,.035)
     const final=q.localToWorld(v.add(rim.applyAxisAngle(new V(1,0,0),pos.angle)))
     maxError=Math.max(maxError,rig.mouth.localToWorld(lip).distanceTo(final))
     sips++
    }
    rig.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
    frames++
   }
  }
 }
}
console.log({cones,frames,sips,maxError,maxHand,maxDelta})
assert.ok(maxError<.001)
assert.ok(maxHand<.461)
assert.ok(maxDelta<.036)
assert.ok(sips>1000)
