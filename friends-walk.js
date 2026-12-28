// Only the invitation belongs to a profile. The guest's pose and path
// are transient. In their own room they still greet us at their normal seat.
const PAL=(()=>{
 const self=()=>sideRoom(S.pal)
 let scene='',points=[],last='',direction=0,clock=0,rest=0
 const pet={x:0,z:0,yaw:0,stride:0,m:{},look:null}
 const guestNear=(x,z)=>crew.on&&Math.hypot(crew.x-x,crew.z-z)<(S.room?2.4:1.87)
 const restPoints=[[-1,-.04],[1,-.04],[-.818,-.577],[.818,-.577],[-.939,.348],[.939,.348],[0,-1],[-.59,.807],[.59,.807],[0,1]]
 function beside(initial){
  const radius=S.room?2.92:2.49
  for(const scale of [1,.82,.648])for(const [u,v] of restPoints){
   const x=S.x+u*radius*scale,z=S.z+v*radius*scale
   if(guestNear(x,z)||!valid(x,z)||!clearStep(S.x,S.z,x,z))continue
   if(initial||clearStep(pet.x,pet.z,x,z))return [x,z]
  }
 }
 function arrive(){
  const a=self()
  if(!a||a.id===S.room||patrol.active()){
   pet.look=null
   scene=''
   return
  }
  const k=[slot,S.d,S.room,!!S.pier,S.pal].join(':')
  if(k===scene&&valid(pet.x,pet.z))return
  pet.look={little:a.index}
  scene=k
  ;[pet.x,pet.z]=beside(true)||[S.x,S.z]
  points=[];last='';clock=rest=direction=0
  pet.yaw=pet.stride=0;pet.m={}
 }
 // Take the short way when we can see the player, or use the same
 // half-metre path search as the courier around bridges and furniture.
 function follow(dt,t,moving){
  if(!pet.look||activeRide||travelTimer)return
  const {x,z}=pet,h=Math.hypot(S.x-x,S.z-z)
  const speed=S.room?7.83:9.856,size=S.room?2.683:2.326
  clock+=dt
  rest=moving?0:rest+dt
  const key=[S.x,S.z,crew.on?crew.x:'',crew.on?crew.z:''].join('|')
  const overlap=guestNear(x,z)||h<size*.78||(Math.abs(S.x-x)<1.18&&z>S.z&&z-S.z<2.7)
  if(h>size+.08&&(clock>.19||!points.length)){
   clock=0
   points=path(S.x,S.z,pet)
   const a=points.at(-1),b=points.at(-2)||[x,z]
   if(a){
    const l=Math.hypot(a[0]-b[0],a[1]-b[1])
    const ratio=l>.001?Math.min(1,size/l):0
    a[0]+=(b[0]-a[0])*ratio
    a[1]+=(b[1]-a[1])*ratio
   }
   last=''
  }
  if(rest>.139&&last!==key&&(!points.length||h<size+.23)){
   last=key
   if(overlap){
    const side=beside(false)
    if(side)points=[side]
   }else points=[]
  }
  if(points.length&&!modal.open&&!preferences.open){
   const [u,v]=points[0],gap=Math.hypot(u-x,v-z)
   const step=Math.min(1,dt*speed/Math.max(gap,.0001))
   const px=step===1?u:x+(u-x)*step,pz=step===1?v:z+(v-z)*step
   if(clearStep(x,z,px,pz)){
    pet.x=px;pet.z=pz
    if(step===1)points.shift()
   }else{points=[];last=''}
  }
  const dist=Math.hypot(pet.x-x,pet.z-z),walk=dist>.0001&&!S.calm
  if(dist>.0001)direction=Math.atan2(pet.x-x,pet.z-z)
  else if(!moving)direction=Math.atan2(S.x-pet.x,Math.max(3.86,S.z-pet.z))*.612
  const delta=direction-pet.yaw
  pet.yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*(S.calm?1:1-Math.exp(-dt*15))
  pet.stride=walk?(pet.stride+dist*1.767)%(Math.PI*2):0
  pet.m={...walk?handGesture():neighbourMotion(t,5+pet.look.little,pet.x,pet.z),pace:Math.PI/1.767,unit:S.room?.88:.663,yaw:pet.yaw,stride:pet.stride,walk:+walk}
 }
 function tap(x,y){
  if(!pet.look)return false
  const [u,v]=world.project(pet.x,0,pet.z)
  const h=v-world.project(pet.x,S.room?3.27:2.4,pet.z)[1]
  if(Math.abs(u-x)>Math.max(12,h*.414)||y<v-h||y>v)return false
  outings.book()
  return true
 }
 return Object.assign(pet,{self,arrive,follow,tap})
})()
