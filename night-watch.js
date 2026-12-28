// The guard on a roof and the one visiting the balcony are the same
// friend. One choice per hall, always replaceable and tied to its stamp.
const nightWatch=(()=>{
 const index=r=>+(r.id==='keep')
 const valid=(list,stamps)=>Array.isArray(list)&&list.length===2&&Array.from(list).every((n,i)=>
  n===null||stamps?.includes(i?'keep':'arena')&&Number.isInteger(n)&&n>=0&&(n<3||i&&n<=4))
 const show=r=>r?.game==='guard'&&worldClear(r)
 const lead=r=>S.watchLights?.[index(r)]??5
 const name=j=>t(...watchGuests[j])
 const heading=()=>t('Lantern watch','守燈小隊')
 function invite(r,owner,remember){
  const host=$('stampArt')
  const control=btn('',()=>{
   if(preferences.open||!modal.open||S!==owner||!host.isConnected||!show(r))return
   const next=+control.dataset.guard
   if(next===lead(r))return
   const picks=Array.from(S.watchLights||[null,null])
   picks[index(r)]=next===5?null:next
   if(!valid(picks,S.stamps))return
   if(picks.every(v=>v===null))delete S.watchLights
   else S.watchLights=picks
   if(!save())return
   update(next)
   refresh();sfx('got')
  })
  control.id='roofLight'
  const note=document.createElement('div')
  note.className='lightLeader'
  note.setAttribute('role','status')
  const update=j=>{
   const here=lead(r)
   const line=t('On the roof of ','「')+who(r)+t(' · ','」屋頂上的守燈員 · ')+name(here)
   control.dataset.guard=j
   control.disabled=here===j
   control.textContent=here===j?'✓ '+line:t('Invite ','邀請')+name(j)+t(' to light the roof','去屋頂點燈')
   note.textContent=here===j?'':line
   remember(j)
  }
  host.append(control,note)
  return update
 }
 function book(r,back){
  if(!show(r))return
  let seen=lead(r)
  function redraw(){
   const hint=S.calm||!S.detail?t('Pick a roof guard. Find your friend on the balcony and on the roof.','選一位守燈員吧。可以在露台和屋頂找到他。'):t('Pick a roof guard. Back in town, walk up to the door and watch your friend dip to say hello.','選一位守燈員吧。出門後，走近大門，看看誰會飛下來跟你打招呼。')
   panel(heading()+' · '+who(r),'<div id="stampArt"></div><p class="watchWalk">'+
    hint+'</p>',
    [[t('Back','返回'),back],[t('Visit ','去')+who(r),()=>visitVenue(r,false)],[t('See the roof','看屋頂'),()=>outside(r),'primary']],redraw)
   watchFinal(r,index(r)?6:4,seen,$('stampArt'),j=>seen=j)
  }
  redraw()
 }
 function outside(r){
  if(!show(r))return
  if(S.d!==r.d||S.room&&S.room!==r.id)return travel(r.d)
  if(S.room)return exitRoom(true)
  closePanel()
 }
 function link(root,r,back){
  if(!show(r))return
  const button=btn('',()=>{if(root.isConnected&&!preferences.open&&modal.open)book(r,back)})
  button.id='rosterLink'
  button.innerHTML=incomingSpell(lead(r),true,lead(r)===5)+'<span>'+heading()+' · '+name(lead(r))+'　›</span>'
  root.append(button)
 }
 function place(r,indoors){
  const tower=r.id==='keep'
  const [x,y,z,s]=indoors?[10.62,2.128,14.87,.681]:
   tower?[r.x,8.499,r.z+.703,.956]:[r.x,8.099,r.z+1.158,.981]
  const step=indoors?[12.7,14.94]:[x,r.z+1.38]
  const dist=p=>Math.hypot(p.x-step[0],p.z-step[1])
  const near=()=>{
   if(S.calm||!S.detail)return 0
   const v=Math.max(0,Math.min(1,(5.26-Math.min(dist(S),crew.on?dist(crew):99))/3.519))
   return v*v*(3-2*v)
  }
  const point=()=>{
   const t=near()
   return [x+(indoors?.161:2.837)*t,y-(indoors?.395:1.362)*t,z+(indoors?.214:1.168)*t]
  }
  return {x,y,z,s,point,near}
 }
 function tap(px,py){
  const hall=!!S.room
  const r=hall?venue(S.room):dayTrip()?.rooms[1]
  if(!show(r))return false
  const {point,s}=place(r,hall),[x,y,z]=point()
  const [u,v]=world.project(x,y,z)
  const size=Math.abs(world.project(x+s,0,z)[0]-u)
  if(Math.abs(px-u)>Math.max(16,size*1.72)||Math.abs(py-v)>Math.max(18,size*1.483))return false
  const marker=markers.find(m=>m.o.id===(hall?'host':r.id))
  if(!marker)return false
  walk(marker.o,()=>book(r,closePanel))
  return true
 }
 function hall(k,r,indoors){
  if(!show(r))return
  const n=lead(r),coat=watchGuests[n][2]
  const {at,orb,wire,cir}=k
  // A low garden wall and a bright sconce make the landing readable
  // from the doorway in the cutaway as well as from the square.
  const {x,y,z,s,near:distance}=place(r,indoors)
  const perch=(t,still)=>{
   const near=still?0:distance()
   const beat=still?0:Math.sin(t*2.38+.21*n)
   const wing=still?.186:Math.sin(t*(5.121+.1*n))
   return [x+.263*s*beat+(indoors?.161:2.837)*near,y+.16*s*beat-(indoors?.395:1.362)*near,z+(indoors?.214:1.168)*near,-.426+.178*near,(indoors?.31:0)+beat*.124,-.114*beat,wing]
  }
  const draw=()=>{
   watchBody(k,n);watchEyes(k,true)
   wire(0,-.83,.762,0,-1.34,1.019,.059,'#884034')
   orb('#ffe989',0,-1.474,1.057,.682,.677,.623)
   orb('#fffde7',-.068,-1.411,1.299,.427,.418,.274)
   for(let i of [-1,1]){
    cir('#b55b3d',0,-1.484+.28*i,1.057,.496,.117,.485)
    orb(coat,.288*i,-1.478,1.133,.132,.348,.396)
   }
  }
  const animated=k.pivotAt&&S.detail&&!S.calm
  // Move the wings around a single pin, with the same root path in
  // both painters. No collision shape or new marker on the open floor.
  const parts=(a=0,b=0,c=0,body=draw,side=0)=>{
   const paint=()=>at(a,b,c,body)
   if(animated){
    k.pivotAt(x,y,z,paint,(g,t,quiet)=>{
     const [X,Y,Z,A,B,C,W]=perch(t,quiet)
     g.position.x=X;g.position.y=Y;g.position.z=Z
     g.rotation.x=A;g.rotation.y=B;g.rotation.z=C+side*(W*.278+.077)
     g.scale.setScalar(s)
    })
   }else at(x,y,z,paint,-.426,indoors?.31:0,side*.1,s)
  }
  parts()
  for(const side of [-1,1])parts(side*.824,.064,-.154,()=>watchWing(k,n,side),side)
 }
 return {valid,show,lead,link,invite,hall,tap}
})()
