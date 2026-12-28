// Two people share one screen and the host's story. No second save is opened.
// Guest movement has its own keys, animation phase and pointer capture.
const crew=(()=>{
 let scene='',held=new Set(),waveAt=-1000,tucked=-1000
 const a={on:false,code:'k',x:0,z:0,theta:0,motion:{walk:0,stride:0}}
 const stick=new Set()
 let trail=[],latched=false,face=null
 const reset=()=>{held.clear();stick.clear();trail=[];for(const b of document.querySelectorAll('#duoTouch .down'))b.classList.remove('down')}
 window.addEventListener('blur',reset)
 function arrive(){
  if(!a.on)return
  const key=[slot,S.d,S.room,S.pier].join(':')
  if(scene===key&&valid(a.x,a.z))return
  scene=key
  // terrain() may still be on the previous scene. place() runs after it.
  a.wait=true
 }
 function place(){
  if(!a.on||!a.wait&&valid(a.x,a.z))return
  a.wait=false;reset();a.lastPortal='';latched=false;waveAt=tucked=-1000
  a.x=S.x;a.z=S.z;a.theta=0
  Object.assign(a.motion,{yaw:0,walk:0,stride:0,turn:0,drive:0})
  for(let r of [2.4,1.85,1.2,.65])for(const [u,v] of [[1,0],[-1,0],[0,-1],[0,1],[-1,-1],[1,-1]]){
   if(clearStep(S.x,S.z,S.x+u*r,S.z+v*r)){a.x+=u*r;a.z+=v*r;return}
  }
 }
 function companion(code){
  return hideaways.find(v=>'@'+v.id===code&&friendship(v))
 }
 function look(code=a.code,custom=face){
  const v=companion(code)
  return v?{little:v.index}:guestStyle(roleGuest(code)||lookSets.some(set=>set.id===code)?code:'k',custom&&guestAvatar(custom))
 }
 function join(code){
  if(code&&(roleGuest(code)||companion(code)||lookSets.some(set=>set.id===code)))a.code=code
  if(!a.on){a.on=true;scene=''}
  arrive();place();closePanel()
 }
 function leave(){greetings.dismiss(1);a.motion.feel=null;a.on=false;scene='';reset();a.code='k';face=null}
 function move(dt){
  const dir=k=>Number(held.has(k)||stick.has(k)||keys.has('arrow'+k))
  let dx=dir('right')-dir('left'),dz=dir('down')-dir('up')
  const m=a.motion,x=a.x,z=a.z,l=Math.hypot(dx,dz)
  if(trail.pair&&trail.pair!==target)trail=[]
  if(l){
   if(target?.pair){target=null;route=[]}
   trail=[]
   const gain=dt*(S.room?6.7:8.6)/l
   a.theta=Math.atan2(dx,dz)
   if(clearStep(x,z,x+gain*dx,z))a.x+=gain*dx
   if(clearStep(a.x,z,a.x,z+gain*dz))a.z+=gain*dz
   if(crossThreshold(x,z,dx*gain,dz*gain,a))return
  }else if(trail.length){
   const [u,v]=trail[0],len=Math.hypot(u-x,v-z),step=dt*(S.room?6.7:8.6)
   if(len>.001)a.theta=Math.atan2(u-x,v-z)
   if(len<=step){
    a.x=u;a.z=v;trail.shift()
    if(!trail.length&&trail.goal){const fn=trail.goal;trail=[];fn()}
   }
   else{a.x+=(u-x)*step/len;a.z+=(v-z)*step/len}
  }
  if(patrol.active())patrol.restrict(a,x,z)
  const dist=Math.hypot(a.x-x,a.z-z)
  const moving=!S.calm&&dist>.001
  m.pace=S.room?2.05:2.16
  m.unit=S.room?.88:.663
  const arc=Math.atan2(Math.sin(a.theta-m.yaw),Math.cos(a.theta-m.yaw))
  m.yaw+=arc*(S.calm?1:1-Math.exp(-dt*16))
  m.turn+=((S.calm?0:Math.min(1,Math.max(-1,arc)))-m.turn)*(1-Math.exp(-dt*17))
  m.walk=S.calm?0:m.walk+(+moving-m.walk)*(1-Math.exp(-dt*(moving?24:19)))
  m.drive=S.calm?0:m.drive+(+moving-m.drive)*(1-Math.exp(-dt*10))
  if(!moving&&m.walk<.001)m.walk=m.stride=0
  if(!moving&&m.drive<.001)m.drive=0
  if(moving)m.stride=(m.stride+dist*Math.PI/m.pace)%(2*Math.PI)
  const now=performance.now(),age=S.calm?2:(now-tucked)/1000
  Object.assign(m,handGesture(S.calm?5:(now-waveAt)/1000))
  m.reach=gestureEase(age,0,.18)-gestureEase(age,.35,.71)
  m.fold=gestureEase(age,.25,.5)-gestureEase(age,.52,.88)
  greetings.sample(1,now,m,dist>.001)
 }
 function pose(){reset();waveAt=tucked=-10000;a.theta=0}
 function tuck(){greetings.dismiss(1);waveAt=-1000;tucked=performance.now()}
 function wave(){if(patrol.active())return patrol.fire(1);if(a.on){greetings.dismiss(1);a.theta=0;waveAt=performance.now();toast(t('P2 waves!','玩家二揮手了！'))}}
 function interact(){
  if(patrol.active())return patrol.fire(1)
  if(!a.on)return
  const gap=m=>distance(m.o,a)
  const first=markers.filter(m=>!m.o.wall&&gap(m)<(m.o.act?2.85:m.o.kind?3.8:3.05)).sort((u,v)=>aimDistance(u.o,a)-aimDistance(v.o,a))[0]
  const child=streetBar.beside(a,first?.o)
  if(child){
   const p=players.get(child);reset();a.theta=Math.atan2(p.x-a.x,p.z-a.z)
   return streetBar.open(child,1)
  }
  if(!first)return toast(t('P2 · Walk closer to a door or a friend.','玩家二 · 走近門口或朋友。'))
  if(first.o.fair){
   reset();a.theta=Math.atan2(first.o.x-a.x,first.o.z-a.z)
   return first.fn(1)
  }
  if(first.o.kind==='ride')return walkTo(first.o.id)
  // Operating one bell must not cancel a walk to the other bell.
  if(flightSchool.tool(first.o))reset();else stop()
  a.theta=Math.atan2(first.o.x-a.x,first.o.z-a.z)
  if(first.o.act&&!first.b.classList.contains('wordPin'))return inspect(first.o,a)
  first.fn()
 }
 // The two stepping stones face different landmarks on each island.
 function twins(w){
  const pads=[
   [[10.62,18.42],[29.48,18.49]],[[11.31,21.12],[28.95,18.56]],
   [[11.29,18.04],[27.21,21.08]],[[12.15,20.96],[30.42,19.32]],
   [[11.21,18.23],[29,18.27]],[[13.11,20.81],[28.61,18.95]],
   [[10.94,18.59],[29.14,18.73]],[[12.85,20.33],[30.65,18.86]],
   [[10.12,18.6],[28.93,18.77]],[[12.07,19.28],[27.92,19.28]]
  ]
  return pads[w.d-6]
 }
 const active=()=>a.on&&!S.room&&dayTrip()&&!S.tandems?.includes(dayTrip().id)
 const together=(p,i)=>Math.hypot((i?a:S).x-p[0],(i?a:S).z-p[1])<1.06
 function seek(i){
  if(!active()||modal.open||travelTimer)return
  const [x,z]=twins(dayTrip())[i]
  if(i)trail=path(x,z,a)
  else walk({x,z,id:'twin1'})
 }
 // Reserve the lower controls in portrait, the right-hand controls in
 // landscape. Use the same playable lane in both projections. The camera
 // only has to follow once the feet leave it, even on a tall phone.
 function ramp(x){
  const y=Math.max(0,Math.min(1,x))
  return y*y*(3-2*y)
 }
 function lane(w,h){
  const short=h<=520&&w>=474,small=w<=570,tools=currentField()?.float
  const far=short?ramp((Math.max(Math.abs(S.x-a.x),Math.abs(S.z-a.z)*1.611)-19)/13):0
  const mid=short?ramp((Math.abs(S.z-a.z)-12)/10)*ramp((16-Math.abs(S.x-a.x))/11):0
  const top=short?Math.min(h*.44,151)+far*2-mid*48:Math.min(.33*h,165)
  const edge=short?(tools?104:workingRooms.home()?90:97):small?(tools?251:212):h<665?213:175
  const bottom=Math.max(top+63,h-edge+(tools?6:13)*far)
  return {top,bottom,left:short?62-7*far+106*mid:Math.min(w*.164,83),right:w-(short?166-16*far:Math.min(w*.164,88))}
 }
 // When friends stand on opposite shores, fitting the islands alone
 // can put a player behind the story card. Fit their projected spans
 // into the lane too. For wide parties keep the centre line steady.
 function fit(w,h,ux,uz){
  const {top,bottom,left,right}=lane(w,h),dx=Math.abs(S.x-a.x),dz=Math.abs(S.z-a.z)
  const across=(right-left)/Math.max(.01,dx*ux+.045*dz*uz)
  const deep=(bottom-top)/Math.max(.01,dz*uz+.022*dx*ux)
  return Math.min(across,deep)
 }
 function frame(x,z,w,h,px,py){
  const {top,bottom,left,right}=lane(w,h)
  const clamp=(center,lo,hi)=>lo>hi?(lo+hi)*.5:Math.max(lo,Math.min(hi,center))
  // Blend the lower-left allowance as a friend crosses the control row.
  // A binary switch here can jump half a character in a single pixel frame.
  const dz=(S.z-a.z)*py,dx=(S.x-a.x)*px
  const downLeft=w>=474&&h<=520?ramp((Math.abs(dz)-16)/53)*ramp((-Math.sign(dz)*dx)/81):0
  const X=clamp(x,Math.max(S.x,a.x)-(right-w*.5)/px,Math.min(S.x,a.x)+(w*.5-left-downLeft*Math.max(0,119-left))/px)
  const Z=clamp(z,Math.max(S.z,a.z)-(bottom-h*.5)/py,Math.min(S.z,a.z)+(h*.5-top)/py)
  return [X,Z]
 }
 // Choose the closest legible tag below each traveller. Reserve those
 // spaces when arranging shop signs, then test the finished layout again.
 function nameSpots(){
  const points=[S,a].map(b=>world.project(b.x,0,b.z))
  const dx=points[1][0]-points[0][0],dz=points[1][1]-points[0][1]
  const spread=Math.max(0,(35-Math.abs(dx))/2)*Math.max(0,Math.min(1,(26-Math.abs(dz))*.235))
  const right=dx===0?a.x>=S.x:dx>0
  return points.map(([x,y],i)=>{
   const s=i===Number(right)?1:-1
   return {x,y,s,room:[x+s*spread,y+14.5,15,10]}
  })
 }
 function nameTags(places,used,half){
  for(const [i,p] of places.entries()){
   const mark=$('avatar'+(i+1)),other=places[1-i]
   const {x,y,s,room:[mx,my,w,h]}=p
   if(!mark)continue
   const margin=Math.min(half*.696,27)
   let best=1e6,u=mx,v=my
   let nearby=used
   const test=(cx,cy)=>{
    const X=Math.max(w+2,Math.min(innerWidth-w-2,cx))
    const Y=Math.max(h+2,Math.min(innerHeight-h-3,cy))
    const gap=(x,y)=>Math.hypot(Math.max(0,Math.abs(x-X)-w),Math.max(0,Math.abs(y-Y)-h))
    const near=gap(x,y),far=gap(other.x,other.y)
    let cost=Math.hypot(X-mx,Y-my)+Math.max(0,near-far-3)*24+.36*Math.abs(Y-my)
    if(cost>=best)return
    for(const [a,b,j,k] of nearby){
     const dx=w+j+1.5-Math.abs(a-X),dy=h+k+2-Math.abs(b-Y)
     if(dx>0&&dy>0)cost+=118+Math.min(dx,dy)*10
    }
    if(cost<best){u=X;v=Y;best=cost}
   }
   test(mx,my)
   if(best>=1){
    nearby=used.filter(([a,b,j,k])=>Math.abs(x-a)<70+j&&Math.abs(y-b)<63+k)
    const x1=margin+w+4
    for(let sign of [s,-s]){
     test(x+sign*x1,y+2);test(x+sign*x1,y+13);test(x+sign*17,y+14)
     test(x+sign*x1,y-half*.47)
    }
    for(let j of [-1,0,1])test(mx+16*j,my+21)
    if(best>40){
     const dx=[x,mx,x-s*x1,x+s*x1],dy=[my,y,y-11]
     for(const [u,v,m,n] of nearby){
      for(let dir of [-1,1]){
       const tx=u+dir*(m+w+2),ty=v+dir*(n+h+3)
       if(Math.abs(tx-x)<47)dx.push(tx)
       if(Math.abs(ty-y)<37)dy.push(ty)
      }
     }
     for(const u of dx)for(const v of dy)test(u,v)
    }
    if(best>102)for(let j=0;j<16;j++){
     const a=Math.PI*j/8
     test(x+(x1+13)*Math.cos(a),y+7+33*Math.sin(a))
     test(x+(x1+19)*Math.cos(a),y+13+44*Math.sin(a))
    }
   }
   const dir=Math.abs(u-x)>19?(u>x?'east':'west'):''
   if(mark.dataset.edge!==dir)mark.dataset.edge=dir
   mark.style.transform='translate('+Math.round(u-15)+'px,'+Math.round(v-9.5)+'px)'
   used.push([u,v,w,h])
  }
 }
 function markStars(){
  if(!active())return
  for(let i=0;i<2;i++){
   const b=btn('★ P'+(1+i),()=>seek(i),'twinPad')
   b.id='twin'+(1+i)
   const name='P'+(1+i)+' · '+t('Stand on the star','站到星星上')
   b.title=name;b.setAttribute('aria-label',name)
   $('pins').append(b)
  }
 }
 function projectStars(used){
  if(!active())return
  for(const [i,p] of twins(dayTrip()).entries()){
   const b=$('twin'+(1+i))
   if(!b)continue
   b.hidden=together(p,i)
   if(b.hidden)continue
   const [x,y]=world.project(p[0],.28,p[1])
   // The button remains available on portrait screens even off the edge.
   const edge=(t,n,e)=>Math.min(e-n,Math.max(n,t))
   const cx=edge(x,36,innerWidth),cy=edge(y,27,innerHeight)
   let px=cx,py=cy,best=Infinity
   // A vertical nudge alone can bounce between a tool and a player's
   // face. Try all four sides of each nearby obstacle, then the corners.
   const fit=(u,v)=>{
    const dx=edge(u,36,innerWidth),dy=edge(v,27,innerHeight)
    let score=Math.hypot(dx-cx,dy-cy)
    if(score>=best)return
    for(const [a,b,w,h] of used){
     const overlap=Math.min(w+35-Math.abs(a-dx),h+26-Math.abs(b-dy))
     if(overlap>0)score+=750+overlap*20
     if(score>=best)return
    }
    best=score;px=dx;py=dy
   }
   fit(cx,cy)
   if(best>0)for(const [u,v,w,h] of used){
    if(Math.abs(u-cx)>w+174||Math.abs(v-cy)>h+158)continue
    for(const side of [-1,1]){
     const dx=u+side*(w+36),dy=v+side*(h+27)
     fit(dx,cy);fit(cx,dy);fit(dx,dy);fit(dx,2*v-dy)
    }
   }
   if(best>=750)for(let r=28;r<310;r+=28)for(let j=0;j<12;j++)fit(cx+r*Math.cos(j*Math.PI/6),cy+r*Math.sin(j*Math.PI/6))
   used.push([px,py,34,25])
   b.style.left=Math.round(px)+'px';b.style.top=Math.round(py)+'px'
  }
 }
 function checkStars(){
  if(!active()||travelTimer||modal.open||preferences.open)return
  const w=dayTrip()
  if(!twins(w).every(together)){latched=false;return}
  if(latched)return
  latched=true
  if(!town.round(town.ticket('tandem:'+w.id),true,()=>{(S.tandems??=[]).push(w.id)}))return
  refresh();sfx('got')
  const prize=()=>panel(t('Both stars are lit!','兩顆星都亮了！')+' · +10 XP',
   '<div class="pennantStory">'+pennantIcon(w,108)+'<div>'+who(w)+'<strong>'+pennantName(w)+'</strong></div></div><p>'+
   t('You earned gold trim for this island’s little kite.','你們為小風箏贏得金邊！')+
   (deliveryCount(w)<3?t(' Complete the three deliveries to fly it.','完成三次送遞便能帶它飛。'):'')+'</p>',[
    [t('Kite bag','風箏袋'),deliveryShelf],[t('Twin stars','雙子星')+' · '+S.tandems.length+'/10',starGuide],[t('Explore','探索'),closePanel,'primary']
   ],prize)
  prize()
 }
 function starGuide(){
  const h='<p>'+t('In the plaza, stand on both stars together. P1 goes to red, P2 to blue. Walk there or tap your own star. Earn a golden edge for each island kite.','兩人同時站到廣場的星星上。玩家一找紅星，玩家二找藍星。可步行或輕點自己的星星。每個島的小風箏都可加上金邊。')+'</p><div id="starPorts">'+
   farLands.map(w=>'<button data-stars="'+w.d+'">'+pennantIcon(w,42)+'<span>'+who(w)+'</span><b>'+(S.tandems?.includes(w.id)?'✓':'›')+'</b></button>').join('')+'</div>'
  panel(t('Twin stars','雙子星')+' · '+(S.tandems?.length||0)+'/10',h,[[t('Play together','結伴同遊'),menu],[t('Explore','探索'),closePanel,'primary']],starGuide)
  for(const b of $('starPorts').children)b.onclick=()=>travel(+b.dataset.stars)
 }

 function menu(code,trial=face){
  let selection=typeof code==='string'?code:a.code
  const codes=lookSets.map(o=>'<option value="'+o.id+'"'+(selection===o.id?' selected':'')+'>'+t(...o.name)+'</option>').join('')
  const friends=hideaways.filter(friendship)
  const pets=friends.map(v=>'<option value="@'+v.id+'"'+(selection==='@'+v.id?' selected':'')+'>✓ '+residentName(v)+' · '+t(v.animal,v.species)+'</option>').join('')
  const stamp=id=>{
   const r=venue(id),won=worldClear(r)
   return '<button data-duel="'+id+'">'+portSeal(r,38)+'<span>'+(won?'✓ ':'')+who(r)+'<small>'+who(beyond(r.d))+'</small></span></button>'
  }
  const joinText=a.on?t('Keep exploring','繼續探索'):t('Join as P2','玩家二加入')
  const h='<div id="pairMenu"><div class="pairLeft"><div class="pairPreview"><span id="pairLeader"></span><strong>+</strong><span id="pairHat"></span>'+
   '<label>'+t('P2 character','玩家二角色')+' <select id="guestSet">'+pets+roleOptions(selection)+codes+'</select></label></div>'+
   '<div class="pairFace"><button id="guestRoles">'+t('Mix P2 outfits','玩家二配搭')+'</button><button id="guestPaint">'+t('P2 face & hair','玩家二外貌')+'</button><button id="guestReset">'+t('Match outfit','配合服裝')+'</button></div>'+
   '<div class="pairStay">'+t('Share this save until you leave or reopen. Ride together and wave with G and 0.','同一畫面共用進度，同遊至離隊或重開遊戲。一起坐遊樂設施，用 G 和 0 揮手。')+'</div>'+
   '<div class="friendCount"><b>♥ '+friends.length+'/10</b> '+t('Grant three wishes to play as a resident.','為居民實現三個心願，就能扮演這位朋友。')+'</div>'+
   '<div class="crewKeys"><b>P1</b><span>W A S D · E · G</span><b>P2</b><span>← ↑ ↓ → · / · 0</span></div>'+
   '<details id="pairHelp"><summary>'+t('Move · Interact · Wave','移動 · 互動 · 揮手')+'</summary>'+
   '<p>'+t('Tap a place or drag on the ground for P1. P2 holds a blue arrow and taps the star to interact.','玩家一可點選或拖動地面。玩家二按住藍色箭嘴移動，點星星互動。')+'</p>'+
   '<p>'+t('Ride together! Choose with A D or ← →. Answer with E or /. Steer with WASD or arrows. Tap a rider to wave.','二人一起上車！用 A D 或 ← → 選擇，E 或 / 作答。開船時用 WASD 或方向鍵，點一下乘客揮手。')+'</p>'+
   '<p>'+t('With two controllers, use each left stick to move, A to interact and LT to wave.','用兩個控制器時，各用左搖桿移動、A 互動、LT 揮手。')+'</p></details></div>'+
   '<div class="pairRight"><b class="crewInvite">'+t('Pick a game to set off together','選一個遊戲，兩人一起出發')+'</b>'+skyRescue.link()+
   '<div class="duelList"><div><b>'+t('Type together','雙人打字')+'</b>'+stamp('press')+stamp('signal')+stamp('library')+'</div>'+
   '<div><b>'+t('Demon defence','合作退魔')+'</b>'+stamp('keep')+stamp('arena')+
   '<button id="guardDoor">'+icon('star',31)+'<span>'+patrol.title()+'<small>'+t('Town squares','島上廣場')+' · '+(S.patrols?.length||0)+'/10</small></span></button></div></div>'+
   '<div class="crewWalk"><button id="twins"><b>★ ★</b> '+t('Twin stars','雙子星')+' · '+(S.tandems?.length||0)+'/10</button>'+
   '<button id="sayTogether">'+greetings.sticker('hug',26)+' '+t('Say hello','打招呼')+' · R / I</button></div></div></div>'
  const source=slot,owner=S
  const live=()=>modal.open&&!preferences.open&&source===slot&&owner===S&&root.isConnected
  const go=fn=>{if(!live())return;face=trial;join($('guestSet').value);fn?.()}
  panel(t('Play together','結伴同遊'),h,[
   [t('Photo booth','合照館'),()=>go(()=>postcardBooth())],
   ...(a.on?[[t('Play solo','單人遊玩'),()=>{leave();closePanel()}],[t('Meet here','在此集合'),()=>{scene='';go()}]]:[]),
   [joinText,()=>go(),'primary']
  ],()=>{
   const expanded=$('pairHelp')?.open
   menu(selection,trial)
   $('pairHelp').open=!!expanded
  })
  const root=$('pairMenu')
  function drawGuest(){
   $('guestPaint').hidden=!!companion(selection)
   $('guestReset').hidden=!trial||!!companion(selection)
   castView($('pairHat'),look(selection,trial),0,-.236,'wave')
   $('pairHat').firstChild?.setAttribute('aria-label','P2 · '+$('guestSet').selectedOptions[0]?.textContent)
  }
  castView($('pairLeader'),lifeStyle(),0,.23,'wave')
  $('pairLeader').firstChild?.setAttribute('aria-label',t('Player one','玩家一'))
  drawGuest()
  $('guestSet').onchange=e=>{if(live()){selection=e.target.value;drawGuest()}}
  $('guestRoles').onclick=()=>live()&&islandRack(null,null,{selection,trial})
  $('guestPaint').onclick=()=>live()&&editGuestFace(selection,trial,()=>menu(selection,trial),face=>menu(selection,face))
  $('guestReset').onclick=()=>{if(live()){trial=null;drawGuest()}}
  $('guardFlight').onclick=()=>go(()=>skyRescue.book())
  $('guardDoor').onclick=()=>go(patrol.menu)
  $('twins').onclick=()=>go(starGuide)
  $('sayTogether').onclick=()=>go(()=>greetings.menu(2))
  for(const b of $('pairMenu').querySelectorAll('[data-duel]'))b.onclick=()=>go(()=>visitVenue(venue(b.dataset.duel),true))
 }
 function touch(){
  const el=$('duoTouch')
  held.clear()
  el.hidden=!a.on
  if(!a.on)return
  el.replaceChildren()
  for(const [dir,cap,en,zh] of [['left','','Left','左'],['up','','Up','上'],['right','','Right','右'],['down','','Down','下'],['use','★','Interact','互動'],['wave','P2','Wave','揮手']]){
   const b=btn(cap||art('pad-'+dir,24),dir==='use'?interact:dir==='wave'?wave:()=>{})
   name(dir,b)
   b.setAttribute('aria-label','P2 · '+t(en,zh));el.append(b)
   function name(k,button){button.dataset.second=k}
   if(dir==='wave'||dir==='use')continue
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(dir);b.classList.add('down')}
   b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>{held.delete(dir);b.classList.remove('down')}
   b.onclick=e=>{if(!e.detail){held.add(dir);move(.082);held.delete(dir)}}
  }
 }
 return Object.assign(a,{look,custom:()=>face,follows:trip=>trail.pair===trip,routeTo:(x,z,goal,pair)=>{trail=path(x,z,a);if(goal)trail.goal=goal;if(pair)trail.pair=pair},lastWave:()=>a.on?waveAt:-1000,join,leave,move,arrive,place,menu,touch,interact,wave,tuck,pose,reset,stick,twins,checkStars,markStars,projectStars,lane,fit,frame,nameSpots,nameTags,starGuide})
})()
function tourHud(){
 const w=dayTrip()
 document.body.classList.toggle('onTour',!!w)
 document.body.classList.toggle('asTeam',crew.on)
 $('worldMap').innerHTML=icon('map',29)+'<span>'+t(w?'Worlds':'10 worlds',w?'世界':'十個世界')+'</span>'
 nameButton('worldMap',t('Explore ten worlds','探索十個世界')+' · X')
 $('crew').innerHTML='<span class="duet">'+portrait('Pip',26)+portrait('Fig',26)+'</span>'+(crew.on?'✓ 2P':'2P')
 $('crew').setAttribute('aria-pressed',crew.on)
 nameButton('crew',t('Play together','結伴同遊')+' · 2')
 crew.touch()
}
