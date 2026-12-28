// Source-level survey of doorways, every pair of approach points and all
// partially built props. Every completed design must have different pixels.
const fs=require('node:fs'),assert=require('node:assert/strict')
const source=['voyages','nature','island-wear','festival-plans','festival-floats','festival-scenery','festival-edges','trails','trail-sets','shore-rooms','workrooms','navigation','bay-art'].map(file=>fs.readFileSync(file+'.js','utf8')).join('\n;\n')
const S={x:20,z:22.88,room:'',d:6,floats:Array(10).fill('00000')}
const {fieldPaths,festivalPlans,festivalStations,festivalGate,festivalChoices,paradePoint,roleOutfits,validFloats,floatCount,terrain,valid,clearStep,path,portPixels,festivalFloat}=Function('S','sideRoom',source+'\nreturn {fieldPaths,festivalPlans,festivalStations,festivalGate,festivalChoices,paradePoint,roleOutfits,validFloats,floatCount,terrain,valid,clearStep,path,portPixels,festivalFloat}')(S,()=>null)
assert.ok(validFloats(undefined))
for(const bad of [[],true,Array(9).fill('11000'),Array(10).fill(11221),Array(10).fill('22221 '),Array(10).fill('31221'),Array(10).fill('000000'),Array(10).fill({}),Array(11).fill('22221')])assert.equal(validFloats(bad),false)
assert.equal(festivalPlans.length,10)
const ids=new Set([...fieldPaths,...festivalPlans].map(v=>v.id))
assert.equal(ids.size,20)
let legs=0,tiles=0,models=0
const drawings=new Set(),rim=[]
const survey=(p,points)=>{
 for(const [x,z] of points){
  assert.ok(valid(x,z),[p.id,x,z])
  for(const to of points){
   const route=path(...to,{x,z})
   assert.deepEqual(route.at(-1),to,p.id+' path '+[x,z]+' to '+to)
   let last=[x,z]
   for(const v of route){assert.ok(clearStep(...last,...v),[p.id,last,v]);last=v}
   legs++
  }
 }
}
for(const p of festivalPlans){
 const {index:i,d}=p,gate=festivalGate(p)
 Object.assign(S,{d,room:fieldPaths[i].id})
 terrain()
 survey(p,[[20,22.88],[gate.x,8.8],gate.front,[gate.x,7.99]])
 Object.assign(S,{room:p.id})
 terrain()
 const points=[[20,22.88],[20,24.47],...festivalStations(p).map(v=>v.front),...festivalChoices().map(v=>v.front),paradePoint().front]
 survey(p,points)
 assert.ok(!valid(20,9.42))
 for(const o of festivalStations(p))assert.ok(!valid(o.x,o.z))
 const validGround=new Set()
 for(let x=0;x<=80;x++)for(let y=0;y<=64;y++)if(valid(x/2,y/2))validGround.add(x+81*y)
 const connected=new Set([40+46*81])
 for(const t of connected)for(const j of [1,-1,81,-81])if(validGround.has(t+j))connected.add(t+j)
 assert.equal(connected.size,validGround.size,p.id)
 tiles+=validGround.size
 assert.ok(p.en&&p.zh&&p.task&&p.goal&&p.float&&p.floatZh)
 assert.equal(p.jobs.length,5)
 for(const job of p.jobs){
  const v=roleOutfits(d)[job.i]
  assert.ok(v.tool&&v.toolZh&&job.en&&job.zh)
  assert.ok(job.options.every(o=>o.length===2&&o.every(Boolean)))
  assert.ok(job.options[0].every((a,j)=>a!==job.options[1][j]))
 }
 for(let j=0;j<243;j++){
  const code=j.toString(3).padStart(5,'0')
  S.floats[i]=code
  assert.ok(validFloats(S.floats))
  assert.equal(floatCount(p),code.replaceAll('0','').length)
  let parts=0
  const draw=(c,...a)=>{
   parts++
   assert.match(c,/^#[a-f0-9]{6}$/i)
   assert.ok(a.length>=6&&a.every(Number.isFinite),[c,...a])
  }
  const at=(x,y,z,fn,...args)=>{assert.ok([x,y,z,...args].every(Number.isFinite));fn()}
  festivalFloat({at,box:draw,cir:draw,orb:draw,leaf:draw,wire:(...a)=>draw(a.pop(),...a),part:(_,c,...a)=>draw(c,...a)},p,code,(x,y,z,fn,tick)=>{
   at(x,y,z,fn)
   for(const t of [0,.43,2.2,6.25]){
    const g={position:{x,y,z},rotation:{x:0,y:0,z:0},scale:{setScalar:v=>assert.ok(Number.isFinite(v))}}
    tick(g,t,t===0)
    assert.ok([...Object.values(g.position),...Object.values(g.rotation)].every(Number.isFinite))
   }
  })
  assert.ok(parts>10)
  models++
  if(!code.includes('0')){
   const pixels={data:new Uint8ClampedArray(144*144*4)}
   portPixels({getImageData:()=>pixels,putImageData:()=>{}},null,null,72,123,{floatJob:p,parts:code,rad:-.23})
   const key=Buffer.from(pixels.data).toString('base64')
   assert.ok(!drawings.has(key),p.id+' duplicate '+code)
   drawings.add(key)
   let count=0
   for(let k=3;k<pixels.data.length;k+=4)if(pixels.data[k]){
    count++
    const x=(k>>2)%144,y=Math.floor((k>>2)/144)
    if(!x||x===143||!y||y===143){rim.push([p.id,code,x,y]);break}
   }
   if(!rim.length)assert.ok(count>1150,[p.id,code,count])
  }
 }
}
assert.equal(drawings.size,320)
console.log({legs,tiles,models,distinct:drawings.size,edges:rim.length})
assert.deepEqual(rim.slice(0,4),[])
