// Two local journeys, each with a west supply room, a central nest and
// an east take-off room. A flight is a record of the child's four turns.
// It never changes the puzzle wins, receipts, garden or club pet.
const flightSchool=(()=>{
 const buildings=[
  [
   {id:'petalNest',en:'Tree nursery',zh:'花樹育幼室'},
   {id:'dewCafe',en:'Nectar kitchen',zh:'花蜜茶房'},
   {id:'beeLanding',en:'Honey runway',zh:'蜂巢起飛坪'}
  ],
  [
   {id:'novaNest',en:'Comet dome',zh:'彗星育幼室'},
   {id:'moonCamp',en:'Mirror camp',zh:'月光營帳'},
   {id:'tailLaunch',en:'Launch tower',zh:'流星發射塔'}
  ]
 ].map((row,g)=>row.map((r,i)=>({...r,flight:true,d:4+g,i,x:[20,7,33][i],z:i?13:11})))
 const pages=buildings.flat()
 const shifts=[2.41,2.123,-2.123]
 const room=id=>pages.find(a=>a.id===id)
 const now=()=>room(S.room)
 const wing=(i,d=S.d)=>buildings[d-4]?.[i]
 const fresh=()=>({a:0,b:0,color:0,shape:0,ready:false,trail:'',mask:0,last:0})
 const get=(d=S.d)=>S.fledglings?.[d-4]||fresh()
 const aims=d=>d===4?[2,3]:[1,2]
 const lit=(v,d=S.d)=>v.a===aims(d)[0]&&v.b===aims(d)[1]
 const loops=['LLRR','LRLR','LRRL','RLLR','RLRL','RRLL']
 const count=v=>loops.reduce((n,key,i)=>n+((v.mask>>i)&1),0)
 const uses=(v,c)=>Array.from(v.trail).filter(k=>c===k).length
 const defaults=fresh()
 function valid(a,int){
  if(a===undefined)return true
  return Array.isArray(a)&&a.length===2&&Array.from(a).every((v,j)=>
   !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>Object.hasOwn(defaults,k))&&
   int(v.a,3)&&int(v.b,3)&&int(v.color,3)&&int(v.shape,2)&&typeof v.ready==='boolean'&&
   typeof v.trail==='string'&&/^[LR]{0,3}$/.test(v.trail)&&uses(v,'L')<=2&&uses(v,'R')<=2&&
   int(v.mask,63)&&int(v.last,5)&&(v.mask?!!(v.mask&(1<<v.last)):v.last===0)&&
   (!v.ready||lit(v,4+j))&&(v.ready||!v.trail&&!v.mask))
 }
 const next=(v=get())=>!lit(v)?1:!v.ready?0:2
 const pet=(d=S.d)=>d===4?t('Pollen','花粉仔'):t('Comet','星豆')
 const name=()=>t('First flight','第一次飛行')
 const tones=[['#ffc22e','#f97586','#79dabe','#9670f5'],['#78d5ff','#f7c348','#d981fd','#75eecc']]
 const loopName=j=>t(['Valley','Ripple','Tulip','Bell','Skips','Peak'],['山谷','水波','鬱金香','風鈴','跳石','山峰'])[j]
 const paintName=i=>t(S.d===4?['Honey','Peach','Mint','Lilac']:['Ice','Sun','Orchid','Aurora'],S.d===4?['蜂蜜','蜜桃','薄荷','丁香']:['冰藍','陽光','蘭花','極光'])[i]
 const shapeName=i=>t(S.d===4?['Flower','Leaf','Bow']:['Moon','Star','Planet'],S.d===4?['小花','葉子','蝴蝶結']:['月亮','星星','行星'])[i]
 const heading=i=>t(['Up','Right','Down','Left'],['向上','向右','向下','向左'])[i]
 const score=v=>!lit(v)?t('Meet ','認識')+pet():!v.ready?t('Dress up','裝扮'):t('Flights','飛行圖')+' '+count(v)+'/6'
 function counter(j,v){
  const id=now().i
  if(id===1){
   const [a,b]=aims(S.d),value=j?v.b:v.a
   const label=S.d===4?j?t('Nectar','花蜜'):t('Dew','露水'):j?t('Moon','月鏡'):t('Sun','日鏡')
   return label+' '+(S.d===4?value+'/'+(j?b:a):heading(value))+((j?b:a)===value?' ✓':'')
  }
  if(!id)return j?shapeName(v.shape):paintName(v.color)
  return (j?t('Right','右'):t('Left','左'))+' '+uses(v,j?'R':'L')+'/2'
 }
 const centred=(v,i)=>i===1?(lit(v)?t('Awake!','醒來了！'):t('Wake up','喚醒')):!i?
  (v.ready?t('Try flying','去試飛'):t('Fit wings','準備起飛')):count(v)===6?t('All six!','六款齊了！'):t('Routes','航線')+' '+count(v)+'/6'
 function pins(add,i){
  if(S.club?.lens)return
  const r=wing(i),label=who(r)
  // The game plaque stands to the side of the door. A straight walk into
  // the doorway takes the couriers inside without interrupting a board.
  add({id:r.id,x:r.x,z:r.z,front:[r.x,r.z+1.1],flight:true},
   '<span><svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="#ffd463" stroke="#4b3347" stroke-width="2" stroke-linejoin="round"><path d="M8 2H21V22H8"/><path d="M2 12H16L11 7M16 12L11 17" fill="none" stroke-linecap="round"/></svg></span><em>'+label+'</em>',
   t('Enter ','進入')+label,'door flightDoor',.289,()=>enterRoom(r.id))
 }
 function props(r){
  const keys=['flightL','chick','flightR','archW','archE']
  return shoreRooms.layout.map(([x,z,w,d,a,b,h],j)=>({kind:keys[j],x,z,w,d,front:[a,b],high:[4.621,5.263,4.621,3.798,3.798][j],flight:true}))
 }
 function floor(x,z){
  const r=now(),u=Math.abs(x-20),w=Math.abs(z-17.361)
  const square=r.i===2||r.d===4&&r.i===1
  const side=r.i===2?4.11:r.d===4&&r.i===1?3.693:4.096
  const deep=square?2.363:2.84
  const h=square?Math.max(u/side,w/deep):Math.hypot(u/side,w/deep)
  const rug=1-gestureEase(h,.849,1.039)
  const step=gestureEase(z,21.262,21.605)*(1-gestureEase(u,1.436,1.731))
  return .054+.077*rug+.088*step
 }
 const tool=o=>o.flight&&(o.kind==='flightL'||o.kind==='flightR')
 const side=(i,j)=>i?i===j?null:0:j
 function stops(r){
  const v=get(),j=r.i
  const gate=m=>{
   const other=side(j,m)
   return other==null?[t('Puzzle','謎題'),()=>islandGame(j)]:
    [(m===1?'← ':'')+who(wing(other))+(m===2?' →':''),()=>pass(other)]
  }
  return {
   flightL:[counter(0,v),()=>use(0)],flightR:[counter(1,v),()=>use(1)],
   chick:[pet()+' · '+centred(v,j),()=>desk(j)],archW:gate(1),archE:gate(2)
  }
 }
 function pass(i){
  const r=now(),to=wing(i)
  if(!r||!to||r===to||protectedSlot||travelTimer)return
  const left=r.i===1||r.i===0&&i===2
  stop()
  Object.assign(S,{room:to.id,x:left?15.482:24.518,z:19.31,theta:left?1.571:-1.571})
  if(save()){closePanel();toast(who(to)+' · '+objective())}
 }
 function road(i){
  const here=now()
  if(!here){walkTo(wing(i).id);return}
  if(i===here.i)return walkTo('chick')
  const goWest=here.i===2||!here.i&&i===1
  if(here.i&&i){
   // The middle aisle is visible on the way to the opposite wing.
   const kind=goWest?'archW':'archE'
   closePanel()
   const m=markers.find(m=>m.o.kind===kind)
   if(!m)return
   walk(m.o,()=>{
    pass(0)
    if(now()===wing(0))walkTo(kind)
   })
  }else walkTo(goWest?'archW':'archE')
 }
 let impulse=null
 function commit(v,key,fx,flown=false){
  if(protectedSlot||!now()||travelTimer)return false
  const all=(S.fledglings||[fresh(),fresh()]).slice()
  all[S.d-4]=v
  if(!valid(all,(v,n)=>Number.isInteger(v)&&v>=0&&v<=n))return false
  // Only the fourth valid turn completes a course. Re-selecting a
  // saved route from the desk launches the preview without a payout.
  if(flown){
   if(!town.round(town.ticket('pilot:'+S.d+':'+v.last),fx,()=>{S.fledglings=all}))return false
  }else{
   S.fledglings=all
   if(!save())return false
  }
  impulse={owner:S,slot,room:S.room,t:performance.now()*.001,key}
  refresh()
  if(fx)sfx('got');else sfx(S.d===4?'block':'clink',key==='l'?1:2)
  return true
 }
 function pulse(t,calm){
  if(!impulse||calm||S!==impulse.owner||slot!==impulse.slot||S.room!==impulse.room)return null
  const u=t-impulse.t
  return u>=0&&u<1?{u,key:impulse.key}:null
 }
 function objective(v=get()){
  const i=next(v)
  if(i===1)return S.d===4?t('Two drops of dew and three of nectar.','兩滴露水，三滴花蜜。'):t('Sun mirror points right. Moon mirror points down.','日鏡向右，月鏡向下。')
  if(!i)return t('Choose a colour and a charm. Visit the nest.','挑選顏色和飾物，再去小窩。')
  if(v.trail)return t('Two left and two right. You have ','兩次左、兩次右。你已經選了 ')+arrows(v.trail)
  if(v.mask===63)return t('Choose a route for the island.','選一條島上的飛行路線。')
  return t('Fly left twice and right twice in any order.','飛兩次左、兩次右，次序由你決定。')
 }
 const arrows=s=>Array.from(s).map(k=>k==='L'?'←':'→').join(' ')
 function use(j){
  const r=now()
  if(!r||modal.open||protectedSlot||travelTimer)return
  const v={...get()}
  let key=j?'r':'l',won=false,say=''
  if(r.i===1){
   if(lit(v))return desk(1)
   const k=j?'b':'a'
   v[k]=(v[k]+1)%4
   won=lit(v)
   say=won?pet()+t(' woke up! Follow the door on the right.','醒來了！跟着右邊的門走。'):counter(j,v)+' · '+objective(v)
  }else if(r.i===0){
   if(j)v.shape=(v.shape+1)%3
   else v.color=(v.color+1)%4
   say=paintName(v.color)+' · '+shapeName(v.shape)
   if(!lit(v))say+=' · '+t('Wake up at ','先去')+who(wing(1))
  }else{
   if(!v.ready)return desk(2)
   const turn=j?'R':'L'
   if(uses(v,turn)>=2)return toast(t('That side is full. Try the other side.','這邊已經有兩次了，試試另一邊。'))
   v.trail+=turn
   if(v.trail.length===4){
    const loop=loops.indexOf(v.trail)
    if(loop<0)return
    won=!(v.mask&(1<<loop))
    say=(won?t('New route! ','新航線！'):t('Back in the sky! ','再次升空！'))+loopName(loop)+' '+arrows(v.trail)
    v.mask|=1<<loop;v.last=loop;v.trail=''
    key='launch'
   }else say=objective(v)
  }
  const flown=r.i===2&&key==='launch'
  if(commit(v,key,won,flown))toast(say+(flown?' · '+(won?'+10':'+3')+' XP':''))
 }

 function desk(i){
  const r=now(),owner=S,whoPlayed=slot
  if(!r||r.i!==i)return
  const v=get(),tea=S.d===4,up=lit(v),go=next(v),left=counter(0,v),right=counter(1,v)
  const can=f=>()=>{if(r===now()&&owner===S&&whoPlayed===slot&&getState()&&!preferences.open)f()}
  function getState(){return modal.open&&$('flightDesk')?.dataset.page===r.id}
  const intro=i===1?
   (up?t('Good morning! Let’s visit the nest.','早安！我們去育幼室吧。'):
    tea?t('Add dew on the left and nectar on the right. One drop per tap. The fourth tap empties that jar.','左邊加露水，右邊加花蜜。每按一次加一滴。按第四次，瓶子就會清空。'):
     t('Turn both mirrors to guide light into the cradle. Each tap is a quarter turn.','轉動兩面鏡子，把光引到搖籃。每按一次，鏡子會轉四分之一圈。')):
   !i?t('Pick a colour on the left and a charm on the right. Come back here to try them on.','左邊選顏色，右邊選飾物，再回來這裏試穿。'):
    t('Ring the two bells to steer. You can take one bell each. A flight always comes back to the middle.','敲兩邊的小鈴控制方向。兩人可以各管一邊。飛完就會回到中間。')
  const step=(j,title,ok)=>'<button type="button" data-flight-wing="'+j+'" aria-pressed="'+(j===i)+'">'+(ok?'✓ ':j===1?'1. ':j===0?'2. ':'3. ')+title+'</button>'
  const actions=[]
  let hint=objective(v)
  if(!i&&up&&!v.ready){
   const start=()=>{
    if(commit({...get(),ready:true},'launch',true)){
     closePanel()
     toast(pet()+t(' is ready. Go to the door on the right.','準備好了，走去右邊的門吧。'))
    }
   }
   actions.push([t('Ready to fly','準備好了'),can(start),'primary'])
  }else if(i!==go){
   hint=t('Next door','下一站')+' · '+who(wing(go))+' · '+hint
   actions.push([t('Go to ','前往')+who(wing(go)),can(()=>road(go)),'primary'])
  }else if(!protectedSlot){
   const side=i===1?(v.a===aims(S.d)[0]?'R':'L'):uses(v,'L')<2?'L':'R'
   actions.push([side==='L'?t('Walk to the left','走到左邊'):t('Walk to the right','走到右邊'),can(()=>walkTo('flight'+side)),'primary'])
  }
  if(i===2&&v.trail)actions.push([t('Undo last turn','收回上一步'),can(()=>{
   if(commit({...v,trail:v.trail.slice(0,-1)},'undo'))desk(2)
  })])
  if(v.mask)actions.push(photoButton(can))
  actions.push([t('Back to room','回到房間'),closePanel])
  const strip=(label,hit)=>'<span class="'+(hit?'hit':'')+'">'+label+'</span>'
  const marks=i===2?'<div class="pilotRoutes">'+loops.map((code,j)=>{
   const earned=!!(v.mask&(1<<j))
   return '<button data-loop="'+j+'" '+(!earned?'disabled':'')+' aria-pressed="'+!!(earned&&v.last===j)+'"><b>'+(earned?'✓ ':'')+loopName(j)+'</b><small>'+arrows(code)+'</small></button>'
  }).join('')+'</div>':''
  const title=name()+' · '+pet(),steps='<div class="pilotSteps">'+step(1,tea?t('Nectar','花蜜'):t('Light','星光'),up)+step(0,t('Nest','小窩'),v.ready)+step(2,t('Fly','試飛'),v.mask)+'</div>'
  const face=pet()+' · '+paintName(v.color)+' · '+shapeName(v.shape)
  panel(title,'<div id="flightDesk" data-page="'+r.id+'">'+steps+'<div class="pilotNotes"><canvas width="144" height="144" aria-label="'+face+'" role="img"></canvas><div><b>'+face+'</b><p>'+intro+'</p></div></div>'+
   '<div class="pilotMeters">'+strip(left,left.includes('✓'))+strip(right,right.includes('✓'))+'</div>'+
   '<p class="pilotGoal">'+hint+'</p>'+marks+
   (i===2&&v.mask?'<p>'+t('Tap a route with a tick to fly it outdoors.','按有剔號的路線，就可以在島上看到這條航線。')+'</p>':'')+
   '<button class="pilotBoard" type="button">'+t('Play the puzzle','玩謎題')+' · '+islandStops(S.d)[i][3]+'</button></div>',actions,()=>desk(i))
  const el=$('flightDesk')
  const bind=(b,f)=>{b.onclick=()=>{if(el.isConnected&&!b.disabled)can(f)()}}
  for(const b of el.querySelectorAll('[data-flight-wing]')){
   if(+b.dataset.flightWing===i)b.disabled=true
   else bind(b,()=>road(+b.dataset.flightWing))
  }
  bind(el.querySelector('.pilotBoard'),()=>islandGame(i))
  for(const b of el.querySelectorAll('[data-loop]')){
   const j=+b.dataset.loop
   bind(b,()=>{
    if(v.mask&(1<<j)&&commit({...v,last:j},'launch')){
     closePanel();toast(pet()+' · '+loopName(j)+' '+arrows(loops[j]))
    }
   })
  }
  const p=el.querySelector('canvas').getContext('2d')
  portPixels(p,null,null,72,123,{hatch:true,d:S.d,v})
 }
 function photoButton(guard=cb=>cb){
  const d=S.d
  return [t('Photo with ','和')+pet()+t('','合照'),guard(()=>postcardBooth({friend:130+d,pose:S.calm?'still':'wave',angle:0,ink:d===4?1:2})),'pilotPhoto']
 }
 function guideButton(){
  const v=get(),i=next(v)
  return [name()+' · '+score(v),()=>road(i)]
 }
 return {buildings,shifts,room,now,wing,valid,get,lit,aims,loops,tones,count,pins,tool,floor,props,stops,next,desk,road,name,pet,guideButton,photoButton,objective,pulse}
})()

