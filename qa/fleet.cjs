// Paint each ferry at four angles through the actual in-game rasteriser.
// Test without loading a save or creating a browser.
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['voyages','ferries','bay-art'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n;\n')
const game=Function(src+'\nreturn {mailLine,mailBoat,boatRoute,boatNames,farLands,portPixels,boatAdvance,pilotCharts,buoyHint}')()
module.exports=game
if(require.main===module){
 const {mailLine,mailBoat,boatRoute,boatNames,farLands,portPixels}=game
 assert.equal(new Set(mailLine).size,10)
 assert.equal(new Set(boatNames.map(n=>n[0])).size,10)
 let d=6
 const route=new Set(),views=new Set()
 for(const w of farLands){
  let parts=0
  function draw(c,...args){
   assert.ok(/^#[\da-f]{6}$/i.test(c),w.id+' '+c)
   assert.ok(args.length>=6&&args.every(Number.isFinite),w.id+' '+args)
   parts++
  }
  mailBoat({at:(x,y,z,fn)=>fn(),box:draw,orb:draw,cir:draw,wire:(...a)=>draw(a.pop(),...a),part:(s,...a)=>draw(...a)},w)
  assert.ok(parts>30,w.id)
  for(const rad of [.254,Math.PI/2,Math.PI,Math.PI*1.5]){
   const ink={data:new Uint8ClampedArray(144*144*4)}
   portPixels({getImageData:()=>ink,putImageData:()=>{}},null,null,72,123,{boat:w,rad})
   const rgb=new Uint32Array(ink.data.buffer)
   let area=0
   for(let i=0;i<rgb.length;i++)if(rgb[i]){
    area++
    assert.ok(i%144>0&&i%144<143&&i>=144&&i<143*144,w.id+' cropped')
   }
   assert.ok(area>650&&new Set(rgb).size>18,w.id+' sparse')
   views.add(Buffer.from(ink.data).toString('base64'))
  }
  route.add(d)
  assert.notEqual(d>>1,boatRoute(d)>>1)
  d=boatRoute(d)
 }
 assert.equal(d,6)
 assert.equal(route.size,10)
 assert.equal(views.size,40)
 const {boatAdvance,pilotCharts,buoyHint}=game
 assert.equal(new Set(pilotCharts).size,10)
 let routes=0,longest=0,failed=[]
 for(const [i,c] of pilotCharts.entries()){
  assert.equal(c.length,35)
  for(const v of '123ES')assert.equal(c.split(v).length,2,c)
  for(let a=0;a<35;a++){
   if(c[a]==='#'||'<>^v'.includes(c[a]))continue
   for(let mask=0;mask<8;mask++){
    let pos=a,steps=0
    const bags=new Set(['1','2','3'].filter((b,n)=>mask&(1<<n)).map(b=>c.indexOf(b)))
    if('123'.includes(c[pos]))bags.add(pos)
    while(steps<100&&(bags.size<3||c[pos]!=='E')){
     const op=buoyHint(c,pos,bags)
     if(op<0)break
     pos=boatAdvance(c,pos,op)
     assert.ok(c[pos]&&c[pos]!=='#')
     if('123'.includes(c[pos]))bags.add(pos)
     steps++
    }
    if((c[pos]!=='E'||bags.size!==3||steps>=100)&&!failed.includes(i))failed.push(i)
    routes++;longest=Math.max(steps,longest)
   }
  }
 }
 console.log('Courses',routes,longest,failed)
 assert.deepEqual(failed,[])
 console.log({fleet:boatNames.length,views:views.size,circuit:[...route]})
}
