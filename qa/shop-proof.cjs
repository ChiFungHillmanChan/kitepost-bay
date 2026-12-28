// Model and passport must be made from the same set of enamel inlays.
// Set KITEPOST_SEQUENCE for an optional pngjs contact sheet.
const fs=require('node:fs'),assert=require('node:assert/strict')
const {S,farLands,enamel,portPixels}=require('./plazas.cjs')()
const folder=process.env.KITEPOST_SEQUENCE
const sheet=folder?new (require('pngjs').PNG)({width:64*6*3,height:64*5*3}):null
const badges=new Set(),plates=new Set(),palettes=[]
let ops=0
for(const w of farLands){
 Object.assign(S,{d:w.d,x:20,z:20.5,calm:true,room:'',detail:true,sightings:[]})
 const page={data:new Uint8ClampedArray(860*534*4)}
 portPixels({getImageData:()=>page,putImageData:()=>{}},w,null,0,0)
 const pixels=new Uint32Array(page.data.buffer)
 for(const r of w.rooms){
  const idx=(w.d-6)*3+r.j
  const mark=enamel.stamp(r,135)
  badges.add(mark)
  assert.doesNotMatch(mark,/undefined|NaN|Infinity/)
  const parts=enamel.swatches(r)
  const drawn=[]
  enamel.paint({part:(...a)=>drawn.push(a)},r,1)
  assert.equal(parts.length,drawn.length)
  for(const [n,[op,col,x,y,width,h,angle]] of parts.entries()){
   assert.match(col,/^#[\da-f]{6}$/i)
   assert.ok(mark.includes(col))
   assert.ok([x,y,width,h,angle].every(Number.isFinite))
   assert.ok(Math.hypot(x,y)<12&&width>0&&h>0)
   const [kind,c,u,v,z,a,b,t]=drawn[n]
   assert.deepEqual([kind,c,u,v,a,b],[op+'u',col,x,-y,width,h])
   assert.ok(z>0&&t>0)
   ops++
  }
  const cx=150+Math.round(r.x*14)
  const cy=170+Math.round((r.z+([8,12,14].includes(w.d)?1.675:1.371)+.284)*10-(r.j===1?5.25:3.936)*11)
  const colours=new Set(),stamp=[]
  for(let y=-32;y<32;y++)for(let x=-32;x<32;x++){
   const i=(cy+y)*860+cx+x
   const col=pixels[i]
   if(Math.abs(x)<10&&Math.abs(y)<10)colours.add(col)
   if(Math.abs(x)<12&&Math.abs(y)<12)stamp.push(col)
   if(sheet){
    const px=idx%6*64+x+32,py=Math.floor(idx/6)*64+y+32
    for(let s=0;s<3;s++)for(let u=0;u<3;u++){
     const start=((py*3+s)*sheet.width+px*3+u)*4
     for(let m=0;m<4;m++)sheet.data[start+m]=page.data[i*4+m]
    }
   }
  }
  palettes.push([r.id,colours.size])
  plates.add(stamp.join())
 }
}
if(folder){
 fs.mkdirSync(folder,{recursive:true})
 fs.writeFileSync(folder+'/shop-proof.png',require('pngjs').PNG.sync.write(sheet))
}
console.log({ops,stamps:badges.size,plates:plates.size,fewest:palettes.sort((a,b)=>a[1]-b[1]).slice(0,3)})
assert.equal(plates.size,30)
assert.equal(badges.size,30)
assert.ok(palettes.every(p=>p[1]>=4))
