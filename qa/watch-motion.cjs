// Sample every transition including instant reversals and the locked
// two-player finale. Distances are lane widths and seconds.
const fs=require('node:fs'),assert=require('node:assert/strict')
const js=n=>fs.readFileSync(n+'.js','utf8')
const {T}=Function('window',js('three-bundle')+'\nreturn window')({})
const {watchSteps,poseCharacter,characterJoints}=Function(js('rig')+'\n'+js('watch-motion')+'\nreturn {watchSteps,poseCharacter,characterJoints}')()
const joints={}
for(const [name,parent,...xyz] of characterJoints){
 const part=joints[name]=new T.Group()
 if(parent)joints[parent].add(part)
 part.position.set(...xyz)
}
const body={joints,mouth:new T.Group(),smile:new T.Group(),shade:new T.Group()}
let maxRise=0,fast=0,close=0,frames=0,jumps=0
const moves=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3])
for(const start of moves)for(const to of moves){
 const stage=watchSteps.create()
 const scene={players:start,goals:start,locks:[false,false],round:0}
 let v=stage(scene,0,7.24,false)
 scene.players=to
 let high=0
 for(let j=0;j<89;j++){
  const t=j/120
  if(j===23)scene.locks=to.map(k=>k<2)
  const next=stage(scene,t,7.24,false)
  const a=next.pilots
  for(let i=0;i<2;i++){
   const m=a[i],p=v.pilots[i]
   fast=Math.max(fast,Math.abs(m.x-p.x)*120)
   maxRise=Math.max(maxRise,Math.abs(m.hop-p.hop)*120)
   poseCharacter(body,t,m.stride,m.wave,-.12,false,m.walk,m)
   joints.root.updateMatrixWorld(true)
   for(const node of Object.values(joints))assert.ok(node.matrixWorld.elements.every(Number.isFinite))
   frames++
   assert.ok(m.x>=.239&&m.x<=2.761)
   assert.ok(m.scale>=.66&&m.scale<=1)
   assert.ok(m.stride>=p.stride)
   assert.ok(m.light>=0&&m.light<=1.001)
   if(j===88){
    assert.equal(m.hop,0)
    assert.equal(m.lower,0)
    assert.ok(m.walk<.00001)
    assert.ok(Math.abs(m.x-to[i]-.5)<.248)
   }
  }
  const distance=Math.abs(a[0].x-a[1].x)
  if(distance<.088){
   close++
   assert.ok(a[0].hop>1.02)
   assert.ok(a[1].lower>.15)
  }
  high=Math.max(high,a[0].hop)
  v=next
 }
 if(high>.83)jumps++
 const next=stage({...scene,goals:to,round:1},.86,7.24,false)
 assert.deepEqual(next.burst.where,start)
 assert.deepEqual(stage({...scene,goals:start,round:2},.97,7.24,false).burst.where,to)
 const calm=stage({...scene,players:start,round:3},1,7.24,true)
 assert.ok(!calm.burst&&calm.pilots.every(m=>m.hop===0&&m.jump===0&&m.walk===0))
 const still=stage({...scene,players:start,round:3},3,7.24,true)
 assert.deepEqual(still.pilots,calm.pilots)
}
console.log({frames,jumps,close,maxRise,fast})
assert.ok(close>0&&jumps>0)
assert.ok(maxRise<15&&fast<6.3)

