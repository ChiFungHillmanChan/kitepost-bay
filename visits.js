// Each fixture has a physical approach and a matching accessible action.
function stations(){
 if(shoreRooms.here())return shoreRooms.stops()
 if(glassHouse.inside())return glassHouse.stops()
 return {
  wardrobe:[t('Wardrobe','衣櫃'),wardrobe],desk:[t('Studio','設計室'),studio],
  mail:[t('Mail shelf','郵件架')+(S.n===12?' · '+kitePicnic.name():''),()=>wharf.delivery()],album:[t('Souvenirs','紀念品'),album],
  counter:[t('Travel desk','旅遊櫃台'),goMap],
  oven:[t('Bake buns','烤麵包'),()=>serveBuns()],shop:[t('Trim shop','配件商店'),openShop],
  picnic:[t('Town buyers','小鎮居民'),market],police:[t('Police','警察'),()=>jobDesk(0)],
  paint:[t('Painter','畫家'),()=>jobDesk(1)],doctor:[t('Doctor','醫生'),()=>jobDesk(2)],
  gifts:[t('Gift post','禮物郵局'),townLife.post],stall:[t('Farm stall','農墟'),townLife.stall],clubdesk:[t('Club jobs','海灣會職業'),townLife.jobs],
  awards:[t('Badges','徽章'),careers]
 }
}
// Older tour shortcuts can still put plain rolls straight on Fig's tray.
function serveBuns(count=0,order){return bake('0'.repeat(count),order)}
function refresh(){
 if(!world)return
 if(S.pier&&(S.room||S.d!==2))delete S.pier
 crew.arrive()
 festival.sync()
 let v=JSON.stringify([S.room==='jobs'?[S.jobs?.wins,S.jobs?.mural,S.jobs?.corners]:null,S.room==='tidehall'?townLife.signOnDisplay():null,kitePicnic.active(S.d),S.novaSky,S.shores,S.fledglings,S.sunny,S.craft,S.skyWords,S.skyModel,S.skyFriends,S.islandSky,festival.state(),S.floats,patrol.active(),S.pal,S.patrols,S.watchLights,S.wallThreads,S.sailings,S.stageEnds,S.sightings,S.guestbook,S.memento,bayFox.sig(),plotSignature(),crew.on,crew.code,crew.custom(),S.stamps,S.tandems,S.deliveries,S.nests,S.foldouts,slot,S.d,S.room,!!S.pier,S.n,S.found,S.dotRest,S.calm,S.detail,lifeStyle(),S.festival,S.excursions])
 if(version!==v){arrival.start();terrain();crew.place();PAL.arrive();world.build();prevTime=0;version=v}
 hud()
 markers=[];$('pins').replaceChildren()
 if(patrol.active()){patrol.paint();return}
 const you=document.createElement('span');you.id='self';$('pins').append(you)
 if(wayfinding.first()&&!S.found.length){
  const label=document.createElement('span')
  label.id='helloSelf';label.textContent=t('You','你');label.hidden=true;$('pins').append(label)
 }
 if(crew.on)crew.markStars()
 if(crew.on)for(let i of [1,2]){
  const el=document.createElement('span')
  el.className='crewBadge';el.id='avatar'+i;el.textContent='P'+i;$('pins').append(el)
 }
 function pin(o,cap,name,cls,h,fn){
  const b=btn(cap,()=>o.wall?fn():walk(o,fn),cls)
  b.title=name;b.setAttribute('aria-label',name)
  b.dataset.pin=o.id||o.en
  $('pins').append(b);markers.push({o,b,h,fn})
 }
 if(currentField())fieldMarkers(pin,currentField())
 else if(S.room){
  const items=venue(S.room)?venueStops(venue(S.room)):stations()
  for(let p of roomObjects()){
   if(p.kind==='plant')continue
   const furniture=p.kind==='furniture'
   const [name,fn]=furniture?[t('Arrange','佈置'),()=>arrangeFurniture(p.index)]:items[p.kind]
   p.id=p.kind+(furniture?p.index:'')
   if(p.kind==='host'&&!sideRoom(S.room))p.local=true
   if(p.kind==='parcel'){
    const j=venue(S.room).j,n=deliveryCount(dayTrip()),ready=n===j
    const title=n>j?t('Open the thank-you card','打開心意卡'):name
    pin(p,icon('kite',31)+(ready?'<b>!</b>':n>j?'<b>✓</b>':''),title+' · '+parcelName(dayTrip()),'parcelPin'+(ready?' next':n>j?' received':''),n>j?3.772:2.24,fn)
    continue
   }
   if(!furniture&&!p.front)p.front=[p.x,p.z+p.d/2+1]
   const caption=p.kind==='chick'?flightSchool.pet()+'<span class="wingCaption">'+name.slice(flightSchool.pet().length)+'</span>':name
   pin(p,furniture?'✥':caption,name,furniture?'handle':'person counter'+(p.flight?' wingTool':''),furniture?1.56:p.kind==='host'?3.319:p.high?p.high:glassHouse.inside()?p.kind.startsWith('bed')?5.157:p.kind==='nest'?2.978:2.824:p.kind==='inside'?3.358:p.kind.startsWith('decor')?Math.max(2.82,decorHeights[sideRoom(S.room).index][Number(p.kind[5])]+.174):p.kind==='oven'&&S.sunny?.rolls?4.545:p.z===11?2.7:p.z===12?2.67:1.9,fn)
  }
  workingRooms.pin(pin)
  if(S.room==='cottage'){
   glassHouse.windowPin(pin)
   const n=S.cuts?.pin
   if(n!=null)pin({id:'cardFrame',x:22.069,z:10.48,wall:true},parkArt.postcard(n),parkArt.cardNames()[n],'wallCard',1.917,()=>postcardTable.finish(n))
  }
  if(S.room==='cottage'&&S.n){
   pin({id:'memories',x:20,z:10.57,wall:true},t('Souvenirs','紀念品')+' · '+S.n+'/12',t('Souvenirs','紀念品'),'person counter',5.26,album)
  }
  const prev=sideRoom(S.room)?.parent
  if(glassHouse.inside()){
   const home=roomName('cottage')
   pin({id:'exit',x:20,z:21.94,front:[20,21.3]},'↓ '+home,home,'exit',.16,exitRoom)
  }else
  pin({id:'exit',x:20,z:21.94,front:[20,21.3]},prev?'↓ '+who(venues[prev]):t('↓ Exit','↓ 出口'),prev?who(venues[prev]):t('Exit','出口'),'exit',.16,exitRoom)
 }else if(S.pier){
  // The three sailors take turns singing a visual reply, even when muted.
  for(let i=0;i<3;i++){
   const note=document.createElement('span')
   note.id='chirp'+i;note.className='duckNote';note.hidden=true
   note.setAttribute('aria-hidden','true')
   note.innerHTML=pierArt.note(i)
   $('pins').append(note)
  }
  for(const [id,x,label] of [['coaster',10,t('Cloud Coaster','雲朵過山車')],['ship',30,t('Pirate Ship','海盜船')]]){
   pin({id,x,z:15.1,front:[x,16.8],kind:'ride'},label,label,'person stopPin pierRide',1.43,()=>playRide(id))
  }
  const back=t('Glass Beach','玻璃灘')
  pin({id:'backBeach',x:20,z:25.55,front:[20,25.36]},'↓ '+back,back,'person stopPin pierGate',.48,()=>changeBoardwalk(false))
 }else{
  for(const n of npcs)if(S.d===n.d){
   const active=n===taskNPC()&&S.n<12
   pin(n,(active?'<b>!</b> ':'')+who(n),t('Talk to ','對話 ')+who(n),'person'+(active?' main':''),n===npcs[0]||n.suit?3.04:2.59,()=>talk(n))
  }
  for(const f of finds)if(f.d===S.d&&!present(f.i)){
   const active=Math.floor(f.i/3)===S.n
   pin(f,active?icon('star',36):'',itemName(f.i),'find '+(active?'goal'+(need()[0]?.i===f.i?' firstStar':''):'gem'),modelHeight(f.i),()=>inspect(f))
  }
  if(S.d===0)for(const [id,[x,z]] of Object.entries(doors)){
   pin({id,x,z,front:[x,z+1.1]},'<span><svg width="19" height="19" viewBox="0 0 20 20" stroke="#4a3541" stroke-width="2" fill="#ffd67b" stroke-linejoin="round"><path d="M7 2H17V18H7Z"/><path d="M2 10H12M8 6L12 10L8 14" stroke-linecap="round" fill="none"/></svg></span><em>'+roomName(id)+'</em>',roomName(id),'door homeDoor',.24,()=>enterRoom(id))
  }
  shoreRooms.pins(pin);wharf.pins(pin)
  if(S.d===1){
   const ripe=S.club?.beds.filter(v=>cropStage(v)===3).length||0
   pin(gardenRail,townLife.fruit(ripe?0:1,29)+(ripe?' × '+ripe:''),t('Kitchen garden','小菜園')+' · '+ripe+'/3 '+t('ripe','已成熟'),'person plotPin',2.74,()=>townLife.garden())
  }
  if(!S.d&&(S.n>=2||S.club?.donated)&&!S.club?.lens&&present(5)){
   pin(picnicSpot,townLife.fruit(2,27)+' '+(S.club?.donated||0)+'/12',t('Community picnic','愛心野餐'),'person plotPin',1.64,townLife.picnic)
  }
  const gate=t('Flights','航班'),east=S.d%2===0
  const arrow='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><path fill="currentColor" transform="'+(east?'':'translate(24 0) scale(-1 1)')+'" d="M2 9H12V3L23 12L12 21V15H2Z"/></svg>'
  const trailName=S.d<4?'<span>'+districtName(S.d^1)+'</span>':''
  pin({id:'gate',x:20,z:30.5,front:[20,29.2]},art('I19',22)+' '+gate,gate,'person stopPin flightPin',3.14,gateDesk)
  pin({id:'trail',x:east?38:2,z:17,front:[east?36.83:3.17,17]},east?trailName+arrow:arrow+trailName,districtName(S.d^1),S.d<4?'trail homeTrail':'trail',S.d===0?4.13:1.9,()=>travel(S.d^1))
  if(dayTrip())tourPins(pin,dayTrip())
  else if(S.d>=4){islandPins(pin);kitePicnic.pin(pin)}
  if(S.d===2){
   const to=t('Star Pier','星光碼頭')
   pin({id:'pier',x:2.57,z:16.35,front:[3.25,16.35]},'← '+to,to,'person stopPin pierGate',1.52,()=>changeBoardwalk(true))
  }
  if(S.d===2)glassPier.pins(pin)
  if(S.d===2)for(let [id,x,z,u,v,name] of [
   ['wheel',26,9,26,11.5,t('Shell Wheel','貝殼摩天輪')],
   ['lantern',10,9,10,12.32,t('Carousel','旋轉木馬')],
   ['boat',21,23.8,21,25,t('Boats','小船')]
  ])pin({id,x,z,kind:'ride',front:[u,v]},name,name,'person stopPin',id==='boat'?.62:2,()=>playRide(id))
 }
 if(dayTrip())islandNotes.pins(pin,dayTrip())
 if(S.room)bedtime.pin(pin)
 townLife.decorate(pin);questBook.pins(pin)
 const dot=document.createElement('span');dot.id='cursor';dot.className='destination';dot.hidden=true;$('pins').append(dot)
}
let hudBlocks
// Measure labels only on first appearance or a change of layout. Moving a
// courier or playhead should not ask the browser to reflow every caption.
const plaqueSize=new WeakMap()
function streetBox(b,expand){
 const prior=plaqueSize.get(b)
 if(prior&&prior.frame===hudBlocks&&prior.expand===expand)return prior
 const current={frame:hudBlocks,expand,w:b.offsetWidth/2,h:b.offsetHeight/2}
 plaqueSize.set(b,current)
 return current
}
function updateMarkers(moving){
 if(patrol.active())return patrol.position()
 wayfinding.update()
 const phone=innerWidth<680
 const priority=m=>m.b.classList.contains('flightDoor')?7:m.o.isleBoard?6:m.b.classList.contains('main')?4:m.b.classList.contains('goal')?3:m.o.id==='exit'?5:m.o.en?2:m.o.i!=null?1:0
 const [hx,hy]=world.project(S.x,S.room?1.65:1.29,S.z)
 const half=Math.abs(hy-world.project(S.x,0,S.z)[1])
 if(!hudBlocks){
  hudBlocks=[...document.querySelectorAll('#place,.tool,#task,#dock,#hint,#roomExit,#parkBar,#expeditionDock,#duoTouch,#festivalBar,#streetBar')].filter(o=>!o.hidden).map(o=>{
   const r=o.getBoundingClientRect()
   return [r.x+r.width/2,r.y+r.height/2,r.width/2,r.height/2]
  })
  const pocket=streetBar.directorySpace()
  if(pocket){pocket.roll=true;hudBlocks.push(pocket)}
 }
 if(S.pier){
  const ducks=pierDucklings(prevTime)
  for(const [i,d] of ducks.entries()){
   const note=$('chirp'+i)
   if(!note)continue
   note.hidden=!d.visible||d.turn<.08
   if(note.hidden)continue
   const [x,y]=world.project(d.x,d.y+d.size*1.68+.48*d.turn,d.z)
   note.style.transform='translate('+Math.round(x-14)+'px,'+Math.round(y-26)+'px) rotate('+(i-1)*14+'deg) scale('+Math.sqrt(d.turn)+')'
  }
 }
 const islandStreet=!S.room&&(S.d===4||S.d===5)
 const coast=S.d<6&&!S.room&&!S.pier
 const miniature=crew.on&&!S.pier&&!S.room&&half<18.2&&Math.hypot(S.x-crew.x,S.z-crew.z)>16.2
 const hall=venue(S.room),shop=workingRooms.home(),hothouse=S.room==='glasshouse',managed=coast||!!dayTrip()&&!S.room||!!hall||shop||hothouse||crew.on&&S.pier
 const plaques=[],watch=[]
 const silhouette=(x,y)=>islandStreet?[x,y-half*.22,half*.945,half*1.257+2]:[x,y,half*.77,half]
 const used=[...hudBlocks,silhouette(hx,hy)]
 const hello=$('helloSelf')
 if(hello&&!hello.hidden){
  const [ax,ay]=world.project(S.x,3.23,S.z)
  used.push([ax,ay-16,S.lang==='zh'?17:25,15])
 }
 const heads=[[hx,hy]]
 for(const p of [crew.on&&crew,PAL.look&&PAL])if(p){
  const [u,v]=world.project(p.x,S.room?1.65:1.29,p.z)
  used.push(silhouette(u,v))
  heads.push([u,v])
 }
 if(crew.on)crew.projectStars(used)
 const party=crew.on?crew.nameSpots():[]
 const bases=party.map(p=>p.room)
 used.push(...bases)
 if(hall||shop||hothouse){
  // Reserve the room host, visitor badge and soft toy. These are live
  // choices too. The small click target should survive even on a phone.
  const protect=(o,h,d,a,v)=>{
   const [x,y]=world.project(o.x,h,o.z+d)
   const gap=[x,y,Math.max(5,half*a),Math.max(5,half*v)]
   if(shop&&workingRooms.heights[o.kind])gap.counter=true
   watch.push(gap);used.push(gap)
  }
  for(const {o} of markers){
   if(o.id==='clerk')protect(o,3.023,.425,.827,.657)
   if(shop&&workingRooms.heights[o.kind]){
    // Keep a hand-sized part of the counter itself free of labels.
    protect(o,Math.min(1.925,workingRooms.heights[o.kind][+!world.is3d]*.677),.218,Math.max(.425,o.w*.285),.331)
   }
   if(o.id==='bedtime')protect(o,1.864,.052,.63,.615)
   if(o.kind==='host')protect(o,1.791,.187,.674,.651)
   if(o.kind==='inside')protect(o,2.621,.996,.501,.359)
   if(o.kind==='decor0'&&[0,1,4].includes(hall.index))protect(o,hall.index===4?2.241:1.98,-.711,.391,.387)
  }
  for(const [x,y] of heads)watch.push([x,y-half*.137,Math.max(6,half*.472),Math.max(6,half*.446)])
 }
 if(islandStreet){
  const [x,y]=world.project(13,1.74,13)
  used.push([x,y,half*.917,half*.871])
 }
 const classRoom=flightSchool.now()
 if(classRoom){
  const [u,v]=world.project(20,3.259,12.531)
  // Reserve the full side-to-side arc. A moving child or a label should
  // never make the placard chase a bobbing pilot around the cradle.
  used.push([u,v,half*(classRoom.i===2?1.635:.791),half*.659])
 }
 if(!S.room&&!S.pier)for(const n of npcs)if(n.d===S.d){
  const [u,v]=world.project(n.x,1.42,n.z)
  used.push([u,v,half*.63,half*.54])
 }
 // Leave the eyes of resting friends clear. Use the end of a walk,
 // never a moving head, so a sign cannot run away from a tap.
 const visitors=[]
 if(!S.room&&!S.pier&&S.d<4)for(const p of players.here()){
  const [x,z]=p.route.at(-1)||[p.x,p.z]
  const [u,v]=world.project(x,world.is3d?1.791:1.96,z)
  visitors.push([u,v,Math.max(6,half*.471),Math.max(5,half*.361)])
 }
 for(const {o,b,h} of markers.slice().sort((a,b)=>priority(b)-priority(a))){
  let [x,y]=isPierRide(o.id)&&!world.is3d&&distance(o)>3?world.project(o.x,.5,16.5):world.project(o.x,h,o.z)
  const close=distance(o)<4.1||crew.on&&Math.hypot(o.x-crew.x,o.z-crew.z)<4.1,door=b.classList.contains('door'),exit=o.id==='exit',gate=o.id==='gate'
  b.hidden=x<(o.en?3:-12)||x>innerWidth+(o.en?-3:12)||y<0||y>innerHeight+48||!!(S.nearby&&o.act&&!close)
  if(o.local&&!close)b.hidden=true
  if(islandStreet&&phone&&o.flight&&!close){
   const mid=o.isleBoard?world.project(o.x<13?7:o.x>28?33:20,0,o.z)[0]:x
   if(mid<17||mid>innerWidth-17)b.hidden=true
  }
  if(!S.d&&!S.room&&!close&&!b.classList.contains('wordPin')&&(o.suit||b.classList.contains('gem')))b.classList.add('quietPin')
  else b.classList.remove('quietPin')
  if(!S.labels&&!close&&!b.classList.contains('main')&&(o.en||o.kind||door||o.id==='friend'||o.id==='memories'||b.classList.contains('gem')))b.hidden=true
  if(b.hidden)continue
  const tiny=miniature&&!close&&b.matches('.plotPin,.flightPin,.portDoor,.fieldSign')
  b.classList.toggle('farSymbol',tiny)
  if(door){
   b.classList.toggle('close',close)
   // A fixed lintel sign gives each distant facade a name. Up close the
   // button moves beside the door, clear of the arriving couriers.
   if(!S.d&&!close&&innerWidth>=985&&innerHeight>=565&&!S.stroll){
    const small=o.id==='jobs'||o.id==='cottage'
    y=world.project(o.x,world.is3d?small?2.14:2.76:small?2.35:3.16,o.z)[1]
   }
  }
  const entry=close&&!S.room&&!S.pier&&(door||b.classList.contains('portDoor'))
  const actual=managed||tiny||crew.on&&(venue(o.id)||gate||b.classList.contains('fieldSign'))?streetBox(b,tiny||door&&close):null
  const w=actual?Math.max(14,actual.w):entry?Math.max(19,b.offsetWidth/2):o.flight||o.kind==='windowSeat'?Math.max(19,b.offsetWidth/2):o.id==='cardFrame'?b.offsetWidth/2:o.fair?Math.max(18,b.offsetWidth/2):outdoor(o.id)||currentField()||venue(o.id)||venue(S.room)&&o.kind?Math.max(39,b.offsetWidth/2):o.id==='pier'||o.id==='backBeach'?49:isPierRide(o.id)?58:o.en?(b.classList.contains('main')?31:23):door?(close?57:17):o.act?21:b.classList.contains('handle')?16:gate?47:o.id==='trail'?18:phone?33:39
  const r=actual?Math.max(13,actual.h):entry?Math.max(16,b.offsetHeight/2):o.flight||o.kind==='windowSeat'?Math.max(16,b.offsetHeight/2):o.id==='cardFrame'?b.offsetHeight/2:outdoor(o.id)||currentField()||venue(o.id)||venue(S.room)&&o.kind?Math.max(16,b.offsetHeight/2):o.act?22:17
  // The most useful nearby landmarks stay tappable even when the camera
  // follows the child into a corner of a small screen.
  let cx=x,cy=y+(exit?r:-r)
  // Lower a stamped counter label onto the counter itself, leaving the
  // performers and the top half of the interactive gallery unobscured.
  if(o.kind==='game'&&tableRewards.visible(venue(S.room))){
   const [,lower]=world.project(o.x,2.393,10.571)
   cy=Math.max(cy,lower+r-3)
  }
  // Anchor the plaque by the post. If the second traveller is walking
  // past it, try the other post and the air above the lintel as well.
  if(gate)cx=world.project(22.15,h,o.z)[0]+w-3
  const fit=(x,w)=>Math.min(innerWidth-w-4,Math.max(w+4,x))
  // Keep each name just above its speaker even in a crowded phone view.
  const offsets=o.guest||o.kind==='windowSeat'?[[0,0],[0,-17],[0,-31],[45,-18],[-45,-18],[0,-52],[61,0],[-61,0],[0,-75],[86,-27],[-86,-27],[0,59]]:islandStreet&&o.flight?[[0,0],[0,-8],[0,-16],[0,-25],[0,-38],[-19,-21],[19,-21],[-35,-9],[35,-9],[0,41],[0,-57],[-53,-21],[53,-21],[-79,-12],[79,-12],[0,-82],[0,75]]:classRoom&&(o.flight||exit)?[[0,0],[0,-18],[-18,-23],[18,-23],[0,-34],[-21,-37],[21,-37],[0,36],[-41,0],[41,0],[-66,-9],[66,-9],[0,68]]:exit&&currentField()?.float?[[0,0],[-12,-38],[20,-58],[-77,-57],[73,-54],[0,-96],[-108,-93],[102,-96],[54,-123]]:gate?[[0,0],[w+half,0],[2*(x-cx),0],[0,-half-30],[2*(x-cx),-half-30],[0,-half*2-42]]:outdoor(o.id)||currentField()||o.flight||venue(S.room)&&o.kind?[[0,0],[0,-40],[0,40],[-18,-46],[18,-46],[-18,43],[18,43],[0,-79],[0,78]]:o.en?[[0,0],[0,-15],[-16,-8],[16,-8],[0,-26]]:door?[[0,0],[64,0],[-64,0]]:o.kind&&o.kind!=='ride'?[[0,0]]:[[0,0],[0,-34],[0,34],[-46,0],[46,0],[-66,0],[66,0],[-40,-36],[40,-36],[0,-70],[0,67]]
  // The door name expands when someone steps up to it. Test the actual
  // translated width against both travellers, including the headwear.
  // These tangents also work at portrait widths and at the closest zoom.
  if(entry){
   const dx=w+half*.961+6,dy=r+half*(world.is3d?1.493:1.842)+6
   for(const [a,d] of heads){
    offsets.push([a-cx-dx,0],[a-cx+dx,0],[0,d-cy-dy],[-w*.667,d-cy-dy],[w*.667,d-cy-dy],[a-cx, d+dy-cy],[-dx*1.642,0],[dx*1.642,0])
   }
  }
  const whole=door||b.classList.contains('trail')?7:b.classList.contains('wordPin')?5:0
  let best=null,minCost=Infinity,extend=managed
  if(managed){
   // Short screens often leave less than a full badge between a toy
   // and the toolbar. Slide along the actual edge before moving away.
   for(const [u,v,a,d] of hudBlocks){
    if(Math.abs(cx-u)>a+w+12||Math.abs(cy-v)>d+r+25)continue
    const tx=u-cx,ty=v-cy
    offsets.push([0,ty+r+d+5],[0,ty-r-d-6],[tx-a-w-4,0],[tx+a+w+4,0])
   }
   for(let i of [-1,1])offsets.push([i*(w+27),-23],[0,i*45],[i*(w+28),26],[i*15,65],[i*37,-56],[0,-84],[i*62,8])
  }
  for(let step=0;step<offsets.length;step++){
   const [dx,dy]=offsets[step]
   const u=fit(cx+dx,w),v=Math.min(innerHeight-r-2,Math.max(r+3,cy+dy))
   let cost=Math.hypot(u-cx,v-cy)
   if(islandStreet&&o.flight&&dy>0)cost+=door?156:64
   for(const [a,d,m,n] of used){
    const ox=w+m+2-Math.abs(a-u),oy=r+n+2-Math.abs(d-v)
    if(ox>0&&oy>0)cost+=Math.min(ox,oy)*(venue(S.room)||venue(o.id)||classRoom||islandStreet&&o.flight?24:8)
   }
   for(const [a,d,m,n] of visitors){
    if(Math.abs(u-a)<w+m&&Math.abs(v-d)<r+n)cost+=176
   }
   if(hall||shop||hothouse)for(const [a,d,m,n] of watch){
    if(Math.abs(u-a)<w+m+1&&Math.abs(v-d)<r+n+1)cost+=1630
   }
   if(crew.on||o.local||entry)for(const [a,b] of heads){
    const actor=half*(S.room?.132:.465)
    // At street zoom even the rim of a plaque must clear both eyes.
    const rim=entry?Math.max(whole+5,half*.59+2):whole+5
    if(Math.abs(u-a)<w+rim&&Math.abs(v-b+actor)<r+Math.max(whole+7,entry?half*.536:0))cost+=3850
   }
   if(crew.on&&(managed||!S.room))for(const [a,d,m,n] of bases){
    if(Math.abs(u-a)<w+m+1&&Math.abs(v-d)<r+n+1)cost+=240
   }
   if(managed||entry)for(const [a,d,m,n] of hudBlocks){
    if(Math.abs(u-a)<m+4&&Math.abs(v-d)<n+5)cost+=7200
   }
   if(managed)for(const [a,d,m,n,extra] of plaques){
    const gap=Math.abs(u-a),rise=Math.abs(v-d)
    if(gap<m+extra+3&&rise<n+extra+3||gap<w+whole+3&&rise<r+whole+3)cost+=6600
   }
   if(entry)for(const [a,d] of heads){
    const ox=w+half*.892+3-Math.abs(a-u)
    const oy=r+half*(world.is3d?1.41:1.758)+3+(u===a?2:0)-Math.abs(d-v)
    if(ox>0&&oy>0)cost+=216+Math.min(ox,oy)*13
   }
   if(cost<minCost){best=[u,v];minCost=cost}
   if(cost<1)break
   if(extend&&step===offsets.length-1&&minCost>=1370){
    extend=false
    // Only on a blocked tap. Look in rings to either side of the real
    // anchor, in closest-first order. Keep clear of the entire hit area,
    // including the invisible finger padding on the little Aa signs.
    const du=fit(cx,w)-cx,dv=Math.min(innerHeight-r-9,Math.max(r+5,cy))-cy
    for(let i=1;i<=7;i++)for(let a=0;a<16;a++){
     const angle=a*Math.PI/8
     offsets.push([du+Math.round(i*26*Math.cos(angle)),dv+Math.round(i*26*Math.sin(angle))])
    }
   }
  }
  const [u,v]=best
  used.push([u,v,w,r])
  if(managed)plaques.push([u,v,w,r,whole])
  b.style.left=Math.round(u)+'px';b.style.top=Math.round(v+(exit?-r:r))+'px'
 }
 const [ax,ay]=world.project(S.x,S.room?3.61:lifeStyle().avatar.costume?3.13:2.78,S.z),mark=$('self')
 townLife.follow()
 mark.style.left=ax+'px';mark.style.top=ay+'px';mark.hidden=!moving
 if(crew.on){
  const clear=used.filter(v=>!bases.includes(v)&&!v.counter),n=clear.length
  crew.nameTags(party,clear,half)
  used.push(...clear.slice(n))
 }
 const point=$('cursor');point.hidden=!target
 if(target){
  const [u,v]=route.at(-1)||[S.x,S.z]
  const [x,y]=world.project(u,.17,v)
  point.style.left=x+'px';point.style.top=y+'px'
 }
 const trail=$('steps')
 if(target&&route.length){
  const points=[[S.x,S.z],...route].map(([x,z])=>world.project(x,.15,z).map(Math.round).join(',')).join(' ')
  trail.setAttribute('points',points)
 }else trail.removeAttribute('points')
 streetBar.render(used)
}
function tapTown(e){
 if(activeRide)return midwayPlay.wave(pairBoarding.which(e.clientX,e.clientY))
 if(steering.skip){steering.skip=false;return}
 const px=e.clientX,py=e.clientY
 const child=streetBar.hit(px,py)
 if(child)return streetBar.meet(child)
 const [x,z]=world.pick(px,py)
 if(patrol.active())return walk({x:Math.max(8,Math.min(32,x)),z:Math.max(15.5,Math.min(21.72,z))})
 if(S.room==='cottage'&&S.n){
  const [u,v]=world.project(20,world.is3d?4.55:3.0,10.57)
  const span=Math.abs(u-world.project(world.is3d?26:27,4.55,10.57)[0])
  if(Math.abs(px-u)<span&&Math.abs(py-v)<Math.max(11,span/11)){
   const i=Math.floor((px-u+span)*6/span)
   if(world.is3d&&i>=0&&i<S.n)return souvenir(i)
   return album()
  }
 }
 if(S.room&&workingRooms.home()){
  const stand=workingRooms.hit(px,py)
  if(stand)return walk(stand.o,stand.fn)
 }
 if(dayTrip()&&(nightWatch.tap(px,py)||tableRewards.tap(px,py)))return
 if(S.room&&venue(S.room)){
  if(seaMail.byGlass(px,py))return
  const front=residentHit(px,py)
  if(front)return walk(front.o,front.fn)
 }
 if(!S.room&&!S.club?.lens&&(S.d===4||S.d===5)){
  for(const r of flightSchool.buildings[S.d-4]){
   const [u,v]=world.project(r.x,0,r.z),[bx]=world.project(r.x+flightSchool.shifts[r.i],0,r.z)
   const width=Math.abs(u-world.project(r.x-1,0,r.z)[0])
   if(Math.abs(px-bx)<width*.98&&py>=world.project(r.x,2.314,r.z)[1]&&py<=v+width*.396)return walkTo(['heart','west','east'][r.i])
   if(Math.abs(px-u)<width*(r.i?2.93:3.813)&&py>=world.project(r.x,r.i?6.384:8.023,r.z)[1]&&py<=v+width*.24)return walkTo(r.id)
  }
 }
 const hit=markers.filter(({o})=>{
  if(outdoor(o.id)||o.fair||Object.hasOwn(lensNotes,o.id)){
   const [u,v]=world.project(o.x,o.kind==='finish'?.05:1.07,o.z)
   return Math.hypot(px-u,py-v)<Math.max(19,Math.abs(world.project(o.x+1.28,0,o.z)[0]-u))
  }
  if(o.guest||o.kind==='windowSeat'){
   const [u,v]=world.project(o.x,o.guest?.922:1.329,o.z)
   const radius=Math.max(18,Math.abs(u-world.project(o.x+1.024,0,o.z)[0]))
   return Math.abs(px-u)<radius&&Math.abs(py-v)<radius*(o.guest?.974:1.091)
  }
  if(o.kind==='parcel'||o.stage){
   const post=o.kind==='parcel',half=post?1.019:1.571
   const [left,base]=world.project(o.x-half,0,o.z+(post?1.981:1.105))
   const [right,top]=world.project(o.x+half,post?3.506:3.224,o.z)
   return px>=left&&px<=right&&py>=top&&py<=base
  }
  if(o.id==='kiteDay'){
   const [left,base]=world.project(o.x-o.w/2,-.3,o.z+.57)
   const [right,top]=world.project(o.x+o.w/2,3.222,o.z)
   return px>=left&&px<=right&&py>=top&&py<=base
  }
  if(o.en||o.local){
   let a=world.project(o.x,1.33,o.z),w=Math.abs(a[1]-world.project(o.x,0,o.z)[1])
   return Math.abs(a[0]-px)<w*.91&&Math.abs(a[1]-py)<w*1.31
  }
  if(o.act){
   const a=world.project(o.x,modelHeight(o.i)-.65,o.z)
   if(Math.hypot(a[0]-px,a[1]-py)<Math.max(15,Math.abs(a[1]-world.project(o.x,modelHeight(o.i),o.z)[1])))return true
  }
  if(o.w)return Math.abs(x-o.x)<o.w/2&&Math.abs(z-o.z)<o.d/2
  return Math.hypot(x-o.x,z-o.z)<(o.id in doors?1.7:1.1)
 })
 // A tap on the painted door, clock or rooftop also walks to that door.
 if(!hit.length&&Math.abs(px-world.project(S.x,1,S.z)[0])<Math.max(11,Math.abs(world.project(S.x,0,S.z)[1]-world.project(S.x,1,S.z)[1])*.98)
  &&py<world.project(S.x,0,S.z)[1]&&py>world.project(S.x,S.room?3.18:2.4,S.z)[1])return greetTown()
 if(!hit.length&&PAL.tap(px,py))return
 if(!hit.length&&!S.room&&!S.pier&&S.d===2&&tapParade(px,py))return
 if(!hit.length&&!S.room){
  const inside=(u,v,width,top,bottom)=>{
   const [left,low]=world.project(u-width,bottom,v),[right,high]=world.project(u+width,top,v)
   return px>left&&px<right&&py>high&&py<low
  }
  if(S.pier){
   if(tapDucks(px,py))return
   if(inside(10,15.55,9.4,16,-.4))return walkTo('coaster')
   if(inside(30,15.55,9.1,15,-.4))return walkTo('ship')
   if(Math.abs(x-20)<2.3&&z>24.91)return walkTo('backBeach')
   return walk({x,z})
  }
  if(S.d===2&&x<3.7&&Math.abs(z-16.35)<1.38)return walkTo('pier')
  if(dayTrip()&&inside(32.86,edgeZ(S.d)+4.231,3.64,4.28,-1.37))return walk({id:'gate',x:20,z:30.5,front:[20,29.2]},seaMail.desk)
  if(inside(12.69,29.26,3.4,3.01,-1.59))return walkTo('gate')
  if(dayTrip())for(const r of dayTrip().rooms){
   if(inside(r.x,r.z,r.w*.5,8.42,0))return walkTo(r.id)
  }
  if((S.d===4||S.d===5)&&!S.club?.lens){
   if(S.d===5&&inside(27,10,1.65,2.71,-.2))return walkTo('novaClock')
   for(const i of [1,2]){
    const [u,v]=shorePlots.plot[i]
    if(shorePlots.memory(S.d,i)!=null&&inside(u,v,2.722,1.55,-1.244))return walkTo(i===1?'west':'east')
   }
  }
  const hall=shoreRooms.list(S.d)
  if(hall&&!S.club?.lens&&inside(hall.x,hall.z,2.773,S.d===3?8.729:6.683,0))return walkTo(hall.id)
  if(!S.d&&S.n>0&&!S.club?.lens&&inside(finds[0].x,finds[0].z,.974,2.514,-.126))return walkTo('sendLetter')
  if(!S.d&&S.n>=3&&!S.club?.lens&&(inside(15,8,.778,2.476,-.1)||inside(20,4.911,1.542,7.934,.544)))return walkTo('lightBell')
  if(!S.d)for(const [id,[x,z]] of Object.entries(doors)){
   const large=z<15
   if(inside(x,z,large?3.98:2.43,large?8.41:5.5,0))return walkTo(id)
  }
  if(S.d===2){
   if(!S.club?.lens){
    if(inside(31.32,13.26,2.132,3.471,-.05))return walkTo('ticketClaw')
    if(glassPier.openBench()&&inside(18,11.447,1.725,4.822,.32))return walkTo('littlePier')
   }
   if(inside(29,8.5,4.92,10.1,0))return walkTo('wheel')
   if(inside(10,9,3.07,6.79,-.55))return walkTo('lantern')
   if(inside(22,21.89,3.19,1.74,-1.07))return walkTo('boat')
  }
 }
 if(hit.length>1)return panel(t('Which one?','想看哪一個？'),'',hit.map(m=>[m.b.title,()=>walkTo(m.b.dataset.pin)]))
 if(hit.length)return walk(hit[0].o,hit[0].fn)
 walk({x,z})
}
