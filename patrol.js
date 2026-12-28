// A shared-screen action game on the real town square. Walking, the second
// controller and steering stay live. The save contains wins, never a battle.
const patrol=(()=>{
 const side=['#f55b38','#318de5']
 const glyph=i=>i?'◆':'●'
 const ink=i=>i?'#16417b':'#8c301d'
 const active=()=>!!round
 const whoPlays=i=>i?crew:S
 const count=()=>S.patrols?.length||0
 const title=()=>t('Lantern Patrol','守燈小隊')
 const win=w=>S.patrols?.includes(w.id)
 const radius=4.18
 let round=null
 function rules(){
  return '<p>'+t('Protect the lantern from three waves of ink imps. Go close to your mark and fire a star. The first press walks you closer if you’re far away.','守住花燈，趕走三波墨魔。靠近自己的記號，發射星星。距離太遠時，按一下就能走近。')+'</p>'+
   '<div class="guardRules"><b>P1 ●</b><span>W A S D　·　E</span><b>P2 ◆</b><span>← ↑ ↓ →　·　/</span></div>'+
   '<p>'+t('Or tap your big button, or press A on your own controller. Take turns against the crowned imp. There’s no clock. Imps wait at the lantern.','也可輕點自己的大按鈕，或各自在控制器上按 A。遇上戴王冠的墨魔就輪流發射。沒有倒數，墨魔會在花燈旁等你。')+'</p>'
 }
 function menu(){
  const w=dayTrip()
  const list=w?[w,...farLands.filter(a=>a!==w)]:farLands
  const places=list.map(v=>'<button data-patrol="'+v.d+'">'+pennantIcon(v,45)+'<span>'+who(v)+'</span><b>'+(win(v)?'✓':'›')+'</b></button>').join('')
  panel(title()+' · '+count()+'/10',rules()+'<div class="note">'+t('Each win lights a pair of town lanterns and unlocks a new photo frame.','每個廣場首次勝出，點亮一對花燈，還會得到一款新相框。')+'</div><div id="starPorts">'+places+'</div>',[
   [t('Play together','結伴同遊'),crew.menu],[t('Explore','探索'),closePanel]
  ],menu)
  for(const b of $('starPorts').children)b.onclick=()=>visit(beyond(+b.dataset.patrol))
 }
 function visit(w){
  if(w&&crew.on)travel(w.d,begin)
 }
 function begin(){
  if(!dayTrip()||!crew.on||S.room||round)return
  stop()
  const w=dayTrip()
  round={w,level:0,time:0,imps:[],shots:[null,null],switchAt:0}
  Object.assign(S,{x:17.82,z:19.44,theta:-1.56})
  Object.assign(crew,{x:22.18,z:19.44,theta:1.56})
  document.body.classList.add('guarding')
  $('tip').style.opacity=$('toasts').style.opacity=0
  nextWave()
  closePanel()
 }
 function nextWave(){
  const r=round,j=++r.level,idx=r.w.d-6
  r.switchAt=0
  // The two single-colour formations change sides. The large imp switches
  // shields after every star and can only retreat once both have played.
  r.imps=Array.from({length:j===3?1:2},(_,i)=>{
   const sign=(i?1:-1)*(j===2?-1:1)
   const max=[1,2,4][j-1]
   return {i,boss:j===3,color:i,sign,hp:max,max,age:0,x:20+sign*9.66,z:17.37,seed:idx*.67+i*1.43}
  })
  paint()
 }
 function paint(){
  const r=round
  if(!r)return
  const bar=$('patrol')
  bar.hidden=false
  bar.innerHTML='<div id="guardStatus"><span>'+pennantIcon(r.w,42)+'<b>'+who(r.w)+'</b></span><span id="guardTrack" role="status"></span><button id="patrolPause" aria-label="'+t('Pause patrol','暫停守燈')+'">Ⅱ</button></div>'+
   '<div id="guardTargets"></div><span id="guardP0">P1</span><span id="guardP1">P2</span><div id="guardKeys"></div>'
  $('patrolPause').onclick=pause
  for(const m of r.imps){
   const b=btn('',null,'guardTarget')
   b.aim=()=>fire(m.color)
   b.id='imp'+m.i;$('guardTargets').append(b)
  }
  for(let i=0;i<2;i++){
   const b=btn('',null,'guardFire')
   b.aim=()=>fire(i)
   b.id='fire'+i;$('guardKeys').append(b)
  }
  for(const id of ['guardKeys','guardTargets'])sharedKeys($(id),'button',()=>round===r,b=>b.aim(),()=>r.level)
  r.label='';status()
 }
 function intent(i){return round.imps.find(m=>m.hp&&m.color===i)}
 function ready(i,m=intent(i)){return !!m&&distance(m,whoPlays(i))<=radius}
 function status(){
  const r=round
  const key=[r.level,...r.imps.map(m=>m.color+':'+m.hp),...r.shots.map(Boolean),ready(0),ready(1)].join(',')
  if(r.label===key)return
  r.label=key
  const boss=r.level===3
  $('guardTrack').innerHTML='<strong>'+t('Wave ','第 ')+r.level+'/3'+t('',' 波')+'</strong>　'+[1,2,3].map(v=>v===r.level?'★':v<r.level?'✓':'☆').join(' ')
  for(let i=0;i<2;i++){
   const m=intent(i),b=$('fire'+i),near=ready(i,m)
   const cap=!m?(boss&&r.imps[0].hp?t('Wait','稍等'):'✓'):r.shots[i]?'✦':near?t('Fire','發射'):t('Go','走近')
   b.innerHTML='<span>'+glyph(i)+' P'+(i+1)+'</span><b>'+cap+'</b><kbd>'+(i?'/':'E')+'</kbd>'
   b.setAttribute('aria-label','P'+(i+1)+' · '+cap)
   b.classList.toggle('charged',!!m&&near)
   b.setAttribute('aria-disabled',!!r.shots[i]||!m)
  }
  for(const m of r.imps){
   const b=$('imp'+m.i)
   b.hidden=!m.hp
   b.classList.toggle('inReach',ready(m.color,m))
   b.style.setProperty('--ink',ink(m.color))
   b.innerHTML='<span><b>'+glyph(m.color)+'</b> '+('▰'.repeat(m.hp))+'<i>'+('▰'.repeat(m.max-m.hp))+'</i></span>'
   b.setAttribute('aria-label','P'+(m.color+1)+' · '+t(m.boss?'Crowned imp':'Ink imp',m.boss?'王冠墨魔':'小墨魔')+' · '+m.hp+'/'+m.max)
  }
 }
 function seek(i,m){
  const x=m.x+Math.sign(20-m.x)*1.64,z=18.62
  if(i)crew.routeTo(x,z)
  else walk({x,z})
 }
 function fire(i){
  if(!round||modal.open||preferences.open||round.shots[i])return
  const m=intent(i)
  if(!m)return
  if(!ready(i,m))return seek(i,m)
  const a=whoPlays(i)
  if(i)crew.reset();else stop(true)
  a.theta=Math.atan2(m.x-a.x,m.z-a.z)
  const s={i,m,x:a.x,y:1.22,z:a.z,age:0}
  round.shots[i]=s
  if(i)crew.tuck()
  else if(!S.calm)courierMotion.reach=1
  sfx('open')
  status()
 }
 function hit(s){
  const r=round,m=s.m
  r.shots[s.i]=null
  --m.hp
  if(m.boss){m.color=1-m.color;m.sign*=-1}
  m.age=0
  m.flash=r.time+.29
  if(!r.imps.some(e=>e.hp))r.switchAt=r.time+(S.calm?.04:.49)
  sfx('got')
 }
 function tick(dt){
  if(!round||modal.open||preferences.open)return
  const r=round
  r.time+=dt
  if(r.switchAt&&r.time>=r.switchAt){
   if(r.level===3)return finish()
   nextWave()
  }
  for(const m of r.imps){
   if(!m.hp)continue
   m.age+=dt
   const h=m.age,hold=S.calm||r.shots[m.color]?.m===m
   const progress=S.calm?.2:Math.min(1,h/(m.boss?10:13))
   const name=m.boss?1.38:2.08
   const reach=name+(9.66-name)*(1-progress)
   const x=20+reach*m.sign,z=17.28+Math.sin((S.calm?0:h*.84)+m.seed)*.81+(m.boss?.78:0)
   const follow=S.calm?1:1-Math.exp(-dt*7.3)
   if(!hold||S.calm){m.x+=(x-m.x)*follow;m.z+=(z-m.z)*follow}
  }
  for(const s of r.shots)if(s){
   s.age+=dt
   if(S.calm||s.age>.271)hit(s)
  }
  status()
 }
 function position(){
  if(!round)return
  function put(el,x,y,z){
   const [a,b]=world.project(x,y,z)
   el.style.left=Math.round(a)+'px';el.style.top=Math.round(b)+'px'
  }
  for(const m of round.imps)if(m.hp)put($('imp'+m.i),m.x,m.boss?3.64:2.66,m.z)
  for(const i of [0,1]){
   const a=whoPlays(i)
   put($('guardP'+i),a.x,.02,a.z+.35)
  }
 }
 function restrict(a,x,z){
  if(!round)return
  if(a.x<8||a.x>32||a.z<15.45||a.z>21.75){
   const u=Math.min(32,Math.max(8,a.x)),v=Math.min(21.75,Math.max(15.45,a.z))
   if(clearStep(x,z,u,v)){a.x=u;a.z=v}
   else {a.x=x;a.z=z}
  }
 }
 function pause(){
  if(!round)return
  panel(title()+' · '+round.level+'/3',rules(),[
   [t('End patrol','離開守燈'),leave],[t('Resume','繼續'),closePanel,'primary']
  ],pause)
 }
 function leave(){
  if(!round)return
  stop();round=null
  $('patrol').hidden=true;$('patrol').replaceChildren()
  document.body.classList.remove('guarding')
  closePanel()
 }
 function finish(){
  const w=round.w,fresh=!win(w)
  leave()
  if(!town.round(town.ticket('patrol:'+w.id),fresh,()=>{
   if(fresh)(S.patrols??=[]).push(w.id)
  }))return
  if(fresh)refresh()
  const victory=()=>panel(t('The lantern shines!','花燈亮起來了！'),'<div class="pennantStory">'+pennantIcon(w,104)+'<div>'+who(w)+'<strong>'+title()+'　'+count()+'/10 · +'+(fresh?10:3)+' XP</strong></div></div><p>'+
   t('Two lights now glow at the centre door. Try your matching frame in the photo booth.','中間的門外亮起兩盞花燈。到合照館試試同款相框吧。')+'</p>',[
   [title(),menu],[t('Explore','繼續探索'),closePanel],
   [t('Take a photo','合照'),()=>postcardBooth({friend:8,angle:.3,pose:'cheer',ink:w.d-3}),'primary']
  ],victory)
  victory()
 }
 function key(e,k){
  if(!round)return false
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','tab'].includes(k))return false
  if(k==='enter'&&document.activeElement.tagName==='BUTTON')return false
  e.preventDefault()
  if(!e.repeat){
   if(k==='/'||k==='0')fire(1)
   if(k==='e'||k===' '||k==='enter')fire(0)
   if(k==='escape'||k==='h'||k==='?'||k==='p')pause()
  }
  return true
 }
 function pathPoint(s,f){
  const e=Math.max(0,Math.min(1,s.age/.271-f))
  return [s.x+(s.m.x-s.x)*e,s.y+(s.m.boss?.74:.19)*e+Math.sin(e*Math.PI)*.89,s.z+(s.m.z-s.z)*e]
 }
 return {get battle(){return round},side,win,title,active,menu,rules,visit,tick,position,restrict,pause,key,paint,fire,pathPoint}
})()
