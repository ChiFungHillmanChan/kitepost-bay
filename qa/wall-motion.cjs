// Stamp-only exhibits. Verify all primitives, dye variants, motion continuity,
// rest poses, two-pan suspension and that the model never mutates the save.
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['voyages','counter-critters','check-in','junction','stitch-games','cabinet-crafts','cabinet-shows','table-rewards']
 .map(k=>fs.readFileSync(k+'.js','utf8')).join('\n;\n')
const colors=fs.readFileSync('skins.js','utf8').match(/^const studioPalette=.*$/m)[0]
const S={detail:true}
const {venues,tableRewards}=Function('S',colors+'\n'+src+'\nreturn {venues,tableRewards}')(S)
let frames=0,moving=0,total=0,maxPosition=0,largest=0,fingerprints=new Set(),rooms=0,weights=0
const names=new Set(),segments=[]
for(const r of Object.values(venues)){
 S.stamps=[]
 assert.ok(!tableRewards.visible(r))
 S.stamps=[r.id];S.room=r.id;S.d=r.d
 assert.equal(tableRewards.visible(r),r.game!=='guard',r.id)
 if(r.game==='guard')continue
 rooms++
 for(const dye of r.game==='mosaic'?[0,1,2]:[0]){
  S.wallThreads=Array(3).fill(dye)
  const old=JSON.stringify(S)
  const batch=[],parts=[]
  const add=(color,...values)=>{
   assert.match(color,/^#[0-9a-f]{6}$/i)
   assert.ok(values.length>=6&&values.every(Number.isFinite),r.id+' primitive '+values)
   parts.push([color,...values]);total++
  }
  const kit={
   at:(x,y,z,fn,...a)=>{assert.ok([x,y,z,...a].every(Number.isFinite));fn()},
   box:add,orb:add,cir:add,part:(s,...a)=>add(...a),
   wire:(x,y,z,a,b,c,w,t)=>add(t,x,y,z,a,b,c,w),
   pivotAt:(x,y,z,draw,pose)=>{
    const g={position:{x,y,z},rotation:{x:0,y:0,z:0},scale:{setScalar:s=>g.size=s},size:1}
    draw()
    batch.push((time,calm=false)=>{
     pose(g,time,calm)
     const p=[...Object.values(g.position),...Object.values(g.rotation),g.size]
     assert.ok(p.length===7&&p.every(Number.isFinite)&&p[6]>0,r.id+' bad pose')
     return p
    })
   }
  }
  tableRewards.scene(kit,r,16)
  assert.ok(batch.length,r.id+' no movement')
  assert.ok(parts.length>17,r.id+' sparse')
  fingerprints.add(JSON.stringify(parts))
  names.add(r.id)
  for(const read of batch){
   assert.deepEqual(read(.001,true),read(129.81,true),r.id+' rest')
   let a=read(0),travel=0
   for(let n=1;n<=720;n++){
    const b=read(n/60)
    const dist=Math.hypot(...a.slice(0,3).map((v,i)=>v-b[i]))
    // Compare real orientation (−π and +π are the same pose). A recycling
    // droplet may reset only if both frames are subpixel at 8K resolution.
    const hidden=Math.max(a[6],b[6])<.00002
    const visible=hidden?0:dist
    const angle=hidden?0:Math.max(...a.slice(3,6).map((v,i)=>Math.acos(Math.cos(v-b[i+3]))))
    const step=Math.max(visible,angle,Math.abs(a[6]-b[6]))
    if(visible>maxPosition)maxPosition=visible
    if(step>largest){largest=step;segments.push([r.id,n,step])}
    travel+=step;a=b;frames++
   }
   assert.ok(travel>.023,r.id+' immobile')
   moving++
  }
  if(r.game==='weight'){
   for(let n=0;n<=480;n++){
    const [x,y,z,rx,ry,rz]=batch[0](n/60)
    for(const i of [1,2]){
     const [u,v,w,a,b,c]=batch[i](n/60),s=i===1?-1:1
     assert.ok(Math.abs(u-x-1.311*s*Math.cos(rz))<1e-10)
     assert.ok(Math.abs(v-y-1.311*s*Math.sin(rz))<1e-10)
     assert.ok(!a&&!b&&!c)
     weights++
    }
   }
  }
  assert.equal(JSON.stringify(S),old)
 }
}
console.log({rooms,total,exhibits:fingerprints.size,moving,frames,weights,largest,maxPosition,peak:segments.slice(-2)})
assert.equal(names.size,28);assert.equal(fingerprints.size,34)
assert.ok(maxPosition<.18&&largest<.24)

