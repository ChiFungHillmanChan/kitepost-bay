// Check moving letter props and their shared cameo projections without GL.
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['voyages','letters','woodland-letters','lagoon-letters','spring-letters','lettercraft','bay-art'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n;\n')
const {paperTheatre,placeLetter,portPixels,venues}=Function('S',src+'\nreturn {paperTheatre,placeLetter,portPixels,venues}')({detail:true})
let solids=0,poses=0,maxDelta=0,views=0
const hues=new Set(),cards=new Set(),counts=[],edge=[],frames=[]
const prim=(col,...args)=>{
 assert.match(col,/^#[0-9a-f]{6}$/i)
 assert.ok(args.length>=6&&args.every(Number.isFinite),col+' '+args)
 if(args[3]>0&&args[4]>0&&args[5]>0)solids++
 hues.add(col)
}
const kit={at:(x,y,z,f,...angles)=>{assert.ok([x,y,z,...angles].every(Number.isFinite));f()},box:prim,cir:prim,orb:prim,leaf:prim,part:(shape,...args)=>prim(...args),wire:(...a)=>{
 const col=a.pop()
 assert.ok(Math.hypot(a[3]-a[0],a[4]-a[1],a[5]-a[2])>.00001)
 prim(col,...a)
}}
for(const r of Object.values(venues)){
 const last=solids
 paperTheatre(kit,r)
 const n=solids-last
 assert.ok(n>=15,r.id+' few parts '+n);counts.push(n)
 const batch=[]
 placeLetter({...kit,pivotAt:(x,y,z,draw,pose)=>{
  draw()
  const g={position:{x,y,z},rotation:{},size:1,scale:{setScalar:s=>g.size=s}}
  batch.push({g,pose})
 }},r,10,.033,11,.958)
 assert.ok(batch.length,r.id+' no moving part')
 for(const {g,pose} of batch){
  const read=(t,calm)=>{
   pose(g,t,calm)
   const p=[...Object.values(g.position),...Object.values(g.rotation),g.size]
   assert.ok(p.length===7&&p.every(Number.isFinite)&&p[6]>0,r.id+' bad pose')
   return p
  }
  assert.deepEqual(read(0,true),read(4.26,true),r.id+' calm')
  let a=read(0,false),motion=0
  for(let i=1;i<=280;i++){
   const b=read(i/60,false),step=Math.max(...a.map((x,j)=>Math.abs(x-b[j])))
   maxDelta=Math.max(maxDelta,step)
   assert.ok(step<.239,r.id+' discontinuity '+i+' '+step)
   motion+=step;a=b;poses++
  }
  assert.ok(motion>.017,r.id+' static joint')
 }
 let first,delta=0
 for(let pos of [0,.46,1])for(let j=0;j<8;j++){
  const data=new Uint8ClampedArray(240*200*4)
  portPixels({getImageData:()=>({data}),putImageData(){}},null,null,120,167,{theatre:r,rad:j*Math.PI/4,pos,tick:pos*2.15})
  let total=0,rim=0
  const uv=new Uint32Array(data.buffer)
  for(let n=0;n<uv.length;n++)if(uv[n]){
   const u=n%240,v=Math.floor(n/240)
   total++
   if(u<2||v<2||u>=238||v>=198)rim++
  }
  if(rim)edge.push([r.id,pos,j,rim])
  assert.ok(total>1100,r.id+' empty '+total)
  if(!j){
   if(pos===0){
    first=uv;cards.add(Buffer.from(data).toString('base64'))
   }else for(let i=0;i<uv.length;i++)if(uv[i]!==first[i])delta++
  }
  views++
 }
 assert.ok(delta>27,r.id+' motion not visible '+delta)
 frames.push(delta)
}
console.log({cards:cards.size,hues:hues.size,poses,maxDelta,views,parts:[Math.min(...counts),Math.max(...counts)],changed:[Math.min(...frames),Math.max(...frames)],cut:edge.slice(0,15)})
assert.equal(cards.size,30)
assert.deepEqual(edge.slice(0,3),[])

