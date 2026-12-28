// Invitations tie a few short visits together. A completed dish is always
// available at a tea party. No food is consumed from the bag or the bakery.
const dayPlans=(()=>{
 const title=()=>t('Tea invitations','茶會邀請')
 const sit=()=>t('Sit down','入座')
 const cache=new Map()
 function card(id){
  if(cache.has(id))return cache.get(id)
  const c=document.createElement('canvas')
  c.width=c.height=144
  portPixels(c.getContext('2d'),null,null,72,123,{dish:id})
  cache.set(id,c)
  return c
 }
 const picture=(id,n=66)=>'<img width="'+n+'" height="'+n+'" alt="" src="'+card(id).toDataURL()+'">'
 function stop(b){
  const {key,i}=b,w=farLands[i]
  if(key.startsWith('door')){
   const r=w.rooms[+key[4]]
   return {ready:!!worldClear(r),where:who(r)+' · '+venueLabel(r),go:()=>visitVenue(r,true)}
  }
  if(key==='trail'){
   const p=fieldPaths[i],n=fieldCount(p)
   return {ready:n===3,where:who(p)+' · '+n+'/3',go:()=>findTrailClue(p,Math.max(0,p.notes.findIndex(n=>!observed(n))))}
  }
  if(key==='wishes'){
   const a=hideaways[i],ready=friendship(a),v=roomChoices(a)
   const n=ready?3:a.props.filter((p,j)=>p.wish===v[j]).length
   return {ready,where:who(a)+' · '+t('Wishes','心願')+' '+n+'/3',go:()=>findHideout(a)}
  }
  if(key==='float'){
   const p=yardAt(w.d)
   return {ready:floatReady(p),where:who(p)+' · '+floatTitle(p)+' '+floatCount(p)+'/5',go:()=>festival.guide(p)}
  }
  if(key==='mail'){
   const n=deliveryCount(w)
   return {ready:n===3,where:t('Island delivery','島上送遞')+' · '+parcelName(w)+' '+n+'/3',go:()=>n===3?parcelGuide(w):goParcel(w.rooms[n])}
  }
  const a=pocketStories[i].find(a=>a.word===key)
  return {ready:islandNotes.learned(a),where:(a.r?who(a.r):t('Pier','碼頭'))+' · Aa '+a.word,go:()=>islandNotes.visit(a)}
 }
 const count=i=>teaStories[i].steps.filter(b=>stop(b).ready).length
 const all=()=>teaStories.reduce((sum,v)=>sum+count(v.i),0)
 const here=()=>dayTrip()?S.d-6:0
 const cue=i=>t('Tea','茶會')+' '+count(i)+'/5'
 const link=i=>'<button class="dayLink" id="dayLink">'+picture(i*5+2,51)+'<span>'+residentName(hideaways[i])+' · '+who(teaStories[i])+'<small>'+title()+'　'+count(i)+'/5</small></span><b>›</b></button>'
 function book(i=here(),spot=-1){
  const a=hideaways[i],w=farLands[i],v=teaStories[i],n=count(i),done=n===5
  const prompt=done?t(v.final,v.ending):t(v.opening,v.hello)
  const guest=residentName(a)
  const next=v.steps.find(b=>!stop(b).ready)
  const menu=teaStories.map(z=>'<option value="'+z.i+'" '+(i===z.i?'selected':'')+'>'+who(farLands[z.i])+' · '+count(z.i)+'/5</option>').join('')
  const html='<section id="planner" style="--fruit:'+w.bright+';--paper:'+w.floor+'">'+
   '<div class="fieldTabs"><button id="dayBack" aria-label="'+t('Previous island','上一個島')+'">‹</button>'+
   '<label class="pocketChoice"><span aria-hidden="true">'+who(w)+' · '+n+'/5 ▾</span><select id="dayPick" aria-label="'+t('Island','島嶼')+'">'+menu+'</select></label>'+
   '<button id="dayNext" aria-label="'+t('Next island','下一個島')+'">›</button></div>'+
   '<article class="dayLetter"><div id="teaHost"></div><div><b>'+guest+'　♥　'+who(v)+'</b><p>'+prompt+'</p></div></article>'+
   '<p class="dayHow">'+t('Pick any stop to bring a snack. Press 1 or open your bag to return.','任選一站，帶茶點來分享。按 1 或打開背包回來。')+'</p>'+
   '<div id="teaStops">'+v.steps.map(b=>{
    const r=stop(b)
    return '<button data-tea-stop="'+b.j+'" class="'+(r.ready?'ready':'')+'">'+picture(b.id)+'<span><strong>'+who(b)+'</strong>　'+t(b.prompt,b.ask)+'<small>'+r.where+'</small></span>'+
     '<b aria-label="'+(r.ready?t('Ready','已備妥'):t('Go','出發'))+'">'+(r.ready?'✓':'›')+'</b></button>'
   }).join('')+'</div>'+
   '<p class="note">'+t('Your friend keeps a seat for you, even with an empty basket.','就算籃子是空的，朋友也為你留了座位。')+'</p></section>'
  const seats=()=>seat(i)
  panel(title()+' · '+all()+'/50',html,[
   [t('Map','地圖'),()=>worldChart(w.d)],
   ...(next?[[t('Next stop','下一站'),stop(next).go]]:[]),
   [sit(),seats,'primary']
  ],()=>book(i,spot))
  const move=(j,id)=>{book((10+j)%10);$(id).focus({preventScroll:true})}
  $('dayPick').onchange=e=>move(+e.target.value,'dayPick')
  $('dayBack').onclick=()=>move(i-1,'dayBack')
  $('dayNext').onclick=()=>move(i+1,'dayNext')
  castView($('teaHost'),{little:i},0,.164,done?'cheer':'chat')
  $('teaHost').firstChild?.setAttribute('aria-label',guest)
  for(const b of $('teaStops').children)b.onclick=stop(v.steps[+b.dataset.teaStop]).go
  if(spot>=0){
   const b=$('teaStops').children[spot]
   b.focus({preventScroll:true});b.scrollIntoView({block:'center'})
  }
 }
 function seat(i){
  const w=farLands[i]
  const join=()=>teaParty(i)
  if(S.d===w.d)return join()
  travel(w.d,join)
 }
 return {title,sit,link,cue,book,picture,card,stop,count,all,seat}
})()
