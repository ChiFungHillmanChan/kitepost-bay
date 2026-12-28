// All 90 props. Check continuous motion, interruption, guest proximity,
// movement in both approaches and a still, motion-free restored room.
const fs=require('node:fs'),assert=require('node:assert/strict')
const source=['print-room','voyages','hideaways','hideout-art','fold-art','book-tree','book-snow','book-lion','book-tide','book-rail','book-sundae','book-panda','book-rover','book-moon','book-dragon','bedtime','navigation','landmarks','ferries','terraces','bay-art']
 .map(k=>fs.readFileSync(k+'.js','utf8')).join('\n;\n')
const S={x:20,z:20.6,detail:true},crew={x:18,z:19.5,on:true}
const {hideaways,hideoutProps,beyond,portGuild,buildHideout}=Function('S','crew',source+'\nreturn {hideaways,hideoutProps,beyond,portGuild,buildHideout}')(S,crew)
let samples=0,most=0,seen=0,total=0,maxMove=0,maxAngle=0,maxScale=0,pair=0,travel=0
const checks=new Set()
function render(a){
 const w=beyond(a.d),pieces=[],moving=[]
 const item=(c,...args)=>{
  assert.match(c,/^#[0-9a-f]{6}$/i)
  assert.ok(args.every(Number.isFinite),a.id+' '+args.join(','))
  pieces.push([c,...args])
 }
 const k={box:item,cir:item,orb:item,leaf:item,
  at:(x,y,z,fn,...args)=>{assert.ok([x,y,z,...args].every(Number.isFinite));fn()},
  part:(kind,...args)=>item(...args),
  wire:(x,y,z,u,v,h,r,c)=>item(c,x,y,z,u,v,h,r),
  shield:(x,z,w,h,fn)=>fn(),
  pivotAt:(x,y,z,draw,move)=>{
   const start=pieces.length
   draw()
   assert.ok(pieces.length>start,a.id+' empty')
   const p={position:{x,y,z},rotation:{x:0,y:0,z:0},size:1,scale:{setScalar:n=>p.size=n}}
   if(z>29){
    move(p,2,true);assert.ok(Math.abs(p.position.y+1)<.1)
    move(p,1.3,false);assert.ok(Math.abs(p.position.x-x)<1.1)
    return
   }
   const f=hideoutProps(a).slice(0,3).findIndex(o=>Math.abs(o.x-x)<=o.w/2+.16&&Math.abs(o.z-z)<=o.d/2+.16)
   assert.ok(f!==-1,'pivot outside footprint '+[a.id,x,z])
   moving.push({f,cue(time,still=false){
    move(p,time,still,1)
    const v=[...Object.values(p.position),...Object.values(p.rotation),p.size]
    assert.ok(v.every(Number.isFinite)&&v[6]>=.5&&v[6]<1.6,a.id+' pose '+v)
    return v
   }})
  }}
 const prev=JSON.stringify(S)
 buildHideout(k,portGuild(k,w),w,a)
 assert.equal(JSON.stringify(S),prev)
 total+=pieces.length
 return moving
}
for(const a of hideaways){
 Object.assign(S,{d:a.d,room:a.id,calm:false,nests:hideaways.map(()=>[0,0,0,0])})
 assert.equal(render(a).length,0)
 // A single completed wish should activate exactly its own object.
 for(let i=0;i<3;i++){
  const row=S.nests[a.index];row[i]=a.props[i].wish
  const moves=render(a)
  assert.ok(moves.length&&moves.every(m=>m.f===i),a.id+' wrong station')
  row[i]=0
 }
 for(const story of [0,1,2,3,4])for(const v of [1,2,3]){
  S.foldouts=Array(10).fill(0);S.foldouts[a.index]=story
  S.nests[a.index]=[v,v,v,1]
  S.calm=true
  assert.equal(render(a).length,0)
  S.calm=false
  const moves=render(a)
  most=Math.max(moves.length,most)
  for(const {f,cue} of moves){
   const o=hideoutProps(a)[f]
   const rest=cue(.124,true)
   assert.deepEqual(cue(183.7,true),rest)
   let p=cue(0),dist=0
   for(let i=1;i<=720;i++){
    const u=Math.min(1,i/164,(721-i)/164)
    const near={x:20*(1-u)+u*o.front[0],z:20.6*(1-u)+u*o.front[1]}
    const far={x:20,z:20.6}
    Object.assign(S,near);Object.assign(crew,far)
    const first=cue(i/60)
    Object.assign(S,far);Object.assign(crew,near)
    const second=cue(i/60)
    assert.deepEqual(first,second);pair++
    const step=Math.hypot(...first.slice(0,3).map((v,j)=>v-p[j]))
    const turn=Math.max(...first.slice(3,6).map((v,j)=>Math.acos(Math.cos(v-p[j+3]))))
    const scale=Math.abs(first[6]-p[6])
    if(i>1){
     maxMove=Math.max(maxMove,step)
     maxAngle=Math.max(maxAngle,turn)
     maxScale=Math.max(maxScale,scale)
     dist+=step+turn+scale
    }
    samples++;p=first
   }
   assert.ok(dist>.1,a.id+' never moved')
   checks.add([a.id,f,v,story].join('/'));travel+=dist;seen++
  }
 }
}
console.log({total,samples,most,maxMove,maxAngle,maxScale,seen,pair,travel,choices:checks.size})
assert.equal(checks.size,90*5)
assert.ok(maxMove<.07&&maxAngle<.095&&maxScale<.071&&most<14)
