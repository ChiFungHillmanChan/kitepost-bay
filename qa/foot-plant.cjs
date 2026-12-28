// Articulated support over actual metres, with the street cadence. Independently
// sample horizontal shoe displacement as well as its vertical sole envelope.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f+'.js','utf8')
const {T}=Function('window',read('three-bundle')+'\nreturn window')({})
const {characterJoints,poseCharacter,floorboards}=Function(read('rig')+'\n'+read('scenery')+'\nreturn {characterJoints,poseCharacter,floorboards}')()
const joints={}
for(const [name,parent,x,y,z] of characterJoints){
 const node=joints[name]=new T.Group()
 if(parent)joints[parent].add(node)
 node.position.set(x,y,z)
}
const rig={joints,smile:new T.Group(),mouth:new T.Group(),shade:new T.Group()}
const world=new T.Vector3
const run=(scale,pace)=>{
 const u=pace/(Math.PI*scale),r=.228/u
 let low=10,high=-10,step=0,prev,moves=[],touches=0,dz=0,range=0,slip=0
 const left={x:0,z:0},right={x:0,z:0}
 for(let j=0;j<=2048;j++){
  const stride=j*2*Math.PI/1024
  const mt={pace,unit:scale,walk:1,stride}
  const root=joints.root
  root.scale.setScalar(scale);root.position.z=stride*pace/Math.PI
  poseCharacter(rig,.23*j/512,stride,0,-.37,false,1,mt)
  root.updateMatrixWorld(true)
  for(const [idx,node] of [joints.shoeR,joints.shoeL].entries()){
   node.getWorldPosition(world)
   const m=node.matrixWorld.elements
   const a=Math.atan2(m[6],m[5])
   const c=Math.cos(a),s=Math.sin(a)
   const floor=world.y-scale*(.057*c+.058*s+Math.hypot(.091*c,.342*s))
   low=Math.min(low,floor);high=Math.max(high,floor)
   const phase=(stride+(idx?Math.PI:0)+Math.PI*1.5)%(Math.PI*2)
   if(phase<2*r){
    const spot=idx?left:right
    if(phase<.000001){
     spot.x=world.x;spot.z=world.z;step++;prev=stride
    }
    touches++
    const shift=Math.hypot(world.x-spot.x,world.z-spot.z)
    slip=Math.max(slip,shift)
    range=Math.max(range,(stride-prev)*pace/Math.PI)
    dz=Math.max(dz,Math.abs(floor-.005*scale))
   }
   if(!idx)moves.push([world.x,world.y,world.z])
  }
 }
 let speed=0
 for(let i=1;i<moves.length;i++)speed=Math.max(speed,Math.hypot(...moves[i].map((v,j)=>v-moves[i-1][j])))
 const out={scale,pace,step,touches,stanceTravel:range,slip,dz,low,high,maxStep:speed}
 console.log(out)
 assert.equal(step,4)
 assert.ok(stanceSensible(out,scale),'A foot did not stay planted during contact')
}
function stanceSensible({low,high,stanceTravel,slip,dz,maxStep},scale){
 return low>0&&high>.119&&high<.55&&stanceTravel>.424*scale&&slip<.001&&dz<.001&&maxStep<.023
}
run(.663,2.16)
run(.88,2.05)
run(.532,1.092)


// At rest the last shoe should settle after the stride has faded. Check the
// actual top of each modelled tread, not the rig's internal height helper.
function checkStairStops(scale,pace){
 const root=joints.root
 root.tread=floorboards.foot
 root.scale.setScalar(scale)
 let maxGap=0,n=0
 for(let i=0;i<4;i++){
  const z=20+(i-.5)*.644,h=.01-i*.098
  root.position.set(20,h,z)
  for(let yaw=0;yaw<4;yaw++){
   root.rotation.y=yaw*Math.PI/2
   for(let k=0;k<4;k++){
    const stride=k*Math.PI/2
    poseCharacter(rig,k*.71,stride,0,-.37,false,0,{walk:0,stride,pace,unit:scale})
    root.updateMatrixWorld(true)
    for(const shoe of [joints.shoeL,joints.shoeR]){
     const m=shoe.matrixWorld.elements,c=m[5]/scale,s=-m[9]/scale
     shoe.getWorldPosition(world)
     const low=world.y-scale*(.057*c+.058*s+Math.hypot(.091*c,.342*s))
     maxGap=Math.max(maxGap,Math.abs(h-low))
     n++
    }
   }
  }
 }
 console.log({scale,treads:4,contacts:n,maxGap})
 assert.ok(maxGap<.0065,'Foot failed to settle onto the step')
}
checkStairStops(.663,2.16)
checkStairStops(.88,2.05)
checkStairStops(.532,1.092)

