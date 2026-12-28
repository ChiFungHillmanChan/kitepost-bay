// Art, bone nesting, rest poses, fin and foot continuity in both moods.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const {guardianBook,guardianRig,guardianPose,flyGuardian}=Function('T',read('guardians')+'\nreturn {guardianBook,guardianRig,guardianPose,flyGuardian}')(T)
let calls=0,frames=0
const point=(col,...args)=>{
 assert.match(col,/^#[a-f0-9]{6}$/i)
 assert.ok(args.length>=6&&args.every(Number.isFinite));calls++
}
const kit={start(){},finish:()=>new T.Group(),box:point,cir:point,orb:point,leaf:point,part:(_,c,...args)=>point(c,...args),wire:(...args)=>point(args.pop(),...args),at:(x,y,z,fn,...args)=>{assert.ok([x,y,z,...args].every(Number.isFinite));fn()}}
const traces=new Set()
for(const g of guardianBook){
 for(const key of ['en','zh','animal','species','before','plea','after','thanks'])assert.ok(g[key]?.length)
 for(const storm of [true,false]){
  const spec={i:g.i,storm}
  const before=calls,rig=guardianRig(kit,spec)
  assert.ok(calls-before>85)
  const fixed=guardianPose(spec,0,true)
  for(const act of ['glide','wave','dance','cheer','hug','walk','spin']){
   assert.deepEqual(guardianPose(spec,17,true,act,.94),fixed)
   const history=[]
   let old
   for(let j=0;j<302;j++){
    const pose=guardianPose(spec,j/60,false,act,.5*Math.sin(j/60),.166)
    flyGuardian(rig,pose)
    rig.updateMatrixWorld(true)
    const points=[]
    for(const [n,node] of Object.entries(rig.bones)){
     const a=node.matrixWorld.elements
     assert.ok(a.every(Number.isFinite),[g.en,storm,j,n].join(' · '))
     points.push(a[12],a[13],a[14])
    }
    if(old)for(let i=0;i<points.length;i++)assert.ok(Math.abs(old[i]-points[i])<.134)
    old=points
    if(j%14===0)history.push(pose.wing1[2].toFixed(3))
    frames++
   }
   traces.add(history.join(','))
  }
 }
}
assert.equal(traces.size,40)
console.log({guardians:guardianBook.length,poses:traces.size,frames,calls})
