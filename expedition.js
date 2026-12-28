// The fold-out route chart doubles as the passport. Each pair shares a footbridge.
function portEmblem(w){
 const path=(d,c,sw=2)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+sw+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const cream='#fff5ce',sun='#ffca3d',snow='#faffff',dark=w.deep,pink='#fb635f',blue='#75e4fd'
 let s=''
 switch(w.id){
 case 'forest':
  s=path('M-12 1Q-4 -12 -8 -32H7Q2 -10 13 1Z','#ab6941')+path('M-24 -18C-41 -29 -23 -46 -16 -41Q-9 -63 9 -51C21 -53 24 -43 22 -38Q38 -22 20 -16Q9 -11 0 -20Q-9 -10 -24 -18Z','#53c261')
  s+=dot(-12,-34,7,'#91e457')+dot(15,-29,6,'#91e457')+dot(0,-27,13,cream)+path('M-3 -36H3V-30H9V-24H3V-18H-3V-24H-9V-30H-3Z',pink,1)
  break
 case 'ice':
  s=path('M-24 0V-25L-17 -43L-11 -24L0 -55L12 -23L19 -41L24 -21V0Z','#8dbeff')+path('M-28 -22L-17 -44L-9 -23L0 -55L10 -24L19 -42L28 -21L18 -25L12 -18L0 -34L-11 -16L-19 -25Z',snow)
  s+=path('M-9 0V-15Q0 -26 9 -15V0Z','#5556aa')+dot(0,-37,3,sun)
  break
 case 'city':
  s=path('M-14 0V-35H14V0Z',pink)+path('M-7 0V-11H7V0Z',dark)
  for(let i=0;i<3;i++)s+='<g transform="translate(0 '+(-14-12*i)+') scale('+(1-i*.14)+')">'+path('M-22 -4L-13 -5L0 -17L13 -5L22 -4Q18 7 0 1Q-19 7 -22 -4Z','#159488')+dot(0,-4,3,sun)+'</g>'
  break
 case 'reef':
  s=path('M0 -2C-15 -1 -38 -28 -22 -33Q-23 -45 -12 -43Q-3 -58 9 -45Q21 -48 22 -34C40 -32 17 -1 0 -2Z','#ff96ac')+path('M-20 -31L0 -6L-11 -40M12 -40L0 -6L20 -31','none')+dot(0,-15,11,snow)+path('M-24 -9Q1 -2 24 -9Q16 7 0 0Q-17 9 -24 -9Z',pink)
  break
 case 'rail':
  s=path('M-17 -8V-39H17V-8Z','#1d9488')+path('M-21 -36L-17 -44H17L21 -36Z',pink)+path('M-12 -32H12V-20H-12Z',blue)+path('M0 -32V-20M-23 -6H23L18 -14H-18Z',pink)+dot(0,-14,6,sun)+dot(-11,-3,4,dark)+dot(11,-3,4,dark)+dot(0,-45,5,sun)
  break
 case 'sweets':
  s=path('M-11 0L-18 -24H18L11 0Z','#f9b054')+path('M-21 -20Q-32 -31 -15 -36C-18 -52 15 -54 15 -37Q31 -36 24 -21Q20 -13 11 -20Q2 -10 -7 -19Q-20 -12 -21 -20Z','#fc98b1')+dot(0,-46,6,pink)+path('M0 -50Q3 -58 10 -56M-10 -10H10M-7 -5H7','none')
  break
 case 'bamboo':
  s=dot(-16,-37,9,dark)+dot(16,-37,9,dark)+dot(0,-22,22,cream)
  for(const side of [-1,1])s+=dot(side*10,-24,7,dark)+dot(side*9,-26,2,snow)
  s+=path('M-3 -16H3L0 -13Z',dark)+path('M-24 -4Q-20 -16 -11 -13Q-12 -2 -24 -4Z','#7ade51')
  break
 case 'arcade':
  s=path('M-5 -34L0 -50L8 -35Z',sun)+dot(0,-49,5,pink)+path('M-19 -4L-26 -21L-20 -38H20L26 -21L19 -4Z',blue)+path('M-14 -30H14L20 -16L12 -10H-12L-20 -16Z',dark)
  for(let i of [-9,9])s+=path('M'+i+' -25v8','none',5).replace('<path','<path stroke="#b5ffff"')
  break
 case 'cloud':
  s=path('M15 -53A24 24 0 1 0 26 -13Q-10 -12 15 -53Z',sun)+path('M-29 0C-35 -12 -22 -15 -17 -10Q-8 -24 6 -10Q19 -14 22 -3L20 0Z',snow)+path('M21 -42l4 8 8 3 -8 3 -4 8 -4 -8 -8 -3 8 -3Z',cream)
  break
 case 'ember':
  s=path('M-16 0Q-31 -15 -20 -37L-12 -25Q0 -30 -5 -54Q13 -43 11 -20L21 -34Q34 -6 11 0Z',pink)+path('M-9 0Q-17 -10 -2 -28L0 -16L7 -22Q18 -6 7 0Z',sun)
 }
 return '<g stroke="#472941" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+s+'</g>'
}
function stampIsland(w){
 const points=coastline(w.d).map(([x,z])=>((x-20)*2.93).toFixed(1)+','+((z-13)*1.36).toFixed(1)).join(' ')
 const rim=['#37abcd','#97faff','#fffed9','#c88558','#f9c172',w.turf].map((c,i)=>'<polygon points="'+points+'" transform="translate(0 '+[6,5,4,3,1,-2][i]+') scale('+[1.16,1.13,1.08,1.065,1.03,1][i]+')" fill="'+c+'"/>').join('')
 return '<svg aria-hidden="true" viewBox="0 0 150 94"><g transform="translate(75 62)">'+rim+'<ellipse cx="0" cy="3" rx="29" ry="8" fill="'+w.deep+'" opacity=".4"/>'+
 [-1,1].map((s,i)=>'<g transform="translate('+(s*37)+' '+(-3+i*5)+')" stroke="#553344" stroke-width="1.6"><path d="M-10 2V-14H10V2Z" fill="#fff0b5"/><path d="M-13 -12L0 -26L13 -12Z" fill="'+(i?w.bright:w.roof)+'"/><path d="M-3 2V-7H3V2" fill="'+w.deep+'"/></g>').join('')+
 portEmblem(w)+'<path d="M-54 -29l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2ZM42 -36l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#fffdd2"/></g></svg>'
}
function visitVenue(r,start=false){
 const door=()=>{
  if(!start)return walkTo(r.id)
  const mark=markers.find(m=>m.o.id===r.id)
  if(mark)walk(mark.o,()=>{enterRoom(r.id);if(S.room===r.id)walkTo('game')})
 }
 if(S.room===r.id)return start?walkTo('game'):closePanel()
 travel(r.d,door)
}
function worldChart(d,page){
 const w=beyond(d),votes=S.stamps?.length||0
 const again=()=>worldChart(d,page)
 const link=(i,content,cls='')=>'<button class="'+cls+'" data-port="'+i+'"'+(S.d===i?' aria-current="location"':'')+'>'+content+'</button>'
 const home=()=>S.d<6?bayAtlas():worldChart(-1)
 if(w){
  const route=w.rooms.map(r=>'<button data-venue="'+r.id+'">'+portSeal(r,42)+'<span>'+who(r)+'</span><small>'+venueLabel(r)+'</small><b>'+(worldClear(r)?'✓':'➜')+'</b></button>').join('')
  const next=d^1,here=S.d===d
  const ticket='<div class="routePage"><div class="routeArt"><button id="dayCard" class="ticketArt" style="--isle:'+w.floor+'">'+reliefArt.img(w)+'<span><strong>'+t(w.story,w.storyZH)+'</strong><small>♫ '+t(...worldTitles[w.song])+'<b>'+dayPlans.cue(d-6)+' ›</b></small></span></button>'+
   ticketPicture(w)+'</div><div class="routeStops"><div class="stopList">'+route+'</div>'+trailTicket(fieldPaths[d-6])+friendLink(hideaways[d-6])+parcelDisplay(w)+'<div class="ticketLinks"><button id="wearLocal">'+clothesIcon(w.sets[0],5)+'<span>'+t('Outfits','當地造型')+' × '+w.sets.length+'<small>+5 '+t('island roles','小島扮裝')+'</small></span></button>'+ 
   link(next,'<span aria-hidden="true">↔</span><span>'+districtName(next)+'<small>'+t('Across the bridge','過橋即可到達')+'</small></span>')+'</div>'+
   '<div class="ticketSouvenirs"><button id="shelfDoor">'+portSeal(w.rooms.find(worldClear)||w.rooms[0],30)+' '+t('Models','模型')+' '+stampCount(w)+'/3</button>'+ 
   '<button id="streetList">'+streetStage.wheel(streetStage.count(d)===2,32)+t('Plays','短劇')+' '+streetStage.count(d)+'/2</button><button id="skyDesk" aria-label="'+skyName()+' · '+lightLabel(S.islandSky||0)+'">'+lightIcon(w,32)+lightLabel(S.islandSky||0)+'</button></div></div></div>'
  panel(who(w)+' · '+stampCount(w)+'/3',ticket,[
   [t('10 worlds','十個世界'),()=>worldChart()],[t('Bay map','海灣地圖'),home],
   [here?(S.room?t('Outside','出門'):t('Explore','探索')):((S.d^1)===d?t('Cross bridge','過橋'):t('Fly free','免費飛行')),()=>travel(d),'primary']
  ],again)
  ticketWindow(w,page,i=>page=i)
  $('dayCard').onclick=()=>dayPlans.book(d-6)
  $('skyDesk').onclick=()=>skyBook(d,false,S.islandSky||0,page)
  $('streetList').onclick=()=>streetStage.shows(d)
  $('shelfDoor').onclick=()=>modelShelf(w.rooms.find(worldClear)||w.rooms[0])
  for(const b of $('body').querySelectorAll('[data-venue]'))b.onclick=()=>visitVenue(venue(b.dataset.venue))
  $('trailTicket').onclick=()=>fieldJournal(d)
  $('deliveryLink').onclick=()=>parcelGuide(w)
  $('friendLink').onclick=()=>findHideout(hideaways[d-6])
  $('wearLocal').onclick=()=>localLooks(d)
 }else if(d===-1){
  const h='<div class="returnShores">'+Array.from({length:6},(_,i)=>link(i,routeStamp(i)+districtName(i))).join('')+'</div>'
  panel(t('Back to the bay','返回海灣'),h,[[t('10 worlds','十個世界'),()=>worldChart()],[t('My story','故事'),journal]],again)
  for(const b of $('body').querySelectorAll('[data-port]'))b.onclick=()=>travel(+b.dataset.port)
  return
 }else{
  const map='<div id="worldSheet" data-skyphase="'+(S.islandSky||0)+'">'+farLands.map(w=>link(w.d,reliefArt.img(w)+'<span>'+who(w)+'</span><em aria-label="'+t('Stamps','印章')+' '+stampCount(w)+'/3">'+w.rooms.map(r=>'<i'+(worldClear(r)?' class="earned"':'')+'></i>').join('')+'</em>','outpost')).join('')+'</div>'
  panel(t('Ten worlds','十個世界')+' · '+votes+'/30',map+'<div class="portLegend"><span>'+icon('star',21)+t('Three stamps on each island. Bridges join pairs.','每島有三個印章。橋樑連接相鄰的兩島。')+'</span><button id="sheetBook">'+portBook.badge(33)+portBook.title()+' ›</button></div>',[
   [t('Bay map','海灣地圖'),home],[dayPlans.title(),()=>dayPlans.book()],[t('Play together','結伴同遊'),crew.menu,'primary']
  ],again)
  $('sheetBook').onclick=()=>portBook.book()
 }
 for(const b of $('body').querySelectorAll('[data-port]'))b.onclick=()=>worldChart(+b.dataset.port)
}
function localLooks(d,pick,angle=0,pose='still'){
 const w=beyond(d)
 if(!w)return
 const choices=localSets(w)
 const item=choices.find(c=>c.id===pick)||choices[0]
 const code=item.id
 const name=t(...item.name),gift=islandThreads[code],mark=t(gift[0],gift[1])
 const h='<section id="portTailor"><div class="tailorPaper" style="--cloth:'+w.floor+';--tint:'+w.turf+'"><div class="threadMirror">'+
  '<div id="slipModel"></div><div class="turnSuit">'+
  (world.is3d?'<button id="suitAngle" aria-label="'+t('Turn outfit','轉動造型')+'">↻</button>':'')+
  (S.calm?'':'<button id="suitWave" aria-pressed="'+(pose==='wave')+'">'+t('Wave','揮手')+'</button>')+'</div></div>'+
  '<div class="suitTag"><strong>'+name+'</strong><code>'+code.repeat(5)+'</code>'+
  '<button id="wearPreview">'+t('Try on','試穿')+'</button>'+
  '<button id="patchPreview">'+patchIcon(code,48)+'<span>'+mark+'<small>'+t('Edit patch','編輯布章')+' ›</small></span></button></div></div>'+
  '<div id="localSets">'+choices.map(c=>'<button data-look="'+c.id+'" aria-pressed="'+(code===c.id)+'"'+(code===c.id?' class="selected"':'')+'><div class="suitSample"></div><span>'+t(...c.name)+'</span></button>').join('')+'</div></section>'
 const again=()=>localLooks(d,code,angle,pose)
 panel(who(w)+' · '+t('Free outfits','免費套裝'),h,[[t('Map','地圖'),()=>worldChart(d)],[roleTitle()+' · 5',()=>islandRack(d,0),'primary'],[t('Full wardrobe','所有服飾'),wardrobe]],again)
 const style=key=>dressed(wardrobeBase(),key.repeat(5))
 function display(){
  const el=$('slipModel')
  el.replaceChildren()
  castView(el,style(code),0,angle,pose)
  el.firstChild?.setAttribute('aria-label',name)
 }
 display()
 for(const b of $('localSets').children){
  const id=b.dataset.look
  castView(b.firstChild,style(id),0,0,'still')
  b.firstChild.setAttribute('aria-hidden','true')
  b.onclick=()=>{localLooks(d,id);$('wearPreview').focus({preventScroll:true})}
 }
 $('wearPreview').onclick=()=>clothes(item.key)
 $('patchPreview').onclick=()=>patchDesk(code,again)
 if($('suitAngle'))$('suitAngle').onclick=()=>{angle=(angle+1)%4;display()}
 if($('suitWave'))$('suitWave').onclick=()=>{
  pose=pose==='wave'?'still':'wave'
  $('suitWave').setAttribute('aria-pressed',pose==='wave')
  display()
 }
}
function musicBox(){
 const h='<div class="grid" id="listen">'+Object.entries(trackList()).map(([k,v])=>'<button data-song="'+k+'" aria-pressed="'+(S.score===k)+'" class="'+(S.score===k?'selected':'')+'">♫ '+v+'</button>').join('')+'</div>'
 panel(t('Music box','音樂盒'),h,[[t('Done','完成'),closePanel,'primary']],musicBox)
 for(const b of $('listen').children)b.onclick=()=>{
  if(!liveSetting(b))return
  S.score=b.dataset.song
  if(savePreference()){musicBox();unlock();$('listen').querySelector('.selected').focus()}
 }
}
