// Fifty six-piece island roles. Test the actual 3D recipes through the
// shared software projector at every eighth turn, including the rear.
const fs=require('node:fs'),assert=require('node:assert/strict')
const input=['voyages','island-wear','island-hats','hand-props','bay-art'].map(v=>fs.readFileSync(v+'.js','utf8')).join('\n;\n')
const {farLands,islandRoles,roleOutfits,attireCode,roleStyle,validAttire,islandHat,handProp,portPixels}=
 Function(input+'\nreturn {farLands,islandRoles,roleOutfits,attireCode,roleStyle,validAttire,islandHat,handProp,portPixels}')()
assert.equal(islandRoles.length,50)
for(const key of ['code','key','id','en','zh','mark','tool','toolZh']){
 const labels=islandRoles.map(a=>a[key])
 assert.ok(labels.every(s=>typeof s==='string'&&s.length))
 assert.equal(new Set(labels).size,50,key)
}
for(const w of farLands)assert.equal(roleOutfits(w.d).length,5)
for(const bad of [[],{},false,'012','00'.repeat(6),'0r0211020032','010203040501 ',101010101010,'-00203040506','510102030405','010203040551','0102030400'+'00']){
 assert.ok(!validAttire(bad),'invalid input '+bad)
}
assert.ok(validAttire('010203490500'))
const used=new Set(),counts={hat:[],held:[]},fills=[],edges=[]
for(const v of islandRoles){
 assert.equal(v.code,String(v.i+1).padStart(2,'0'))
 assert.ok(v.crest.length===64&&v.crest.every(n=>Number.isInteger(n)&&n>=0&&n<=11))
 assert.ok(v.mark.split('/').length===6&&v.mark.split('/').every(row=>/^[.w0-9]{6}$/.test(row)),v.key)
 const code=attireCode(v)
 assert.ok(validAttire(code))
 const avatar={skin:'#fffaca',iris:4,paint:3,costume:1}
 const look=roleStyle({avatar,jacket:'red',little:4},code)
 assert.equal(look.propSet,v)
 assert.deepEqual(look.items,Array(5).fill(v))
 assert.equal(look.avatar.iris,4)
 assert.equal(look.avatar.paint,3)
 assert.ok(!look.avatar.costume&&look.little==null&&avatar.costume)
 for(const type of ['hat','held']){
  let n=0
  const primitive=(c,...dims)=>{
   assert.match(c,/^#[a-f0-9]{6}$/i)
   assert.ok(dims.length>=6&&dims.every(Number.isFinite),[v.key,type,c,dims])
   n++
  }
  const stroke=(...args)=>{const c=args.pop();primitive(c,...args)}
  const kit={box:primitive,cir:primitive,orb:primitive,wire:stroke,part:(kind,...args)=>primitive(...args),at:(x,y,z,fn)=>fn()}
  ;(type==='hat'?islandHat:handProp)(v,kit)
  assert.ok(n>=4,[n,v.key,type]);counts[type].push(n)
  for(let i=0;i<8;i++){
   const pixels={data:new Uint8ClampedArray(144*144*4)}
   portPixels({getImageData:()=>pixels,putImageData:()=>{}},null,null,72,123,{[type]:v,rad:i*Math.PI/4})
   let dots=0,rim=false
   for(let j=3;j<pixels.data.length;j+=4)if(pixels.data[j]){
    const x=(j>>2)%144,y=Math.floor((j>>2)/144)
    if(x===0||x===143||y===0||y===143)rim=true
    dots++
   }
   if(rim)edges.push([v.key,type,i])
   fills.push(dots)
   assert.ok(dots>400,[v.key,type,i,dots])
   if(!i)used.add(Buffer.from(pixels.data).toString('base64'))
  }
 }
}
assert.equal(used.size,100)
console.log('50 bilingual sets, 300 parts, 800 views, min',Math.min(...fills),'filled pixels')
console.log(Object.entries(counts).map(([k,c])=>[k,Math.min(...c),Math.max(...c)]))
assert.deepEqual(edges,[])
