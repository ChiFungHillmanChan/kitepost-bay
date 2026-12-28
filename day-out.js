// Follow a friend through three doors. Changing a choice is free.
// A shopkeeper must be within reach of at least one of the two players.
const outings=(()=>{
 const title=()=>t('Friend walks','好友散步')
 const progress=a=>S.trinkets?.[a.index]||''
 const done=a=>progress(a).length===3
 const total=()=>hideaways.filter(done).length
 const first=()=>PAL.self()||sideRoom(S.room)||hideaways.find(a=>friendship(a)&&!done(a))||hideaways.find(friendship)||hideaways[0]
 const current=(a,r)=>charmPlans[a.index].stops.findIndex(p=>p.id===r?.id)
 const canMake=(a,r)=>a&&r&&r.id===S.room&&a===PAL.self()&&friendship(a)&&current(a,r)>=0&&current(a,r)<=progress(a).length
 const near=()=>{
  const p=markers.find(m=>m.o.kind==='host')?.o
  return p&&(distance(p)<3.85||crew.on&&distance(p,crew)<3.85)
 }
 function hostLabel(r){
  const a=PAL.self()
  return canMake(a,r)?(current(a,r)<progress(a).length?t('Change charm','更改吊飾'):t('Make a charm','製作吊飾')):''
 }
 function link(a){
  if(!friendship(a))return ''
  return '<button id="inviteWalk">'+greetings.sticker('hug',33)+' '+title()+' · '+who(charmPlans[a.index])+'　›</button>'
 }
 function showModel(view,a,code,angle,wear=false){
  const pattern=charmDesign(a.index,code)
  const el=$(view)
  if(!el)return
  el.replaceChildren()
  if(wear)castView(el,{...lifeStyle(),charm:pattern},0,angle,'walk')
  else{
   if(world.is3d)world.preview(el,{ornament:pattern},angle)
   if(!el.firstChild)el.append(pixelCharm(pattern,angle))
  }
  const c=el.firstChild
  c.role='img'
  c.setAttribute('aria-label',who(charmPlans[a.index])+' · '+(angle*90)+'°')
 }
 function glass(a){
  return '<div class="friendTurn"><button data-turn="-1" aria-label="'+t('Turn left','向左轉')+'">‹</button><div class="charmGlass" style="--glow:'+beyond(a.d).floor+'"><div id="clipArt"></div></div><button data-turn="1" aria-label="'+t('Turn right','向右轉')+'">›</button></div>'
 }
 function turns(el,fn){
  for(const b of el.querySelectorAll('[data-turn]'))b.onclick=()=>fn(+b.dataset.turn)
 }
 function book(a=first(),state={}){
  const plan=charmPlans[a.index],open=friendship(a),invited=PAL.self()===a
  const code=progress(a),finished=done(a),worn=S.charm===a.id
  const token=slot
  const again=()=>book(a,state)
  const angle=()=>state.angle||0
  const picker=hideaways.map((p,i)=>'<option value="'+i+'" '+(a===p?'selected':'')+'>'+(PAL.self()===p?'♥ ':done(p)?'✓ ':'')+residentName(p)+' · '+who(charmPlans[i])+'</option>').join('')
  const desc=open?finished?t(plan.end,plan.endZh):t(plan.start,plan.startZh):t('Visit me in ','來')+who(a)+t(' and help with my three wishes. Then we can go out together.','幫我實現三個心願吧。之後就能一起出發。')
  const path=plan.stops.map((p,i)=>{
   const r=venues[p.id],right=i<code.length
   const option=right?t(...p.choices[+(code[i]==='b')]):i===code.length?t('Next stop','下一站'):''
   return '<button data-outing="'+i+'"'+(!open||i>code.length?' disabled':'')+'><b>'+(right?'✓':i+1)+'</b><span>'+who(r)+'<small>'+districtName(r.d)+'</small></span><strong>'+option+'</strong></button>'
  }).join('')
  const row='<div class="charmTalk"><div id="charmFriend"></div><div><b>'+residentName(a)+(invited?' · '+t('With you','同行中'):'')+'</b><p>'+desc+'</p></div></div>'
  const wearing=state.wear||false
  const toggle=finished?'<button id="tryClip" aria-pressed="'+wearing+'">'+t('See on P1','試戴')+'</button><button id="putClip">'+(worn?t('Unclip','除下吊飾'):t('Wear on P1','玩家一佩戴'))+'</button>':''
  const invite=open?'<button id="joinWalk" aria-pressed="'+invited+'">'+(invited?t('Walk home','讓朋友回家'):t('Invite','邀請'))+' · '+residentName(a)+'</button>':''
  const hint=!open?who(venues[a.parent])+' → '+who(a):
   !finished?t('Pick a stop. We’ll go together and meet the host. Tap me or press K to see our plan.','選一站，我們一起拜訪店主。點我或按 K 就能看路線。'):
    t('Your charm is ready. Visit any stop to change a piece.','吊飾做好了。回到任何一站就能更改配件。')
  const h='<div id="dayOut"><select id="walkChoice" aria-label="'+t('Choose a friend','選擇朋友')+'">'+picker+'</select>'+
   '<div class="charmTop">'+glass(a)+row+'</div><div class="charmToggles">'+toggle+invite+'</div>'+
   '<div class="walkStations">'+path+'</div><p class="note">'+hint+'</p></div>'
  panel(title()+' · '+total()+'/10',h,[
   [t('Bag','背包'),bag],
   ...(finished?[[t('Photo','合照'),()=>postcardBooth({friend:9+a.index,pose:'wave',angle:.3,ink:1})]]:[]),
   [open?finished?t('Explore','探索'):t('Next stop','下一站'):t('Visit','探訪'),open?finished?closePanel:()=>depart(code.length):()=>findHideout(a),'primary']
  ],again)
  const top=$('dayOut')
  const safe=()=>slot===token&&top.isConnected&&modal.open
  function inviteAndGo(go){
   if(!safe()||!friendship(a))return
   if(a!==PAL.self()){
    S.pal=a.id
    if(!save())return
   }
   go()
  }
  function depart(step){
   if(step>code.length||!plan.stops[step])return
   inviteAndGo(()=>{
    const r=venues[plan.stops[step].id]
    const meet=()=>{
     if(S.room!==r.id)return
     const host=markers.find(m=>m.o.kind==='host')?.o
     if(host)walk(host,()=>bench(a,step))
    }
    if(S.room===r.id){
     closePanel()
     if(near())bench(a,step)
     else meet()
    }else travel(r.d,()=>{
     const door=markers.find(m=>m.o.id===r.id)?.o
     if(door)walk(door,()=>{enterRoom(r.id);meet()})
    })
   })
  }
  $('walkChoice').onchange=e=>{book(hideaways[+e.target.value]);$('walkChoice').focus({preventScroll:true})}
  if(open){
   $('joinWalk').onclick=()=>{
    if(!safe())return
    if(invited){
     delete S.pal
     if(save()){closePanel();toast(residentName(a)+' · '+t('See you soon!','下次見！'))}
    }else inviteAndGo(()=>{closePanel();toast(residentName(a)+' · '+t('Let’s walk!   K','一起散步吧！   K'))})
   }
   for(const b of top.querySelectorAll('[data-outing]'))b.onclick=()=>depart(+b.dataset.outing)
  }
  if(finished){
   $('tryClip').onclick=()=>{
    state.wear=!state.wear
    $('tryClip').setAttribute('aria-pressed',String(state.wear))
    showModel('clipArt',a,code,angle(),state.wear)
   }
   $('putClip').onclick=()=>{
    if(!safe()||!done(a))return
    if(worn)delete S.charm
    else S.charm=a.id
    if(save()){sfx('got');closePanel();toast(who(plan)+' · '+(worn?t('Back in your bag','收回背包'):t('Ready to go!','出發！')))}
   }
  }
  turns(top,d=>{
   state.angle=(angle()+d*.5+4)%4
   showModel('clipArt',a,code,angle(),state.wear)
  })
  showModel('clipArt',a,code,angle(),wearing)
  castView($('charmFriend'),{little:a.index},0,.22,state.win?'cheer':'chat')
  $('charmFriend').firstChild.setAttribute('aria-label',residentName(a))
 }
 // Two previews are rendered at once. Nothing is written until the
 // choice is confirmed. Changing a previous piece keeps the later ones.
 function bench(a,step,state={}){
  if(!a)return
  const plan=charmPlans[a.index],item=plan.stops[step],r=venues[item?.id]
  if(!canMake(a,r)||!near())return book(a)
  const code=progress(a),token=slot
  const label=keeper(r).name
  const edit=step<code.length
  state.angle??=0
  state.choice??=+(code[step]==='b')
  const option=i=>code.slice(0,step)+(i?'b':'a')+code.slice(step+1)
  const refreshBench=()=>bench(a,step,state)
  const choose=()=>item.choices.map((k,i)=>'<button data-clip="'+i+'" aria-pressed="'+(state.choice===i)+'"><span id="clipArt'+i+'"></span><b>'+t(...k)+'</b></button>').join('')
  const h='<div id="clipBench"><strong>'+who(r)+' · '+label+'</strong>'+
   '<div class="charmTalk"><div id="charmFriend"></div><div><b>'+residentName(a)+'</b><p>'+who(item)+'</p></div></div>'+
   '<div class="clipPicks">'+choose()+'</div>'+ 
   '<div class="charmToggles"><button data-turn="-1">'+t('Turn left','向左轉')+'</button><button data-turn="1">'+t('Turn right','向右轉')+'</button></div>'+
   '<div class="note">'+(crew.on?t('Take turns picking a piece together.','輪流挑選一件配件吧。')+' ':'')+t('You can come back to change it.','隨時可以回來更換。')+'</div></div>'
  panel(who(plan)+' · '+(step+1)+'/3',h,[
   [title(),()=>book(a)],[edit?t('Use this piece','換上配件'):t('Add this piece','裝上配件'),()=>{
    if(!el.isConnected||!modal.open||slot!==token||progress(a)!==code||!near()||!canMake(a,r))return
    const next=option(state.choice)
    if(next!==code){
     ;(S.trinkets??=Array(10).fill(''))[a.index]=next
     if(!save())return
     sfx('got')
     refresh()
    }
    book(a,{win:done(a),wear:done(a)})
   },'primary']
  ],refreshBench)
  const el=$('clipBench'),pick=el.querySelectorAll('[data-clip]')
  for(const b of pick)b.onclick=()=>{
   state.choice=+b.dataset.clip
   for(const row of pick)row.setAttribute('aria-pressed',String(+row.dataset.clip===state.choice))
  }
  const draw=()=>{for(let i=0;i<2;i++)showModel('clipArt'+i,a,option(i),state.angle)}
  turns(el,d=>{state.angle=(state.angle+d*.5+4)%4;draw()})
  draw()
  castView($('charmFriend'),{little:a.index},0,.183,'chat')
  $('charmFriend').firstChild.setAttribute('aria-label',residentName(a))
 }
 function handle(r){
  const a=PAL.self()
  if(canMake(a,r))return near()?bench(a,current(a,r)):book(a)
 }
 return {book,title,total,hostLabel,handle,link,progress}
})()
