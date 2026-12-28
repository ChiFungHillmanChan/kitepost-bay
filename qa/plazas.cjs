// The open space must work with the three strolling outfit models in their
// everyday places and by the doors during a patrol. Exercise both layouts.
const fs=require('node:fs')
const assert=require('node:assert/strict')
function survey(){
 const src=['skins','voyages','nature','fauna','trails','trail-sets','festival-plans','festival-scenery','parcels','hideaways','navigation','coast','models','shelf','playhouse','forecourt','landmarks','island-garden','guest-tales','window-guests','guest-corner','bay-signs','watch-cast','night-watch','bay-art','team','ticket-view','rescue-rules','pocket-art','pocket-stories','notebook'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n;\n')
 const S={detail:true,room:'',stamps:[]}
 const patrol={playing:false,active:()=>patrol.playing,win:()=>!!S.stamps.length,side:['#e63a2e','#2777dd']}
 const scope=Function('S','patrol','npcs','edgeZ','window',src+'\nreturn {S,patrol,crew,enamel,valid,terrain,path,clearStep,onShore,farLands,brooks,brookX,riverBanks,tourCast,portPixels,buildPort,fieldPaths,guestTales,windowGuests,get solids(){return solids}}')
 return scope(S,patrol,[],()=>27,{addEventListener:()=>{}})
}
module.exports=survey
if(require.main===module){
 const game=survey()
 const {S,patrol,crew,valid,terrain,path,clearStep,onShore,farLands,brookX,brooks,tourCast,buildPort,portPixels}=game
 const pieces=new Set()
 let geometry=0,cells=0,visits=0,bankSamples=0
 const primitive=(c,...args)=>{
  assert.match(c,/^#[0-9a-f]{6}$/i)
  assert.ok(args.every(Number.isFinite),c+' '+args)
  geometry++
 }
 const kit={at:(x,y,z,fn)=>fn(),shield:(x,z,w,h,fn)=>fn(),box:primitive,orb:primitive,leaf:primitive,cir:primitive,part:(kind,...args)=>primitive(...args),wire:(x,y,z,u,v,g,r,c)=>primitive(c,x,y,z,u,v,g,r)}
 crew.on=true
 for(const w of farLands)for(const battle of [false,true]){
  const id=w.id+(battle?' on patrol':'')
  Object.assign(S,{d:w.d,x:20,z:26,detail:!battle,stamps:battle?w.rooms.map(r=>r.id):[]})
  patrol.playing=battle
  terrain()
  const pts=new Set()
  for(let j=0;j<64;j++)for(let i=0;i<81;i++)if(valid(i/2,j/2))pts.add(i+j*81)
  const set=new Set([40+52*81])
  for(const n of set)for(const k of [-1,1,-81,81])if(pts.has(n+k))set.add(n+k)
  assert.equal(set.size,pts.size,id+' stranded at '+[...pts].filter(i=>!set.has(i)).map(i=>[i%81/2,Math.floor(i/81)/2].join('/')).slice(0,8))
  for(const [x1,x2,z1,z2] of game.solids)if(z1<28)assert.ok(onShore(w.d,(x1+x2)/2,(z1+z2)/2),id+' wet foundation '+[x1,x2,z1,z2])
  assert.ok(pts.size>1900)
  cells+=set.size
  if(brooks[w.id]){
   for(let z=1.4;z<25.31;z+=.031){
    const x=brookX(w,z)
    if(z<14.25||z>19.6){
     for(const i of [-.91,0,.91])assert.ok(!valid(x+i,z),id+' walker in stream '+[x+i,z])
    }else if(z>14.58&&z<19.31)assert.ok(clearStep(x-1.69,z,x+1.69,z),id+' bridge obstructed '+[x,z])
    bankSamples++
   }
  }
  const spots=[[3.27,17],[36.7,17],[20,29.8],[20,17],[17.82,19.44],[22.18,19.44],...crew.twins(w),...w.rooms.map(r=>[r.x,r.z+1.16])]
  if(!battle)spots.push(...tourCast(w).map(n=>[n.x,n.z+1.3]),[7.26,21.04],[32.74,21.04])
  for(const [x,z] of spots){
   assert.ok(valid(x,z),id+' blocked '+x+','+z)
   const hops=path(x,z)
   let prev=[S.x,S.z]
   for(const h of hops){
    assert.ok(clearStep(...prev,...h),id+' corner '+h)
    prev=h
   }
   assert.deepEqual(prev,[x,z],id+' goal')
   visits++
  }
  const before=geometry
  buildPort(kit,w,null)
  pieces.add(geometry-before)
  if(!battle){
   const tile={data:new Uint8ClampedArray(860*534*4)}
   portPixels({getImageData:()=>tile,putImageData:()=>{}},w,null,100,200)
   assert.ok(new Set(new Uint32Array(tile.data.buffer)).size>90,w.id+' colours')
  }
 }
 assert.equal(pieces.size,20,'every scene has a distinct model')
 console.log({layouts:pieces.size,geometry,visits,cells,bankSamples})
}
