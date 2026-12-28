// A local picture postcard. It uses a single snapshot of the room, live
// fitting-room mirrors for the figures and a paper frame. Nothing enters a save.
function castView(el,look,role,angle,pose){
  // Remove the previous outfit or SVG before trying either mirror. A
  // populated pixel mirror must repaint on a guest or costume change too.
  el.replaceChildren()
  if(world.is3d)world.preview(el,look,angle,pose,role)
  if(!el.firstChild){
   if(look?.pilot)return tinyPilots.cameo(el,look.pilot,angle,pose)
   if(look?.guardian)return guardianPortrait(el,look.guardian,angle,pose)
   // Low memory devices can allow the main scene but deny another GL context.
   const painter=world.pixelPreview?world:flatWorld(document.createElement('canvas'),true)
   painter.pixelPreview(el,look,pose,role)
  }
}
function postcardBooth(state){
 const here=sideRoom(S.room)||PAL.self()
 if(!state)state={friend:here&&friendship(here)?9+here.index:crew.on?8:Math.min(6,Math.floor(S.n/3)+1),pose:'still',angle:0,ink:0}
 const names=[t('On my own','個人照'),...npcs.slice(0,6).map(who),t('Dot','點點'),t('P2','玩家二'),...hideaways.map(residentName),S.club?.pet?townLife.petName(S.club.pet):'']
 const friends=[0,...crew.on?[8]:[],1,2,3,4,5,6,...S.n>=3?[7]:[],...hideaways.filter(friendship).map(a=>a.index+9),...S.club?.pet?[19]:[]]
 // The small booth stays a two-person camera. Open Group to seat the
 // whole party, with new neighbours from the shops in the passport.
 const group=!!state.party,roleList=group?friends.slice():friends,hosts=new Map()
 if(group){
  for(const n of npcs.slice(6,8)){
   const id=names.push(who(n))-1
   hosts.set(id,{role:0,look:visitorLook(n)});roleList.push(id)
  }
  for(const room of Object.values(venues)){
   if(!worldClear(room))continue
   const host=keeper(room)
   if(!host.role){
    const id=names.push(host.name)-1
    hosts.set(id,host);roleList.push(id)
   }
  }
 }
 for(const g of skyRescue.known()){
  const id=100+g.i
  names[id]=who(g)
  hosts.set(id,{role:0,look:{guardian:{i:g.i,storm:false}}})
  friends.push(id);if(group)roleList.push(id)
 }
 for(const d of [4,5]){
  const v=flightSchool.get(d)
  for(const guide of [true,false]){
   // The island seal or a pilot flight can invite the local host. A
   // fledgling keeps the exact feather colour and brooch it flew in.
   if(guide?!v.mask&&!S.excursions?.[d-4]&&S.d!==d:!v.mask)continue
   const id=(guide?120:130)+d
   names[id]=guide?islandGuideName(d):flightSchool.pet(d)
   hosts.set(id,{role:0,look:{pilot:tinyPilots.portrait(d,guide)}})
   friends.push(id)
   if(group)roleList.push(id)
  }
 }
 const cards=()=>group?state.party:[state.friend]
 const party=()=>cards().filter(Boolean)
 const opts=(list,id,current)=>'<select id="'+id+'">'+list.map(([k,v])=>'<option value="'+k+'"'+(current===k?' selected':'')+'>'+v+'</option>').join('')+'</select>'
 const poses=[['still',t('Smile','微笑')],['wave',t('Wave','揮手')],['cheer',t('Jump','跳起')],['walk',t('Stroll','散步')],...greetings.poses()]
 if(activeTool(0)||activeTool(1))poses.push(['use',t('Use prop','使用道具')])
 if(S.calm)state.pose='still'
 const styles=()=>group?state.moods.map(q=>S.calm?'still':(q||state.pose)):[state.pose]
 const setGroup=()=>{
  if(group){
   const first=party().find(k=>friends.includes(k))
   state.friend=first||0
   delete state.party;delete state.moods
  }else{
   const unlocked=hideaways.filter(friendship).map(a=>9+a.index)
   const row=[...new Set([state.friend,8,19,...unlocked,1,2,3,4].filter(v=>v&&friends.includes(v)))]
   state.party=[...row.slice(0,3),0]
   state.moods=['','','','']
  }
  postcardBooth(state)
 }
 const groupPick=()=>{
  if(!group)return ''
  const seats=cards().map((k,i)=>{
   const select=(list,id,sel)=>opts(list,id,sel)
   const guest=select(roleList.map(n=>[n,n?names[n]:t('Empty seat','空位')]),'guestPhoto'+i,k)
   const mood=S.calm?'':'<label><span class="visuallyHidden">'+t('Pose ','動作 ')+(i+1)+'</span>'+
    select([['',t('Match me','跟我做')],...poses],'guestMood'+i,state.moods[i])+'</label>'
   return '<div class="photoRow"><b>'+(i+1)+'</b><label><span class="visuallyHidden">'+t('Friend ','朋友 ')+(i+1)+'</span>'+guest+'</label>'+mood+'</div>'
  }).join('')
  return '<div id="photoRowList"><div class="note">'+t('Pick up to four friends. Choose a new face for a seat to swap places. A shop stamp invites its host.','最多可以邀請四位朋友。選擇已入座的朋友可對調位置。收集店舖印章就可以邀請店主。')+'</div>'+seats+'</div>'
 }
 const scene=S.room?roomName(S.room):S.pier?t('Star Pier','星光碼頭'):districtName(S.d)
 const location=scene+(S.room?' · '+districtName(S.d):'')
 const h='<section id="booth"'+(group?' class="partyBooth"':'')+'><div class="photoFrame"><canvas id="memory" width="1280" height="842" role="img"></canvas></div>'+
  '<div class="photoOptions">'+(group?'':'<label>'+t('With','夥伴')+opts(friends.map(i=>[i,names[i]]),'castPick',state.friend)+'</label>')+
  (S.calm?'':'<label>'+(group?t('My pose','我的動作'):t('Pose','動作'))+opts(poses,'postPose',state.pose)+'</label>')+
  (world.is3d?'<label>'+t('Angle','角度')+opts([[0,t('Front','正面')],[.3,t('Together','向內')],[1,t('Profile','側面')],[2,t('Back','背面')]],'postTurn',state.angle)+'</label>':'')+
  '<label>'+t('Frame','相框')+opts([[0,t('Air mail','航空郵件')],[1,t('Honey','蜂蜜')],[2,t('Petal','花瓣')],...farLands.filter(patrol.win).map(w=>[w.d-3,'✦ '+who(w)])],'postPaper',state.ink)+'</label></div>'+
  groupPick()+'<div hidden aria-hidden="true"><div id="sitLeft"></div><div id="sitRight"></div><div id="sitSecond"></div><div id="sitThird"></div><div id="sitLast"></div></div><div id="photoNote" class="note" role="status"></div></section>'
 const redraw=()=>postcardBooth(state)
 panel(t('Photo booth','合照館'),h,[
  [group?t('Pair','雙人照'):t('Group','大合照'),setGroup,'squadPhoto'],[t('Bag','背包'),bag],[t('Explore','繼續探索'),closePanel],[t('Save PNG','儲存圖片'),download,'primary']
 ],redraw)
 const mirrors=[$('sitLeft'),$('sitRight'),$('sitSecond'),$('sitThird'),$('sitLast')]
 const cv=$('memory'),c=cv.getContext('2d'),land=document.createElement('canvas')
 land.width=1232;land.height=686
 world.backdrop(land)
 const stage=document.createElement('canvas')
 stage.width=1280;stage.height=842
 function prepare(){
  const p=stage.getContext('2d')
  const [paper,dark,bright,trim]=[
   ['#fff8e5','#283e5e','#c94944','#2b87ad'],['#fff1bd','#5d312c','#e48b23','#7e4530'],['#fff1ef','#643b5f','#e75483','#7b66a6'],...farLands.map(w=>['#202341','#fff5d5','#ffdc69',w.turf])
  ][state.ink]
  p.fillStyle=paper;p.fillRect(0,0,1280,842)
  for(let j=0;j<2;j++){
   p.save();p.translate(j*1280,j*842);p.rotate(Math.PI*j)
   for(let i=0;i<17;i++){
    p.save();p.translate(66+i*72,0);p.transform(1,0,-.67,1,0,0)
    p.fillStyle=i%2?trim:bright;p.fillRect(0,0,46,13);p.restore()
   }
   for(let i=0;i<12;i++){
    p.save();p.translate(0,32+i*68);p.transform(1,-.63,0,1,0,0)
    p.fillStyle=i%2?bright:trim;p.fillRect(0,0,13,42);p.restore()
   }
   p.restore()
  }
  p.drawImage(land,24,24)
  const grad=p.createLinearGradient(0,265,0,713)
  grad.addColorStop(0,'#fff5d400');grad.addColorStop(.78,partyTint())
  grad.addColorStop(1,paper)
  p.fillStyle=grad;p.fillRect(24,24,1232,688)
  function partyTint(){if(state.ink>=3)return '#1c2451d0';return ['#fff4d7ac','#ffe7a5b8','#ffe1eab8'][state.ink]}
  function label(txt,col,size,x,y,max,align='left'){
   p.fillStyle=col;p.textAlign=align;p.font='900 '+size+'px ui-rounded,"Avenir Next",system-ui,sans-serif'
   p.fillText(txt,x,y,max)
  }
  if(state.ink>=3){
   const w=beyond(state.ink+3)
   p.fillStyle=w.deep+'53';p.fillRect(24,24,1232,690)
   for(let side of [0,1])for(let j=0;j<(side?2:4);j++){
    const x=side?972-j*100:97+j*108,y=83+(j%2===0?27:81)
    p.fillStyle=bright;p.fillRect(x-2,20,4,y+45)
    p.fillStyle=j%2?w.roof:w.bright;p.beginPath();p.ellipse(x,y,36,49,0,0,Math.PI*2);p.fill()
    p.fillStyle=bright
    for(let i of [-1,0,1])p.fillRect(x-29,y+i*32-3,58,6)
    p.fillRect(x-5,y+38,10,38)
    p.fillStyle=paper;p.fillRect(x-9,y-13,18,26)
    p.fillStyle=bright;p.fillRect(x-5,y-9,10,18)
   }
  }
  // The ink stamp and wavy cancellation mark are painted into the PNG too.
  p.save();p.translate(1131,128);p.rotate(.18)
  p.fillStyle=paper;p.beginPath();p.arc(0,0,79,0,Math.PI*2);p.fill()
  p.lineWidth=5;p.strokeStyle=bright
  for(let r of [67,58]){p.beginPath();p.arc(0,0,r,0,Math.PI*2);p.stroke()}
  p.lineJoin='round'
  for(const [dx,dy,col] of [[-38,2,trim],[34,2,bright]]){
   p.fillStyle=col;p.beginPath();p.moveTo(-4,-43);p.lineTo(dx,dy);p.lineTo(1,42);p.closePath();p.fill()
  }
  p.strokeStyle=dark;p.lineWidth=4;p.beginPath();p.moveTo(-4,-43);p.lineTo(-38,2);p.lineTo(1,42);p.lineTo(34,2);p.closePath();p.stroke()
  p.beginPath();p.moveTo(-38,2);p.lineTo(34,2);p.stroke()
  p.restore()
  label(scene,dark,52,50,788,646)
  label(t('KITEPOST BAY','風箏灣')+'   /   '+String(S.d+1).padStart(2,'0'),bright,28,1229,755,468,'right')
  const list=party().map(v=>names[v])
  const groupName=t('You','你')+' · '+list.join(' · ')
  label(group&&list.length?groupName:!group&&state.friend?t('You & ','你和')+names[state.friend]:t('Wish you were here!','好想與你同遊！'),dark,list.length>2?29:35,1229,799,497,'right')
 }
 function seat(){
  const seats=cards(),posesFor=styles(),size=party().length
  const poseName=k=>poses.find(p=>p[0]===k)[1]
  const alt=[location,t('You','你')+' · '+poseName(state.pose)]
  for(const el of mirrors)el.replaceChildren()
  castView(mirrors[0],festival.dress(lifeStyle(),0),0,size>1&&state.angle===.3?0:state.angle,state.pose)
  let number=0
  for(const [i,k] of seats.entries()){
   if(!k)continue
   const host=hosts.get(k)
   const look=host?.look||(k===19?{kitFox:bayFox.wardrobe()}:k>=9?{little:k-9}:k===8?festival.dress(crew.look(),1):lifeStyle())
   const role=host?.role??(k>=8?0:k)
   const side=number++%2?-1:1
   castView(mirrors[i+1],look,role,-state.angle*side,posesFor[i])
   alt.push(names[k]+' · '+poseName(posesFor[i]))
  }
  cv.setAttribute('aria-label',alt.join(' / '))
  prepare();paint()
 }
 function paint(){
  c.drawImage(stage,0,0)
  function add(el,center,scale=1,foot=686){
   const tile=el?.firstChild
   if(!tile)return
   const pixel=tile.width<90,bird=cards()[mirrors.indexOf(el)-1]===7
   const w=(tile.width===144?491:pixel?(bird?506:651):580)*scale,h=w*tile.height/tile.width
   c.save();c.imageSmoothingEnabled=!pixel&&tile.width!==144
   c.shadowColor='#5133306f';c.shadowBlur=14;c.shadowOffsetY=9
   c.drawImage(tile,center-w/2,foot-h*(pixel?.888:.915),w,h)
   c.restore()
  }
  const others=mirrors.slice(1).filter(el=>el.firstChild)
  const n=others.length
  if(n<=1){
   add(mirrors[0],n?428:640)
   if(n)add(others[0],852)
  }else{
   // Stagger the wings of the group, so wide hats stay clear of the
   // frame. The courier and the first guest always get the front row.
   const places=[
    [[640,.87,691],[975,.75,646],[305,.75,646]],
    [[489,.72,691],[791,.72,691],[199,.627,627],[1081,.627,627]],
    [[640,.65,694],[880,.574,672],[400,.574,672],[1108,.525,613],[172,.525,613]]
   ][n-2]
   const row=[mirrors[0],...others]
   for(let i=n;i>=0;i--)add(row[i],...places[i])
  }
 }
 let last=0
 function step(ms){
  if(!cv.isConnected||!modal.open)return
  if((state.pose!=='still'||group&&state.moods.some(p=>p&&p!=='still'))&&ms-last>=40){paint();last=ms}
  requestAnimationFrame(step)
 }
 function download(){
  paint()
  const a=document.createElement('a')
  a.href=cv.toDataURL('image/png')
  a.download='Kitepost-'+(S.room||'island-'+(S.d+1))+'-'+(group?'group':state.friend)+'.png'
  a.click();sfx('got')
  const pic=document.createElement('img')
  pic.src=a.href;pic.alt=cv.getAttribute('aria-label')
  $('photoNote').replaceChildren(t('Keep the PNG or press and hold this copy.','保留 PNG 圖片，或長按這張副本。'),pic)
  $('photoNote').scrollIntoView({block:'nearest'})
 }
 for(const [id,key] of [['castPick','friend'],['postPose','pose'],['postTurn','angle'],['postPaper','ink']]){
  const field=$(id)
  if(field)field.onchange=()=>{
   $('photoNote').replaceChildren()
   state[key]=key==='pose'?field.value:+field.value
   if(key==='ink'){prepare();paint()}else seat()
  }
 }
 if(group){
  const update=()=>{
   $('photoNote').replaceChildren()
   for(const [i,k] of cards().entries()){
    $('guestPhoto'+i).value=String(k)
    const el=$('guestMood'+i)
    if(el){el.value=state.moods[i];el.disabled=!k}
   }
   seat()
  }
  for(let i=0;i<4;i++){
   $('guestPhoto'+i).onchange=()=>{
    const k=+$('guestPhoto'+i).value,j=k?cards().indexOf(k):-1
    if(j>=0&&j!==i){
     state.party[j]=state.party[i]
     ;[state.moods[j],state.moods[i]]=[state.moods[i],state.moods[j]]
    }
    state.party[i]=k
    if(!k)state.moods[i]=''
    update()
   }
   if(!S.calm)$('guestMood'+i).onchange=()=>{state.moods[i]=$('guestMood'+i).value;update()}
  }
  update()
 }else seat()
 if(!S.calm)requestAnimationFrame(step)
}
