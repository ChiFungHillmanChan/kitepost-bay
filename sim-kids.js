// The first source behind players: twelve local children. They speak only
// through the channel, so an online source can take their place later.
const simKids=(()=>{
 const roster=townRules.neighbours.map(k=>({...k,id:'sim-'+k.key}))
 let emit=null,serial=0,scene='',owner=null,clock=0,later=[],minds=new Map(),spots=[],swap=0,chatter=0
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 const event=(from,type,more={})=>emit?.({v:1,id:'sim'+(++serial),seq:serial,from,type,scene,...more})
 const wait=(s,fn)=>later.push({at:clock+s,fn,scene})
 const limit=()=>Math.min(players.capacity(),S.d===0?6:S.d<4?5:3)
 const idFor=key=>roster.find(k=>k.key===key)?.id
 const isBusy=p=>target?.o?.kid===p.id||!!p.ask||p.hold>performance.now()||minds.get(p.id)?.helping
 const resident=p=>minds.get(p.id)?.k.home===S.d
 const onStreet=()=>/^d\d+$/.test(scene)&&scene===players.sceneKey()
 function levelOf(k){
  const n=town.level(),raw=k.grown?Math.max(5,n+1+k.i%3):n+[-1,2,0,1,-2,3][k.i%6]
  return Math.max(1,Math.min(townRules.CAP,raw))
 }
 function card(k,duty=false){
  const level=Math.max(duty?townRules.FIRST:1,levelOf(k)),working=level>=townRules.FIRST
  return {person:k.key,name:[k.en,k.zh],code:k.code,face:k.face,level,job:working?k.job:-1,badge:working&&(duty||k.grown||level>7),bot:true}
 }
 // Resting places keep clear of doors, residents and finds, and must be
 // reachable from the middle of the scene.
 function survey(){
  spots=[]
  const keep=[...npcs.filter(n=>n.d===S.d),...finds.filter(f=>f.d===S.d),{x:20,z:29.2}]
  if(S.d===0)for(const [x,z] of Object.values(doors))keep.push({x,z:z+1.1})
  const signs=markers.map(m=>m.o).filter(o=>Number.isFinite(o.x)&&!String(o.id).startsWith('quest-'))
  // The camera looks down from the front. Whoever stands right behind a
  // house or a tree would vanish, so leave a deeper gap behind wide things.
  const hidden=(x,z)=>solids.some(([a,b,back])=>x>a-(b-a<1.4?1.5:.7)&&x<b+(b-a<1.4?1.5:.7)&&back-z>-.2&&back-z<(b-a>3.6?9.5:b-a>2.6?1.8:4.4))
  const landmarks=(questBook.spots[S.d]||[]).map(([x,z])=>({x,z}))
  keep.push(...landmarks)
  // Use a stable set of promenades and courtyards before filling in the
  // gaps. Small changes to a tree or a bench cannot trap a visitor.
  const planned=S.d===0?[
   // Stagger the two sides. Keep clear of the player, the lighthouse
   // keeper, the two delivery counters and the middle of the compass.
   [17.28,14.55],[22.72,14.65],[15.87,21.76],[23.92,21.86],
   [9.12,23.27],[30.98,23.22],[16.81,17.85],[23.68,17.63],
   [16.68,11.41],[22.58,12.9],[11.26,23.97],[30.8,15.06]
  ]:[[11,23.2],[29.5,21.6],[16,16.8],[24.5,15.4],[30.6,15],[9.6,16.2],[14.2,24.6],[26.5,24.5],[16,11.5],[24.1,10.2],[11.2,14.6],[28,12.5]]
  for(let i=0;i<440&&spots.length<34;i++){
   const [x,z]=planned[i]||[4+((i*103+S.d*23)%317)/10,6+((i*83+S.d*33)%197)/10]
   if(i<340&&(hidden(x,z)||S.d===0&&Math.abs(x-20)<2.65))continue
   if(i<340&&npcs.some(n=>n.d===S.d&&Math.hypot(n.x-x,(n.z-z)*.422)<2.13))continue
   if(!valid(x,z)||keep.some(o=>Math.hypot(o.x-x,o.z-z)<2.1)||signs.some(o=>Math.hypot(o.x-x,o.z-z)<1.75))continue
   if(![[.6,0],[-.6,0],[0,.6],[0,-.6]].every(([a,b])=>valid(x+a,z+b)))continue
   if(spots.some(([a,b])=>Math.hypot(a-x,b-z)<1.9))continue
   const end=path(x,z,S).at(-1)
   if(end&&Math.hypot(end[0]-x,end[1]-z)<.1)spots.push([x,z])
  }
 }
 // Check the whole pavement a passer-by has already chosen, including
 // bends. The slight depth compression keeps neighbouring faces visible
 // in the street camera even when the children are at different depths.
 function inLane(x,z,p,clearance=1.53){
  let a=p.x,b=p.z
  const q=clearance*clearance
  if((x-a)**2+((z-b)*.67)**2<q)return true
  if(!p.route?.length)return false
  for(const [u,v] of p.route){
   const dx=u-a,dz=(v-b)*.67,px=x-a,pz=(z-b)*.67
   const t=Math.max(0,Math.min(1,(dx*px+dz*pz)/(dx*dx+dz*dz||1)))
   if((px-t*dx)**2+(pz-t*dz)**2<q)return true
   a=u;b=v
  }
  return false
 }
 function roomToPass(p,route){
  const crowd=players.here().filter(v=>v.id!==p.id)
  crowd.push(S,...npcs.filter(n=>n.d===S.d))
  if(crew.on)crowd.push(crew)
  let x=p.x,z=p.z
  for(const [u,v] of route){
   const steps=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/.43))
   for(let n=1;n<=steps;n++){
    const a=x+(u-x)*n/steps,b=z+(v-z)*n/steps
    if(crowd.some(o=>inLane(a,b,o)))return false
   }
   x=u;z=v
  }
  return true
 }
 const busy=(x,z,id)=>Math.hypot(S.x-x,(S.z-z)*.43)<2.85||
  crew.on&&Math.hypot(crew.x-x,(crew.z-z)*.43)<2.5||players.here().some(p=>{
  if(p.id===id)return false
  const [u,v]=p.route.at(-1)||[p.x,p.z]
  return Math.hypot(u-x,(v-z)*.43)<2.68||Math.hypot(p.x-x,(p.z-z)*.43)<2.27||inLane(x,z,p)
 })
 const space=(id,first=false)=>{
  const free=spots.filter(([x,z])=>!busy(x,z,id))
  if(free.length)return first?free[0]:pick(free)
  // A small island can fill up. Take the roomiest place instead.
  const room=([x,z])=>Math.min(Math.hypot(S.x-x,S.z-z),...players.here().filter(p=>p.id!==id).map(p=>{const [u,v]=p.route.at(-1)||[p.x,p.z];return Math.hypot(u-x,v-z)}))
  return spots.map(p=>[room(p),p]).filter(v=>v[0]>1.2).sort((a,b)=>b[0]-a[0])[0]?.[1]||null
 }
 function arrive(k,at,duty=false){
  const place=at||space(k.id,true)
  if(!place||!event(k.id,'join',{card:card(k,duty),at:place}))return false
  minds.set(k.id,{k,next:clock+3+Math.random()*7,met:false})
  return true
 }
 function leave(id){
  minds.delete(id)
  event(id,'leave')
 }
 // Give priority to a child who is asking for help or waiting for a walk.
 function roomFor(except){
  if(minds.size<limit())return true
  const rank=p=>(resident(p)?0:100)+Math.hypot(p.x-S.x,p.z-S.z)
  const out=players.here().filter(p=>p.id!==except&&minds.has(p.id)&&!isBusy(p))
   .sort((a,b)=>rank(b)-rank(a))[0]
  if(!out)return false
  leave(out.id)
  return true
 }
 function bring(id){
  const k=roster.find(v=>v.id===id)
  if(!k||!onStreet())return false
  if(players.get(id))return true
  return roomFor(id)&&arrive(k,space(id)||beside(S,id))
 }
 function stock(){
  const local=roster.filter(k=>k.home===S.d)
  const extra=roster.filter(k=>k.home!==S.d).sort(()=>Math.random()-.5)
  for(const k of [...local,...extra]){
   if(minds.size>=limit())break
   if(!minds.has(k.id))arrive(k)
  }
 }
 function enter(next){
  for(const id of [...minds.keys()])leave(id)
  later=[];scene=next;owner=S;chatter=clock+5;swap=clock+55
  if(!onStreet())return
  survey();stock()
 }
 function stroll(id,to){
  const p=players.get(id)
  if(!p)return false
  // Friends on duty go straight to the caller. Ordinary walkers choose
  // another route if a path is occupied, or linger until the next stroll.
  const next=to?[to]:spots.filter(([x,z])=>Math.hypot(x-p.x,z-p.z)>2.3&&!busy(x,z,id))
  for(let n=0;n<8&&next.length;n++){
   const i=to?0:Math.floor(Math.random()*next.length),[x,z]=next.splice(i,1)[0]
   const route=path(x,z,p).slice(0,90),end=route.at(-1)
   if(!end||Math.hypot(end[0]-x,end[1]-z)>.15||!to&&!roomToPass(p,route))continue
   return event(id,'move',{at:[p.x,p.z],route})
  }
  return false
 }
 function beside(o,who){
  const free=(x,z)=>!players.here().some(p=>p.id!==who&&Math.hypot(p.x-x,p.z-z)<1.23)&&
   Math.hypot(S.x-x,S.z-z)>1.1&&(!crew.on||Math.hypot(crew.x-x,crew.z-z)>1)
  const side=chatSpots(o,players.get(who),3.24).find(([x,z])=>free(x,z))
  if(side)return side
  for(let r=1.95;r<3.14;r+=.38)for(const a of [1.56,-1.56,.94,-.94,2.2,-2.2,.3,-.3,2.9,-2.9]){
   const x=o.x+r*Math.sin(a),z=o.z+r*Math.cos(a)
   if(valid(x,z)&&free(x,z)&&clearStep(o.x,o.z,x,z))return [x,z]
  }
 }
 function say(id,line,delay=0){
  wait(delay,()=>{
   if(!players.get(id))return
   event(id,'say',{line})
   event(id,'emote',{tag:streetLines[line][3]})
  })
 }
 const near=r=>players.here().filter(p=>minds.has(p.id)).map(p=>[Math.hypot(p.x-S.x,p.z-S.z),p]).filter(a=>a[0]<r).sort((a,b)=>a[0]-b[0]).map(a=>a[1])
 function hear(e){
  if(e.type==='say'){
   const speaker=e.partner?crew:S
   const to=e.audience.map(players.get).filter(p=>p&&minds.has(p.id))
   to.forEach((p,i)=>{
    if(!p.route.length||e.to)p.theta=Math.atan2(speaker.x-p.x,speaker.z-p.z)
    say(p.id,pick(streetLines[e.line][4]),1+i*1.7)
   })
  }else if(e.type==='emote')near(6).slice(0,3).forEach((p,i)=>wait(.5+i*.35,()=>event(p.id,'emote',{tag:e.tag})))
  else if(e.type==='done'){
   for(const m of minds.values())if(m.helping===e.ask){m.helping=null;m.next=clock+8}
   say(e.to,24,.3)
  }
  else if(e.type==='gift')say(e.to,24,.4)
  else if(e.type==='bubbles')near(9).forEach((p,i)=>wait(.4+i*.3,()=>event(p.id,'emote',{tag:'cheer'})))
 }
 // Someone who does that job walks over. If nobody nearby does, a grown
 // neighbour with the right badge comes along the path.
 function call(job,o){
  if(!o.ask||!onStreet()||o.ask.trouble!==job)return null
  // Each profession has two possible helpers. If the usual one needs help
  // themselves, invite their own colleague in the correct uniform.
  const ready=players.here().find(p=>p.job===job&&p.badge&&!p.ask&&p.id!==o.id)
  const k=minds.get(ready?.id)?.k||roster.find(v=>v.job===job&&v.grown&&v.id!==o.id&&!players.get(v.id)?.ask)||
   roster.find(v=>v.job===job&&v.id!==o.id&&!players.get(v.id)?.ask)
  if(!k)return null
  const id=k.id,at=beside(o,id)
  if(!at||!players.get(id)&&!roomFor(o.id))return null
  const prior=players.get(id)
  if(!ready||S.calm){
   const start=S.calm?at:prior?[prior.x,prior.z]:space(id)||at
   if(!arrive(k,start,true))return null
  }
  const p=players.get(id)
  if(!p?.badge||p.job!==job)return null
  p.hold=0
  if(!S.calm&&!stroll(id,at)&&!arrive(k,at,true))return null
  const m=minds.get(id)
  m.helping=o.ask.id;m.met=true;m.next=clock+16
  return id
 }
 function ask(trouble,id){
  const options=players.here().filter(v=>minds.has(v.id)&&!isBusy(v))
  const p=id?players.get(id):pick(options.filter(v=>Math.hypot(v.x-S.x,v.z-S.z)<11))||pick(options)||players.here().find(v=>!v.ask)
  if(!onStreet()||!p||p.ask||!townRules.jobs[trouble]||town.calls()>=town.limit)return null
  event(p.id,'move',{at:[p.x,p.z],route:[]})
  if(!event(p.id,'ask',{ask:'ask'+(++serial)+'-'+Date.now().toString(36),trouble}))return null
  return p.id
 }
 function tick(dt){
  clock+=dt
  const key=players.sceneKey()
  if(key!==scene||owner!==S)enter(key)
  for(const job of later.filter(v=>v.at<=clock)){later.splice(later.indexOf(job),1);if(job.scene===scene)job.fn()}
  if(!onStreet())return
  while(minds.size>limit()&&roomFor()){}
  if(minds.size<limit()&&spots.length>=limit())stock()
  for(const [id,mind] of minds){
   const p=players.get(id)
   if(mind.helping&&!players.here().some(v=>v.ask?.id===mind.helping))mind.helping=null
   if(!p||isBusy(p)||p.route.length)continue
   const gap=Math.hypot(p.x-S.x,p.z-S.z)
   if(gap<3.6&&!mind.met){mind.met=true;p.theta=Math.atan2(S.x-p.x,S.z-p.z);say(id,pick([0,1,0]),.25);mind.next=clock+7}
   else if(clock>mind.next){
    mind.next=clock+7+Math.random()*12
    if(gap>2.5&&!S.calm)stroll(id)
   }
  }
  if(clock>chatter){
   chatter=clock+8+Math.random()*7
   const p=pick(players.here().filter(v=>!v.route.length&&!isBusy(v)&&!v.line))
   if(p)say(p.id,pick([31,8,11,33,28,36,5,1]))
  }
  if(clock>swap){
   swap=clock+45+Math.random()*30
   const out=players.here().find(p=>{const k=minds.get(p.id)?.k;return k&&k.home!==S.d&&!isBusy(p)&&Math.hypot(p.x-S.x,p.z-S.z)>7})
   const fresh=roster.filter(k=>k.home!==S.d&&!minds.has(k.id))
   if(out&&fresh.length&&S.d<4){leave(out.id);arrive(pick(fresh))}
  }
 }
 function describe(key){
  const k=roster.find(v=>v.key===key)
  return k?card(k):null
 }
 return {roster,idFor,describe,start:fn=>{emit=fn;scene='';minds.clear();later=[]},stop:()=>{emit=null;minds.clear();later=[]},
  tick,hear,say,call,bring,ask,stroll,beside,near,levelOf}
})()
