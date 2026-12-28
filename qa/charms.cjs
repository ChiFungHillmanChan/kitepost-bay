// Validate all 80 keepsakes, their turntables and the trip assignments.
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['voyages','hideaways','charms','charm-art','bay-art'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n;\n')
const {hangingCharm,charmPlans,charmDesign,venues,portPixels,validFriends,hideaways}=
 Function(src+'\nreturn {hangingCharm,charmPlans,charmDesign,venues,portPixels,validFriends,hideaways}')()
assert.deepEqual(charmPlans.flatMap(x=>x.stops.map(p=>p.id)).sort(),Object.keys(venues).sort())
const fixture={nests:hideaways.map(a=>[...a.props.map(p=>p.wish),1]),trinkets:Array(10).fill('bab')}
assert.ok(validFriends(fixture)&&validFriends({}))
for(const [key,value] of [['charm',{}],['pal','1'],['trinkets',[]],['trinkets',Array(10).fill(0)],['nests',Array(10).fill([0,0,0,0])],['nests',[]]]){
 assert.ok(!validFriends({...fixture,[key]:value}))
}
const fronts=new Set(),counts=[]
for(const plan of charmPlans){
 const i=plan.i,id=hideaways[i].id
 for(const step of plan.stops)assert.ok([step.en,step.zh,...step.choices.flat()].every(x=>typeof x==='string'&&x.length))
 for(const code of ['','a','ab','aba','bbb','c','aaaa','bba\n']){
  const trinkets=[...fixture.trinkets];trinkets[i]=code
  assert.equal(validFriends({...fixture,trinkets,pal:id}),/^[ab]{0,3}$/.test(code))
  assert.equal(validFriends({...fixture,trinkets,charm:id}),/^[ab]{3}$/.test(code))
 }
 for(let opt=0;opt<8;opt++){
  const code=Array.from({length:3},(_,j)=>opt>>j&1?'b':'a').join('')
  const charm=charmDesign(i,code)
  let count=0
  const prim=(col,...values)=>{
   assert.match(col,/^#[a-f0-9]{6}$/i)
   assert.ok(values.length>=6&&values.every(Number.isFinite),[i,code,values])
   count++
  }
  hangingCharm({box:prim,cir:prim,orb:prim,at:(x,y,z,fn)=>fn(),wire:(...args)=>{const c=args.pop();prim(c,...args)}},charm)
  assert.ok(count>22);counts.push(count)
  for(let j=0;j<8;j++){
   const pixels={data:new Uint8ClampedArray(144*144*4)}
   portPixels({getImageData:()=>pixels,putImageData:()=>{}},null,null,72,123,{charm,rad:j*Math.PI/4})
   let visible=0
   for(let p=3;p<pixels.data.length;p+=4)if(pixels.data[p]){
    const x=(p>>2)%144,y=Math.floor((p>>2)/144)
    assert.ok(x>0&&x<143&&y>0&&y<143,[i,code,'edge',j,x,y].join(' '))
    visible++
   }
   if(!j){
    assert.ok(visible>1900)
    fronts.add(Buffer.from(pixels.data).toString('base64'))
   }else assert.ok(visible>600)
  }
 }
}
assert.equal(fronts.size,80)
console.log('10 trips, 30 stops, 80 different charms, 640 views,',Math.min(...counts),'to',Math.max(...counts),'pieces')
