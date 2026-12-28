// The story puppets are instances of the live character rig. Measure
// the full somersault, the spread jump and contact at both landings.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=id=>fs.readFileSync(id+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const list=['print-room','voyages','hideaways','little','salon','rig','paper-engine','fold-art','book-tree','book-snow','book-lion','book-tide','book-rail','book-sundae','book-panda','book-rover','book-moon','book-dragon','bedtime']
const {paperBook,bedtime,pandaBook}=Function('T','skinCatalog','tailorItems',list.map(read).join('\n;\n')+'\nreturn {paperBook,bedtime,pandaBook}')(T,[],()=>({}))
const skip=()=>{},V=T.Vector3
let frames=0,shapes=0,spreads=0,active=0
const primitive=(c,...nums)=>{
 assert.match(c,/^#[a-f0-9]{6}$/i)
 if(!nums.every(Number.isFinite))throw Error('bad shape '+nums)
 shapes++
}
const mock={box:primitive,cir:primitive,orb:primitive,leaf:primitive,part:(f,...p)=>primitive(...p),
 wire:(x,y,z,u,v,h,r,c)=>primitive(c,x,y,z,u,v,h,r),
 at:(x,y,z,fn,...nums)=>{assert.ok([x,y,z,...nums].every(Number.isFinite));fn()}}
const stage={buildProp:fn=>{fn(mock);return new T.Group()},mirrorSize:()=>({render:skip,getContext:()=>({isContextLost:()=>false})}),disposeGroup:skip}
const paint=(reel,t,a,b,beat,still=false)=>{
 const f={t,a,b,beat,left:a,right:b,calm:still,end:0,ready:[false,false],hit:[0,0],
   turn:1,lift:1,pop:0,progress:Math.min(1,t),waft:still?0:Math.sin(t*2.324),
   cheer:still?0:Math.max(0,Math.sin(t*4.955))}
 reel.paint({drawImage:skip},f)
 frames++
}
for(const [i,story] of bedtime.stories.entries()){
 for(let page=0;page<3;page++){
  const d={...story,i,page,end:0}
  const reel=paperBook.build(d,stage)
  const size=p=>story.pages[page].choices?.[p].length||story.pages[page].count?.[p]||5
  for(let a=0;a<size(0);a++)for(let b=0;b<size(1);b++){
   for(let j=0;j<6;j++){
    paint(reel,j*.337,a,b,j)
    reel.root.updateMatrixWorld(true)
    reel.root.traverse(g=>{
     if(!g.matrixWorld.elements.every(Number.isFinite))throw Error('bad transform '+[i,page,a,b,j])
     if(g.visible)active++
    })
   }
  }
  spreads++;reel.dispose()
 }
 for(let j=1;j<=4;j++)story.token(mock,j)
}
// A deliberately asymmetric set of 64 inks. Test physical cell positions in
// the story, and again on the real-world keepsake with identical handedness.
const ink=Array.from({length:64},(_,i)=>'#37'+(i*199+701).toString(16).padStart(4,'0'))
const custom={color:'#224477',patch:ink,id:139}
const moon=bedtime.stories[8],cells=[]
const part=(key,color,x,y,z,...rest)=>{
 primitive(color,x,y,z,...rest)
 if(ink.includes(color))cells.push([color,x,y])
}
const pen={...mock,part}
function checkPatch(){
 assert.deepEqual(cells.map(v=>v[0]),ink)
 for(let i=1;i<64;i++){
  const [,x,y]=cells[i]
  if(i%8){assert.ok(x>cells[i-1][1]);assert.equal(y,cells[i-1][2])}
  if(i>=8){assert.ok(y<cells[i-8][2]);assert.equal(x,cells[i-8][1])}
 }
 cells.length=0
}
moon.token(pen,1,custom);checkPatch()
moon.token(pen,2,custom);checkPatch()
moon.token(pen,4,custom);assert.equal(cells.length,0)
const flight=paperBook.build({...moon,i:8,page:2,end:1,kite:custom},{...stage,buildProp:fn=>{fn(pen);return new T.Group()}})
paint(flight,2,0,0,0)
checkPatch();flight.dispose()
const reel=paperBook.build({...pandaBook,i:6,page:2,end:0},stage)
let panda
reel.root.traverse(g=>{if(g.islander===6)panda=g})
assert.ok(panda)
const bead=(g,x,y,z)=>new V(x,y,z).applyMatrix4(g.matrixWorld)
const errors=[]
for(let mode=0;mode<2;mode++){
 let min=99,contact=0,back=0,best=0,head=0,maxStep=0,last,maxBend=0,phase=0
 let projected=999
 for(let j=0;j<=1461;j++){
  const t=j/300
  const motion=pandaBook.move(t,!mode,false)
  paint(reel,t,mode,0,0)
  reel.root.updateMatrixWorld(true)
  const p=panda.joints
  const body=bead(p.hips,0,0,0)
  const h=bead(p.head,0,0,0)
  const tail=bead(p.shoeR,0,0,0)
  const rear=bead(p.shoeL,0,0,0)
  if(last)maxStep=Math.max(maxStep,body.distanceTo(last))
  last=body
  const supports=['L','R'].map(side=>{
   const sole=p['shoe'+side]
   const centre=bead(sole,0,.029,.051)
   const m=sole.matrixWorld.elements
   return centre.y-Math.hypot(.23*m[1],.1595*m[5],.315*m[9])
  })
  const lowest=Math.min(...supports,h.y-.761)
  min=Math.min(min,lowest)
  if(!motion.y&&motion.walk===0)contact=Math.max(contact,Math.abs(lowest-.156))
  if(!motion.y)back=Math.max(back,Math.abs(lowest-.156))
  if(h.y<body.y)head++
  maxBend=Math.max(maxBend,p.kneeR.rotation.x)
  for(const [v,r] of [[h,.931],[tail,.298],[rear,.298],[body,.49]]){
   const [x,y]=paperBook.aim(v.x,v.y,v.z)
   projected=Math.min(projected,y-r*100,720-y-r*100,x-r*100,1280-x-r*100)
  }
  best=Math.max(best,motion.y)
  if(j){
   const change=motion.angle-pandaBook.move(t-1/300,!mode,false).angle
   phase=Math.max(phase,Math.abs(Math.atan2(Math.sin(change),Math.cos(change))))
  }
 }
 const report={mode,min,contact,back,maxStep,head,best,maxBend,projected,phase}
 console.log(report)
 if(min<.150||contact>.002||back>.009||maxStep>.054||phase>.03||best<1.924||projected<4||!mode&&head<85||mode&&head)errors.push(report)
}
assert.deepEqual(errors,[])
console.log({frames,shapes,spreads,active})
