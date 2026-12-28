// Field journal → local tree → Glasshouse. A visitor can always return.
// This is a separate seat. It never takes ordinary pet affection or food.
const windowGuests=(()=>{
 const record=n=>S.guestbook?.visits.find(v=>v.id===n.id)
 const here=()=>lensNotes[S.guestbook?.at]
 const favourite=n=>guestTales[n.id][0]
 const close=n=>!!((record(n)?.plays||0)&1<<favourite(n))
 const bonds=()=>S.guestbook?.visits.filter(v=>close(lensNotes[v.id])).length||0
 function valid(b,seen,number){
  if(b===undefined)return true
  if(!b||typeof b!=='object'||Array.isArray(b)||typeof b.at!=='string'||!Array.isArray(b.visits)||b.visits.length>30)return false
  const ids=new Set()
  for(const v of b.visits){
   if(!v||typeof v!=='object'||Array.isArray(v)||typeof v.id!=='string'||!seen?.includes(v.id)||ids.has(v.id)||
      !number(v.tone,3)||!number(v.plays,7)||!(v.plays===0?v.toy===-1:number(v.toy,2)&&v.plays&1<<v.toy))return false
   ids.add(v.id)
  }
  return b.at===''||ids.has(b.at)
 }
 const label=()=>t('Window friends','窗邊玩伴')
 const names=()=>[t('Bubbles','肥皂泡'),t('Toy train','小火車'),t('Pinwheel','紙風車')]
 const fabrics=()=>[t('Lemon','檸檬黃'),t('Peach','蜜桃粉'),t('Mint','薄荷綠'),t('Lilac','丁香紫')]
 const colours=['#ffca39','#ff7785','#39d2aa','#ab8beb']
 const lake=n=>n&&(['fish','eel','ray','crab','turtle','frog','seal','newt','capy'].includes(n.shape)||n.id==='baths-1')
 const cloth=n=>record(n)?.tone??(n.d+n.i)%4
 const room={kind:'windowSeat',x:13.34,z:19.63,w:1.77,d:1.29,front:[15.021,19.63],high:2.664}
 function tree(n){
  const [x,z]=tourTrees(beyond(n.d))[n.i===0?4+n.d%2:5+n.i],dir=x<20?1:-1
  return {id:'twig'+n.i,x:x+dir*.448,z:z+.669,front:[x+dir*1.124,z+1.853],local:true,guest:true,dir}
 }
 function pins(pin,w){
  for(const n of fieldPaths[w.d-6].notes.filter(observed)){
   pin(tree(n),fieldStamp(n,29),who(n)+' · '+label(),'lookPin guestMark',1.994,()=>meet(n))
  }
 }
 function returnTo(n){
  if(!observed(n)||activeRide||travelTimer||patrol.active())return
  travel(n.d,()=>walkTo(tree(n).id))
 }
 // Commit the entire updated entry in one verified slot write. A toy
 // records a bit and the most recent choice, never a currency reward.
 function commit(n,patch,leaving=false){
  if(!n||!observed(n)||!modal.open||preferences.open)return false
  const b=S.guestbook||{at:'',visits:[]}
  const visits=b.visits.slice(),at=visits.findIndex(v=>v.id===n.id)
  const v={id:n.id,toy:-1,plays:0,tone:cloth(n),...visits[at],...patch}
  if(at===-1)visits.push(v)
  else visits[at]=v
  S.guestbook={at:leaving?'':n.id,visits}
  return save()
 }
 function meet(n){
  if(!observed(n))return
  const b=here(),again=()=>meet(n)
  const memory=close(n),story=guestTales[n.id]
  const seat=b===n,inside=glassHouse.inside()
  const invite=()=>{
   if(here()!==b||!observed(n))return
   if(!seat&&!commit(n,{}))return
   if(inside){
    closePanel();sfx('got');toast(who(n)+' · '+t('I’m here! Tap my seat.','我來了！點我的座位吧。'))
   }else glassHouse.enter()
  }
  const text=seat?t('I’m by the window at the Glasshouse.','我在玻璃花房的窗邊等你。'):
   b?who(b)+t(' will go home. Invite either friend back any time.','會先回家，隨時都可以再請它來。'):
   t('Invite me to your Glasshouse and pick a toy together.','邀請我到玻璃花房，一起選一件玩具吧！')
  const html='<section id="guestVisit">'+guestFrames.portrait(n)+'<p class="guestTalk">'+t(...story.slice(memory?3:1))+'</p><p class="guestTravel">'+text+'</p></section>'
  panel(who(n)+(memory?' ♥':''),html,[
   [inside?label():journalName(),()=>inside?book():fieldJournal(n.d)],
   [seat?inside?t('Play together','一起玩'):glassHouse.label():t('Invite to Glasshouse','邀請到花房'),seat&&inside?open:invite,'primary']
  ],again)
  guestFrames.attach(n)
 }
 function book(){
  const pages=(S.sightings||[]).map(id=>lensNotes[id])
  const h='<section class="guestList">'+pages.map(n=>'<button data-window-friend="'+n.id+'" class="'+(here()===n?'seated':'')+'">'+fieldStamp(n,46)+
   '<span>'+who(n)+'</span><small>'+(here()===n?t('Here','在場'):close(n)?'♥ '+names()[favourite(n)]:record(n)?t('Visit again','再來玩'):t('Invite','邀請'))+'</small></button>').join('')+'</section>'
  panel(label()+' · ♥ '+bonds()+'/30',h,[[journalName(),()=>fieldJournal()],...(here()?[[who(here()),open,'primary']]:[])],book)
  for(const el of $('body').querySelectorAll('[data-window-friend]'))el.onclick=()=>{
   if(!el.isConnected||!modal.open||preferences.open||!glassHouse.inside())return
   const n=lensNotes[el.dataset.windowFriend]
   if(n===here())open()
   else meet(n)
  }
 }
 function sendOff(n){
  if(n!==here())return
  panel(who(n),'<div class="guestGoodbye">'+fieldStamp(n,75)+'<p>'+t('I’ll be at my tree in ','我會在')+districtName(n.d)+t('. Invite me back whenever you like!','的小樹下等你。記得再請我來玩！')+'</p></div>',
   [[t('Stay','留下'),open],[t('See you soon','下次見'),()=>{if(n===here()&&commit(n,{},true))closePanel()},'primary']],()=>sendOff(n))
 }
 function open(){
  if(!glassHouse.inside())return
  const n=here()
  if(!n)return book()
  guestPlay.open(n)
 }
 return {record,here,favourite,close,bonds,valid,label,names,colours,fabrics,lake,cloth,room,tree,pins,returnTo,commit,open,meet,book,sendOff}
})()
