// Test the actual software renderer at all eight angles. This also catches
// missing art, invalid colours and mixed-up room IDs before running a browser.
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['voyages','models','bay-art'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n;\n')
const {miniature,modelNames,venues,portPixels}=Function(src+'\nreturn {miniature,modelNames,venues,portPixels}')()
assert.deepEqual(Object.keys(modelNames).sort(),Object.keys(venues).sort())
const unique=new Set()
const counts=[]
for(const r of Object.values(venues)){
 const rec=modelNames[r.id]
 assert.ok(rec.length===4&&rec.every(v=>typeof v==='string'&&v.trim().length))
 let n=0
 const prim=(col,...args)=>{
  assert.match(col,/^#[a-f0-9]{6}$/i)
  assert.ok(args.length>=6&&args.every(Number.isFinite),r.id+' '+args)
  n++
 }
 miniature({box:prim,cir:prim,orb:prim,part:(s,...args)=>prim(...args),at:(x,y,z,f)=>f(),wire:(...args)=>prim(args.pop(),...args)},r)
 assert.ok(n>21,r.id+' little detail')
 counts.push(n)
 for(let j=0;j<8;j++){
  const pixels={data:new Uint8ClampedArray(144*144*4)}
  portPixels({getImageData:()=>pixels,putImageData:()=>{}},null,null,72,123,{r,rad:j*Math.PI/4})
  let visible=0
  for(let i=3;i<pixels.data.length;i+=4)if(pixels.data[i]){
   const x=(i>>2)%144,y=Math.floor((i>>2)/144)
   assert.ok(x>0&&x<143&&y>0&&y<143,[r.id,'edge',j,x,y].join(' '))
   visible++
  }
  assert.ok(visible>1860,r.id+' empty')
  if(!j)unique.add(Buffer.from(pixels.data).toString('base64'))
 }
}
assert.equal(unique.size,30)
console.log(unique.size,'unique models, 240 projections,',Math.min(...counts),'to',Math.max(...counts),'pieces')
