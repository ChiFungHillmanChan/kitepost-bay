// Both people walk to the platform. Either person can leave the line.
// Only the host's normal deck position and the one challenge record persist.
const pairBoarding=(()=>{
 function approach(trip,x,z){
  const id=trip.o.id
  const side=id==='coaster'||id==='lantern'?-1:1
  for(const [a,b] of [[1.72,0],[1.57,.58],[1.61,-.42],[-1.57,.33],[.89,1.37],[0,1.61],[-1.2,1.08]]){
   const u=x+a*side,v=z+b
   if(!valid(u,v))continue
   const last=path(u,v,crew).at(-1)
   if(!last||Math.hypot(u-last[0],v-last[1])>.051)continue
   trip.pair=[u,v]
   crew.routeTo(u,v,()=>{crew.theta=Math.atan2(trip.o.x-crew.x,trip.o.z-crew.z)},trip)
   return
  }
  // A failed route must never board somebody from the opposite shore.
  target=null;route=[]
  toast(t('Meet beside the platform and try again.','在月台旁集合，再試一次。'))
 }
 function ready(trip){
  if(crew.on&&Math.hypot(crew.x-trip.pair[0],crew.z-trip.pair[1])<.0001)return true
  if(!crew.on||!crew.follows(trip)){target=null;route=[]}
  return false
 }
 function start(r){
  if(!crew.on)return
  r.pair={x:crew.x,z:crew.z,yaw:crew.motion.yaw??crew.theta,wave:0}
  r.guest=null
 }
 function tick(r,dt){
  const q=r.pair
  if(!q)return
  if(r.still){q.waveClock=null;q.wave=0;return}
  if(r.leaving){q.wave*=Math.max(0,1-dt*11);q.waveClock=null;return}
  if(q.waveClock!=null&&!r.paused){
   q.waveClock+=dt
   q.wave=handGesture(q.waveClock).wave
   if(q.waveClock>1.65){q.waveClock=null;q.wave=0}
  }
 }
 function which(px,py){
  const r=activeRide
  if(!r?.pair||!r.guest||!r.rider)return 0
  const d=p=>{
   const [x,y]=world.is3d?world.project(p.x,p.y,p.z):[p.x,p.y]
   return Math.hypot(px-x,py-y)
  }
  return d(r.guest)<d(r.rider)?1:0
 }
 // Guest cursor for the game only. It never takes over the first controller's
 // keyboard focus or activates settings, restart, leave, or a purchase.
 function options(){
  return Array.from($('rideHud').querySelectorAll('.rideQuiz button:enabled')).filter(el=>/^(seat|spot|lamp|again|dir|answer)/.test(el.dataset.ac))
 }
 function mark(r,delta=0,enter=false){
  const q=r.pair
  if(!q||r.done||r.folded||r.leaving||modal.open||preferences.open)return
  const list=options()
  if(!list.length)return
  const old=list.findIndex(b=>b.dataset.ac===q.point)
  const index=old<0?delta<0?list.length-1:0:(old+delta+list.length)%list.length
  const el=list[index]
  q.point=el.dataset.ac
  for(const b of list)b.classList.toggle('visitorPick',b===el)
  if(enter){
   q.owner=list.includes(document.activeElement)?document.activeElement.dataset.ac:''
   try{el.click()}finally{q.owner=''}
  }
 }
 function move(r,dir,go){
  if(!r.pair||r.done||r.folded||r.leaving||preferences.open||modal.open)return false
  if(r.id==='boat'&&!go&&dir>=0){
   const k=[1,3,2,0][dir]
   r.pair.point='dir'+k
   mark(r,0,true)
  }else mark(r,go?0:dir===1||dir===3?1:-1,go)
  return true
 }
 function keys(r,key,repeat){
  if(!r?.pair||r.leaving)return false
  const d=['arrowup','arrowdown','arrowleft','arrowright'].indexOf(key)
  if(key==='0'){if(!repeat)midwayPlay.wave(1);return true}
  if(key==='/'||d>=0)return repeat||move(r,d,key==='/')
  if(r.done||r.folded||preferences.open||modal.open)return false
  const side=['w','s','a','d'].indexOf(key)
  if(side<0&&key!=='e')return false
  if(repeat)return true
  const list=options()
  if(!list.length)return false
  if(side>=0&&r.id==='boat'){
   list.find(el=>el.dataset.ac==='dir'+[1,3,2,0][side])?.click()
   return true
  }
  const current=list.indexOf(document.activeElement)
  if(key==='e'){(list[current]||list[0]).click();return true}
  const by=side===1||side===3?1:-1
  list[(current<0?0:(current+by+list.length)%list.length)].focus()
  return true
 }
 function pad(r,press){
  if(!r?.pair||r.leaving)return
  if(press(6))midwayPlay.wave(1)
  else if(press(0))move(r,-1,true)
  else{
   const k=[12,13,14,15,16,17,18,19].find(press)
   if(k!=null)move(r,k%4,false)
  }
 }
 return {approach,ready,start,tick,which,keys,pad,mark}
})()

