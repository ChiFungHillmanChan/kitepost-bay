// v3 remains read-only. Each v4 slot has two alternating, verified records.
// Store stable content IDs on disk and keep the old numeric view inside the game.
const keyname='kitepost-bay-v4-',legacy='kitepost-bay-v3-'
let slot=1,canSave=true,mode='3d',saved='',generation=0,storageMissing=false,protectedSlot=false
const profileMeta=new Map()
try{
 const setting=k=>localStorage.getItem(keyname+k)??localStorage.getItem(legacy+k)
 mode=setting('render')==='pixel'?'pixel':'3d'
 slot=[1,2,3,4].find(i=>String(i)===setting('slot'))||1
}catch(e){canSave=false;storageMissing=true}
const newProfile=()=>({
 n:0,found:[],d:0,x:20,z:20.5,money:30,theta:0,lang:'en',audio:true,zoom:1,flights:0,
 room:'',score:'auto',musicLevel:38,fxLevel:70,nearby:false,calm:matchMedia('(prefers-reduced-motion: reduce)').matches,
 textSize:100,walkIn:true,detail:true,labels:true,transitions:true,stroll:false,dotRest:false,tickets:{},receipts:[],icon:0,town:townRules.blank()
})
function migrateProfile(data){
 if(!data||!Array.isArray(data.found))return null
 const s={...newProfile(),...data}
 s.found=data.found.map(v=>typeof v==='string'?finds.findIndex(f=>f.id===v):v)
 const validInt=(v,n)=>Number.isSafeInteger(v)&&v>=0&&v<=n
 if(s.club!==undefined&&!townLife.valid(s.club))return null
 if(!dutyBook.valid(s.jobs,validInt))return null
 if(!validInt(s.n,12)||!validInt(s.d,5+farLands.length)||!validInt(s.money,Number.MAX_SAFE_INTEGER)||
    !validInt(s.flights,Number.MAX_SAFE_INTEGER)||new Set(s.found).size!==s.found.length||
    !s.found.every(i=>validInt(i,35))||finds.slice(0,s.n*3).some(f=>!s.found.includes(f.i)))return null
 if(s.excursions!=null&&(!Array.isArray(s.excursions)||s.excursions.length!==2||s.excursions.some(v=>!validInt(v,Number.MAX_SAFE_INTEGER))))return null
 if(s.life){
  const a=s.life
  if(!['drafts','all','floor','buys','sales','paid'].every(k=>Array.isArray(a[k]))||a.drafts.length!==3||
    ![...a.drafts,...a.all].every(d=>d&&validInt(d.k,2)&&Array.isArray(d.p)&&d.p.length===64))return null
  // Old sales reference an immutable album master. New receipts also
  // carry the exact printed copy, including the original name and trim.
  const cell=n=>n===-1||validInt(n,11)
  const compatible=(d,k)=>d.k===k&&validInt(d.f,k===1?4:2)&&validInt(d.b,11)&&d.p.every(cell)&&
   validInt(d.adj,11)&&validInt(d.noun,11)&&(d.deco===-1||validInt(d.deco,8)&&Math.floor(d.deco/3)===k)
  const artworks=new Map(a.all.map(d=>[d.id,d]))
  if(artworks.size!==a.all.length||a.all.some(d=>!validInt(d.id,Number.MAX_SAFE_INTEGER)||!d.id||!compatible(d,d.k))||
    a.drafts.some((d,i)=>!compatible(d,i)))return null
  if(!a.sales.every(z=>{
   if(!z||!artworks.has(z.id))return false
   const c=z.copy
   return c===undefined||c&&c.id===z.id&&Array.isArray(c.p)&&c.p.length===64&&compatible(c,artworks.get(z.id).k)
  }))return null
  if(a.floor.some(v=>!v||!validInt(v.i,47)||!validInt(v.r,3)||!['s','t','h','p','b'].includes(v.id)&&artworks.get(v.id)?.k!==1))return null
  if(!salon.validate(a.avatar))return null
  if(a.avatar?.iris!==undefined&&!validInt(a.avatar.iris,irisPaints.length-1))return null
  if(a.avatar?.paint!==undefined&&!validInt(a.avatar.paint,facePaints.length-1))return null
  if(a.closet!=null&&!validCloset(a.closet,s.rides?.cards))return null
  if(a.workshop!=null){
   const w=a.workshop
   const owned=(ids,id,valid)=>Array.isArray(ids)&&ids.length===new Set(ids).size&&
    ids.every(valid)&&(id===0||ids.includes(id))
   if(!supplyRecords.valid(w,validInt))return null
   if(!validInt(w.plot,1)||!validInt(w.claimed,9)||!validInt(w.wood,14)||!validInt(w.glass,13)||
      !owned(w.built,w.theme,i=>i===1||i===2)||!owned(w.skins,w.costume,i=>skinCatalog[i]?.id===i))return null
  }
 }
 if(typeof s.room!=='string'||!(s.d===0&&(Object.hasOwn(doors,s.room)||s.room==='glasshouse')||shoreRooms.room(s.room)?.d===s.d||venue(s.room)?.d===s.d||outdoor(s.room)?.d===s.d))s.room=''
 if(s.stageEnds!=null&&(!Array.isArray(s.stageEnds)||s.stageEnds.length!==playScripts.length||s.stageEnds.some(v=>!validInt(v,4))))return null
 if(s.sightings!=null&&(!Array.isArray(s.sightings)||s.sightings.some(id=>typeof id!=='string'||!Object.hasOwn(lensNotes,id))||new Set(s.sightings).size!==s.sightings.length))return null
 if(!windowGuests.valid(s.guestbook,s.sightings,validInt))return null
 if(!kitePicnic.valid(s,validInt)||!flightSchool.valid(s.fledglings,validInt))return null
 if(!islandNotes.valid(s)||!shorePlots.valid(s,validInt)||!wharf.valid(s,validInt)||!shoreGames.valid(s,validInt)||!postcardTable.valid(s))return null
 if(s.skyFriends!==undefined&&(!Array.isArray(s.skyFriends)||s.skyFriends.length!==10||Array.from(s.skyFriends).some(n=>!validInt(n,3))))return null
 if(s.islandSky!==undefined&&!validInt(s.islandSky,2))return null
 if(!validFloats(s.floats))return null
 if(s.nests!=null&&!validNests(s.nests,validInt))return null
 if(s.foldouts!==undefined&&(!Array.isArray(s.foldouts)||s.foldouts.length!==10||
    Array.from(s.foldouts).some((v,i)=>!validInt(v,4)||v&&s.nests?.[i]?.[3]!==1)))return null
 // A custom festival cover outlives the draft. Validate its actual inks
 // before passing the saved cells to the festival, picnic and Lyra’s book.
 // Early covers can lack a design id.
 if(s.festival!=null){
  const {color,patch,id}=s.festival,ink=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)
  if(!ink(color)||id!=null&&!validInt(id,Number.MAX_SAFE_INTEGER)||
    patch!=null&&(!Array.isArray(patch)||patch.length!==64||!Array.from(patch).every(ink)))return null
 }
 if(!validFriends(s))return null
 if(s.rolePins!=null&&(!Array.isArray(s.rolePins)||s.rolePins.length!==3||s.rolePins.some(x=>x!==null&&!validAttire(x))))return null
 if(s.islandWear!=null&&(!validAttire(s.islandWear)||s.mascot!=null))return null
 if(s.mascot!=null&&(!sideRoom(s.mascot)||s.nests?.[sideRoom(s.mascot).index]?.[3]!==1))return null
 if(s.deliveries!=null&&(!Array.isArray(s.deliveries)||s.deliveries.length!==10||s.deliveries.some(n=>!validInt(n,3))))return null
 if(s.ribbon!=null&&(!validInt(s.ribbon,15)||s.ribbon<6||s.deliveries?.[s.ribbon-6]!==3))return null
 if(s.sailings!=null&&(!Array.isArray(s.sailings)||s.sailings.some(id=>!farLands.some(w=>w.id===id))||new Set(s.sailings).size!==s.sailings.length))return null
 if(s.patrols!=null&&(!Array.isArray(s.patrols)||s.patrols.some(id=>!farLands.some(w=>w.id===id))||new Set(s.patrols).size!==s.patrols.length))return null
 if(s.tandems!=null&&(!Array.isArray(s.tandems)||s.tandems.some(id=>!farLands.some(w=>w.id===id))||new Set(s.tandems).size!==s.tandems.length))return null
 if(s.stamps!=null&&(!Array.isArray(s.stamps)||s.stamps.some(id=>typeof id!=='string'||!Object.hasOwn(venues,id))||new Set(s.stamps).size!==s.stamps.length))return null
 if(s.wallThreads!==undefined&&!stitchGames.valid(s.wallThreads,s.stamps))return null
 if(s.watchLights!==undefined&&!nightWatch.valid(s.watchLights,s.stamps))return null
 if(s.memento!=null&&(typeof s.memento!=='string'||!s.stamps?.includes(s.memento)))return null
 // The new outdoor boardwalk belongs to Glass Beach, not the room grid.
 if(s.pier!==true||s.d!==2||s.room)delete s.pier
 for(const k of ['walkIn','detail','labels','transitions'])if(typeof s[k]!=='boolean')s[k]=true
 if(typeof s.stroll!=='boolean')s.stroll=false
 if(![100,125,150].includes(s.textSize))s.textSize=100
 if(!validInt(s.icon,5))s.icon=0
 if(!Number.isFinite(s.zoom)||s.zoom<.64||s.zoom>1.24)s.zoom=1
 if(!Number.isFinite(s.theta))s.theta=0
 if(typeof s.score!=='string'||!Object.hasOwn(worldTitles,s.score)&&!['auto','Harbor','Promenade','Cloud','Captain'].includes(s.score))s.score='auto'
 if(!validInt(s.musicLevel,100))s.musicLevel=38
 if(!validInt(s.fxLevel,100))s.fxLevel=70
 if(!s.tickets||typeof s.tickets!=='object')s.tickets={}
 if(!Array.isArray(s.receipts))s.receipts=[]
 // Older games counted crossings but did not keep arrival tickets.
 if(!Object.keys(s.tickets).length)for(let i=1;i<=Math.min(2,s.flights);i++)s.tickets[i%2]=i
 // Validate the original data before deriving growth or case history.
 s.town=townRules.read(data)
 if(!s.town)return null
 return s
}
// Lightweight accidental corruption check. No account or network is involved.
function recordCheck(text){
 let c=0
 for(let i=0;i<text.length;i++)c=(Math.imul(c,31)+text.charCodeAt(i))>>>0
 return c
}
function decodeRecord(raw){
 const rec=JSON.parse(raw)
 if(rec.schema>4)return {locked:true}
 if(rec.schema!==4||!Number.isSafeInteger(rec.rev)||rec.rev<1||rec.check!==recordCheck(rec.rev+'|'+JSON.stringify(rec.data)))throw Error('invalid record')
 if(rec.data?.town?.v>1)return {locked:true}
 const data=migrateProfile(rec.data)
 if(!data)throw Error('invalid progress')
 return {data,rev:rec.rev,stamp:rec.verified===true?rec.rev+'|'+rec.check:null}
}
function loadProfile(id){
 let best,damaged=false,locked=false,interrupted=false
 if(!storageMissing)try{
  for(const side of ['a','b']){
   const key=keyname+id+'-'+side,raw=localStorage.getItem(key)
   if(!raw)continue
   let rec
   try{rec=decodeRecord(raw)}catch{damaged=true;continue}
   if(rec.locked){locked=true;continue}
   // A candidate is visible to the next session only after it has been
   // read back byte-for-byte. Original v4 records have no stamp.
   if(rec.stamp&&localStorage.getItem(key+'-ok')!==rec.stamp){interrupted=true;continue}
   if(!best||rec.rev>best.rev)best=rec
  }
  if(!best&&!damaged&&!locked){
   const raw=localStorage.getItem(legacy+id)
   if(raw)try{
    const data=JSON.parse(raw)
    if(data.schema>3||data.version>3||data.town?.v>1)locked=true
    else{
     const copy=migrateProfile(data)
     if(copy)best={data:copy,rev:0}
     else damaged=true
    }
   }catch{damaged=true}
  }
 }catch{storageMissing=true;canSave=false}
 profileMeta.set(id,{rev:best?.rev||0,locked:locked||damaged&&!best,recovered:(damaged||interrupted)&&!!best})
 return best?.data||newProfile()
}
const sessions={}
function activateProfile(id){
 slot=id
 const state=sessions[id]||loadProfile(id)
 const meta=profileMeta.get(id)||{}
 generation=meta.rev||0;protectedSlot=!!meta.locked
 saved=JSON.stringify(state)
 canSave=!storageMissing&&!protectedSlot
 return state
}
function saveNotice(){
 $('saveNote').hidden=canSave
 $('saveNote').textContent=protectedSlot?t('Protected save · Choose player','進度受保護 · 選擇玩家'):
  storageMissing?t('Session only · Storage unavailable','無法儲存 · 只限本次遊戲'):t('Couldn’t save · Retry','未能儲存 · 重試')
}
function storeState(){
 if(protectedSlot||storageMissing){
  sessions[slot]=S;canSave=false;saveNotice();return !protectedSlot
 }
 try{
  const state=JSON.stringify(S)
  if(!canSave||generation===0||saved!==state){
   const rev=generation+1,key=keyname+slot+'-'+(rev%2?'a':'b')
   const data={...S,found:S.found.map(i=>finds[i].id)}
   const raw=JSON.stringify({schema:4,rev,data,check:recordCheck(rev+'|'+JSON.stringify(data)),verified:true})
   const {stamp,locked}=decodeRecord(raw)
   if(locked)throw Error('unknown save format')
   // Keep the previous side untouched. In particular, a failed read
   // must not rely on a second write to undo a half-finished purchase.
   localStorage.setItem(key,raw)
   if(localStorage.getItem(key)!==raw)throw Error('save verification failed')
   localStorage.setItem(key+'-ok',stamp)
   generation=rev;saved=state
  }
  canSave=true
  try{localStorage.setItem(keyname+'slot',String(slot))}catch{}
 }catch{
  canSave=false
  if(saved)S=JSON.parse(saved)
 }
 saveNotice()
 return canSave
}
function save(reason){
 // Derive a receipt once from the last committed wallet. A repeated confirmation
 // with the same wallet never creates a second receipt.
 const prev=JSON.parse(saved)
 if(prev.money!==S.money){
  const sale=(S.life?.sales.length||0)>(prev.life?.sales.length||0)
  const spend=prev.money>S.money
  const workshop=spend&&JSON.stringify(prev.life?.workshop)!==JSON.stringify(S.life?.workshop)
  const excursion=!spend&&S.excursions?.some((v,i)=>v>(prev.excursions?.[i]||0))
  const clothes=spend&&prev.life?.closet?.worn!==S.life?.closet?.worn
  const source=['harvest','word','challenge','parcel','favour','satchel'].includes(reason)?reason:
   sale?'sale':clothes?'clothes':workshop?'workshop':spend?'shop':excursion?'excursion':'shift'
  const receipt={id:S.receipts.length+1,source,amount:S.money-prev.money,balance:S.money}
  if(sale)receipt.design=S.life.sales.at(-1).id
  if(source==='word')receipt.word=S.club?.words.at(-1)
  if(source==='shop'&&S.life?.buys.length>(prev.life?.buys.length||0))receipt.trim=S.life.buys.at(-1)
  if(source==='clothes')receipt.items=S.life.closet.owned.filter(id=>!prev.life?.closet?.owned.includes(id))
  if(source==='workshop'){
   const w=S.life.workshop,old=prev.life?.workshop
   if(w?.skins.length>(old?.skins.length||0))receipt.costume=w.skins.at(-1)
   else if(w?.notes?.length>(old?.notes?.length||0))receipt.note=w.notes.length-1
  }
  if(source==='excursion')receipt.island=4+S.excursions.findIndex((n,i)=>n>(prev.excursions?.[i]||0))
  if(source==='shift'){
   const id=dutyBook.cases.flat().find(id=>(S.jobs?.wins?.[id]||0)>(prev.jobs?.wins?.[id]||0))
   if(id)receipt.caseId=id
  }
  if(source==='challenge'){
   const id=S.club?.wins.find(v=>!prev.club?.wins.includes(v))
   if(id!==undefined)receipt.stage=id
  }
  if(source==='harvest'||source==='parcel'){
   const crop=S.club.food.findIndex((n,i)=>n+1===prev.club?.food[i])
   if(crop!==-1)receipt.crop=crop
   if(source==='parcel')receipt.to=S.club.mail.at(-1)
  }
  S.receipts.push(receipt)
 }
 const ok=storeState()
 if(storageMissing)saved=JSON.stringify(S)
 hud()
 if(!ok&&!protectedSlot)queueMicrotask(()=>{closePanel();toast(t('Couldn’t save. The previous step is safe.','未能儲存。已保留上一步的進度。'))})
 return ok
}
