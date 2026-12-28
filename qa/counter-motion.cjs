// Shared transforms, measured without the camera. The stamp has to land
// on the paper, the rolling pin touches the dough without sliding across
// it, and both sleeves reach the tool. Check continuously, not just at rest.
const assert=require('node:assert/strict'),fs=require('node:fs')
const source=['workrooms','counter-staff'].map(s=>fs.readFileSync(s+'.js','utf8')).join('\n;\n')
const S={},crew={on:false}
const {workingRooms:w,counterStaff:cast}=Function('S','crew',source+'\nreturn {workingRooms,counterStaff}')(S,crew)
const {sin,cos}=Math
function transform(p,[X=0,Y=0,Z=0]=[]){
 const [x,y,z,rx=0,ry=0,rz=0,u=1,v=u,h=u]=p
 X*=u;Y*=v;Z*=h
 ;[X,Y]=[X*cos(rz)-Y*sin(rz),Y*cos(rz)+X*sin(rz)]
 ;[X,Z]=[X*cos(ry)+Z*sin(ry),Z*cos(ry)-X*sin(ry)]
 ;[Y,Z]=[Y*cos(rx)-Z*sin(rx),Z*cos(rx)+Y*sin(rx)]
 return [x+X,y+Y,z+Z]
}
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
let samples=0,maxTurn=0,toolGap=0,reach=0
const results=[]
for(const v of Object.values(w.staff)){
 S.x=v.x;S.z=17;S.calm=false
 const poses=[]
 cast.staff({},v,(_,location)=>poses.push(location))
 const at=m=>poses.map(p=>typeof p==='function'?p(m):p)
 const rest=at(w.gesture(v,0,true))
 let prior,press=0,blink=0,bend=0,least=10,farthest=0
 // One child approaches as the other retreats at equal speed. Also
 // exercise both players alone and the instant their distances cross.
 const actor=(a,f=1)=>({x:v.x+f*2.678*cos(a*.877),z:13.844+1.29*sin(1.834*a)*f})
 for(let phase=0;phase<3;phase++){
  prior=null
  for(let step=0;step<=2000;step++){
   const t=step/120,a=actor(t),b=actor(t,-1)
   const g=w.gesture(v,t,false,phase===1?b:a,phase===2?b:false),m=at(g)
   if(!step||step%25===0)assert.deepEqual(at(w.gesture(v,t,true,b,a)),rest)
   assert.ok(m.every(p=>p.every(Number.isFinite)))
   const [body,left,right,head,eyes,base,tool,grip]=m
   assert.deepEqual(head,eyes.slice(0,6))
   const corners=[-.33,.33].map(x=>transform(head,[x,.019,.668]))
   const wrists=v.i===1?[m[8],m[9]].map(q=>transform(q)):
    v.i===2?[tool,grip].map(q=>transform(q)):
    [transform(grip),transform(tool,[-.062,.285,-.077])]
   for(let i=0;i<2;i++){
    const sleeve=i?right:left
    const error=gap(transform(sleeve,[0,0,.39]),wrists[i])
    reach=Math.max(reach,error)
    assert.ok(error<.173,'sleeve '+[v.i,step,error])
    assert.ok(gap(transform(sleeve,[0,0,-.39]),[(i?1:-1)*.571,1.969,.234])<.015)
   }
   if(prior){
    const d=Math.max(...prior.corners.map((x,i)=>gap(x,corners[i])))
    maxTurn=Math.max(d,maxTurn)
    assert.ok(d<.025,'staff turned in one frame '+[v.i,step,d])
   }
   if(!v.i){
    const plane=base[1]+.108+.028
    const bottom=transform(tool,[0,.026-.063/2,0])[1]-plane
    assert.ok(bottom>-.0002,'stamp crossed paper')
    if(bottom<.0001)press++
    least=Math.min(least,bottom)
   }else if(v.i===1){
    const r=tool[8]*.899/2,h=tool[7]*.238/2,front=tool[2]
    const top=tool[1]+h*Math.sqrt(1-((grip[2]-front)/r)**2)
    const compress=top-grip[1]+.166
    assert.ok(compress>.006&&compress<.036,'dough lost contact')
    const slip=Math.abs((grip[2]-.998)-.166*grip[3])
    toolGap=Math.max(toolGap,slip)
    assert.ok(slip<.00001)
    if(g.roll>.22)press++
   }else{
    assert.ok(!prior||base[5]>prior.wheel)
    for(let i=0;i<9;i++){
     const q=i*Math.PI*2/9
     assert.ok(transform(base,[.622*cos(q),.622*sin(q),0])[1]>1.305,'wheel under the counter')
    }
    if(g.beat>.98)press++
   }
   prior={corners,wheel:g.wheel}
   if(g.eye<.143)blink++
   bend=Math.max(g.f,bend)
   farthest=Math.max(farthest,Math.abs(g.turn))
   samples++
  }
 }
 assert.ok(blink>8&&press>4&&farthest>.135&&bend>.91)
 results.push({clerk:v.en,blink,press,farthest,bend})
}
console.log({samples,results,maxTurn,toolGap,reach})

