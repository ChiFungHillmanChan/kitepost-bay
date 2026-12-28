// The social layer over the street: name tags, speech bubbles, the phrase
// book and a friend's card. Every message goes out through players.
const streetBar=(()=>{
 const tags=new Map(),extras=[],REACH=2.8
 let layer=null,talks=null,mine=null,closeBy='',roll=null,chat=null
 const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const nameOf=p=>t(p.name[0],p.name[1])
 const jobOf=p=>p.job<0?t('Little one','小寶寶'):t(townRules.jobs[p.job].en,townRules.jobs[p.job].zh)
 const kindOf=players.label
 const gap=p=>Math.hypot(p.x-S.x,p.z-S.z)
 const bubble=(n,cls='')=>{const el=document.createElement('div');el.className='streetBubble '+cls;el.textContent=lineText(n);return el}
 function hud(){
  let bar=$('streetBar')
  if(!bar){
   bar=document.createElement('div');bar.id='streetBar';$('dock').before(bar)
   layer=document.createElement('div');layer.id='kids';$('pins').before(layer)
   talks=document.createElement('div');talks.id='talks';$('pins').after(talks)
  }
  // Rooms and the ride pier have their own controls along this edge.
  bar.hidden=patrol.active()||!!S.room||!!S.pier
  const g=town.progress(),n=questBook.waiting(),look=lifeStyle()
  const make=(id,html,name,fn)=>{const b=btn(html,fn);b.id=id;b.title=name;b.setAttribute('aria-label',name);return b}
  const level=make('myLevel','<b>'+salonPortrait(look,44)+'<i class="levelNumber">'+g.level+'</i></b><span><strong>'+town.title()+'</strong><i><em style="width:'+Math.round(g.part*100)+'%"></em></i></span>'+(careersPath.slotsLeft()>0?'<u>!</u>':''),
   t('Level ','等級 ')+g.level+' · '+town.title()+(g.need?' · '+g.now+'/'+g.need+' XP':''),()=>careersPath.open())
  level.setAttribute('aria-keyshortcuts','8')
  bar.replaceChildren(level,
   make('goEmote',greetings.sticker('wave',38)+'<span>'+t('Act','表情')+'</span>',t('Gestures · R','表情動作 · R'),()=>greetings.menu()),
   make('goSpeak',icon('sound',30)+'<span>'+t('Say','講話')+'</span>',t('Say something · 6','講話 · 6'),()=>phrases()),
   make('goQuest',icon('book',30)+'<span>'+t('Quests','任務')+'</span>'+(n?'<u>'+n+'</u>':''),t('Quest book · 7','任務簿 · 7')+(n?' · '+n:''),()=>questBook.open()))
  for(const [i,id] of ['goEmote','goSpeak','goQuest'].entries())$(id).setAttribute('aria-keyshortcuts',['R','6','7'][i])
  health()
 }
 function health(){
  const b=$('myLevel')
  if(!b)return
  const c=town.data()
  b.classList.toggle('sniffle',c.sniffle)
  b.querySelector('.statePicture')?.remove()
  if(c.sniffle||c.shield){
   const el=document.createElement('span')
   el.className='statePicture'
   el.innerHTML=c.sniffle?'<svg aria-hidden="true" viewBox="0 0 48 48"><g stroke="#58364a" stroke-width="3" stroke-linejoin="round"><path d="M22 22Q-1 1 4 22Q5 35 17 29Q6 41 21 40L27 40Q42 41 31 29Q43 35 44 22Q49 1 26 22" fill="#b8a1f3"/><path d="M23 19L17 10M25 19L31 10" fill="none"/><ellipse cx="24" cy="24" rx="8" ry="10" fill="#795eaa"/></g><path d="M19 23h3m4 0h3" stroke="white" stroke-width="3"/></svg>':satchel.picture('brolly',27)
   b.append(el)
  }
  b.setAttribute('aria-label',b.title+(c.sniffle?t(' · Sneezing',' · 正在打噴嚏'):c.shield?t(' · Umbrella up',' · 守護傘已打開'):''))
 }
 // Every name carries the provider's label, including distant ones.
 function tagFor(p){
  let el=tags.get(p.id)
  if(!el){
   el=btn('',()=>meet(p.id),'kidTag');el.dataset.kid=p.id
   tags.set(p.id,el);layer.append(el)
  }
  const near=p.id===closeBy,key=[near,p.level,p.job,p.ask?.trouble??-1,S.lang,nameOf(p),kindOf(p),innerWidth,innerHeight].join()
  if(el.dataset.key!==key){
   el.dataset.key=key
   el.innerHTML=(p.ask?'<b class="sos">!</b>':'')+esc(nameOf(p))+(near?' · Lv '+p.level:'')+'<small>'+esc(kindOf(p))+'</small>'
   el.classList.toggle('near',near);el.classList.toggle('asking',!!p.ask)
   el.setAttribute('aria-label',nameOf(p)+' · '+kindOf(p)+' · Lv '+p.level+(p.ask?' · '+t('Needs help','需要幫忙')+' · '+errands.line(p.ask.trouble):''))
  }
  return el
 }
 // Name tags attach to the head or the ground at the child's feet. Use
 // the same rectangles that laid out the real doors and signs this frame.
 const speakers=new Map(),self={}
 let lastScene=''
 function reset(){
  for(const el of tags.values())el.remove()
  for(const o of [...speakers.values(),self]){o.bubble?.remove();o.bubble=o.said=null}
  layer?.querySelectorAll('.soap').forEach(o=>o.remove())
  tags.clear();speakers.clear();mine=null;closeBy='';chat=null
  if(roll)roll.hidden=true
 }
 players.on('reset',reset)
 // Give both participants space on small screens. Keep the frame steady
 // while they talk. Return to the normal view as the courier walks away.
 function pairFrame(mid,width){
  if(!chat||chat.owner!==S||chat.scene!==players.sceneKey()||width>=28)return mid
  const radius=Math.hypot(chat.x-S.x,chat.z-S.z)
  if(radius>=4){chat=null;return mid}
  const blend=Math.max(0,Math.min(1,(28-width)/5,(4-radius)/3))
  return mid+(chat.centre-mid)*blend
 }
 players.on('me:gift',e=>{
  const p=players.get(e.to)
  if(!p)return
  const partner=crew.on&&!nearby(p)&&nearby(p,1)
  mine={line:e.line??30,gift:e.item,now:performance.now(),partner}
  const sent=mine
  queueMicrotask(()=>{
   if(mine===sent&&!modal.open)greetings.play(partner?1:0,streetLines[sent.line][3],'phrase')
  })
 })
 // When a doorway forces a nearby name well away from its owner, a short
 // leader still points to that child's hat or shoes. It is paint only.
 function leader(el,dx,head,foot,w,h,active){
  let key=''
  if(active){
   const side=dx<0?-1:1
   let fromX=Math.min(w-12,Math.max(12-w,dx)),fromY,targetX=dx,targetY
   if(head>=h-2){fromY=h-1;targetY=head+2}
   else if(foot<=2-h){fromY=1-h;targetY=foot+1}
   else{
    fromX=side*(w-1);fromY=0
    targetX-=side*Math.min(Math.abs(dx)*.21,Math.max(6,(foot-head)*.247))
    targetY=Math.min(foot-2,Math.max(head+3,0))
   }
   const length=Math.round(Math.hypot(targetX-fromX,targetY-fromY))
   if(length>=8&&length<94&&!(fromY===0&&Math.abs(targetX)<w)){
    const angle=Math.atan2(targetY-fromY,targetX-fromX).toFixed(2)
    const transform='translate('+Math.round(fromX)+'px,'+Math.round(fromY-1.5)+'px) rotate('+angle+'rad)'
    key=length+transform
    if(el.leadKey!==key){
     el.style.setProperty('--thread',transform)
     el.style.setProperty('--distance',length+'px')
    }
   }
  }
  if(el.leadKey!==key)el.classList.toggle('guided',!!key)
  el.leadKey=key
 }
 function place(el,p,space,speech=false){
  const [x,y]=world.project(p.x,world.is3d?2.84:2.44,p.z),[u,v]=world.project(p.x,0,p.z)
  if(x<-14||x>innerWidth+14||v<0||y>innerHeight)return false
  if(!el.widthCache){
   el.hidden=false
   el.widthCache=el.offsetWidth;el.tall=el.offsetHeight
  }
  const w=el.widthCache/2,h=el.tall/2
  const clamp=a=>Math.max(w+4,Math.min(innerWidth-w-4,a))
  const dx=Math.max(15,w*.62),up=y-h-(speech?12:1),down=v+h+(speech?8:2)
  const opts=[[x,up],[u,down],[x,up-16],[x-dx,up],[x+dx,up],[u-dx,down],[u+dx,down],[x,up-32]]
  if(!speech){
   opts.push([x,up-23-h],[x,down+17],[u,down+31])
   for(const j of [-1,1])opts.push([x+j*(w+.78*h),up-4],[x+j*(w+h),down],[x+j*(w+1.14*h),y+h])
  }
  if(speech||p.ask||document.activeElement===el){
   for(const j of [-1,1])opts.push([x+j*(w+18),up],[x+j*(w+18),down],[x+j*(w+26),y+h],[x+j*w,up-32])
   opts.push([x,down+25],[x,up-46],[x,down+42])
  }
  let pick=null,best=Infinity,expanded=false
  for(let i=0;i<opts.length;i++){
   if(!expanded&&i===opts.length-1&&best>=60){
    expanded=true
    for(const j of [-1,1])for(const n of [0,.54,1]){
     opts.push([x+j*w*n,up-2*h-9],[x+j*w*n,down+2*h+9])
    }
    // A tightly packed crowd may need the space beside the next tree.
    for(const dir of [-1,1])opts.push([x+dir*(w+21),up-h-11],[x+dir*(w+17),down+h+10])
   }
   const [cx,b]=opts[i],a=clamp(cx)
   if(b<h+4||b+h>innerHeight-4)continue
   let penalty=i*1.75+Math.abs(a-x)*.21+Math.max(0,Math.abs(cx-a)-w*.5)*.62
   for(const [r,s,m,n] of space){
    const overlap=Math.min(m+w+3-Math.abs(a-r),n+h+3-Math.abs(b-s))
    if(overlap>0){penalty+=60+overlap*9;if(penalty>=best)break}
   }
   if(penalty<best){best=penalty;pick=[a,b,w,h]}
   if(best<1)break
  }
  if(!pick||best>=89&&!speech&&!p.ask&&document.activeElement!==el)return false
  space.push(pick)
  const [a,b]=pick
  if(!speech){
   if(Math.abs(a-el.px)+Math.abs(b-el.py)>1)el.slid=performance.now()
   el.px=a;el.py=b
   leader(el,x-a,y-b,v-b,w,h,p.ask||p.id===closeBy||document.activeElement===el)
   el.classList.toggle('sliding',performance.now()-(el.slid||0)<110)
  }
  el.classList.toggle('underfoot',b>=v)
  const point=Math.round(Math.max(10,Math.min(w*2-10,x-a+w)))
  if(point!==el.tail){el.tail=point;el.style.setProperty('--tail',point+'px')}
  el.style.transform='translate('+Math.round(a-w)+'px,'+Math.round(b-h)+'px)'
  return true
 }
 function talk(owner,said,p,space,cls=''){
  let el=owner.bubble
  const live=said&&performance.now()-said.now<4200
  if(!live){el?.remove();owner.bubble=null;owner.said=null;return}
  if(owner.said!==said||owner.lang!==S.lang){
   el?.remove()
   el=owner.bubble=said.tag?document.createElement('div'):bubble(said.line,cls)
   if(said.tag){el.className='streetBubble streetAct';el.innerHTML=greetings.sticker(said.tag,32)}
   if(said.gift){
    el.classList.add('sentGift')
    el.insertAdjacentHTML('afterbegin',satchel.picture(said.gift,36))
   }else if(!said.tag&&cls==='mine')el.insertAdjacentHTML('afterbegin',greetings.sticker(streetLines[said.line][3],26))
   owner.said=said;owner.lang=S.lang;talks.append(el)
  }
  el.hidden=!place(el,p,space,true)
 }
 // On narrow screens reserve one short line right below the top tools.
 // Its position is independent of the camera and the moving visitors.
 function directorySpace(){
  if(!$('streetBar')||$('streetBar').hidden||S.room||S.pier||S.stroll||!S.labels||S.d>=4)return null
  const portrait=innerWidth<474
  if(!portrait&&innerHeight>520)return null
  const panel=$(portrait?'expeditionDock':'help')?.getBoundingClientRect()
  if(!panel)return null
  const u=innerWidth-Math.max(65,innerWidth-panel.right+56)
  const top=panel.bottom+(portrait?11:6)
  return [u,top+12.5,57,12.5]
 }
 // If none of the individual labels fits on a tiny screen, offer the
 // same names from a single list on a free stretch of sky or water.
 function rollCall(cast,space,visible){
  if(!cast.length||!S.labels||visible&&document.activeElement!==roll){
   if(roll)roll.hidden=true
   return
  }
  if(!roll){
   roll=btn('',()=>directory(),'directoryTag')
   roll.id='nearbyGroup'
   layer.append(roll)
  }
  const groups=[...new Set(cast.map(kindOf))]
  const caption=(groups.length===1?groups[0]:t('Friends nearby','附近的朋友'))+' × '+cast.length
  const key=[caption,innerWidth,innerHeight,S.textSize].join('/')
  if(roll.dataset.key!==key){
   roll.hidden=false
   roll.textContent=caption
   roll.setAttribute('aria-label',t('Friends nearby','附近的朋友')+' · '+caption)
   roll.dataset.key=key
   roll.w=roll.offsetWidth/2;roll.h=roll.offsetHeight/2
  }
  const {w,h}=roll
  const dock=hudBlocks?.find(v=>v.roll)
  if(dock){
   roll.hidden=false
   roll.style.transform='translate('+Math.round(dock[0]-w)+'px,'+Math.round(dock[1]-h)+'px)'
   return
  }
  const free=(x,y)=>x>=w+3&&x<=innerWidth-w-3&&y>=h+3&&y<=innerHeight-h-3&&
   space.every(([u,v,a,b])=>Math.abs(x-u)>=w+a+6||Math.abs(y-v)>=h+b+6)
  if(free(roll.x,roll.y)){roll.hidden=false;return}
  for(let j=0;j<8;j++)for(const y of [innerHeight-107-j*31,97+j*29]){
   for(const x of [w+6,innerWidth-w-6,innerWidth/2,innerWidth*.32,innerWidth*.68])if(free(x,y)){
    roll.x=x;roll.y=y;roll.hidden=false
    roll.style.transform='translate('+Math.round(x-w)+'px,'+Math.round(y-h)+'px)'
    return
   }
  }
  roll.hidden=true
 }
 function render(blocks=hudBlocks||[]){
  if(!layer)return
  if(lastScene!==players.sceneKey()){
   if(lastScene)reset()
   lastScene=players.sceneKey()
  }
  const cast=activeRide||travelTimer?[]:players.here().filter(p=>!world.kidReady||world.kidReady(p)),seen=new Set(cast.map(p=>p.id))
  for(const [id,el] of tags)if(!seen.has(id)){el.remove();tags.delete(id);speakers.get(id)?.bubble?.remove();speakers.delete(id)}
  const space=blocks.slice()
  for(const p of cast){
   const [x,y]=world.project(p.x,1.55,p.z),h=Math.abs(world.project(p.x,0,p.z)[1]-y)
   space.push([x,y,h*.51,h*.59])
   if(p.ask){
    const side=streetInk.side(p)
    const [u,v]=world.project(p.x+side*1.06,world.is3d?1.86:2.23,p.z+.16)
    space.push([u,v,h*.44,h*.39])
   }
  }
  talk(self,activeRide||travelTimer?null:mine,mine?.partner&&crew.on?crew:S,space,'mine')
  cast.sort((a,b)=>gap(a)-gap(b))
  closeBy=cast.length&&gap(cast[0])<REACH+1?cast[0].id:''
  cast.sort((a,b)=>+!!b.ask-+!!a.ask)
  for(const p of cast){
   if(!speakers.has(p.id))speakers.set(p.id,{})
   talk(speakers.get(p.id),p.line||(S.calm&&p.act),p,space)
  }
  let visible=0
  for(const p of cast){
   const el=tagFor(p)
   if(el.seenKey!==el.dataset.key){el.widthCache=el.tall=undefined;el.seenKey=el.dataset.key}
   el.hidden=!S.labels&&p.id!==closeBy&&!p.ask||!place(el,p,space)
   if(!el.hidden)visible++
  }
  rollCall(cast,space,visible)
  if(!activeRide)careersPath.check()
 }
 function say(line,to,who=0){
  if(modal.open)closePanel()
  mine={line,now:performance.now(),partner:who===1}
  greetings.play(who,streetLines[line][3],'phrase')
  players.send({type:'say',line,partner:who===1,...(to?{to}:{})})
  if($('helloNote'))$('helloNote').textContent=lineText(line)
 }
 const groups=()=>t(['Hello','Play','Help','Kind words','How I feel'],['打招呼','一起玩','幫忙','友善的話','心情'])
 function lines(root,list,to,who=0){
  const peer=to&&players.get(to)
  for(const n of list){
   const b=btn(greetings.sticker(streetLines[n][3],34)+'<span>'+lineText(n)+'</span>',()=>{
    if(to&&!nearby(peer,who)){
     closePanel();toast(t('Find your friend again.','請再找一找這位朋友。'));return
    }
    say(n,to,who)
   })
   b.dataset.phrase=n;root.append(b)
  }
 }
 function phrases(group=0,p=null,who=0){
  if(activeRide||travelTimer||patrol.active()||p&&!nearby(p,who))return
  const back=p?[[t('Back','返回'),()=>open(p.id,who)]]:[[t('Gestures','表情動作'),()=>greetings.menu()],...(players.here().length?[[t('Friends nearby','附近的朋友'),()=>directory()]]:[])]
  if(!p)back.push([friendBook.title(),()=>friendBook.open(), 'friendIndexLink'])
  panel(p?t('Say to ','對')+nameOf(p)+t('','說'):t('Say something','講話'),'<div class="townPage">'+
   (p?'<div class="recipient">'+salonPortrait(players.style(p),48)+'<span>'+esc(nameOf(p))+' · '+kindOf(p)+'</span></div>':'')+
   '<div class="townTabs" id="lineTabs" role="group"></div><div class="lineGrid" id="lineGrid"></div></div>',
   [...back,[t('Close','關閉'),closePanel,'primary']],()=>phrases(group,p,who))
  groups().forEach((name,i)=>{
   const b=btn(name,()=>{phrases(i,p,who);$('lineTabs')?.children[i]?.focus()},i===group?'selected':'')
   b.setAttribute('aria-pressed',i===group);$('lineTabs').append(b)
  })
  lines($('lineGrid'),streetLines.flatMap((v,i)=>v[0]===group?[i]:[]),p?.id,who)
 }
 function postCard(p,who,line=heartLines[0]){
  if(!nearby(p,who)||!satchel.count('card')||!heartLines.includes(line))return
  const ticket=town.ticket('give-card'),name=esc(nameOf(p)),stamp=n=>greetings.sticker(streetLines[n][3],50)
  const send=()=>{
   if(satchel.give('card',p,who,ticket,line)){
    sfx('got');closePanel();toast(t('Heart card sent! Kindness +1','心意卡已送出！愛心 +1'))
   }
  }
  panel(satchel.title('card')+' × '+satchel.count('card'),'<section class="townPage heartPost">'+
   '<div class="heartPaper" data-print="'+line+'"><div class="recipient">'+salonPortrait(players.style(p),60)+'<div>'+t('To ','給')+name+'<small>'+kindOf(p)+'</small></div><i>'+stamp(line)+'</i></div>'+
   '<p>'+lineText(line)+'</p><span>'+satchel.picture('card',39)+t('From me','我送給你的心意')+'</span></div>'+
   '<p>'+t('Pick a stamp · 1 card','選郵票 · 每次送一張')+'</p><div id="heartChoices" class="lineGrid"></div></section>',
   [[t('Back','返回'),()=>open(p.id,who)],[t('Send one · Kindness +1','送出一張 · 愛心 +1'),send,'primary']],()=>postCard(p,who,line))
  for(const n of heartLines){
   const b=btn(stamp(n)+'<span>'+lineText(n)+'</span>',e=>{
    postCard(p,who,n)
    const next=$('heartChoices')?.querySelector('[data-heart="'+n+'"]')
    if(!e?.detail)next?.focus()
    else if(next)modal.scrollTop=0
   },line===n?'selected':'')
   b.dataset.heart=n;b.setAttribute('aria-pressed',n===line);b.title=lineText(n);b.setAttribute('aria-label',lineText(n))
   $('heartChoices').append(b)
  }
 }
 function card(p,html){
  const view='<div id="kidView"></div>'
  const scene=p.ask?'<div class="askScene">'+view+streetInk.picture(p.ask.trouble,69)+'</div>':view
  return '<div class="kidCard">'+scene+'<div><h3>'+esc(nameOf(p))+'</h3><p><b>Lv '+p.level+'</b> · '+esc(jobOf(p))+'</p><p class="kindMark">'+kindOf(p)+'</p>'+html+'</div></div>'
 }
 const paint=(p,pose='still')=>castView($('kidView'),players.style(p),0,.12,pose)
 const nearby=(p,who=0)=>!!p&&players.get(p.id)===p&&p.scene===players.sceneKey()&&
  (who===1?crew.on&&Math.hypot(p.x-crew.x,p.z-crew.z)<REACH+.1:gap(p)<REACH+.1)
 function directory(gift=false){
  panel(t('Friends nearby','附近的朋友'),'<div class="townPage"><p>'+t('Choose a name to walk over.','選擇名字，走近這位朋友。')+'</p><div class="townList" id="townFriends"></div></div>',
   [[t('Back','返回'),()=>gift?satchel.open():phrases()],[t('Close','關閉'),closePanel]],()=>directory(gift))
  for(const p of players.here().sort((a,b)=>gap(a)-gap(b))){
   const el=btn(salonPortrait(players.style(p),48)+'<span><b>'+nameOf(p)+'</b> · '+kindOf(p)+'<small>Lv '+p.level+' · '+jobOf(p)+(p.ask?' · '+t('Needs help','需要幫忙'):'')+'</small></span>',()=>{
    closePanel();meet(p.id)
   },'townCard')
   el.dataset.visit=p.id;$('townFriends').append(el)
  }
 }
 function open(id,who=0){
  const p=players.get(id)
  if(!nearby(p,who))return toast(t('Walk a little closer.','再走近一點吧。'))
  players.hold(id,5500)
  if(!who)chat={owner:S,scene:p.scene,centre:(p.x+S.x)/2,x:S.x,z:S.z}
  const more=extras.flatMap(fn=>fn(p,who)||[])
  const issue=p.ask?'<div class="helpIssue"><p class="askLine">'+errands.line(p.ask.trouble)+'</p><p>'+errands.tip(p,who)+'</p><small>'+errands.progress(p)+'</small></div>':''
  const place=p.ask?'<small class="askStreet">'+districtName(S.d)+'</small>':''
  panel(nameOf(p),'<div class="townPage'+(p.ask?' kidHelp':'')+'">'+card(p,place)+issue+'<div class="lineGrid" id="kidLines"></div></div>',
   [...more,[t('Close','關閉'),closePanel]],()=>open(id,who))
  paint(p,p.ask?'still':'wave')
  const extra=document.createElement('div')
  extra.className='row kidExtras'
  const all=btn(t('More phrases','更多對話'),()=>phrases(0,p,who))
  all.id='kidMore';extra.append(all)
  if(p.person&&!p.ask){
   const tip=btn(t('Favourite game','喜歡的遊戲'),()=>friendBook.page(p.person,{id,who}))
   tip.id='kidTrail';extra.append(tip)
  }
  if(satchel.count('card')){
   const stamp=btn(t('Pick a greeting','挑選祝福語'),()=>postCard(p,who))
   stamp.id='kidCardChoice';extra.append(stamp)
  }
  // Resolve the call before browsing conversation options. Keep the actual
  // buttons in normal reading order for touch, keyboard and controllers.
  if(p.ask){
   const chatBox=document.createElement('div')
   chatBox.className='townPage afterHelp'
   chatBox.append(extra,$('kidLines'));$('actions').append(chatBox)
  }else $('kidLines').before(extra)
  lines($('kidLines'),[0,8,28,18,26,6],id,who)
 }
 // Select a real, reachable approach. Holding the target prevents a long
 // crossing, a slot change or a visitor rotation from breaking the walk.
 function meet(id,onArrival=null){
  const p=players.get(id)
  if(!p||p.scene!==players.sceneKey()||modal.open||activeRide||travelTimer)return
  if(gap(p)<REACH)return open(id)
  const extra=[[0,1.86],[0,-1.86],[0,0]]
   .map(([a,b])=>[p.x+a,p.z+b]).filter(([x,z])=>valid(x,z))
   .sort((a,b)=>Math.hypot(a[0]-S.x,a[1]-S.z)-Math.hypot(b[0]-S.x,b[1]-S.z))
  for(const at of [...chatSpots(p,S,REACH),...extra]){
   const end=path(...at).at(-1)
   if(!end||Math.hypot(end[0]-p.x,end[1]-p.z)>REACH||Math.hypot(end[0]-at[0],end[1]-at[1])>.3)continue
   players.hold(id,2600)
   return walk({id:'kid',kid:id,x:p.x,z:p.z,front:at},()=>{if(nearby(p)&&(!onArrival||onArrival()))open(id)})
  }
  toast(t('Try the path by the square.','請試試廣場旁的小路。'))
 }
 function hit(px,py){
  if(!layer||activeRide)return
  // A sign or a stall in front of a friend takes the tap.
  const ahead=p=>markers.some(({o})=>{
   if(!(o.z>p.z+.4)||o.z>p.z+5)return false
   const [u,v]=world.project(o.x,0,o.z),w=Math.abs(world.project(o.x+Math.max(1,(o.w||2)/2),0,o.z)[0]-u)
   return Math.abs(px-u)<w&&py<v+4&&py>world.project(o.x,2.7,o.z)[1]
  })
  for(const p of players.here()){
   const [u,v]=world.project(p.x,0,p.z),top=world.project(p.x,2.2,p.z)[1],h=v-top
   if(Math.abs(px-u)<Math.max(15,h*.42)&&py>top-4&&py<v+6&&!ahead(p))return p.id
  }
 }
 const closest=(who=S)=>players.here().map(p=>[Math.hypot(p.x-who.x,p.z-who.z),p.id]).sort((a,b)=>a[0]-b[0])[0]
 // The friend the action key means. A sign at the player's feet comes first.
 const beside=(who,sign)=>{
  const first=closest(who),gap=sign?distance(sign,who):99
  return first&&first[0]<REACH&&gap>2.1&&first[0]<gap?first[1]:''
 }
 return {hud,health,render,pairFrame,nearby,directorySpace,directory,phrases,say,meet,open,hit,closest,beside,card,paint,extras,nameOf,jobOf,esc,mine:()=>mine}
})()
