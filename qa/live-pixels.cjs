// Exercise the fallback at the native pixel scale, without opening a browser.
const assert=require('node:assert/strict')
const {S,crew,terrain,valid,portPixels,fieldPaths,farLands}=require('./plazas.cjs')()
function target(){
 return {canvas:{},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData(image){this.buffer=new Uint32Array(image.data.buffer)},drawImage(){},restore(){},save(){},rect(){},beginPath(){},clip(){}}
}
const difference=(a,b)=>{
 let total=0
 for(let i=0;i<a.length;i++)if(a[i]!==b[i])total++
 return total
}
function frame(w,p=null){
 const c=target(),actor=target(),live={actor,ground:p?null:target()}
 portPixels(c,w,p,0,0,null,live)
 assert.ok(live.paint,'missing moving part '+(p||w).id)
 const before=c.buffer.slice()
 function scene(t,calm=false){
  live.paint(c,t,calm)
  assert.equal(difference(c.buffer,before),0,'edited the painted background')
  return actor.buffer.slice()
 }
 return {scene,uncover:live.uncover,pen:c}
}
crew.on=true
let cutaways=0,doors=0,changes={}
for(const w of farLands){
 Object.assign(S,{x:20,z:24,d:w.d,calm:false,room:'',sightings:[]})
 Object.assign(crew,{x:22,z:23})
 terrain()
 const f=frame(w)
 assert.ok(!f.uncover(f.pen,S),w.id+' no roof at pier')
 const base=f.scene(0)
 for(const r of w.rooms){
  const opened=[]
  for(const walker of [crew,S]){
   const old=[walker.x,walker.z]
   walker.x=r.x;walker.z=r.z+1
   const image=f.scene(1)
   const x=150+Math.round(r.x*14),y=170+Math.round(r.z*10)
   let delta=0
   for(let u=x-13;u<x+14;u++)for(let v=y-16;v<y+3;v++){
    const index=v*860+u
    if(image[index]!==base[index])delta++
   }
   assert.ok(delta>24,'closed '+r.id+' '+delta)
   opened.push(delta)
   ;[walker.x,walker.z]=old
   f.scene(0)
   doors++
  }
  assert.equal(opened[0],opened[1],'guest door '+r.id)
  let count=0
  for(let z=r.z-r.depth-.62;z>=2;z-=.5)if(valid(r.x,z)&&f.uncover(f.pen,{x:r.x,z}))count++
  if(count)cutaways++
 }
 assert.equal(difference(f.scene(0,true),f.scene(7,true)),0,'moving in reduced motion')
 const p=fieldPaths[w.d-6]
 S.room=p.id
 S.sightings=p.notes.map(n=>n.id)
 const g=frame(w,p)
 const first=g.scene(0)
 const n=difference(first,g.scene(1.56))
 assert.ok(n>0,'still landscape '+p.id)
 changes[p.id]=n
 assert.equal(difference(g.scene(0),first),0,p.id+' stale pixels after the cycle')
 assert.equal(difference(g.scene(0,true),g.scene(7,true)),0,'landscape in reduced motion')
}
assert.ok(cutaways>=24,'not enough roofs detected '+cutaways)
console.log({doors,cutaways,changes})
