// The first player to press Share can wait as long as they like, change
// their mind, or trade seats. A shared dish counts for the whole table.
function teaParty(i,g){
 const v=teaStories[i],w=farLands[i],a=hideaways[i],host=residentName(a),duo=crew.on
 const count=duo?2:1,n=dayPlans.count(i)
 const ready=v.steps.map(b=>dayPlans.stop(b).ready)
 const eligible=[0,...v.steps.filter(b=>ready[b.j]).map(b=>b.j+1)]
 const textTea=()=>t('Welcome tea','迎賓茶')
 const label=k=>k?who(v.steps[k-1]):textTea()
 const pic=k=>k?dayPlans.picture(v.steps[k-1].id,48):teaSign()
 const word=p=>'P'+(p+1)
 const mapButtons=teaSet.spots.map(([x,z],j)=>{
  const [u,h]=teaSet.place(x,1.733,z)
  return '<button data-plate="'+(j+1)+'" style="left:'+u/12.8+'%;top:'+h/7.2+'%" aria-label="'+label(j+1)+' · '+(ready[j]?t('Pick','選擇'):t('Find it','去尋找'))+'"></button>'
 }).join('')
 if(!g)g={picks:[0,0],waiting:[false,false],orders:[0,0,0],shared:0,reply:[],last:-1,celebrate:false}
 Object.assign(g,{v,w,i,seats:teaSet.seats(i,duo),duo,ready,phase:S.islandSky||0})
 const required=eligible.reduce((mask,k)=>mask|(1<<k),0)
 const left=()=>eligible.filter(k=>!(g.shared&(1<<k)))
 const places=ready.reduce((a,b)=>a+Number(b),0)
 const again=()=>teaParty(i,g)
 const labels=[t('Previous treat','上一款茶點'),t('Next treat','下一款茶點')]
 const control=p=>'<div class="teaControl seat'+p+'"><span class="teaNames" id="teaP'+p+'"></span>'+
  '<div class="teaOrder">'+(places?'<button data-choose="'+p+'-" aria-label="'+word(p)+' · '+labels[0]+'">‹</button>':'')+
  '<button data-offer="'+p+'"></button>'+
  (places?'<button data-choose="'+p+'+" aria-label="'+word(p)+' · '+labels[1]+'">›</button>':'')+'</div></div>'
 const html='<section id="teaStage" style="--paper:'+w.floor+'"><div id="teaGarden">'+
  '<canvas id="teaCanvas" width="1280" height="720" role="img" aria-label="'+host+' · '+who(v)+' · '+dayPlans.cue(i)+'"></canvas>'+mapButtons+'</div>'+
  '<div id="teaLine" role="status"></div>'+
  '<div id="teaControls">'+control(0)+(duo?control(1):'')+'</div>'+
  '<div class="teaTip">'+(duo?t('Both press Share. P1 uses A D and E. P2 uses ← → and /.','兩人都按分享。玩家一用 A D 和 E，玩家二用 ← → 和 /。'):t('Pick with A D. Share with E. A friend can join too.','按 A D 挑選，E 分享。朋友也可以一起來。'))+' '+
  (n<5?t('Open an envelope to find a missing treat.','打開信封就能找到未收集的茶點。'):'')+'</div><div id="teaPrint"></div></section>'
 const actions=[
  [dayPlans.title(),()=>dayPlans.book(i)],
  ...(duo?[]:[[t('Invite P2','邀請玩家二'),()=>{crew.join('k');g.waiting=[false,false];g.orders=[0,0,0];g.last=-1;again()}]]),
  [t('Save photo','儲存合照'),download,'primary']
 ]
 panel(host+' · '+who(v),html,actions,again)
 $('title').innerHTML=host+' · <span class="teaLong">'+who(v)+'</span><span class="teaShort">'+n+'/5</span>'
 const stage=$('teaStage'),canvas=$('teaCanvas'),context=canvas.getContext('2d')
 const garden=teaGarden(g)
 const show=world.teahouse?.(g)||paperTea(g)
 const began=performance.now()
 const owner=S,chair=slot
 const active=()=>stage.isConnected&&modal.open&&!ended&&S===owner&&chair===slot
 let ended=false,prev=-1,elapsed=0
 padFocus=false
 stage.dispose=()=>{
  if(!ended){ended=true;show.dispose()}
 }
 if(skyRescue.rescued(i)&&!g.spirit)g.spirit=guardianStamp({i,storm:false})
 const target=()=>duo&&g.waiting[0]?1:0
 const clock=(still=false)=>{
  const calm=S.calm||still
  const age=g.last<0?-1:calm?1.914:(elapsed-g.last)*.001
  return {actorTime:calm?0:elapsed*.001,age,calm}
 }
 function draw(freeze=false){
  if(!active())return
  const frame=clock(freeze)
  const moods=g.seats.map((_,index)=>teaSet.mood(g,index,frame))
  context.drawImage(garden,0,0)
  show.paint(context,frame,moods)
  teaFrame(context,g,frame,moods)
 }
 function tick(time){
  if(!active())return stage.dispose()
  if(preferences.open)prev=time
  if(time-prev>40){
   elapsed+=Math.min(115,time-prev);prev=time
   draw()
  }
  requestAnimationFrame(tick)
 }
 function tell(){
  const remaining=left()
  const msg=g.reply.length?g.reply.map(k=>t(...teaTalk[i][k])).join(' '):n===5?t(v.final,v.ending):t(v.opening,v.hello)
  const progress=g.celebrate?t('The whole table shared!','全桌都分享過了！'):
   remaining.length?t('Try ','試試')+label(remaining[0]):t('All served!','大家都品嚐過了！')
  const invite=duo&&g.waiting.some(Boolean)?word(target())+' · '+t('Your turn','到你分享'):progress
  $('teaLine').innerHTML='<div><b>'+host+'</b>　'+msg+'</div><small>'+invite+'　'+(eligible.length-remaining.length)+'/'+eligible.length+'</small>'
  for(let p=0;p<count;p++){
   const k=g.picks[p],mark=(g.shared&(1<<k))!==0,ready=g.waiting[p]
   const el=stage.querySelector('[data-offer="'+p+'"]')
   $('teaP'+p).innerHTML='<b>'+word(p)+'</b> '+label(k)+(mark?' ✓':'')
   el.innerHTML=pic(k)+'<span>'+(ready?t('Ready!','準備好！'):t('Share','分享'))+' <kbd>'+(p?'/':'E')+'</kbd></span>'
   el.setAttribute('aria-label',word(p)+' · '+label(k)+' · '+(ready?t('Change','更改'):t('Share','分享')))
   el.setAttribute('aria-pressed',String(ready))
  }
  for(const b of stage.querySelectorAll('[data-plate]')){
   const k=+b.dataset.plate
   const p=g.picks.slice(0,count).reduce((a,v,i)=>v===k?a+word(i):a,'')
   const ok=ready[k-1]
   b.innerHTML='<span class="'+(!ok?'teaFind':p?'teaChosen':'')+'">'+(ok?p||k:'?')+'</span>'
   b.setAttribute('aria-pressed',String(!!p))
   b.title=label(k)
  }
 }
 function take(p,k){
  if(!active()||preferences.open||p>=count||!eligible.includes(k))return
  g.waiting[p]=false
  g.picks[p]=k
  tell()
 }
 function next(p,dir){
  const at=eligible.indexOf(g.picks[p])
  take(p,eligible[(at+dir+eligible.length)%eligible.length])
 }
 function offer(p){
  if(!active()||preferences.open||p>=count)return
  g.waiting[p]=!g.waiting[p]
  if(g.waiting.slice(0,count).every(Boolean)){
   g.orders=[g.picks[0],g.picks[p],g.picks[1]]
   g.reply=[...new Set(g.picks.slice(0,count))]
   for(const dish of g.reply)g.shared|=1<<dish
   g.waiting=[false,false]
   g.last=elapsed
   g.celebrate=places===5&&g.shared===required
   sfx('got')
   draw()
  }
  tell()
 }
 sharedKeys(stage,'[data-offer],[data-choose]',active,b=>{
  if(b.dataset.offer!==undefined)return offer(+b.dataset.offer)
  const [p,d]=b.dataset.choose
  next(+p,d==='+'?1:-1)
 })
 for(const b of stage.querySelectorAll('[data-plate]')){
  const k=+b.dataset.plate
  b.onclick=()=>{if(active()&&!preferences.open)ready[k-1]?take(target(),k):dayPlans.book(i,k-1)}
 }
 stage.key=k=>{
  const key=['a','d','e','arrowleft','arrowright','/'].indexOf(k)
  if(key<0)return false
  const p=duo&&key>=3?1:0
  if(key%3===2)offer(p)
  else next(p,key%3?1:-1)
  return true
 }
 stage.pad=(p,press)=>{
  if(p>=count)return false
  if(press(14)||press(18))next(p,-1)
  else if(press(15)||press(19))next(p,1)
  else if(press(0))offer(p)
  else return false
  return true
 }
 function download(){
  if(!active())return
  draw(true)
  const print=teaPostcard(canvas,g)
  const link=document.createElement('a')
  link.download='Kitepost-Tea-'+w.id+'.png'
  link.href=print.toDataURL('image/png')
  link.click();sfx('got')
  const image=document.createElement('img')
  image.alt=host+' · '+who(v);image.src=link.href
  $('teaPrint').replaceChildren(t('Keep the PNG or press and hold your photo.','保留 PNG 圖檔或長按合照。'),image)
  $('teaPrint').scrollIntoView({block:'nearest'})
 }
 if(g.last>=0)g.last=0
 tell();draw()
 prev=began
 if(!S.calm)requestAnimationFrame(tick)
}

