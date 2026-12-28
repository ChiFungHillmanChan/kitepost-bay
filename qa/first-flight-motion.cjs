// Trace the pilot over four real hops and two complete orbits. Check its
// shoulder anchors, shadow, feather rig, calm pose and safe turning limits.
const fs=require('node:fs'),assert=require('node:assert/strict')
const S={x:14,z:14,d:4,detail:true},crew={on:false}
const code=['first-flight','tiny-pilots','bay-art'].map(id=>fs.readFileSync(id+'.js','utf8')).join('\n;\n')
const {tinyPilots:pilot,flightSchool:school,portPixels}=Function('S','crew',code+'\nreturn {tinyPilots,flightSchool,portPixels}')(S,crew)
const points=new Set(),faces=new Set(),north=new Set()
let samples=0,peak=0,hinges=0,cards=0
for(const d of [4,5]){
 S.d=d
 const base={a:d===4?2:1,b:d===4?3:2,ready:true,color:0,shape:0,mask:63,trail:'',last:0}
 for(let last=0;last<6;last++){
  const v={...base,last},word=['LLRR','LRLR','LRRL','RLLR','RLRL','RRLL'][last]
  const read=t=>pilot.pose(d,v,t,false)
  let prev=read(0)
  const times=[prev.x]
  for(let i=1;i<=4;i++){
   const p=read(i/.267)
   assert.ok(Math.abs(p.x-times.at(-1)-(word[i-1]==='R'?5.451:-5.451))<.00001,'turn '+[d,last,i])
   times.push(p.x)
  }
  assert.ok(Math.abs(times.at(-1)-20)<.000001,'return')
  points.add(times.map(u=>u.toFixed(1)).join())
  for(const [adult,room] of [[false,-1],[true,-1],[false,2],[false,0],[false,1]]){
   const calm=t=>pilot.pose(d,v,t,true,adult,room,S)
   assert.deepEqual(calm(0),calm(12.11))
  }
  for(let frame=1;frame<=1820;frame++){
   const p=read(frame/60)
   assert.ok(p.x>=9&&p.x<=31&&p.y>2.65&&p.y<5.6&&p.z>=14.7&&p.z<21.1,'range')
   for(let key of ['x','y','z','turn','roll','pitch','scale','wave','flap']){
    const gap=Math.abs(p[key]-prev[key]);peak=Math.max(peak,gap)
    assert.ok(Number.isFinite(gap)&&gap<.088,'jump '+[d,last,frame,key,gap])
   }
   for(const a of [[.451,-.521,-.467],[-.451,-.521,-.467],[.49,-.481,.157],[-.49,-.481,.157]]){
    const [x,y,z]=pilot.attach(p,...a)
    assert.ok(Math.abs(Math.hypot(x-p.x,y-p.y,z-p.z)-p.scale*Math.hypot(...a))<.0000001)
    hinges++
   }
   prev=p;samples++
  }
 }
 for(let color=0;color<4;color++)for(let shape=0;shape<3;shape++)for(let awake of [true,false]){
  const v={...base,color,shape}
  if(!awake)Object.assign(v,{ready:false,a:0,mask:0})
  const data=new Uint8ClampedArray(144*144*4)
  portPixels({getImageData:()=>({data}),putImageData(){}},null,null,72,123,{hatch:true,d,v})
  let filled=0,edge=0
  const art=new Uint32Array(data.buffer)
  for(let i=0;i<art.length;i++)if(art[i]){
   const x=i%144,y=Math.floor(i/144)
   filled++
   if(x<1||x>142||y<1||y>142)edge++
  }
  if(edge)north.add([d,color,shape,awake,edge].join())
  assert.ok(filled>1840,'missing face '+filled)
  cards++;faces.add(Buffer.from(data).toString('base64'))
 }
}
console.log({samples,hinges,peak,cards,unique:faces.size,routes:points.size,clipped:north.size,first:[...north][0]})
assert.equal(points.size,6)
assert.equal(faces.size,48)
assert.equal(north.size,0)

