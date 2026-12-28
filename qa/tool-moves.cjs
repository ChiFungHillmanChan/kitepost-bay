// Shared use of a hand prop must release exactly into the rest pose.
// Test the moving bones as built by the game with the bundled transforms.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const src=['rig','island-wear','island-hats','hand-props','tool-play','tool-art'].map(read).join('\n;\n')
const {characterJoints,mirrorMotion,poseCharacter,propActs,movingProp,islandRoles}=Function('T',src+'\nreturn {characterJoints,mirrorMotion,poseCharacter,propActs,movingProp,islandRoles}')(T)
const traces=new Set()
let frames=0,hinged=0,maxGap=0,minY=8,maxY=0,maxX=0,orbits=0
assert.equal(islandRoles.length,50)
assert.equal(propActs.length,50)
for(const field of ['en','zh'])assert.equal(new Set(propActs.map(v=>v[field])).size,50)
for(const v of islandRoles){
 const j={}
 for(const [name,parent,x,y,z] of characterJoints){
  const o=j[name]=new T.Group()
  if(parent)j[parent].add(o)
  o.position.set(x,y,z)
 }
 const rig=j.root
 Object.assign(rig,{joints:j,smile:new T.Group(),mouth:new T.Group(),shade:new T.Group()})
 const bind=(name,fn)=>{fn();const g=new T.Group();j[name].add(g);return g}
 const draw=(col,...shape)=>{
  assert.match(col,/^#[a-f0-9]{6}$/i)
  assert.ok(shape.length>=6&&shape.every(Number.isFinite),v.key)
 }
 const art={box:draw,cir:draw,orb:draw,leaf:draw,part:(_,c,...args)=>draw(c,...args),wire:(...args)=>draw(args.pop(),...args),
  at:(x,y,z,fn,...args)=>{assert.ok([x,y,z,...args].every(Number.isFinite));fn()}}
 movingProp(art,rig,bind,v)
 if(rig.hinges.length)hinged++
 const sample=(time,calm=false)=>{
  const m=mirrorMotion('use',time,calm,0,v)
  poseCharacter(rig,time,0,0,-.111,calm,0,m)
  rig.updateMatrixWorld(true)
  return m
 }
 const loc=(o)=>o.getWorldPosition(new T.Vector3())
 let trail=[],last,visible=0
 for(let i=0;i<=300;i++){
  const t=i/120
  const m=sample(t)
  assert.equal(m.feel?.tool.set,v)
  const hand=loc(j.handL)
  const o=loc(rig.souvenir)
  maxX=Math.max(maxX,Math.abs(o.x));maxY=Math.max(maxY,o.y);minY=Math.min(minY,o.y)
  if(last)maxGap=Math.max(maxGap,hand.distanceTo(last))
  if(i%20===0)trail.push(o.toArray().map(n=>n.toFixed(4)).join(','))
  rig.traverse(q=>assert.ok(q.matrixWorld.elements.every(Number.isFinite),v.key))
  last=hand
  visible+=rig.toolShine.filter(q=>q.visible).length
  frames++
 }
 assert.ok(visible>40,v.key)
 orbits+=visible
 traces.add(trail.join('/'))
 assert.ok(!sample(2.71).feel)
 assert.ok(!rig.toolShine.some(q=>q.visible))
 for(const joint of rig.hinges)assert.ok(Math.abs(joint.g.rotation.x)+Math.abs(joint.g.rotation.y)+Math.abs(joint.g.rotation.z)<1e-6)
 assert.ok(!sample(.65,true).feel)
 assert.equal(rig.souvenir.rotation.z,0)
 assert.ok(!rig.toolShine.some(q=>q.visible))
}
console.log({gestures:traces.size,frames,hinged,maxGap,minY,maxY,maxX,orbits})
assert.equal(traces.size,50)
assert.equal(hinged,13)
assert.ok(maxGap<.21&&minY>.28&&maxY<2.92&&maxX<2.17)