function teaSign(){
 return '<svg aria-hidden="true" viewBox="0 0 60 60" width="48" height="48"><g stroke="#682e2a" stroke-width="2.5">'+
 '<ellipse fill="#ffd272" cx="29" cy="49" rx="24" ry="6"/><ellipse fill="#f9bc59" cx="44" cy="31" rx="12" ry="9"/>'+
 '<path fill="#69cca3" d="M9 21h39l-3 19q-2 10-14 10h-5q-12 0-14-10z"/><ellipse fill="#ffefbe" cx="28.5" cy="21" rx="19.5" ry="6"/>'+
 '<ellipse fill="#a64d27" stroke="none" cx="29" cy="21" rx="15" ry="3"/><path fill="#ffe790" stroke="none" d="M29 33c-6-7-15 0 0 11 15-11 6-18 0-11z"/>'+
 '<path fill="none" stroke-linecap="round" d="M24 14q5-3 1-6t1-5m8 11q5-3 0-7"/></g></svg>'
}

function teaPostcard(cv,g){
 const snap=document.createElement('canvas')
 snap.width=1344;snap.height=895
 const c=snap.getContext('2d')
 const {box,line,star}=teaInk(c)
 box('#fff2c8',0,0,1344,895)
 box('#69392e',27,27,1290,730)
 c.drawImage(cv,32,32)
 for(let x=0;x<1344;x+=31){
  box(g.w.bright,x,9,17,6)
  box(g.w.deep,1344-x-15,880,17,6)
 }
 const host=residentName(hideaways[g.i])
 c.fillStyle='#562f37'
 c.font='bold 43px system-ui, sans-serif'
 c.fillText(who(g.v),45,811,800)
 c.font='bold 29px system-ui, sans-serif'
 c.fillStyle='#126659'
 c.fillText(host+' · '+who(g.w)+'　 /　'+t('Kitepost Bay','風箏灣'),47,855,816)
 line('#e0923c',889,776,889,859,3)
 for(let j=0;j<5;j++){
  if(g.ready[j])c.drawImage(dayPlans.card(g.v.steps[j].id),906+80*j,771,84,84)
  else star(942+80*j,814,21,'#e5b884')
  if(g.shared&(1<<(j+1)))star(963+80*j,844,13,'#f17833')
 }
 if(g.celebrate)for(const u of [-1,1])star(672+u*626,49,34,'#ffce2e')
 return snap
}
