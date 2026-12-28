// The active player's place in town. First-time rewards are read straight from
// the existing record, so a reload or a replay can never count them twice.
const town=(()=>{
 const data=()=>S.town
 const xp=()=>townRules.earned(S)+data().bonus
 const level=()=>townRules.levelOf(xp())
 const baby=()=>level()<townRules.FIRST
 const stats=()=>townLife.growth().stats
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 // Local actions are serialised by a high-water mark. Named external events
 // (help, quests and badges) keep their IDs permanently in this same slot.
 // Take a ticket when the button is bound, never in a panel redraw callback.
 const ticket=label=>'turn:'+(data().sequence+1)+':'+label
 const seen=id=>data().paid.includes(id)
 const limit=3
 const flags=(c,date)=>Math.max((c.days?.[date]||0)&3,c.day===date?Math.min(c.calls,limit):0)|
  (c.hit===date?4:(c.days?.[date]||0)&4)
 const calls=(c=data(),date=today())=>flags(c,date)&3
 const struck=(c=data(),date=today())=>!!(flags(c,date)&4)
 function remember(c,hit,date=today()){
  const n=flags(c,date)
  if(hit){c.hit=date;c.days[date]=n|4}
  else {c.day=date;c.calls=Math.min(limit,(n&3)+1);c.days[date]=(n&4)|c.calls;c.helps++}
 }
 function commit(fn,money=0,event='',why='favour',note=event){
  const c=data()
  if(protectedSlot||!c||!Number.isSafeInteger(S.money+money)||S.money+money<0)return false
  if(typeof event!=='string'||event.length>96||event&&seen(event))return false
  const local=event.startsWith('turn:')
  if(local&&!event.startsWith('turn:'+(c.sequence+1)+':'))return false
  fn?.(c)
  if(local)c.sequence++
  else if(event)c.paid.push(event)
  // save() appends this receipt and validates the entire slot in the
  // same write. The caption rolls back with its payment on a failed write.
  if(money&&townRules.validSlip(note))(c.slips??={})[S.receipts.length+1]=note
  S.money+=money
  return save(why)!==false
 }
 function slip(r){
  const key=data().slips?.[r.id]
  if(!townRules.validSlip(key))return
  const [kind,id]=key.split(':')
  if(kind==='item'&&r.source==='satchel')return [t('Bought','購買道具'),satchel.title(id)+' × 1']
  if(r.source!=='favour')return
  if(kind==='quest'){
   const q=townRules.book.find(v=>v.id===id)
   return [t('Friend request','朋友委託'),t(q.en,q.zh)]
  }
  if(kind==='badge')return [t('Job badge','職業徽章'),jobName(+id)]
  if(kind==='tea')return [t('Helped a friend','幫助朋友'),satchel.title('tea')]
  return [kind==='friend'?t('Called for help','找人幫忙'):t('Solved an Ink Moth trick','解決墨影搗蛋'),jobName(+id)]
 }
 // First-clear XP is computed from existing stamps by townRules. Only
 // genuine completed replays receive the additional three points.
 function round(event,first,change,money=0,why='favour',task=''){
  return commit(c=>{
   change?.(c)
   if(!first)c.bonus+=3
   if(task)questBook.observed(c,task,event)
  },money,event,why)
 }
 // Any other outfit goes on instead of the uniform, in the same save.
 const casual=()=>{if(data())data().worn=false}
 // Waiting on a storage warning. A visit without storage still plays on.
 const paused=()=>protectedSlot||!canSave&&!storageMissing
 const jobName=(i=data().job)=>i<0?t('Newcomer','新居民'):t(townRules.jobs[i].en,townRules.jobs[i].zh)
 const title=()=>baby()?t('Little one','小寶寶'):data().job<0?t('Ready for a job','可以找工作了'):jobName()+(data().badges.includes(data().job)?'':t(' trainee','見習生'))
 const progress=()=>{
  const n=level(),from=townRules.xpAt(n),to=n>=townRules.CAP?from:townRules.xpAt(n+1)
  return {level:n,now:xp()-from,need:to-from,part:to===from?1:(xp()-from)/(to-from)}
 }
 return {data,xp,level,baby,stats,today,commit,slip,ticket,seen,round,limit,calls,struck,remember,casual,paused,jobName,title,progress}
})()
