// Borrowed festival uniforms belong to this visit. The wardrobe, guest
// customise screen, wallet and saved designs remain independent of the tools.
const festival=(()=>{
 let room,holder,carry=[null,null]
 const active=()=>currentField()?.float?currentField():null
 const picks=()=>carry.map(v=>v?.i??-1)
 const role=(p,j)=>roleOutfits(p.d)[j]
 const player=i=>'P'+(i+1)
 const mark=i=>i?'◆':'●'
 const end=i=>i?t('Diamond','菱形'):t('Circle','圓形')
 const status=(p,job)=>Number(floatParts(p)[job.i])
 const showName=()=>t('Parade','巡遊')
 const caption=(p,job)=>roleTool(role(p,job.i))+' · '+who(job)
 const picture=(v,sz=43)=>'<img alt="" width="'+sz+'" height="'+sz+'" src="'+roleImage(v,'held')+'">'
 function sync(){
  const p=active()
  if(p!==room||slot!==holder){
   carry=[null,null];room=p;holder=slot
  }
  if(!crew.on)carry[1]=null
 }
 function dress(base,i){
  const job=carry[i]
  if(!job||!room||active()!==room)return base
  const code=attireCode(role(room,job.i))
  return roleStyle(base.avatar?base:guestStyle('!'+code),code)
 }
 function visit(p,after){
  if(p===active()){
   closePanel()
   if(after)after()
   return
  }
  // Keep the named route visible. From town or a different island the
  // ticket places us at the start of this trail, then we walk to the arch.
  enterField(fieldPaths[p.index],()=>{
   const gate=festivalGate(p)
   walk(gate,()=>enterField(p,after))
  })
 }
 function validPlayer(p,i){
  return holder===slot&&active()===p&&p===room&&!modal.open&&!travelTimer&&(i===0||i===1&&crew.on)
 }
 function take(p,job,i){
  if(!validPlayer(p,i))return
  if(carry[1-i]===job)return toast(player(1-i)+' · '+t('I’m using this one! Try another tool.','我正在用！選另一件工具吧。'))
  const drop=carry[i]===job
  carry[i]=drop?null:job
  refresh()
  sfx('open')
  toast(player(i)+' · '+(drop?t('Tool returned','已放回工具'):caption(p,job)))
 }
 function fix(p,n,i,job){
  if(!validPlayer(p,i)||carry[i]!==job)return
  if(!job)return toast(player(i)+' · '+t('Take a tool from a numbered table first.','先在有數字的桌上拿工具。'))
  const code=floatParts(p).split(''),was=floatReady(p)
  code[job.i]=String(n+1)
  ;(S.floats??=Array(10).fill('00000'))[p.index]=code.join('')
  if(!save())return
  carry[i]=null
  refresh();sfx('got')
  const msg=player(i)+' · '+t(...job.options[n])+' ✓ '+floatCount(p)+'/5'
  toast(msg+(!was&&floatReady(p)?' · '+t('Tap the float for a parade!','輕點花車開始巡遊！'):''))
 }
 function routeTo(id,i){
  const go=markers.find(m=>m.o.id===id)
  if(!go||!go.o.fair||!validPlayer(room,i))return
  if(!i)return walk(go.o,go.fn)
  const [x,z]=go.o.front
  crew.routeTo(x,z,()=>{
   if(!crew.on||distance(go.o,crew)>3.8)return
   crew.theta=Math.atan2(go.o.x-crew.x,go.o.z-crew.z)
   go.fn(1)
  })
 }
 function markersFor(pin,p){
  const savedJob=carry.slice()
  for(const o of festivalStations(p)){
   const job=p.jobs[o.task],busy=carry.indexOf(job),done=status(p,job)
   const badge=busy>=0?player(busy):done?'✓ '+(job.i+1):String(job.i+1)
   const line=caption(p,job)+(busy>=0?' · '+player(busy):done?' · '+t(...job.options[done-1]):'')
   pin({...o,fair:true},badge,line,'fieldMark toolMark '+(busy>=0?'using'+busy:done?'fitted':''),3.53,(i=0)=>take(p,job,i))
  }
  if(carry.some(Boolean))for(const o of festivalChoices()){
   const n=o.choice
   pin({...o,fair:true},mark(n),end(n)+' · '+carry.map((job,i)=>job?player(i)+' '+t(...job.options[n]):'').filter(Boolean).join(' · '),
    'fieldMark padButton pad'+n,.42,(i=0)=>fix(p,n,i,savedJob[i]))
  }
  const ready=floatReady(p),cap=ready?showName():floatCount(p)+'/5'
  pin({...paradePoint(),fair:true},icon('star',22)+' '+cap,floatTitle(p)+' · '+cap,'fieldMark floatGate '+(ready?'goParade':''),.48,(i=0)=>ready?festivalShow(p):guide(p,i))
  pin({id:'exit',x:20,z:25.03,front:[20,24.47]},'↓ '+t('Trail','小徑'),who(fieldPaths[p.index]),'exit',.31,leaveField)
 }
 function hudFor(){
  const bar=$('festivalBar'),p=active()
  bar.hidden=!p;bar.replaceChildren()
  document.body.classList.toggle('inWorkshop',!!p)
  if(!p)return
  const view=btn(icon('star',27)+'<strong>'+floatCount(p)+'/5</strong>',()=>guide(p),'floatsInfo')
  view.setAttribute('aria-label',fairTitle()+' · '+floatTitle(p)+' '+floatCount(p)+'/5')
  view.id='floatProgress';view.setAttribute('aria-keyshortcuts','Q')
  bar.append(view)
  for(const [i,job] of carry.entries()){
   if(i===1&&!crew.on)continue
   const group=document.createElement('div')
   group.className='yardHands hand'+i
   const tool=job?picture(role(p,job.i),40):''
   const b=btn('<b>'+player(i)+'</b>'+tool+'<span>'+(job?who(job):t('Pick a tool','選工具'))+'</span>',()=>guide(p,i),'yardTool')
   b.id='yardPlayer'+i
   b.setAttribute('aria-label',player(i)+' · '+(job?caption(p,job):t('Pick a tool','選工具')))
   group.append(b)
   if(job)for(let n=0;n<2;n++){
    const label=t(...job.options[n])
    const pick=btn('<b aria-hidden="true">'+mark(n)+'</b><span>'+label+'</span>',()=>routeTo('finish'+n,i),'yardChoice pad'+n)
    pick.setAttribute('aria-label',player(i)+' · '+end(n)+' · '+label)
    pick.dataset.fit=i+'-'+n
    group.append(pick)
   }
   bar.append(group)
  }
 }
 function guide(p=yardAt(S.d)||festivalPlans[0],i=0){
  i=crew.on&&i===1?1:0
  const w=beyond(p.d),ready=floatReady(p),here=p===active(),hand=here?carry[i]:null
  const nav=festivalPlans.map(a=>'<option value="'+a.d+'" '+(a===p?'selected':'')+'>'+districtName(a.d)+' · '+floatCount(a)+'/5</option>').join('')
  const flip='<div class="fieldTabs"><button id="fairBack" aria-label="'+t('Previous workshop','上一間工場')+'">‹</button><select aria-label="'+t('Island','島嶼')+'" id="fairPick">'+nav+'</select><button id="fairNext" aria-label="'+t('Next workshop','下一間工場')+'">›</button></div>'
  const label=here?t('Tap a tool to collect or put it back.','點工具拿起或放回。'):t('Tap a tool to walk to its table.','點工具走到那張桌子。')
  const how=label+' '+t('Take it to ● or ◆ to choose a finish. Swap parts for free. Fit all five to start the parade.','帶到 ● 或 ◆ 選款式，隨時免費換。裝好五件就可以巡遊！')
  const instructions=crew.on?t('P1 uses E. P2 uses / or the blue star. Take different tools to build together.','玩家一按 E，玩家二按 / 或藍色星星。各拿一件工具合作吧！'):''
  const intro='<div class="yardIntro" style="--tint:'+w.floor+'"><div id="fairModel"></div><div><b>'+floatTitle(p)+' · '+floatCount(p)+'/5</b><small>'+who(p)+'</small><p>'+t(p.task,p.goal)+'</p></div></div>'
  const actor=crew.on?'<div class="yardPlayers">'+[0,1].map(n=>'<button data-hand="'+n+'" aria-pressed="'+(n===i)+'">'+player(n)+' · '+(here&&carry[n]?roleTool(role(p,carry[n].i)):t('Choose','選工具'))+'</button>').join('')+'</div>':''
  const list=p.jobs.map(job=>{
   const v=role(p,job.i),busy=here?carry.indexOf(job):-1,n=status(p,job)
   return '<button data-yard-tool="'+job.i+'" aria-pressed="'+(job===hand)+'" '+(busy>=0&&busy!==i?'disabled':'')+'><b>'+(job.i+1)+'</b>'+picture(v,48)+
    '<span>'+who(job)+(busy>=0?' · '+player(busy):'')+'<small>'+roleTool(v)+'</small></span><span class="yardSwatches">'+
    job.options.map((pair,a)=>'<i class="pad'+a+(a+1===n?' set':'')+'">'+mark(a)+' '+t(...pair)+(a+1===n?' ✓':'')+'</i>').join('')+'</span></button>'
  }).join('')
  const redo=()=>guide(p,i)
  const h='<section class="yardGuide">'+flip+intro+'<div class="note">'+how+' '+instructions+'</div>'+actor+'<div class="yardList">'+list+'</div></section>'
  const act=[[journalName(),()=>fieldJournal(p.d)],[roleTitle(),()=>islandRack(p.d,hand?.i||0)]]
  if(ready)act.push([showName(),()=>festivalShow(p),'primary'])
  act.push([here?t('Resume','繼續'):t('Visit workshop','去工場'),()=>visit(p),ready?'':'primary'])
  panel(fairTitle()+' · '+festivalPlans.filter(floatReady).length+'/10',h,act,redo)
  floatMirror($('fairModel'),p,floatParts(p),-.18)
  const picker=$('fairPick')
  picker.onchange=()=>guide(yardAt(+picker.value),i)
  $('fairBack').onclick=()=>guide(festivalPlans[(p.index+9)%10],i)
  $('fairNext').onclick=()=>guide(festivalPlans[(p.index+1)%10],i)
  for(const b of document.querySelectorAll('[data-hand]'))b.onclick=()=>guide(p,+b.dataset.hand)
  for(const b of document.querySelectorAll('[data-yard-tool]'))b.onclick=()=>{
   if(!modal.open||picker!==$('fairPick')||b.disabled)return
   visit(p,()=>routeTo('tool'+b.dataset.yardTool,i))
  }
 }
 return {sync,dress,markers:markersFor,hud:hudFor,guide,visit,state:picks}
})()
