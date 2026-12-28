// The sole boundary for other street players. Membership, movement, appearance
// and speech have separate cursors. Reordered outfits must never eat a walk.
const players=(()=>{
 const people=townRules.neighbours
 const peers=new Map(),entered=new Map(),pending=new Map(),known=new Set(),resolved=new Set(),listeners=new Map()
 const computer=new WeakSet()
 // Last accepted state for the current visit. If a newer visit arrives
 // late, only updates stamped after that visit belong to the new model.
 const updates=new WeakMap()
 let source=null,serial=0,epoch=0,account=null
 const sceneKey=()=>patrol.active()?'patrol':S.pier?'pier':S.room?'room:'+S.room:'d'+S.d
 const list=scene=>Array.from(peers.values()).filter(p=>p.scene===scene)
 const here=()=>account===S?list(sceneKey()):[]
 const get=id=>account===S?peers.get(id):undefined
 const label=p=>computer.has(p)?t('Computer friend','電腦朋友'):t('Player','玩家')
 const between=(v,a,b)=>Number.isSafeInteger(v)&&v>=a&&v<=b
 const token=(v,n=64)=>typeof v==='string'&&v.length>0&&v.length<=n&&/^[a-zA-Z0-9_.:-]+$/.test(v)
 const spot=v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<80)
 const validPatch=v=>Array.isArray(v)&&v.length===64&&v.every(c=>typeof c==='string'&&/^#[a-f0-9]{6}$/i.test(c))
 const tags=new Set(['join','leave','move','look','say','emote','ask','done'])
 const contact=key=>{
  const ref=people.find(k=>k.key===key)
  if(!ref)return null
  const id=source?.idFor?.(key)||here().find(v=>v.person===key)?.id||key
  return {...ref,id:token(id)?id:key}
 }
 function on(type,fn){
  if(!listeners.has(type))listeners.set(type,new Set())
  const bucket=listeners.get(type)
  bucket.add(fn)
  return ()=>bucket.delete(fn)
 }
 function announce(type,e,p){for(const fn of listeners.get(type)||[])fn(e,p)}
 function outfit(value,legacy){
  const v=value||{kind:'wardrobe',code:legacy??basicClothes}
  if(v.patch!==undefined&&!validPatch(v.patch))return
  if(v.kind==='wardrobe'&&!validClothes(v.code)||v.kind==='job'&&!between(v.code,0,5)||
   v.kind==='animal'&&!between(v.code,0,hideaways.length-1)||v.kind==='island'&&!validAttire(v.code))return
  if(!['wardrobe','job','animal','island'].includes(v.kind))return
  return {kind:v.kind,code:v.code,patch:v.patch?.slice()}
 }
 function cleanCard(c,id){
  if(!c||!between(c.level,1,townRules.CAP)||!between(c.job,-1,5))return
  const key=people.find(k=>c.person===k.key||Array.isArray(c.name)&&k.en===c.name[0]&&k.zh===c.name[1])
  // Display only names from the prewritten bilingual set. An older provider
  // may omit the name key, in which case it gets a stable local nickname.
  if(!key&&(!Array.isArray(c.name)||c.name.length!==2||!c.name.every(s=>typeof s==='string'&&s.length&&s.length<=24)))return
  const alias=key||people[Array.from(id).reduce((n,ch)=>n+ch.charCodeAt(0),0)%people.length]
  const face={}
  for(const name of ['skin','hair','hairStyle','eyes','mouth','iris','paint','pin','rims','hat','hatStyle','shirt','pants']){
   const v=c.face?.[name]
   if(between(v,0,31))face[name]=v
  }
  face.glasses=c.face?.glasses===true
  if(face.iris>=irisPaints.length)delete face.iris
  if(face.paint>=facePaints.length)delete face.paint
  const badge=!!(c.badge===true&&c.job>=0&&c.level>=townRules.FIRST)
  const look=outfit(c.outfit||(badge?{kind:'job',code:c.job}:null),c.code)
  if(!look||look.kind==='job'&&(!badge||look.code!==c.job))return
  return {name:[alias.en,alias.zh],person:key?.key,level:c.level,job:c.job,badge,
   code:validClothes(c.code)?c.code:basicClothes,outfit:look,face:salon.validate(face)?face:{}}
 }
 // A directory lookup is read-only. Off-street previews use exactly the
 // same vetted card and label as arrivals, without creating a visitor.
 function profile(key){
  if(account!==S)return
  const address=contact(key)
  if(!address)return
  const guest=get(address.id)
  if(guest?.person===key&&guest.scene===sceneKey())return guest
  const raw=source?.describe?.(key)
  const record=cleanCard(raw,address.id)
  if(!record||record.person!==key)return
  record.id=address.id
  if(raw.bot===true)computer.add(record)
  return record
 }
 function parse(e){
  if(!e||e.v!==1||!token(e.id,96)||!token(e.from)||e.from==='me'||!token(e.scene,40)||!tags.has(e.type)||known.has(e.id))return
  const {v,id,from,type,scene}=e
  const seq=e.seq??0
  if(!between(seq,0,Number.MAX_SAFE_INTEGER)||!seq&&['join','leave','move','look'].includes(type))return
  const clean={v,id,from,type,scene,seq}
  if(type==='join'){
   const card=cleanCard(e.card,from)
   if(!card||!spot(e.at))return
   return {...clean,card,at:e.at.slice(),simulated:e.card.bot===true}
  }
  if(type==='move'){
   if(!Array.isArray(e.route)||e.route.length>90||!e.route.every(spot)||e.at!==undefined&&!spot(e.at))return
   return {...clean,route:e.route.map(a=>a.slice()),at:e.at?.slice()}
  }
  if(type==='look'){
   if(!e.outfit&&!validClothes(e.code))return
   const look=outfit(e.outfit,e.code)
   if(look)return {...clean,outfit:look,code:look.code}
   return
  }
  if(type==='say')return between(e.line,0,streetLines.length-1)?{...clean,line:e.line}:undefined
  if(type==='emote')return greetings.known(e.tag)?{...clean,tag:e.tag}:undefined
  if(type==='ask'||type==='done'){
   if(!token(e.ask,48)||type==='ask'&&!between(e.trouble,0,5))return
   return {...clean,ask:e.ask,trouble:e.trouble}
  }
  return clean
 }
 function queue(e,restore=false){
  const group=pending.get(e.from)||[]
  if(group.length>=64||!group.length&&pending.size>40||group.some(msg=>msg.e.id===e.id))return false
  group.push({e,restore});pending.set(e.from,group)
  return false
 }
 function apply(e,restore=false){
  const {id,from,scene,type,seq}=e
  if(!restore&&known.has(id))return false
  const since=entered.get(from)??-1
  let p=get(from)
  if(type==='join'||type==='leave'){
   if(seq<=since)return false
   // A goodbye for another street might have overtaken that street's
   // arrival. Keep it until the membership is known. Never evict a player
   // from the wrong street.
   if(type==='leave'&&p?.scene!==scene)return queue(e)
   for(const event of updates.get(p)?.values()||[])if(event.seq>seq)queue(event,true)
   entered.set(from,seq)
   if(type==='leave'){
    peers.delete(from)
    const later=pending.get(from)?.filter(v=>v.e.seq>seq)
    if(later?.length)pending.set(from,later)
    else pending.delete(from)
   }else{
    p={...e.card,id:from,scene,x:e.at[0],z:e.at[1],theta:0,route:[],last:{},
     m:{walk:0,stride:0,yaw:0,turn:0,drive:0},act:null,line:null,ask:null,look:null}
    if(e.simulated)computer.add(p)
    updates.set(p,new Map());peers.set(from,p)
   }
  }else{
   if(seq&&seq<=since)return false
   if(!p||p.scene!==scene){
    if(since>=0&&!seq)return false
    return queue(e,restore)
   }
   if(type==='done'){
    resolved.add(e.ask)
    if(p.ask?.id===e.ask)p.ask=null
   }else{
    if(seq&&seq<=(p.last[type]||0))return false
    if(type==='move'){
     if(e.at&&Math.hypot(e.at[0]-p.x,e.at[1]-p.z)>2){p.x=e.at[0];p.z=e.at[1]}
     p.route=e.route.slice()
    }else if(type==='look'){
     if(e.outfit.kind==='job'&&(!p.badge||p.job!==e.outfit.code))return false
     p.outfit=e.outfit;p.code=e.code;p.look=null
    }else if(type==='emote')p.act={tag:e.tag,now:performance.now()}
    else if(type==='say')p.line={line:e.line,now:performance.now()}
    else if(type==='ask'){
     if(resolved.has(e.ask)||town.seen('help:'+e.ask))return false
     p.ask={id:e.ask,trouble:e.trouble}
    }
    if(seq){
     p.last[type]=seq
     updates.get(p).set(type,e)
    }
   }
  }
  if(!restore){
   known.add(id)
   announce(type,e,get(from))
  }
  if(type==='join'&&pending.has(from)){
   const early=pending.get(from);pending.delete(from)
   for(const v of early.sort((a,b)=>a.e.seq-b.e.seq)){
    if(v.e.scene===scene||v.e.seq>seq)apply(v.e,v.restore)
   }
  }
  return true
 }
 function receive(message){
  if(account!==S)return false
  const e=parse(message)
  return e?apply(e):false
 }
 function send(input){
  if(!input||account!==S)return false
  const {type,to}=input,details={}
  if(to!==undefined){
   if(!token(to)||get(to)?.scene!==sceneKey())return false
   details.to=to
  }
  if(type==='say'&&between(input.line,0,streetLines.length-1)){
   details.line=input.line
   details.partner=input.partner===true&&crew.on
   // Take one snapshot before notifying either the quest or the provider.
   // A visitor outside this pair cannot accidentally accept a request.
   const speaker=details.partner?crew:S
   const ears=to?[to]:here().map(p=>[p.id,Math.hypot(p.x-speaker.x,p.z-speaker.z)])
    .filter(v=>v[1]<7).sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1)).slice(0,2).map(v=>v[0])
   details.audience=Object.freeze(ears)
  }
  else if(type==='emote'&&greetings.known(input.tag))details.tag=input.tag
  else if(type==='gift'&&to&&['card','tea'].includes(input.item)){
   details.item=input.item
   if(input.line!==undefined){
    if(input.item!=='card'||!heartLines.includes(input.line))return false
    details.line=input.line
   }
  }
  else if(type==='done'&&to&&token(input.ask,48))details.ask=input.ask
  else if(type!=='bubbles')return false
  const event=Object.freeze({v:1,id:'me-'+slot+'-'+Date.now().toString(36)+'-'+(++serial),seq:serial,from:'me',scene:sceneKey(),type,...details})
  announce('me:'+type,event)
  source?.hear?.(event)
  return event
 }
 function use(next){
  const id=++epoch
  source?.stop?.()
  peers.clear();entered.clear();pending.clear();resolved.clear();known.clear()
  source=next;account=S
  announce('reset')
  source?.start?.(event=>id===epoch&&account===S?receive(event):false)
 }
 function hold(id,ms=5000){
  const p=get(id)
  if(!p||p.scene!==sceneKey())return
  p.hold=performance.now()+ms;p.route=[]
  source?.hold?.(id,ms)
  return p
 }
 function solve(id,ask){
  const p=get(id)
  if(!p||p.ask?.id!==ask||p.scene!==sceneKey())return false
  resolved.add(ask);p.ask=null
  send({type:'done',ask,to:id})
  return true
 }
 function bring(id){return get(id)?.scene===sceneKey()||source?.bring?.(id)}
 const ask=(job,id)=>source?.ask?.(job,id)
 const call=(job,p)=>source?.call?.(job,p)
 const reply=(id,line,delay=.3)=>source?.say?.(id,line,delay)
 const capacity=()=>innerWidth<680||innerHeight<=520?4:6

 // Walk each visitor along the route it sent. The same gait numbers drive the
 // 3D toys and the pixel sprites.
 function step(p,dt){
  const x=p.x,z=p.z,m=p.m,speed=S.room?3.6:4.1
  let left=speed*dt
  while(p.route.length&&left>0&&!(p.hold>performance.now())){
   const [u,v]=p.route[0],gap=Math.hypot(u-p.x,v-p.z)
   if(gap>.001)p.theta=Math.atan2(u-p.x,v-p.z)
   if(gap<=left){p.x=u;p.z=v;left-=gap;p.route.shift()}
   else{p.x+=(u-p.x)*left/gap;p.z+=(v-p.z)*left/gap;left=0}
   // Turn back towards the street after a walk.
   if(!p.route.length)p.theta=(p.id.charCodeAt(p.id.length-1)%5-2)*.21
  }
  if(p.hold&&p.hold>performance.now())p.theta=Math.atan2(S.x-p.x,S.z-p.z)
  const dist=Math.hypot(p.x-x,p.z-z),moving=!S.calm&&dist>.0005
  m.pace=S.room?2.05:2.16;m.unit=S.room?.88:.663
  const arc=Math.atan2(Math.sin(p.theta-m.yaw),Math.cos(p.theta-m.yaw))
  m.yaw+=arc*(S.calm?1:1-Math.exp(-dt*11))
  m.turn+=((S.calm?0:Math.max(-1,Math.min(1,arc)))-m.turn)*(1-Math.exp(-dt*14))
  m.walk=S.calm?0:m.walk+(+moving-m.walk)*(1-Math.exp(-dt*18))
  m.drive=S.calm?0:m.drive+(+moving-m.drive)*(1-Math.exp(-dt*10))
  if(!moving&&m.walk<.001)m.walk=m.stride=0
  if(moving)m.stride=(m.stride+dist*Math.PI/m.pace)%(2*Math.PI)
  const age=p.act?(performance.now()-p.act.now)*.001:9
  if(age>2.72)p.act=null
  const tag=!S.calm&&!moving&&p.act?.tag
  Object.assign(m,handGesture(tag==='wave'?age:-1,tag==='cheer'?age:-1))
  m.feel=tag&&tag!=='wave'&&tag!=='cheer'?feeling(tag,age):null
  if(p.line&&performance.now()-p.line.now>4200)p.line=null
 }
 function tick(dt){
  if(account!==S)use(source)
  source?.tick?.(dt)
  for(const p of here())step(p,dt)
 }
 // The 3D model, pixel sprite and friendship card share the same description.
 function style(p){
  if(p.look)return p.look
  const face=guestAvatar({hatStyle:2,...p.face}),o=p.outfit
  if(p.level<townRules.FIRST)face.pacifier=true
  const base={avatar:face,jacket:face.shirt}
  const look=o.kind==='job'?workWear.dress(base,o.code):
   o.kind==='animal'?{...base,little:o.code,courier:true}:
   o.kind==='island'?roleStyle(base,o.code):dressed(base,o.code)
  if(o.patch){
   if(look.items)look.items[1]=null
   look.wearPatch=o.patch;look.jacket=o.patch[0]
   look.wear={f:0,deco:-1,color:look.jacket,patch:o.patch}
  }
  return p.look=look
 }
 return {use,on,profile,style,here,list,get,receive,send,tick,sceneKey,all:()=>Array.from(peers.values()),label,contact,capacity,hold,bring,call,reply,ask,solve}
})()
