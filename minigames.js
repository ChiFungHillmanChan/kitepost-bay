// The activity belongs to the current dialog. The profile only stores unique
// passport stamps. Mistakes never spend anything or erase a finished step.
function portKey(e){
 const game=$('portPlay')
 if(!game||e.isComposing||e.target.matches?.('select,input,textarea'))return
 if(game.key?.(e.key.toLowerCase()))e.preventDefault()
}
function shuffled(a){
 a=a.slice()
 for(let i=a.length-1;i;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[j],a[i]]=[a[i],a[j]]
 }
 return a
}
function startPortGame(r){
 if(!r||S.room!==r.id)return
 const duo=['type','guard'].includes(r.game)
 if(duo&&!crew.on){
  const intro=()=>panel(venueLabel(r),'<div class="teamInvite">'+portrait('Pip',86)+portrait('Fig',86)+'</div><p>'+
   t('Two friends share one screen here. Invite someone beside you to play the blue side. You can practise both parts by yourself.','這裏需要兩人合力。邀請身旁的朋友玩藍色的一邊。也可以自己先練習兩邊。')+'</p>',[
   [t('Solo practice','單人練習'),()=>runPortGame(r,true)],
   [t('Join as P2','玩家二加入'),()=>{crew.join();runPortGame(r)},'primary']
  ],intro)
  return intro()
 }
 runPortGame(r)
}
function runPortGame(r,practice=false,duet=false){
 const w=beyond(r.d),owner=slot,player=S,event=town.ticket('room:'+r.id)
 let host,game,done=false,note,assist=false
 const seats=contestCast()
 const active=()=>!done&&modal.open&&$('portPlay')===host&&owner===slot&&player===S&&S.room===r.id&&S.d===r.d
 const api={r,w,practice,duet,
  get help(){return assist},
  get root(){return host},
  say(en,zh){note=[en,zh]},
  repaint,finish,paint:render,
  btn:(id,body,label='',cls='')=>'<button type="button" data-play="'+id+'"'+(label?' aria-label="'+label+'"':'')+(cls?' class="'+cls+'"':'')+'>'+body+'</button>',
  group:(html,cls='')=>'<div class="playRow '+cls+'">'+html+'</div>'
 }
 function render(){
  if(done)return
  const simple=!['guard','type'].includes(r.game)
  const helpKey=()=>assist?(simple?t('Hide','收起'):t('Hide hint','隱藏提示')):t('Hint','提示')
  panel(venueLabel(r)+(practice?t(' · Practice',' · 練習'):''),'<section id="portPlay" class="'+(simple?'counterGame ':'')+'p-'+r.game+'" style="--bright:'+w.bright+';--deep:'+w.deep+';--sky:'+w.floor+'"></section>',[
   [simple?t('Back','返回'):t('Back to room','返回房間'),closePanel],[simple?t('Restart','重玩'):t('Start over','重新開始'),()=>runPortGame(r,practice,api.duet)],
   [helpKey(),()=>{assist=!assist;note=null;repaint();$('actions').lastChild.textContent=helpKey()},'primary']
  ],render)
  const last=host?.dataset
  const card=host=$('portPlay')
  if(game.round){
   Object.assign(card.dataset,{cursor0:last?.cursor0||'0',cursor1:last?.cursor1||'0'})
   if(practice)card.dataset.hand=last?.hand||'0'
  }
  padFocus=false
  const live=()=>active()&&card===host&&!preferences.open
  if(game.round)sharedKeys(card,'[data-play]',live,b=>take(b.dataset.play),game.round)
  else card.onclick=e=>{
   const el=e.target.closest('[data-play]')
   if(live()&&el&&card.contains(el))take(el.dataset.play)
  }
  game.mount?.(card,take,live)
  if(game.pad)card.pad=(seat,press)=>{
   if(!live())return false
   const cmd=game.pad(seat,press)
   if(cmd==null)return false
   if(cmd==='hold')return true
   take(String(cmd));return true
  }
  card.key=key=>{
   if(!live()||!game.key)return false
   const k=game.key(key)
   if(k==null)return false
   take(String(k));return true
  }
  repaint()
 }
 function take(k){
  if(!active())return
  note=null;game.choose(k)
  if(active())repaint()
 }
 function repaint(){
  if(!active())return
  const el=document.activeElement,key=host.contains(el)?el.dataset.play:null
  const top=modal.scrollTop
  const view=game.view()
  host.innerHTML='<div class="portBrief">'+portSeal(r,49)+'<span>'+view.prompt+'</span><b>'+view.status+'</b></div>'+
  '<div class="portBoard">'+view.board+'</div><div role="status" class="gameNote">'+(note?t(...note):view.reply||'')+'</div>'+
  (assist?'<div class="portClue">'+icon('star',23)+view.hint+'</div>':'')
  if(r.game!=='guard')seats(host)
  game.decorate?.(host)
  if(gamepadIndex!==null&&['guard','type'].includes(r.game)){
   const info=r.game==='guard'?t('← → move · A to lock, then A to cast','← → 移動 · A 鎖定，再按 A 發射'):t('← → choose · A type · Y cover','← → 選擇 · A 輸入 · Y 遮字')
   const hands=practice?t('X pass to the other side','X 交給另一邊'):t('Both pads','兩個控制器')
   host.insertAdjacentHTML('beforeend','<small class="gamepadGuide">'+hands+' · '+info+'</small>')
   showGameCursors(host)
  }
  if(key!=null)[...host.querySelectorAll('[data-play]')].find(b=>b.dataset.play===key)?.focus({preventScroll:true})
  modal.scrollTop=top
 }
 function finish(){
  if(!active())return
  done=true
  const first=!practice&&!worldClear(r)
  let growth=0
  if(!practice){
   if(!town.round(event,first,()=>{
    if(!first)return
    ;(S.stamps??=[]).push(r.id)
    game.firstClear?.()
    if(S.club){
     growth=S.club.beds.filter(v=>v&&v%3).length
     if(growth)townLife.grow(S.club)
    }
   }))return
   if(first)refresh()
  }
  sfx('got')
  const show=()=>{
   const next=w.rooms.find(p=>!worldClear(p))
   const neighbour=practice?null:secretDoor(r)
   const heading=practice?t('Practice complete','練習完成'):first?t('New stamp!','新印章！'):t('Well played!','玩得好！')
   const pass=w.rooms.map(p=>'<div class="'+(worldClear(p)?'full':'blank')+'">'+portSeal(p,79)+'<span>'+who(p)+'</span></div>').join('')
   const text=practice?t('Invite a friend to earn the team stamp.','邀請一位朋友來獲得雙人印章。'):
    S.stamps.length===30?t('All thirty stamps! Your kite has visited every port.','集齊三十個印章！你的風箏到過每個港口了。'):
    !next?t('All three! The flags are up at ','集齊三個！旗幟已在這裏升起：')+who(w):
     t('Stamped at ','蓋上印章：')+who(r)+' · '+who(w)
   panel(heading,(game.souvenir?'<div id="stampArt"></div>':'')+'<div class="passport">'+pass+'</div><p class="center">'+text+(practice?'':' · +'+(first?10:3)+' XP')+'</p>'+
    (growth?'<p class="center">'+townLife.fruit(1,28)+' '+t('Pots grew in Rain Orchard','雨果園的盆栽長大了')+' × '+growth+'</p>':'')+
    (practice?'':'<button id="firstToy">'+portSeal(r,39)+' '+modelName(r)+' · '+t('See model','查看模型')+' ›</button>')+(neighbour?friendLink(neighbour):''),[
    [t('Play again','再玩一次'),()=>startPortGame(r)],[t('Back to room','返回房間'),closePanel],
    next&&!practice?[t('Visit ','前往')+who(next),()=>enterRoom(next.id),'primary']:[t('10 worlds','十個世界'),()=>worldChart(),'primary']
   ],show)
   game.souvenir?.($('stampArt'),show)
   if(!practice){
    const toy=$('firstToy'),door=$('friendLink')
    const ready=()=>toy.isConnected&&modal.open&&!preferences.open&&owner===slot&&player===S&&S.room===r.id
    toy.onclick=()=>{if(ready())modelShelf(r)}
    if(neighbour)door.onclick=()=>{if(ready()&&door.isConnected)findHideout(neighbour)}
   }
  }
  show()
 }
 const makers={mosaic:portTiles,maze:portMaze,pairs:portPairs,path:portPath,keys:portKeys,echo:portEcho,serve:portServe,beads:portBeads,weight:portWeight,type:portType,guard:portGuard}
 game=makers[r.game](api)
 render()
}
function portGuard(a){
 // The scout aims the light, the keeper shields the beacon. Both roles
 // must lock the displayed lane before a spell can land.
 const boss=a.r.id==='keep',sky=signalSky(boss)
 const stage=watchTable()
 const tasks=shuffled([[0,2],[2,0],[1,2],[0,1],[2,1]]).slice(0,boss?5:3).concat([[1,1]])
 let p=[1,1],set=[false,false],phase=0,seen=5
 const alive=()=>set.every(Boolean)
 const action=i=>i?t('Shield','舉盾'):t('Shine','發光')
 const target=i=>tasks[phase][i]
 const commands={a:'0L',d:'0R',w:'0!',s:'0!',arrowleft:'1L',arrowright:'1R',arrowup:'1!',arrowdown:'1!'}
 const rune=i=>i?'<path fill="#64daf8" d="M0 -14Q7 -9 13 -9Q13 7 0 14Q-13 7 -13 -9Q-5 -9 0 -14Z"/>':'<path fill="#ffdc4a" d="M0 -15L5 -5 15 -5 7 3 9 14 0 8 -9 14 -7 3 -15 -5 -5 -5Z"/>'
 const svg=i=>'<svg aria-hidden="true" viewBox="-18 -18 36 36" stroke="#52354a" stroke-width="2.3" stroke-linejoin="round">'+rune(i)+'</svg>'
 return {
  round:()=>phase,
  decorate(host){stage.setup(host,{players:p.slice(),locks:set.slice(),goals:tasks[phase],kind:phase===tasks.length-1?5:phase,round:phase})},
  souvenir(section){watchFinal(a.r,tasks.length,seen,section,j=>seen=j,a.practice)},
  key(k){return commands[k]||(k===' '&&alive()?'fire':null)},
  choose(k){
   if(k==='fire'){
    if(!alive())return
    if(++phase===tasks.length)return a.finish()
    sfx('got');set=[false,false];return
   }
   const i=+k[0]
   if(set[i])return
   if(k[1]==='!'){
    if(p[i]!==target(i))return a.say('P'+(i+1)+' · Aim for lane '+(1+target(i))+'.','玩家'+(i+1)+' · 請瞄準第 '+(1+target(i))+' 條路。')
    set[i]=true
    if(alive())sfx('got')
   }else p[i]=Math.max(0,Math.min(2,p[i]+(k[1]==='L'?-1:1)))
  },
  view(){
   const captain=phase===tasks.length-1
   const lanes=[0,1,2].map(i=>{
    const where=[0,1].filter(k=>p[k]===i)
    const shield=target(1)===i,enemy=target(0)===i
    const description=t('Lane ','第 ')+(i+1)+t(' · ',' 列 · ')+
     (enemy?t('Star ','星星 '):'')+(shield?t('Shield ','盾牌 '):'')+
     where.map(k=>'P'+(k+1)+(set[k]?t(' ready',' 準備好'):'')).join(' · ')
    return '<div role="img" aria-label="'+description+'" class="guardLane'+(where.length>1?' linked':'')+'"><b>'+(i+1)+'</b><div>'+
     [0,1].map(k=>target(k)===i?svg(k):'').join('')+'</div>'+
     (enemy?'<div class="watchGuest" role="img" aria-label="'+t(...watchGuests[captain?5:phase])+'"></div>':shield?'<div class="beacon">'+portSeal(a.r,52)+'</div>':'')+
     where.map(k=>'<div class="fighter f'+k+(set[k]?' locked':'')+'">'+contestHero(k)+(set[k]?'<span class="palm">'+svg(k)+'</span>':'')+'<small>P'+(k+1)+'</small></div>').join('')+'</div>'
   }).join('')
   const levels=tasks.map((_,i)=>'<i class="'+(phase>i?'sent':phase===i?'hot':'')+'"></i>').join('')
   const pads=[0,1].map(i=>{
    const col=i?'cool':'warm'
    return '<div class="fighterKeys '+col+'"><strong>P'+(i+1)+' '+svg(i)+' '+(i?'← ↑ →':'A W D')+'</strong><div>'+
    a.btn(i+'L',art('pad-left',23),'P'+(i+1)+' '+t('Left','向左'))+
    a.btn(i+'!',set[i]?'✓':action(i),'P'+(i+1)+' '+action(i),a.help&&target(i)===p[i]?'suggest':'')+
    a.btn(i+'R',art('pad-right',23),'P'+(i+1)+' '+t('Right','向右'))+'</div></div>'
   }).join('')
   const power=alive()?a.btn('fire',t('Cast together','合力發射')+' ✦ '+t('Space','空白鍵'),'','primary'):set.map((charged,i)=>'<span class="'+(charged?'ready':'')+'">P'+(i+1)+' '+(charged?'✓':action(i))+'</span>').join('')
   const prompt='<span class="watchLong">'+t('P1 shines at the star. P2 guards the shield. When both light up, cast together!','玩家一對準星星發光，玩家二對準盾牌。兩邊亮起後一起發射！')+'</span>'+
    '<span class="watchShort">'+t('P1 star · P2 shield. Light both!','玩家一找星星，玩家二找盾牌。')+'</span>'
   return {prompt,status:phase+'/'+tasks.length,
    board:'<div class="watchMeter"><b>'+t(...watchGuests[captain?5:phase])+' · '+t('Wave ','第 ')+(phase+1)+t('',' 波')+'</b>'+levels+'</div>'+
     '<div class="guardField '+(alive()?'charged':'')+'">'+sky+lanes+'</div><div class="twoKeys">'+pads+'</div><div class="duoPower" role="status">'+power+'</div>',
    hint:t('P1 to lane ','玩家一移到第 ')+(target(0)+1)+t(', then W. P2 to lane ',' 條路再按 W。玩家二移到第 ')+(target(1)+1)+t(', then ↑.',' 條路再按 ↑。')}
  }
 }
}
