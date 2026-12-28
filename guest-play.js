// A quick visit has three real toys. Repeat the favourite as often as
// you like. Music, input speed and the time away never affect an outcome.
const guestPlay=(()=>{
 const toyTitle=()=>windowGuests.names()
 const carName=i=>t(['Diner','Sleeper','Sun deck'][i],['餐車','臥鋪','觀景車'][i])
 const vaneName=i=>t(['Heart','Leaf','Sun','Moon'][i],['愛心','樹葉','太陽','月亮'][i])
 const turnText=i=>i+' '+t(i===1?'step':'steps','格')
 function symbol(i,k){
  const path=['<path d="M7 25 Q5 8 20 7 Q35 8 33 25 C28 36 12 36 7 25Z" fill="#fff4da"/><path d="M14 19l3 -6m3 6v-7m6 7 -3-6"/>',
   '<path d="M29 28 Q9 28 15 6 A15 15 0 1 0 33 27Z" fill="#f6ecff"/>',
   '<circle cx="20" cy="20" r="9" fill="#fff1af"/><path d="M20 3v4m0 26v4M3 20h4m26 0h4M8 8l3 3m18 18 3 3M8 32l3-3M29 11l3-3"/>',
   '<path d="M20 34 C-11 13 11 2 20 14 C29 2 51 13 20 34Z" fill="#ff685f"/>',
   '<path d="M10 31 Q1 10 32 6 Q33 35 10 31Z" fill="#91dc61"/><path d="M6 35l18-18"/>']
  const id=k===1?i:[3,4,2,1][i]
  return '<svg width="26" height="26" viewBox="0 0 40 40" stroke="#4e3441" stroke-width="2.8" stroke-linecap="round" fill="none" aria-hidden="true">'+path[id]+'</svg>'
 }
 function iconToy(k){
  const mark=[
   '<rect x="8" y="33" width="23" height="20" rx="5" fill="#65d5ff"/><path d="M7 33h25v6H7Z" fill="#ff7d98"/><circle fill="#a2f6fa" cx="45" cy="14" r="10"/><circle fill="#d7d7ff" cx="49" cy="38" r="6"/><path d="M21 31 26 21" stroke-width="4"/><circle fill="#fff1af" cx="26" cy="16" r="7"/><path d="m41 13 4-3" stroke="#fff"/><path d="M16 45h8"/>',
   '<rect x="8" y="25" width="29" height="15" rx="4" fill="#65c3ed"/><path d="M16 25v-8m-6 0h12"/><path d="M30 40V12h20v28" fill="#fa6845"/><path d="M34 17h12v9H34" fill="#fff2c6"/><path d="M27 12h26M8 40h44" stroke-width="4"/><circle cx="20" cy="43" r="7" fill="#ffba22"/><circle cx="42" cy="43" r="8" fill="#ffba22"/>',
   '<path d="M30 26v28" stroke-width="5"/>'+['#ff6077','#94d659','#ffbc45','#50bbe7'].map((c,i)=>'<path d="M30 26Q17 14 27 5L42 11Q30 15 30 26" fill="'+c+'" transform="rotate('+(i*90)+' 30 26)"/>').join('')+'<circle cx="30" cy="26" r="5" fill="#fff6c8"/>'
  ][k]
  return '<svg aria-hidden="true" width="56" height="56" viewBox="0 0 60 60" fill="none" stroke="#5b3842" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+mark+'</svg>'
 }
 // All lengths and prompts grow from the permanent notebook position.
 function start(n,toy){
  const seed=3*(n.d-6)+n.i
  const total=toy===0?5+(seed*3+1)%5:toy===1?3:3+seed%2
  const cars=[seed%3,(seed+1+Math.floor(seed/3)%2)%3,(1+Math.floor(seed/2))%3]
  const winds=[]
  let top=0
  for(let i=0;i<total;i++){
   top=(top+1+(i+Math.floor(seed/2)+Math.floor(i/2))%3)%4
   winds.push(top)
  }
  return {toy,total,seed,cars,winds,amount:0,steps:0,moves:0,done:false,miss:false,help:false,seat:0,time:0,event:null}
 }
 function needNow(g){
  return g.toy===0?g.total-g.amount:g.toy===1?g.cars[g.amount]:(g.winds[g.amount]+4-g.steps%4)%4
 }
 function suggestion(g){
  const aim=needNow(g)
  return g.toy===0?Math.min(2,aim-1):g.toy===1?aim:aim-1
 }
 function advance(g,i){
  if(!Number.isInteger(i)||i<0||i>2||g.done)return false
  const need=needNow(g)
  const right=g.toy===0?i+1<=need:g.toy===1?i===need:i+1===need
  g.help=false;g.last=i;g.miss=!right;g.event=g.time
  if(g.toy===2)g.steps+=i+1
  if(right){
   g.amount+=g.toy===0?i+1:1
   g.moves++
   g.seat=g.moves%2
   g.done=g.amount===g.total
  }
  return right
 }
 function tip(g){
  if(g.toy===0){
   const left=needNow(g)
   return (g.miss?t('That bubble has too many. ','這個泡泡太多了。'):'')+
    t('Pop enough for ','再收集 ')+left+t(left===1?' drop.':' drops.',' 滴水。')
  }
  if(g.toy===1)return (g.miss?t('Keep the cars in order. ','要按次序連接。'):'')+
   t('Next car','下一卡')+'　'+symbol(needNow(g),1)+' '+carName(needNow(g))
  const i=g.winds[g.amount]
  return (g.miss?t('Nearly! ','再試一次。'):'')+t('Turn clockwise to put ','順時針把')+
   symbol(i,2)+vaneName(i)+t(' under the flag.','轉到小旗下。')
 }
 function title(g,i){
  return g.toy===0?(i+1)+t(i?' drops':' drop',' 滴水'):g.toy===1?carName(i):turnText(i+1)
 }
 function label(g,i){
  const cap=title(g,i)
  const image=g.toy===0?'<span class="guestDrops">'+('<i></i>'.repeat(i+1))+'</span>':g.toy===1?symbol(i,1):symbol((g.steps+i+1)%4,2)
  return image+'<b>'+cap+'</b>'
 }
 function open(n,g={}){
  if(windowGuests.here()!==n||!glassHouse.inside())return
  const v=windowGuests.record(n),story=guestTales[n.id],active=g.toy>=0
  const here=()=>windowGuests.here()===n&&glassHouse.inside()
  const tone=v.tone
  const again=()=>open(n,g)
  const joy=windowGuests.close(n)
  const master=windowGuests.bonds()
  const seat=who(n)+(joy?' ♥':'')
  if(!active){
   const toys=toyTitle().map((s,i)=>'<button data-window-toy="'+i+'">'+iconToy(i)+'<b>'+s+'</b>'+(v.plays&1<<i?'<span class="toyCheck">'+(i===story[0]?'♥':'✓')+'</span>':'')+'</button>').join('')
   const palette=windowGuests.colours.map((c,i)=>'<button data-cloth="'+i+'" aria-pressed="'+(i===tone)+'" aria-label="'+windowGuests.fabrics()[i]+'" style="--cloth:'+c+'"><i>'+(i===tone?'✓':'')+'</i></button>').join('')
   const text=joy?t(...story.slice(3)):t(story[1],story[2])
   const h='<section id="friendTime">'+guestFrames.portrait(n)+'<div class="guestTalk">'+text+'</div>'+
    '<div id="windowChoice">'+t('What would I love?','猜猜我最喜歡哪一件？')+' <b>♥ '+master+'/30</b></div>'+
    '<div class="windowToys">'+toys+'</div><div class="guestFabric"><b>'+t('Seat','座位')+'</b>'+palette+'</div></section>'
   panel(seat,h,[[windowGuests.label(),windowGuests.book],[t('Say goodbye','送客'),()=>windowGuests.sendOff(n)],[t('Back to room','回花房'),closePanel,'primary']],again)
   const canvas=guestFrames.attach(n)
   const player=S,key=slot
   const live=()=>canvas.isConnected&&modal.open&&!preferences.open&&here()&&S===player&&slot===key
   for(const el of $('body').querySelectorAll('[data-window-toy]'))el.onclick=()=>{
    if(live())open(n,start(n,+el.dataset.windowToy))
   }
   for(const el of $('body').querySelectorAll('[data-cloth]'))el.onclick=()=>{
    if(!live())return
    const i=+el.dataset.cloth
    if(i===tone||!windowGuests.commit(n,{tone:i}))return
    const scroll=modal.scrollTop
    again()
    $('body').querySelector('[data-cloth="'+i+'"]')?.focus({preventScroll:true})
    modal.scrollTop=scroll
   }
   return
  }
  const duo=crew.on
  const name=toyTitle()[g.toy]
  const finished=g.done
  const favourite=story[0]===g.toy
  const prize=favourite?t(...story.slice(3)):t('That was fun! My favourite? ','真好玩！我最喜歡的是甚麼？')+t(story[1],story[2])
  const choices=finished?'<div class="guestTalk">'+prize+'</div><div class="toyReward">✓ '+name+' · '+(favourite?'♥ '+t('Favourite','最愛'):t('Played','玩過了'))+'　♥ '+master+'/30</div>':
   '<div id="windowTask" role="status"></div><div class="windowInputs">'+[0,1,2].map(i=>'<button data-play-toy="'+i+'"></button>').join('')+'</div><div class="toyPrompt"></div>'
  const actions=finished?[[t('Play again','再玩一次'),()=>open(n,start(n,g.toy))],[windowGuests.label(),windowGuests.book],[t('Other toys','其他玩具'),()=>open(n),'primary']]:
   [[t('Choose a toy','換玩具'),()=>open(n)],[t('Hint','提示'),()=>{g.help=true;render()},'guestHint']]
  panel(who(n)+' · '+name,'<section id="friendTime" class="windowPlaying">'+guestFrames.portrait(n)+choices+'</section>',actions,again)
  g.paint=(art,t,age,still)=>toyWindow(art,g,t,age,still)
  const canvas=guestFrames.attach(n,g)
  if(finished)return
  const owner=S,key=slot
  const live=()=>canvas.isConnected&&modal.open&&!preferences.open&&here()&&S===owner&&slot===key&&!g.done
  const controls=[...$('body').querySelectorAll('[data-play-toy]')]
  const play=i=>{
   if(!live())return
   const right=advance(g,i)
   if(g.done){
    if(!windowGuests.commit(n,{plays:v.plays|1<<g.toy,toy:g.toy}))return
    sfx('got');again()
    return
   }
   if(right)sfx('open')
   render()
  }
  const binds=()=>duo&&g.seat?'jkl':'123'
  function render(){
   // Translation redraws the puzzle beneath Settings. Only input is
   // paused. Labels, partial answers and hints should already be there.
   if(!canvas.isConnected||!modal.open||!here()||S!==owner||slot!==key||g.done)return
   const p=duo?'P'+(g.seat+1)+' · ':''
   $('windowTask').className=(g.miss?'toyMiss':'')+(duo&&g.seat?' guestBlue':'')
   $('windowTask').innerHTML='<strong>'+p+g.amount+' / '+g.total+'</strong><span>'+tip(g)+'</span>'
   for(const [i,el] of controls.entries()){
    const hint=g.help&&i===suggestion(g)
    el.classList.toggle('guide',hint)
    el.innerHTML=label(g,i)
    el.setAttribute('aria-label',p+(hint?t('Try this','試試這個')+' · ':'')+title(g,i)+' · '+binds()[i].toUpperCase())
    el.onclick=()=>play(i)
   }
   const msg=g.help?t('Try ','試試')+title(g,suggestion(g))+' · ':''
   $('body').querySelector('.toyPrompt').textContent=msg+(duo?t('Take turns','輪流玩')+' · '+p:t('Tap or use ','點按或用 '))+binds().toUpperCase().split('').join('  ')
   canvas.draw()
  }
  canvas.key=k=>{
   if(!live())return false
   const j=binds().indexOf(k)
   if(j>=0)play(j)
   return j>=0||duo&&'123jkl'.includes(k)
  }
  padFocus=false
  const padCursors=[0,0]
  canvas.pad=(player,press)=>{
   const left=press(14)||press(18),right=press(15)||press(19),go=press(0)
   if(!live()||!(left||right||go||press(2)))return false
   if(duo&&secondPadIndex!==null&&player!==g.seat)return true
   if(left||right)padCursors[player]=(padCursors[player]+(left?2:1))%3
   if(go)play(padCursors[player])
   else if(press(2)){g.help=true;render()}
   if(live()){
    const i=duo&&secondPadIndex!==null?g.seat:player
    for(const [j,b] of controls.entries())b.classList.toggle('toySelected',j===padCursors[i])
    controls[padCursors[i]].scrollIntoView({block:'nearest'})
   }
   return true
  }
  canvas.onclick=e=>{
   if(!live())return
   const r=canvas.getBoundingClientRect()
   const x=(e.clientX-r.x)*960/r.width,y=(e.clientY-r.y)*428/r.height
   const i=windowSpots(g).findIndex(([u,v,w,h])=>Math.abs(x-u)<w&&Math.abs(y-v)<h)
   if(i>=0)play(i)
  }
  render()
 }
 return {open,start,advance,suggestion,needNow}
})()

