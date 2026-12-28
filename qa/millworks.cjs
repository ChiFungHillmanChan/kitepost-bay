// Check the mechanical hand-off and the altitude of every timber and
// patch across the sweep. Native model generation, no renderer required.
const fs=require('node:fs'),a=require('node:assert/strict')
const src=['shore-streets','millworks'].map(id=>fs.readFileSync(id+'.js','utf8')).join('\n;\n')
const S={n:3,d:1,calm:false,detail:true,craft:{wind:0}}
const api=Function('S','shoreGames',src+'\nreturn {millSails,millCups,waterLeaf,millWheelPhase,orchardInlet,loftShelter}')(S,{get:k=>S.craft[k]})
const {millWheelPhase:phase,waterLeaf}=api
const near=(x,y,eps=1e-6)=>a.ok(Math.abs(x-y)<eps,[x,y])
const tau=2*Math.PI
let moving=0,frames=0,peak=0,height=0,lift=0,endpoint=0,ride=0
for(let d of [1,3]){
 const n=d===1?4:11
 near(phase(d,0,false,n-1),phase(d,739,false,n-1))
 near(phase(d,0,true,n),phase(d,739,true,n))
 a.ok(phase(d,0,false,n)!==phase(d,4,false,n))
}
for(let i=0;i<3;i++){
 S.craft.wind=i
 near(phase(3,1,false,11)-phase(3,0,false,11),-[.54,1.12,2.13][i]*.581)
}
S.n=4
for(const turn of [0,1,557,36930]){
 let prev=null
 for(let i=0;i<=4800;i++){
  const angle=(turn+i/4800)*tau
  const {x,y,z,f,tilt,scale}=waterLeaf(angle)
  a.ok([x,y,z,f,tilt,scale].every(Number.isFinite))
  a.ok(y>.16&&z>=1.254&&z<=16.118&&scale>=0&&scale<=1)
  if(f<.3){
   near(Math.hypot(x-17,y-2.76),2.489)
   near(x-17,2.489*Math.sin(angle))
   near(y-2.76,-2.489*Math.cos(angle))
   ride++
  }
  if(prev&&prev.scale>.05&&scale>.05){
   const gap=Math.hypot(x-prev.x,y-prev.y,z-prev.z)
   peak=Math.max(peak,gap)
   a.ok(gap<.02,'leaf jump '+[gap,f])
  }
  if(z>=6.251&&z<=7.42)a.equal(scale,0)
  height=Math.max(height,y)
  if(f>.46&&f<.508&&y<.27&&z>12.4)endpoint++
  if(y>3.31&&z>10.5)lift++
  prev={x,y,z,scale};frames++
 }
}
a.ok(lift>100&&endpoint>100&&height>3.5)
let minHeight=Infinity,parts=0,cups=0
for(const detail of [true,false])for(const n of [9,10,11,12])for(const side of [0,1]){
 Object.assign(S,{d:3,n,detail,craft:{squares:side},festival:n===12?{color:'#f74c82',patch:Array(64).fill('#9fedbc')}:null})
 const before=JSON.stringify(S)
 const draws=[]
 const prim=(color,...xyz)=>{
  a.ok(/^#[a-f0-9]{6}$/i.test(color),String(color))
  a.ok(xyz.every(Number.isFinite))
  parts++
 }
 let radius=0,active=true,origin=[0,0,0],red=0,green=0
 const save=(color,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
  prim(color,x,y,z,w,h,d,rx,ry,rz)
  if(active){
   const [u,v,rot]=origin
   if(color==='#eb5f50'&&z===.061){red++;near(Math.cos(rot),(side?1:-1)*Math.cos(.084))}
   if(color==='#189f99'){green++;near(Math.cos(rot),side?-1:1)}
   for(let sx of [-1,1])for(let sy of [-1,1]){
    const b=x+.5*w*sx*Math.cos(rz)-.5*h*sy*Math.sin(rz),c=y+.5*w*sx*Math.sin(rz)+.5*h*sy*Math.cos(rz)
    radius=Math.max(radius,Math.hypot(b+u,c+v))
   }
  }
 }
 const kit={
   box:save,orb:save,cir:save,part:(f,...args)=>save(...args),
   wire:(x,y,z,u,v,w,r,c)=>prim(c,x,y,z,u,v,w,r),
   at:(x,y,z,draw,rx=0,ry=0,rz=0)=>{
    const old=origin
    origin=[old[0]+x,old[1]+y,old[2]+rz];draw();origin=old
   },
   shield:(x,z,w,h,draw)=>draw(),patch:(pattern,...v)=>{a.equal(pattern.length,64);a.ok(v.every(Number.isFinite))},
   pivotAt:(x,y,z,draw,tick)=>{draw();draws.push(tick)}
 }
 for(const name of ['wood','cedar','milk','cream','gold'])kit[name]='#cc9973'
 api.millSails(kit,side)
 minHeight=Math.min(minHeight,6.057-radius)
 a.equal(red,n>=11?2:0);a.equal(green,n>=11?1:0)
 active=false;api.loftShelter(kit)
 a.equal(JSON.stringify(S),before)
 S.d=1;S.n=n-6
 api.millCups(kit);api.orchardInlet(kit)
 for(let i=0;i<242;i++)for(const tick of draws){
  const make=()=>({x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z})},setScalar(s){this.set(s,s,s)}})
  const g={rotation:make(),position:make(),scale:make()}
  tick(g,999+i/24,i===0)
  for(const v of [g.rotation,g.position,g.scale])a.ok([v.x,v.y,v.z].every(Number.isFinite))
  moving++
 }
 cups++
}
a.ok(minHeight>2.13)
console.log({frames,ride,peak,height,parts,minHeight,cups,moving})

