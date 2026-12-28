// Source-level survey. Run from the source folder. This loads only the
// checked-in writers, never a save or an imported player design.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const src=['voyages','nature','fauna','trails','trail-sets','festival-plans','festival-scenery','shore-rooms','workrooms','navigation'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n;\n')
const game=Function('S','crew','studioPalette','sideRoom',src+'\nreturn {fieldPaths,fieldPixels,fieldAnimals,fieldSet,fieldGate,terrain,path,valid,clearStep,fieldCount}') 
const S={detail:true},crew={on:true,x:20,z:23}
const palette=Array.from({length:12},(_,i)=>'#'+(i+10).toString().repeat(3))
const {fieldPaths,fieldPixels,fieldAnimals,fieldSet,fieldGate,terrain,path,valid,clearStep,fieldCount}=game(S,crew,palette,()=>null)
const stamps=new Set(),ids=new Set(),summary=[]
assert.equal(fieldPaths.length,10)
for(const p of fieldPaths){
 Object.assign(S,{x:20,z:22.88,d:p.d,room:p.id})
 assert.equal(p.notes.length,3)
 terrain()
 let max=0
 const ground=new Set()
 for(let j=0;j<=64;j++)for(let i=0;i<=80;i++)if(valid(i/2,j/2))ground.add(i+j*81)
 const seen=new Set([40+46*81])
 for(const n of seen)for(const d of [-1,1,-81,81])if(ground.has(n+d))seen.add(n+d)
 assert.equal(seen.size,ground.size,'inaccessible path '+p.id)
 for(const a of fieldAnimals(p)){
  const n=p.notes.find(e=>a.id===e.id)
  assert.ok(!ids.has(a.id)&&n.en&&n.zh&&n.hint&&n.clue)
  ids.add(a.id)
  assert.ok(n.rows.split('/').every(row=>/^[.0-9kw]{8}$/.test(row)),n.id+' grid')
  const stamp=fieldPixels(n)
  assert.ok(stamp.length===64&&stamp.every(i=>palette[i])&&!stamps.has(stamp.join()),n.id)
  stamps.add(stamp.join())
  assert.ok(!valid(a.x,a.z)&&valid(...a.front),'approach '+n.id)
  const trail=path(...a.front)
  assert.deepEqual(trail.at(-1),a.front,n.id+' path')
  let last=[S.x,S.z]
  for(const next of trail){
   assert.ok(clearStep(...last,...next),'cuts a corner '+n.id)
   last=next
  }
 }
 for(let count=0;count<=3;count++){
  let pieces=0
  S.sightings=p.notes.slice(0,count).map(n=>n.id)
  assert.equal(fieldCount(p),count)
  const draw=(col,...args)=>{
   pieces++
   assert.match(col,/^#[0-9a-fA-F]{6}$/)
   assert.ok(args.length>=6&&args.every(Number.isFinite),'model '+p.id+' '+args)
  }
  const at=(x,y,z,fn)=>{assert.ok([x,y,z].every(Number.isFinite));fn()}
  const art={at,box:draw,cir:draw,orb:draw,leaf:draw,part:(key,...args)=>draw(...args),wire:(...args)=>draw(args.pop(),...args)}
  fieldGate(art,p)
  if(count%2)art.pivotAt=(x,y,z,fn,step)=>{
   fn()
   const group={position:{x,y,z},rotation:{},scale:{setScalar:r=>assert.ok(Number.isFinite(r))}}
   for(const time of [0,1,5])step(group,time,!time)
   assert.ok([...Object.values(group.position),...Object.values(group.rotation)].every(Number.isFinite))
  }
  fieldSet(art,p)
  max=Math.max(max,pieces)
 }
 summary.push([p.id,seen.size,max])
}
console.log('10 trails, '+stamps.size+' sketches. Walkable nodes and largest model counts',summary)
