// Run without a browser. Walk every public floor in both directions, through
// the game's navigation code. Use the same software renderer for a colour pass.
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['voyages','nature','parcels','hideaways','hideout-art','fold-art','book-tree','book-snow','book-lion','book-tide','book-rail','book-sundae','book-panda','book-rover','book-moon','book-dragon','bedtime','shore-rooms','workrooms','navigation','playhouse','landmarks','island-garden','bay-signs','counter-critters','check-in','junction','stitch-games','cabinet-crafts','cabinet-shows','table-rewards','rooms','ferries','terraces','watch-cast','night-watch','bay-art','festival-plans','ticket-view','rescue-rules','pocket-art','pocket-stories','notebook'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n;\n')
const S={detail:true,x:20,z:20.8}
const crew={on:true,x:22,z:20.8}
const {venues,farLands,hallPlans,venueProps,terrain,path,valid,clearStep,portPixels,beyond,playScripts,streetStage,buildPort}=Function('S','crew',src+'\nreturn {venues,farLands,hallPlans,venueProps,terrain,path,valid,clearStep,portPixels,beyond,playScripts,streetStage,buildPort}')(S,crew)
assert.deepEqual(Object.keys(venues).sort(),Object.keys(hallPlans).sort())
assert.equal(new Set(Object.values(hallPlans).map(a=>a.join(','))).size,30)
assert.equal(playScripts.length,20)
for(const w of farLands){
 const plays=streetStage.pair(w.d)
 assert.equal(plays.length,2)
 for(const [i,p] of plays.entries()){
  assert.equal(p.side,i)
  assert.equal(p.d,w.d)
  assert.ok(p.en&&p.zh&&p.opening&&p.zhOpening)
  assert.equal(p.cues.length,4)
  for(const cue of p.cues){
   assert.ok(cue.length===5&&cue.every(s=>typeof s==='string'&&s.length))
   assert.ok(['wave','dance','dream','wow','cheer','hug','sing','thank'].includes(cue[0]))
  }
 }
}
let routes=0,geometry=0
const colours=new Set(),signatures=new Set()
const primitive=(c,...args)=>{
 assert.match(c,/^#[0-9a-f]{6}$/i)
 assert.ok(args.every(Number.isFinite),c+args.join(','))
 geometry++
}
const kit={at:(x,y,z,fn)=>fn(),shield:(x,z,w,h,fn)=>fn(),box:primitive,orb:primitive,leaf:primitive,cir:primitive,part:(kind,...args)=>primitive(...args),wire:(x,y,z,u,v,g,r,c)=>primitive(c,x,y,z,u,v,g,r)}
for(const r of Object.values(venues)){
 const [row]=hallPlans[r.id]
 assert.equal(row.length,8,r.id)
 for(const tag of 'GSD')assert.ok(row.includes(tag+tag),r.id+' gap '+tag)
 assert.equal(row.includes('HH'),r.j===1,r.id+' host')
 assert.equal(row.includes('M'),r.j!==1,r.id+' mail')
 Object.assign(S,{room:r.id,d:r.d})
 terrain()
 const items=venueProps(r)
 const cells=items.flatMap(v=>v.cells)
 assert.ok(cells.every(n=>n>=0&&n<48))
 assert.equal(new Set(cells).size,cells.length,r.id+' overlap')
 const points=[[20,20.8],[20,21.3]]
 for(const p of items){
  assert.equal(p.cells.length*4,p.w*p.d,r.id+' rectangular')
  if(p.kind==='plant')continue
  const spot=p.front||[p.x,p.z+p.d/2+1]
  assert.ok(valid(...spot),r.id+' blocked '+p.kind+' '+spot)
  points.push(spot)
 }
 for(let x=16;x<=24;x+=.5)for(let z=15;z<=21;z+=.5)assert.ok(valid(x,z),r.id+' front aisle '+x+','+z)
 for(const [x,z] of points)for(const [u,v] of points){
  let last=[x,z]
  const hops=path(u,v,{x,z})
  for(const h of hops){
   assert.ok(clearStep(...last,...h),r.id+' blocked hinge')
   last=h
  }
  assert.deepEqual(last,[u,v],r.id+' unreachable '+[x,z,u,v])
  routes++
 }
 buildPort(kit,beyond(S.d),r)
 const pixels={data:new Uint8ClampedArray(860*534*4)}
 portPixels({getImageData:()=>pixels,putImageData:()=>{}},beyond(S.d),r,400,310)
 const view=new Uint32Array(pixels.data.buffer)
 const n=new Set(view).size
 assert.ok(n>55,r.id+' empty palette '+n)
 colours.add(n)
 const line=Array.from({length:25},(_,j)=>view[860*281+324+j*8])
 signatures.add(line.join('/'))
}
assert.ok(signatures.size>=20)
console.log({rooms:Object.keys(hallPlans).length,routes,geometry,palettes:colours.size,plays:playScripts.length})

