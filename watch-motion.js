// Each lane is one unit. Resolve a new target from the actual moving
// position, including the small side-step when two people share a lane.
const watchSteps=(()=>{
 const ease=(n,a=0,b=1)=>{
  const u=Math.min(1,Math.max(0,(n-a)/(b-a)))
  return u*u*(3-2*u)
 }
 function path(i,x){
  return {x,i,from:x,to:x,at:-2,span:.1,yaw:i?-.21:.21,charge:-3,ready:false,steps:0}
 }
 function foot(v,newX,time,lit,still,ratio,bow){
  if(newX!==v.to){
   v.from=v.x;v.to=newX
   v.at=time;v.span=.151+.2*Math.abs(v.to-v.from)**.86
  }
  if(lit&&!v.ready)v.charge=time
  v.ready=lit
  const along=still?1:(time-v.at)/v.span
  const u=ease(along),x=v.from+(v.to-v.from)*u
  const dir=Math.sign(v.to-v.from),aim=v.i?-1:1
  const effort=Math.min(1,Math.abs(v.to-v.from)*1.45)
  const walk=still||u>=1?0:Math.sin(u*Math.PI)**.53*effort
  // Ground units per stride use the same sole cycle as the couriers outside.
  v.steps+=Math.abs(x-v.x)*Math.PI*ratio/2.16
  v.x=x
  const age=still?.91:Math.max(0,time-v.charge)
  const reach=lit?ease(age,0,.17)*(1-walk*.681):0
  const surge=lit&&!still?ease(age,0,.11)-ease(age,.11,.368):0
  const dance=bow?(still?1:ease(time,0,.41)):0
  v.yaw=aim*(.245-.357*reach*(1-dance))*(1-walk)+dir*1.39*walk
  return {x,walk,yaw:v.yaw,turn:dir*.183*walk,drive:walk,pace:2.16,unit:1,
   stride:v.steps,reach:0,fold:0,cheer:.827*reach+dance*.64,wave:0,dip:.25*surge,
   jump:bow&&!still?.45*(ease(time,.13,.36)-ease(time,.36,.57)):0,
   feel:{grin:bow?1:surge*.84,wow:0},light:reach,palm:{side:v.i?1:-1}}
 }
 // Start the jump just before the two tracks meet. A sudden reversal
 // uses the current height and cannot skip the landing.
 function prepare(legs,time){
  const at=(v,t)=>v.from+(v.to-v.from)*ease((t-v.at)/v.span)
  let arc=0
  for(let i=0;i<=22;i++){
   const t=time+i*.01
   const gap=Math.abs(at(legs[0],t)-at(legs[1],t))
   const amount=1-ease(gap,.112,.438)
   arc=Math.max(arc,amount*(1-ease(i,0,22)))
  }
  return arc
 }
 function create(){
  let legs,hit=-1,phase=-1,former=null,previous=null,last=0,rise=0,joint=null
  return (status,time,ratio,still)=>{
   const {players,locks,round,goals,bow}=status
   const together=players[0]===players[1]
   const target=players.map((p,i)=>p+.5+(together?(i?.246:-.246):0))
   if(!legs)legs=target.map((x,i)=>path(i,x))
   if(phase!==round){
    if(phase!==-1){hit=time;former=previous}
    previous=goals.slice()
    for(const foot of legs)foot.ready=false
    phase=round
   }
   const age=still?3:time-hit
   const pilots=legs.map((v,i)=>foot(v,target[i],time,locks[i],still,ratio,bow))
   const dt=Math.max(0,time-last)
   last=time
   const lift=still||bow?0:prepare(legs,time)
   rise=still||bow?0:Math.min(rise+8.21*dt,Math.max(rise-5.6*dt,lift))
   const close=ease(rise)
   const spread=together?.33:0
   const share=together&&!bow?1:0
   joint=still||joint===null?share:Math.max(joint-dt*4.92,Math.min(joint+dt*4.92,share))
   const crowd=ease(joint)
   for(const [i,v] of pilots.entries()){
    v.scale=1-crowd*Math.max(0,1-.475*ratio/5)
    v.hop=i?0:close*1.177
    v.lower=i?close*.19:0
    v.jump+=v.hop*.75
    v.focus=goals[i]+.5+(i?spread:-spread)
   }
   const burst=age<.646&&former?{where:former,age}:null
   const happy=bow||locks.every(Boolean)
   const guest={happy,lean:still?0:Math.sin(time*3.31),
    flap:still?.239:Math.sin(time*(happy?6.41:4.679))*.841,
    float:still?0:.068+.132*Math.cos(time*3.41)}
   return {pilots,guest,time,still,burst}
  }
 }
 return {create}
})()

function watchLighting(c,frame,w,h,goals,size,final,beacon){
 const {pilots,time,still,burst}=frame
 const {oval,spark,milk}=portInk(c)
 c.clearRect(0,0,w,h)
 const tile=w/3
 const shade=['#ffac2e','#49e7ff']
 const role=['#952e21','#085384']
 const end=goals[0]===goals[1]
 const lift=h*.332
 // A separate outside arc from each glove leaves a clear aperture for
 // tall hats. The two beams meet at different sides of the crown.
 for(const [i,p] of pilots.entries()){
  const n=p.size,sign=i?1:-1,x=p.x*tile,y=h-(final?0:5)-.093*n
  const span=n*.356
  oval(x,y,span*(1-p.hop*.18),.087*n,'#1011349a',shade[i],1.8)
  oval(x,y,span*.81,.052*n,'#141432',role[i],1.3)
  if(final||!p.light)continue
  const baseX=x+(p.palm.x-.5)*n,baseY=h-p.bottom-(1-p.palm.y)*p.height
  const tx=tile*(goals[i]+.5)+sign*(end?tile*.186:0)
  const ty=i&&!end?beacon:lift+.016*h
  const bound=x=>Math.max(7,Math.min(w-7,x))
  const p0=[baseX,baseY],p1=[bound(x+sign*.711*n),baseY-n*.169],p2=[bound(tx+sign*.499*n),ty+h*.14],p3=[tx,ty]
  const beam=col=>{
   c.beginPath()
   c.moveTo(...p0);c.bezierCurveTo(...p1,...p2,...p3)
   c.strokeStyle=col;c.stroke()
  }
  c.save()
  c.globalAlpha=Math.max(.15,p.light)
  c.shadowBlur=13;c.shadowColor=shade[i]
  c.lineWidth=Math.max(7,n*.117);beam(shade[i])
  c.lineWidth*=.53;beam(milk)
  c.shadowBlur=0
  for(let j=0;j<4;j++){
   const u=(j*.25+time*1.116)%1,v=1-u
   const xy=[0,1].map(a=>p0[a]*v*v*v+3*p1[a]*u*v*v+3*p2[a]*u*u*v+p3[a]*u*u*u)
   spark(...xy,.712,j%2?shade[i]:milk)
  }
  c.restore()
 }
 if(burst||final){
  const step=final?still?.63:Math.min(1,(time%.98)/.98):burst.age/.646
  if(!still||final)for(let i=0;i<2;i++){
   const x=final?w*(.167+i*.666):tile*(.5+burst.where[i]),y=lift*.98
   for(let j=0;j<16;j++){
    const a=j*Math.PI/8+i,r=size*(.11+step*(j%2?.632:.853))
    spark(x+Math.cos(a)*r,y+Math.sin(a)*r+.31*size*step*step,(1.46-step)*(j%2?.85:1.11),j%3?shade[i]:milk)
   }
  }
 }
}