// Hit regions stay still while the bob, axle and highlights move inside.
// Three labelled buttons provide the same actions for touch and keyboard.
function windowSpots(g){
 return g.toy===0?[[541,213,75,86],[684,111,75,86],[826,224,77,86]]:
  g.toy===1?[[549,188,64,47],[684,188,64,47],[819,188,64,47]]:
  [[554,233,83,79],[687,342,79,76],[820,233,83,79]]
}
function toyWindow({c,dot,box,path,at,star,heart},g,t,age,calm){
 const blue='#2879b6',deep='#154b65',navy='#383753',clay='#994633',char='#632f38',aqua='#47d3d8',
  white='#fffefa',cream='#fff2c7',sun='#ffb736',red='#f85451',pink='#fa6190',green='#208a70'
 const tips=windowSpots(g)
 const u=calm||age<0?1:Math.min(1,age/.598),done=u*u*(3-2*u)
 const breath=(a=0)=>calm?0:Math.sin(t*2.394+a)
 const pop=Math.sin(u*Math.PI)
 const trace=(x,y,w,h)=>box(x-w,y-h,2*w,2*h,null,26,7,'#197752')
 function crescent(x,y,s=1){
  at(x,y,()=>path('M12 -21C-21 -17 -21 22 6 21Q19 20 23 9Q-1 8 12 -21Z','#f8e6ff',3,navy),0,s)
 }
 function day(x,y,s=1){
  at(x,y,()=>{
   for(let p=0;p<8;p++)at(0,0,()=>box(-3,-25,6,11,'#ff9925',3),p*.7854)
   dot(0,0,15,15,'#ffda52',0,3,'#b45926')
  },0,s)
 }
 function bead(x,y,s=1){
  at(x,y,()=>{path('M-16 4 Q-15 -4 0 -20 Q17 -3 16 4 Q14 18 0 18 Q-14 17 -16 4Z',blue,3,deep);dot(-6,3,4,6,white,.4)},0,s)
 }
 function crest(id,x,y,k=1){
  if(id===2)return day(x,y,k)
  if(id===1)return crescent(x,y,k)
  at(x,y,()=>{
   path('M-22 7Q-21 -17 0 -17Q22 -17 22 7C16 22 -16 22 -22 7Z',cream,4,char)
   path('M-10 0l4-9M0 1v-12M10 0l-4-9',null,3,clay)
  },0,k)
 }
 if(g.toy===0){
  // A looped brass wand, three soap films and a glass measuring trough.
  at(457,270,()=>{
   box(-9,14,18,118,sun,8,4,char)
   dot(0,-11,33,33,null,0,14,clay);dot(0,-11,33,33,null,0,8,sun)
   box(-15,71,30,34,pink,9,3,char)
  },-.594)
  for(const [i,[x,y]] of tips.entries()){
   const size=72+(i-1)*5
   const struck=g.last===i
   const k=g.miss&&struck?6*Math.sin(13*u)*pop:0
   if(g.help&&i===guestPlay.suggestion(g))dot(x,y,85,85,null,0,8,green)
   at(x+k,y+5*breath(i*1.784),()=>{
    const grad=c.createRadialGradient(-19,-15,1,0,0,size)
    grad.addColorStop(0,'#fffcee');grad.addColorStop(.6,'#a4f7ff');grad.addColorStop(.88,'#77d3ec');grad.addColorStop(1,'#ef86bd')
    dot(0,0,size,size,grad,0,6,deep)
    dot(0,0,size-4,size-4,null,0,4,'#faf1f7')
    dot(-size*.42,-size*.621,18,7,white,-.634)
    dot(-size*.683,-size*.312,6,6,white)
    dot(size*.451,size*.686,12,3,cream,-.509)
    if(i===0)bead(0,3,1.44)
    if(i===1)for(const d of [-1,1])bead(d*23,4,1.131)
    if(i===2){bead(0,-18);bead(-23,20);bead(23,20)}
   },0,struck&&!g.miss?1-.553*pop:1)
   if(struck&&!g.miss&&pop>0)for(let l=0;l<9;l++){
    const r=(73+49*u),a=l*.702
    dot(x+Math.cos(a)*r,y+Math.sin(a)*r,pop*10,pop*10,white,0,2,blue)
   }
  }
  box(478,321,419,70,cream,35,6,char)
  const step=389/g.total
  for(let i=0;i<g.total;i++){
   const p=493+step*(i+.5)
   dot(p,356,18,22,'#f1d69c')
   if(i<g.amount){
    const last=i>g.amount-2-g.last
    const a=last&&g.last!=null&&!g.miss?done:1
    const [x,y]=tips[g.last??0]
    bead(p*a+(x+(i-g.amount+1)*38)*(1-a),356*a+y*(1-a)-pop*(1-a)*136,.984)
   }
  }
 }else if(g.toy===1){
  const paints=[red,'#9652b2','#15866f']
  const slip=g.miss?0:(1-done)*108
  // Three physical coach buttons below a timetable; clipped rail bed.
  box(467,17,435,109,char,19,5,navy);box(477,25,415,86,'#ffe5a7',12)
  for(let i=0;i<3;i++){
   const x=550+134*i,k=g.cars[i]
   box(x-52,36,104,63,i<g.amount?'#b3ea9f':i===g.amount?'#fffef7':'#ffdc99',15,i===g.amount?6:3,i<g.amount?green:char)
   crest(k,x,66,1.1)
   if(i<g.amount)path('M'+(x+17)+' 78l9 11l20 -30',null,7,green)
  }
  function wheel(x,y,r){
   at(x,y,()=>{
    dot(0,0,r,r,navy)
    dot(0,0,r*.673,r*.673,sun)
    box(-3,-r,6,r*2,clay,2)
    dot(0,0,r*.31,r*.31,white)
   },(g.amount*108-slip)/r)
  }
  const coach=(id,x,y,k,button=false)=>at(x,y,()=>{
   box(-43,-37,86,68,paints[id],10,5,char)
   box(-35,-29,70,47,white,7)
   crest(id,0,-6,.904)
   box(-49,-42,98,12,navy,5)
   box(-47,25,94,10,sun,4,3,char)
   for(const u of [-26,26])wheel(u,37,12)
  },0,k)
  for(const [i,[x,y]] of tips.entries()){
   box(x-61,y-51,122,101,'#ffeab7',19,4,'#965330')
   const active=g.last===i&&pop>0
   coach(i,x+(g.miss&&active?8*pop*Math.sin(u*24):0),y-(active&&!g.miss?11*pop:0),.811,true)
   if(g.help&&i===guestPlay.suggestion(g))trace(x,y,63,50)
  }
  for(let i=0;i<18;i++)box(453+26*i,366,16,34,'#b75c34',4)
  box(438,366,480,10,navy,4)
  const x=520+108*g.amount-slip
  box(x-108*g.amount-25,339,108*g.amount+76,9,navy)
  for(let i=0;i<g.amount;i++){
   const a=i===g.amount-1?1-done:0
   coach(g.cars[i],x-108*(i+1)+a*108,319-24*a,1-a*.231)
  }
  at(x,319,()=>{
   box(-55,-57,55,79,red,6,5,char);box(-48,-47,39,39,cream,4)
   box(-63,-64,69,14,navy,5)
   box(-2,-19,51,41,blue,8,5,char)
   box(21,-47,20,31,navy,3)
   box(11,-55,39,13,red,6,4,char)
   box(-55,16,115,18,sun,6,5,char)
   for(const u of [-28,26])wheel(u,31,19)
   dot(45,-5,9,9,cream,0,4,clay)
   for(let i=0;i<3;i++)dot(32-11*i,-69-9*i+2*breath(i),7+i*2,6+i*2,white)
  })
 }else{
  const x=686,y=226
  box(x-13,223,26,174,'#a5603b',11,5,char)
  box(x-72,379,144,20,sun,9,5,char)
  dot(x,y,164,164,cream,0,8,'#7e4533')
  const deg=g.steps-(g.toy===2&&g.last!=null?(1-done)*(g.last+1):0)
  const colours=[pink,green,sun,blue]
  const badge=(i,u,v,k)=>{
   if(i===0)heart(u,v,pink,k*1.16)
   if(i===1)at(u,v,()=>{path('M-15 14 Q-31 -12 19 -18 Q24 22 -15 14Z','#94da4c',3,'#236448');path('M-19 19L7 -7',null,3,'#236448')},0,k)
   if(i===2)day(u,v,k)
   if(i===3)crescent(u,v,k)
  }
  for(let i=0;i<4;i++){
   const r=(deg-i)*Math.PI*.5
   at(x,y,()=>{
    path('M-15 -16 Q-99 -78 -32 -146 Q6 -155 27 -139 Q90 -96 7 -8Z',colours[i],5,char)
    path('M-5 -11 Q-65 -54 -30 -140 Q-28 -53 18 -2Z','#fff3a5',4,char)
   },r)
   const a=x+101*Math.sin(r),b=y-101*Math.cos(r)
   dot(a,b,37,37,'#fffcde',0,5,char)
   badge(i,a,b,1.07)
  }
  dot(x,y,36,36,navy);dot(x,y,28,28,'#ffc228')
  path('M668 234 A19 19 0 1 1 700 234 M689 231 L701 237 L707 225',null,5,char)
  // Fixed destination flag, separate from the moving target.
  path('M635 6 H737 V57 L686 81 L635 57 Z',red,5,char)
  box(626,2,120,10,sun,4,4,char)
  dot(686,37,25,25,white)
  badge(g.done?g.steps%4:g.winds[g.amount],686,36,.77)
  if(g.help&&!g.done){
   const [u,v]=tips[guestPlay.suggestion(g)]
   dot(u+(u<600?31:u>800?-31:0),v-8,43,43,null,0,9,'#135d44')
  }
 }
}
