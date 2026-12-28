// One spread per island. Every stitch represents a saved part of an
// existing activity. No duplicate counters, payment or new records.
const portBook=(()=>{
 const title=()=>t('Island passport','小島護照')
 const tabs=()=>[t('Doors','門牌'),t('Explore','探索'),t('Play','遊戲')]
 const current=()=>dayTrip()?S.d-6:0
 const warm=i=>hideaways[i]
 const meter=(row)=>row.n+'/'+row.max
 const binary=v=>v?1:0
 const pages=()=>farLands.map((_,i)=>entries(i))
 const sum=list=>list.reduce((v,r)=>v+r.n,0)
 const maximum=list=>list.reduce((v,r)=>v+r.max,0)
 const full=r=>r.n===r.max
 const state=list=>sum(list)+'/'+maximum(list)
 const spread=i=>state(entries(i))
 function duoMenu(w,name,rules,go){
  const act=()=>{if(!crew.on)crew.join();go()}
  const open=()=>duoMenu(w,name,rules,go)
  const line=crew.on?t('Meet in the plaza','廣場集合'):t('Join as P2','玩家二加入')
  panel(name,'<article class="passMeet">'+reliefArt.img(w)+'<b>'+who(w)+' · 2P</b></article>'+rules,[
   [title(),()=>book(w.d-6,2)],[t('Pick P2','挑選玩家二'),crew.menu],[line,act,'primary']
  ],open)
 }
 function entries(i){
  const w=farLands[i],d=w.d,a=warm(i),p=fieldPaths[i],y=yardAt(d)
  const trip=deliveryCount(w),creatures=fieldCount(p)
  const finished=friendship(a),values=roomChoices(a)
  const wishes=finished?3:a.props.filter((v,j)=>values[j]===v.wish).length
  const sky=skyRescue.rescued(i)
  const rows=[]
  const add=(group,id,name,detail,n,max,go,pair=false)=>rows.push({w,i,group,id,name,detail,n,max,go,pair})
  w.rooms.forEach(r=>add(0,r.id,who(r),venueLabel(r),binary(worldClear(r)),1,()=>visitVenue(r,true),['guard','type'].includes(r.game)))
  add(0,'mail',t('Island delivery','島上送遞'),parcelName(w),trip,3,()=>trip===3?parcelGuide(w):goParcel(w.rooms[trip]))
  add(1,'friend',residentName(a)+' · '+who(a),t('Three wishes','三個心願'),wishes,3,()=>findHideout(a))
  add(1,'charm',outings.title(),finished?who(charmPlans[i]):t('First, help ','先幫幫')+residentName(a),outings.progress(a).length,3,()=>finished?outings.book(a):findHideout(a))
  add(1,'trail',who(p),journalName(),creatures,3,()=>creatures===3?fieldJournal(d):findTrailClue(p,p.notes.findIndex(n=>!observed(n))))
  add(1,'yard',who(y),floatTitle(y),floatCount(y),5,()=>festival.guide(y))
  add(1,'words',islandNotes.title(),t('Find the Aa pictures','找一找 Aa 插圖'),islandNotes.total(i),10,()=>islandNotes.book(i))
  const play=streetStage.pair(d).find(p=>!streetStage.end(p))
  add(2,'play',streetStage.name(),play?who(play):t('Two shows','兩齣短劇'),streetStage.count(d),2,()=>play?streetStage.visit(play):streetStage.shows(d))
  add(2,'ship',seaMail.boatName(w),t('Sail to ','開往')+districtName(boatRoute(d)),binary(seaMail.visited(w)),1,()=>travel(d,seaMail.desk))
  const twin=t('Twin stars','雙子星')
  const note=t('Stand on both stars at once. P1 goes to red, P2 goes to blue. Walk or tap your own star.','兩人同時站在星星上。玩家一踩紅星，玩家二踩藍星。走過去或輕點自己的星星。')
  add(2,'stars',twin,t('Gold kite trim','風箏金邊'),binary(S.tandems?.includes(w.id)),1,()=>duoMenu(w,twin,'<p>'+note+'</p>',()=>travel(d,()=>toast('P1 ●　+　P2 ◆'))),true)
  add(2,'guard',patrol.title(),t('Three waves of ink imps','三波墨魔'),binary(patrol.win(w)),1,()=>duoMenu(w,patrol.title(),patrol.rules(),()=>patrol.visit(w)),true)
  add(2,'flight',skyRescue.title(),who(guardianBook[i]),binary(sky&1)+binary(sky&2),2,()=>skyRescue.book(i,sky===1),true)
  return rows
 }
 function badge(n=48){
  return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 58 56" fill="none"><g transform="rotate(-9 29 28)" stroke="#522d32" stroke-width="2.3" stroke-linejoin="round">'+
   '<rect x="9" y="4" width="39" height="49" rx="6" fill="#da8542"/><rect x="10" y="5" width="40" height="44" rx="4" fill="#ffedba"/>'+
   '<rect x="8" y="2" width="40" height="43" rx="6" fill="#126d74"/><path d="M15 3v41M20 36h21" stroke="#f3a746"/>'+
   '<circle cx="31" cy="21" r="10.5" fill="#8adbe6" stroke="#ffc44b"/><path d="M25 13l8 4 3 6-5 1-3 5-3-6 2-3-4-2Z" fill="#ffe97d" stroke="none"/>'+
   '<path d="M43 24l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#ffcf3b"/></g></svg>'
 }
 const link=()=>'<button id="myPassport" aria-keyshortcuts="5">'+badge(54)+'<span>'+title()+'<small>'+t('Find your next stop','尋找下一站')+'</small></span><b>'+state(pages().flat())+'　›</b></button>'
 const seal=(r,n=57)=>{
  const {id,w,i}=r
  if(id==='mail'||id==='stars')return pennantIcon(w,n)
  if(id==='play')return streetStage.wheel(full(r),n)
  if(id==='guard')return lightIcon(w,n)
  if(id==='ship')return '<img width="'+n+'" alt="" src="'+boatPicture(w,.217,full(r)).toDataURL()+'">'
  if(id==='flight')return skyRescue.tile(i,!r.n)
  if(id==='trail')return fieldStamp(fieldPaths[i].notes[Math.min(2,r.n)],n)
  if(id==='words')return islandNotes.picture((pocketStories[i].find(a=>!islandNotes.learned(a))||pocketStories[i][9]).word,n)
  if(id==='charm')return '<img alt="" width="'+n+'" src="'+roleImage(roleOutfits(w.d)[2],'held')+'">'
  if(id==='yard'){
   const tile=document.createElement('canvas')
   tile.width=tile.height=144
   portPixels(tile.getContext('2d'),null,null,72,123,{floatJob:yardAt(w.d),parts:floatParts(yardAt(w.d))})
   return '<img alt="" width="'+n+'" src="'+tile.toDataURL()+'">'
  }
  if(id==='friend')return '<img alt="" width="'+n+'" src="'+roleImage(roleOutfits(w.d)[3],'hat')+'">'
  return portSeal(venues[id],n)
 }
 function book(i=current(),tab,focus){
  const all=pages(),rows=all[i],w=farLands[i],v=teaStories[i]
  const complete=rows.every(full)
  const available=r=>!full(r)&&(!r.pair||crew.on)
  const first=rows.find(available)||rows.find(r=>!full(r))
  if(tab==null)tab=first?.group??0
  const section=n=>entries=>entries.filter(a=>a.group===n)
  const active=section(tab)(rows)
  const pick=active.find(available)||first
  const next=farLands.map((_,j)=>(j+i+1)%10).find(n=>!all[n].every(full))
  const select=all.map((rows,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+who(farLands[j])+' · '+state(rows)+'</option>').join('')
  const name=title()+' · '+state(all.flat())
  const tabList=tabs().map((txt,n)=>{
   const list=section(n)(rows)
   return '<button data-page-tab="'+n+'" aria-pressed="'+(n===tab)+'">'+txt+'<small>'+(list.every(full)?'✓ ':'')+state(list)+'</small></button>'
  }).join('')
  const printed=active.map(r=>{
   const dots=Array.from({length:r.max},(_,n)=>'<i class="'+(n<r.n?'sewn':'')+'"></i>').join('')
   return '<button data-page-stamp="'+r.id+'" class="'+(full(r)?'inked':'')+'"><span class="passArt">'+seal(r)+'</span>'+
    '<span class="passName">'+r.name+'<small>'+(r.pair?'<b>2P</b> ':'')+r.detail+'</small>'+
    '<span class="passStitch" aria-hidden="true">'+dots+'</span></span><b>'+(full(r)?'✓ ':r.max===1?'›':meter(r))+'</b></button>'
  }).join('')
  const note=t('One stitch for each find or step. Pick a picture to follow the route.','每完成一步或找到一件物品，就縫上一針。點圖案出發吧。')
  const card='<div class="portPage" style="--sea:'+w.floor+'"><div class="pagePicks">'+
   '<button id="bookPrev" aria-label="'+t('Previous island','上一個島')+'">‹</button>'+
   '<label class="pocketChoice"><span aria-hidden="true">'+who(w)+' · '+state(rows)+' ▾</span><select id="bookPick" aria-label="'+t('Island','島嶼')+'">'+select+'</select></label>'+
   '<button id="bookNext" aria-label="'+t('Next island','下一個島')+'">›</button></div>'+
   '<div class="stampBook"><div class="passportCover">'+
    '<button id="passMap" aria-label="'+t('Map','地圖')+' · '+who(w)+'">'+reliefArt.img(w)+'<span>'+String(i+1).padStart(2,'0')+' / 10</span><b>'+t('Map','地圖')+' ›</b></button>'+
    '<p>'+(complete?t('Every stitch in place!','每一針都縫好了！'):note)+'</p>'+
    '<button id="passTea">'+dayPlans.picture(5*i+4,57)+'<span>'+who(v)+'<small>'+residentName(warm(i))+' · '+dayPlans.cue(i)+'</small></span><b>›</b></button>'+
    '<button id="portCertificate">'+badge(42)+t('Keep a copy','儲存紀念頁')+'</button></div>'+
    '<div class="passportRows"><div class="passportTabs">'+tabList+'</div><div class="passList">'+printed+'</div></div></div>'+
   '<div id="passportPrint"></div></div>'
  const last=()=>{
   if(pick)return pick.go()
   if(next!=null)return book(next)
   return dayPlans.seat(i)
  }
  const go=pick?t('Next stop','下一站'):next!=null?t('Next island','下一島'):dayPlans.sit()
  panel(name,card,[[t('Bag','背包'),bag],[t('10 worlds','十個世界'),()=>worldChart()],[go,last,'primary']],()=>book(i,tab))
  $('bookPick').onchange=e=>book(+e.target.value,tab,'bookPick')
  $('bookPrev').onclick=()=>book((i+9)%10,tab,'bookPrev')
  $('bookNext').onclick=()=>book((i+1)%10,tab,'bookNext')
  $('passMap').onclick=()=>worldChart(w.d)
  $('passTea').onclick=()=>dayPlans.book(i)
  $('portCertificate').onclick=()=>keepPage(i,rows)
  for(const b of $('body').querySelectorAll('[data-page-tab]'))b.onclick=()=>book(i,+b.dataset.pageTab,b.dataset.pageTab)
  for(const b of $('body').querySelectorAll('[data-page-stamp]'))b.onclick=active.find(r=>r.id===b.dataset.pageStamp).go
  if(focus!=null){
   const b=$(focus)||$('body').querySelector('[data-page-tab="'+focus+'"]')
   b?.focus({preventScroll:true})
   if(Number.isInteger(+focus))b?.scrollIntoView({block:'nearest'})
  }
 }

 function keepPage(i,rows){
  const holder=$('passportPrint')
  if(!holder||!modal.open)return
  const w=farLands[i],a=warm(i),all=rows.every(full)
  const scene=$('passMap').querySelector('img')
  if(!scene.complete){
   scene.onload=()=>{if(holder===$('passportPrint'))keepPage(i,rows)}
   return
  }
  const cv=document.createElement('canvas')
  cv.width=1650;cv.height=1130
  const c=cv.getContext('2d'),{box,line,star,oval}=teaInk(c)
  const cream='#ffefc0',navy='#383047',ink='#3f3037',green='#0d7163',honey='#ffb33c'
  const print=(text,x,y,size,width,pigment=ink)=>{
   c.fillStyle=pigment
   c.font='bold '+size+'px system-ui, sans-serif'
   c.fillText(text,x,y,width)
  }
  const stitch=(x,y,u,v,n,col)=>{c.setLineDash([9,8]);line(col,x,y,u,v,n);c.setLineDash([])}
  box(navy,0,0,1650,1130);box(w.deep,9,9,1632,1112)
  box(cream,22,22,1606,1086);box('#fff7e2',789,22,839,1086)
  box('#c17647',772,22,12,1086)
  stitch(778,29,778,1092,5,cream)
  for(let j=0;j<12;j++){
   const y=90+j*86
   oval('#673a33',747,y,10);oval('#673a33',807,y,10)
   line('#e39b35',746,y,808,y,11);line('#f9da75',746,y-2,808,y-2,4)
  }
  for(let j=0;j<26;j++){
   const hue=['#dc5f49','#ffebbe','#388da6','#ffebbe'][j%4]
   box(hue,42+j*26,45,26,14)
  }
  const x=72
  print(t('KITEPOST BAY','風箏灣')+'　 /　'+title(),x,117,31,596,green)
  print(who(w),x,193,60,566)
  print(String(i+1).padStart(2,'0'),619,194,47,71,'#b84432')
  box('#ab6233',60,230,644,574)
  box(w.floor,68,238,628,558)
  c.drawImage(scene,73,241,620,424)
  box('#fff6dd',68,691,628,104)
  const people=[lifeStyle(),{little:i},...(crew.on?[crew.look()]:[])]
  const parent=document.createElement('div')
  parent.hidden=true;holder.append(parent)
  for(const [j,look] of people.entries()){
   castView(parent,look,0,j===0?.12:j===1&&crew.on?0:-.12,'still')
   const tile=parent.firstChild
   const z=crew.on?295:332
   const cx=crew.on?190+j*197:259+241*j
   c.imageSmoothingEnabled=tile.width>150
   c.drawImage(tile,cx-z/2,763-z,z,z)
  }
  parent.remove()
  c.imageSmoothingEnabled=true
  print(residentName(a)+'  ♥  '+t(a.animal,a.species),74,875,34,497)
  print((crew.on?'2P':'1P'),604,876,39,84,green)
  stitch(77,902,688,902,3,'#ce9960')
  for(const b of teaStories[i].steps){
   const left=x+b.j*125
   c.globalAlpha=dayPlans.stop(b).ready?1:.273
   c.drawImage(dayPlans.card(b.id),left,930,112,112)
   c.globalAlpha=1
   if(dayPlans.stop(b).ready)star(left+96,1025,19,honey)
  }
  print(who(teaStories[i]),x,1080,28,484,green)
  print(dayPlans.cue(i),536,1080,28,165,green)
  const groups=tabs()
  let y=76
  for(let j=0;j<3;j++){
   const list=rows.filter(r=>r.group===j)
   box(j===2?'#dcecf9':j?'#d7efc9':'#ffe0a1',852,y-33,722,51)
   print(groups[j],873,y+4,30,442)
   print(state(list),1450,y+4,30,113,green)
   y+=63
   for(const r of list){
    if(full(r))star(887,y-9,18,honey)
    else oval('#eacda5',887,y-10,11)
    print((r.pair?'2P  ':'')+r.name,926,y,26,303,full(r)?green:ink)
    for(let n=0;n<r.max;n++){
     oval('#784531',1273+18*n,y-8,8)
     oval(n<r.n?green:cream,1273+18*n,y-8,6)
    }
    print(meter(r),1472,y,23,82)
    y+=49
   }
   y+=24
  }
  stitch(860,1011,1570,1011,3,'#c18956')
  print(all?t('Every stitch in place!','每一針都縫好了！'):t('My island stitches','我的小島針步'),866,1071,35,522,green)
  print(state(rows),1412,1071,43,152,all?'#a24434':ink)
  const link=document.createElement('a')
  link.download='Kitepost-Passport-'+w.id+'.png'
  link.href=cv.toDataURL('image/png')
  link.click();sfx('got')
  const paper=document.createElement('img')
  paper.src=link.href;paper.alt=who(w)+' · '+state(rows)
  holder.replaceChildren(t('Keep the PNG or press and hold the page.','保存 PNG 或長按紀念頁。'),paper)
  holder.scrollIntoView({block:'nearest'})
 }
 return {title,link,book,entries,state,spread,badge}
})()
