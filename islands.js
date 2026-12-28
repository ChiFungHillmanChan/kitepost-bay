// Two trails on one shore. The markers, plots and illustrations share a layout.
function islandStops(d){
 const grove=d===4
 return [
  [20,11,'heart',grove?t('Bloom tree','花樹'):t('Star dome','觀星台')],
  [7,13,'west',grove?t('Tea garden','茶園'):t('Moon camp','月亮營地')],
  [33,13,'east',grove?t('Honey hut','蜜糖屋'):t('Sky watch','望星亭')]
 ]
}
function islandGuideName(d=S.d){
 return d===4?t('Buzz','小蜜'):t('Nova','小星')
}
function islandGuideFace(d,size=100){
 const shape=d===4?
  '<path fill="#bce8fd" d="M42 60C-25 60 20 0 42 60ZM58 60C125 60 80 0 58 60Z"/><path d="M43 41Q47 24 35 16M57 41Q53 24 65 16" fill="none"/><circle cx="35" cy="16" r="5"/><circle cx="65" cy="16" r="5"/><ellipse cx="50" cy="67" rx="20" ry="24" fill="#ffbc29"/><path d="M31 70H69M38 83H62" stroke-width="7"/><ellipse cx="50" cy="47" rx="31" ry="25" fill="#ffda52"/>':
  '<path d="M50 7L64 32 93 37 73 59 78 89 50 76 22 89 27 59 7 37 36 32Z" fill="#ffca44"/><path d="M16 41L38 37 47 21" fill="none" stroke="#fffbbd"/><path d="M39 65Q53 67 63 60L68 67Q61 73 43 74Z" fill="#a96be9"/>'
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100" aria-hidden="true" stroke="#442941" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">'+shape+
  '<path d="M38 45V49M62 45V49" stroke-width="6"/><path d="M43 54Q50 62 57 54" fill="none"/><path d="M28 54H33M67 54H72" stroke="#ed835f" stroke-width="5"/></svg>'
}
function islandWelcome(){
 const grove=S.d===4,won=S.excursions?.[S.d-4]>0
 const goal=grove?t('My bees need a mix of flowers. Could you sort the flower beds?','小蜜蜂需要不同的花採蜜。你可以幫忙整理花圃嗎？'):
  t('The sky went dark. Help the night pilots by lighting up the stars!','夜空變暗了，請點亮星星，為夜航的機師引路！')
 const thanks=grove?t('Look up! There are flowers in every tree.','抬頭看！每棵樹都開花了。'):t('The crystals shine all the way to the harbour!','水晶的光照到海港了！')
 panel(islandGuideName(),'<div class="isleGuide"><span id="bayGuide"></span><p>'+(won?thanks:goal)+'</p></div>'+replyCards.echo(S.d+2)+'<p class="center"><b>'+shorePlots.count(S.d)+' / 3 · '+(grove?t('Your flower beds','你的花圃'):t('Your star pools','你的星池'))+'</b></p><p class="center">'+
   (won?t('Play again for 2 Shells.','再玩一次可獲得 2 貝幣。'):t('Win a game for 6 Shells and an island seal.','勝出一次即可獲得 6 貝幣和海島印章。'))+'</p><div id="isleLevels"></div>',
   [flightSchool.guideButton(),...(flightSchool.get().mask?[flightSchool.photoButton()]:[]),townLife.invite(S.d+2),[t('Explore','自由探索'),closePanel]],islandWelcome)
 castView($('bayGuide'),{pilot:tinyPilots.portrait(S.d,true)},0,.032,'chat')
 const stops=islandStops(S.d)
 ;[1,0,2].forEach((k,i)=>{
  const [, ,id,name]=stops[k]
  const b=btn('<b>'+t('Level ','第 ')+(i+1)+t('',' 級')+'</b>'+shorePlots.line(S.d,k)+'<span>›</span>',()=>walkTo(id))
  b.dataset.to=id;$('isleLevels').append(b)
 })
}
function islandPins(pin){
 pin({id:'friend',x:13,z:13,front:[13,14.6]},islandGuideName(),t('Talk to ','對話 ')+islandGuideName(),'person',3.2,islandWelcome)
 islandStops(S.d).forEach(([x,z,id,label],index)=>{
  const check=shorePlots.memory(S.d,index)==null?'':' ✓'
  const u=x+flightSchool.shifts[index]
  pin({id,x:u,z,front:[u,z+1.21],w:1.67,d:1.8,flight:true,isleBoard:true},label+check,label+check,index?'person stopPin':'person main',2.649,()=>islandGame(index))
  flightSchool.pins(pin,index)
 })
 shorePlots.pin(pin)
}
const islandTrees=[[2.6,3],[6.1,3.4],[10,3],[13.9,4],[26.1,4],[30,3],[34,3.4],[37.4,3],
 [2.6,10],[37.4,10],[2.8,22],[37.2,22],[5.7,24],[34.3,24],[14.6,24],[25.4,24]]
function islandTerrain(block,d){
 block(20,7.5,8.5,7.7)
 if(kitePicnic.active(d)){
  const {x,z,w,d:depth}=kitePicnic.area
  block(x,z,w,depth)
 }
 block(13,13,2,1.84);block(27,10,3.3,1.96)
 for(const x of [7,33]){
  block(x,10.5,6.25,5.7)
  block(x<20?10:30,21.5,5.5,3.6)
 }
 for(const [x,z] of islandTrees)block(x,z,d===4?1.4:1.65)
}

function islandBloom(i,size=56){
 const shape=[
  '<path fill="#f95a60" d="M8 11Q17 12 21 19L28 7 35 19Q39 13 48 11V23Q48 37 28 37T8 23Z"/><path d="M18 25Q18 30 24 31" stroke="#ffd5c8"/>',
  Array.from({length:7},(_,j)=>'<ellipse transform="rotate('+j*360/7+' 28 23)" cx="28" cy="12" rx="6" ry="10" fill="#fffdf2"/>').join('')+'<circle cx="28" cy="23" r="9" fill="#ffba25"/>',
  '<path d="M8 32Q14 26 14 18C14 0 42 0 42 18Q42 26 48 32L38 36 33 32 25 39 18 33Z" fill="#8288f5"/><path stroke="#d2f9ff" d="M20 21Q20 15 25 13"/>',
  '<path d="M28 3L35 16 49 19 39 30 41 43 28 36 15 43 17 30 7 19 21 16Z" fill="#ffca24"/><circle fill="#e98833" cx="28" cy="24" r="6"/>'
 ][i]
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 56 56" aria-hidden="true" stroke="#503044" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4"><path d="M28 50Q13 52 9 37Q25 37 28 46Q33 38 47 38Q45 50 28 50ZM28 50V22" fill="#58c98a"/>'+shape+'</svg>'
}
function islandStar(on){
 return '<svg viewBox="0 0 56 56" aria-hidden="true"><path stroke-width="2.5" stroke-linejoin="round" stroke="'+(on?'#fff9b8':'#b1cbea')+'" fill="'+(on?'#ffbe30':'#504782')+'" d="M28 5L35 20 51 22 39 34 42 50 28 42 14 50 17 34 5 22 21 20Z"/>'+
  (on?'<path fill="#fff9c9" d="M28 14L31 24 41 26 31 29 28 39 25 29 15 26 25 24Z"/>':'<path stroke="#bac9ed" stroke-width="2.6" stroke-linecap="round" d="M20 29q2 3 5 0m6 0q3 3 5 0"/>')+'</svg>'
}
function islandGame(place){
 const d=S.d,grove=d===4,level=[2,1,3][place],n=grove&&level===3?4:3
 const round=S.excursions?.[d-4]||0,owner=slot
 const coord=i=>'ABCD'[i%n]+(1+Math.floor(i/n))
 const title=()=>grove?t('Flower beds','繽紛花圃'):t('Light the sky','點亮星空')
 const names=()=>t(['Tulip','Daisy','Bell','Star flower'],['鬱金香','雛菊','風鈴草','星形花'])
 const instructions=()=>grove?t('Tap two flowers to swap them. Give every row and column one of each kind.','點選兩朵花互換位置，讓每一行和每一列的花都不重複。'):
   t('Light every star. Tap a star to switch it and its neighbours above, below, left and right.','點亮所有星星。每次點選會切換那顆星和它上、下、左、右的星星。')
 const solved=Array.from({length:n*n},(_,i)=>grove?(i%n+Math.floor(i/n)*(round%2?n-1:1)+round)%n:1)
 let board=solved.slice(),moves=[],selected=-1,help=[],paid=false,study=false,peek=-1,boardEl
 const toggle=i=>{
  for(const j of shorePlots.adjacent(i,n))board[j]^=1
 }
 // Shuffle a solved board with reversible moves. The parity of taps also
 // gives a constructive hint from any position, without a timer or guess.
 const lights=new Set()
 if(grove){
  const swaps=[[[0,1]],[[0,1],[4,7]],[[0,1],[1,2],[6,10],[14,15]]][level-1]
  for(const [i,j] of swaps){
   const a=round%3===2?n*n-i-1:i,b=round%3===2?n*n-j-1:j
   ;[board[a],board[b]]=[board[b],board[a]]
  }
  if(complete())[board[0],board[1]]=[board[1],board[0]]
 }else{
  const initial=[[0,5],[1,4,6],[0,2,4,5,7]][level-1]
  for(const j of initial){let i=(j+round*2)%9;lights.add(i);toggle(i)}
 }
 function complete(){
  if(!grove)return board.every(Boolean)
  for(let i=0;i<n;i++){
   if(new Set(board.slice(n*i,n*(i+1))).size<n||new Set(board.filter((v,j)=>j%n===i)).size<n)return false
  }
  return true
 }
 function hint(){
  study=false;peek=-1;selected=-1
  if(grove){
   const i=board.findIndex((v,j)=>v!==solved[j])
   const k=board.findIndex((v,j)=>j>i&&v===solved[i]&&v!==solved[j])
   help=[i,k]
  }else help=[lights.values().next().value]
  paint()
 }
 function move(i){
  if(complete()||preferences.open||paid||!boardEl?.isConnected||slot!==owner)return
  if(study){peek=i;help=[];paint();return}
  peek=-1
  if(grove&&selected<0){
   selected=i
   if(!help.includes(i))help=[]
  }else{
   if(grove){
    if(selected!==i){
     moves.push([selected,i])
     ;[board[selected],board[i]]=[board[i],board[selected]]
    }
    selected=-1
   }else{
    toggle(i)
    if(lights.has(i))lights.delete(i);else lights.add(i)
    moves.push([i])
   }
   help=[]
  }
  paint()
 }
 function undo(){
  peek=-1;study=false
  if(selected>=0)selected=-1
  else if(moves.length){
   const [a,b]=moves.pop()
   if(grove)[board[a],board[b]]=[board[b],board[a]]
   else{toggle(a);if(lights.has(a))lights.delete(a);else lights.add(a)}
  }
  help=[];paint()
 }
 const prize=round===0?6:2,event=town.ticket('shore:'+d)
 function finish(){
  if(paid||!complete()||!modal.open||boardEl!==$('islandPlay')||slot!==owner||S.d!==d||(S.excursions?.[d-4]||0)!==round)return
  paid=true
  if(!town.round(event,!round,()=>{
   S.excursions??=[0,0]
   S.excursions[d-4]++
   shorePlots.mark(d,place,grove?board.join(''):moves.at(-1)[0])
  },prize,'excursion'))return
  refresh();sfx('got')
  const result=()=>panel(grove?t('The grove is in bloom!','花影林開花了！'):t('The crystals are glowing!','水晶發光了！'),
   '<div class="tripWin">'+routeStamp(d)+'<b>'+icon('coin',30)+' +'+prize+t(' Shells',' 貝幣')+' · +'+(round?3:10)+' XP</b></div>'+
   shorePlots.line(d,place)+'<p class="center">'+shorePlots.effect(d,place)+'</p><p class="center">'+(round?t('Games won','勝出次數')+' · '+(round+1):t('You earned an island seal. See it in your travel album!','你獲得了海島印章！到旅行相簿看看吧。'))+'</p>',
   [[t('Travel album','旅行相簿'),travelAlbum],...(!S.room?[flightSchool.guideButton()]:[]),[t('Play again','再玩一次'),()=>islandGame(place)],[t('Explore','自由探索'),closePanel,'primary']],result)
  result()
 }
 function paint(){
  const done=complete()
  const here=grove?selected:peek>=0?peek:help[0]??moves.at(-1)?.[0]??-1
  const linked=!grove&&here>=0?shorePlots.adjacent(here):[]
  const clue=study?peek<0?t('Tap a star to see its neighbours. The lights will stay as they are.','選一顆星看看它的鄰居，星光暫時不會轉換。'):t('These would flip','以下星星會轉換')+' · '+linked.map(coord).join('  '):help.length?grove?t('Swap ','交換 ')+coord(help[0])+t(' and ',' 和 ')+coord(help[1]):t('Tap ','點選 ')+coord(help[0]):
   selected>=0?coord(selected)+t(' selected. Pick its partner.',' 已選取。點選另一朵花。'):
   grove?t('One of each in every line.','每行每列不能重複。'):t('Stars lit','點亮星星')+' · '+board.filter(Boolean).length+'/9'
  $('islandMsg').textContent=done?t('Perfect! Collect your Shells.','成功！領取貝幣吧。'):clue
  $('islandMsg').classList.toggle('won',done)
  if(!grove){
   const mode=$('skyStudy')
   mode.disabled=done;mode.setAttribute('aria-pressed',String(study))
   mode.textContent=study?t('Back to flipping','繼續點燈'):t('Preview neighbours','預覽鄰星')
   $('trailLast').textContent=linked.length?(peek>=0||help.length?t('Would flip','將會轉換'):t('Last flip','上次轉換'))+' · '+linked.map(coord).join('  '):''
  }
  $('islandUndo').disabled=done||!moves.length&&selected<0
  $('islandHint').disabled=done
  $('islandClaim').hidden=!done
  for(let [i,v] of board.entries()){
   const b=$('islandPlay').children[i],name=grove?names()[v]:v?t('Lit','亮'):t('Out','暗')
   b.innerHTML=(grove?islandBloom(v):islandStar(v))+'<small>'+coord(i)+'</small>'
   b.setAttribute('aria-label',coord(i)+' · '+name)
   b.setAttribute('aria-pressed',grove?i===selected:!!v)
   b.className=(help.includes(i)?'next ':'')+(grove&&i===selected?'chosen':!grove&&v?'lit':'')
   if(linked.includes(i)){
    b.classList.add(i===here?'litOrigin':'litAlong')
    b.setAttribute('aria-label',coord(i)+' · '+name+(i===here?t(' · Centre',' · 中心'):t(' · Linked',' · 相連')))
   }
   if(grove&&selected>=0&&(i%n===selected%n||Math.floor(i/n)===Math.floor(selected/n)))b.classList.add('cropLine')
   b.disabled=done
  }
  if(done)$('islandClaim').focus()
 }
 function render(){
  panel(title(),'<div class="islandQuest"><strong>'+islandStops(d)[place][3]+' · '+t('Level ','第 ')+level+t('',' 級')+' · '+icon('coin',20)+' +'+prize+
   '</strong><p>'+instructions()+'</p>'+(grove?'':'<div class="starMode"><button id="skyStudy" aria-pressed="false"></button><small id="trailLast"></small></div>')+'<div id="islandPlay" class="'+(grove?'bloomBed':'skyGrid')+'" style="--tiles:'+n+'"></div><div id="islandMsg" role="status"></div></div>',
   [[t('Undo','復原'),undo],[t('Hint','提示'),hint],[t('Collect','領取'),finish,'primary']],render)
  const buttons=$('actions').children
  boardEl=$('islandPlay')
  if(!grove){
   const mode=$('skyStudy')
   mode.onclick=()=>{
    if(mode.isConnected&&modal.open&&!preferences.open){
     study=!study;peek=-1;help=[];paint()
    }
   }
  }
  buttons[0].id='islandUndo';buttons[1].id='islandHint';buttons[2].id='islandClaim'
  board.forEach((v,i)=>{
   const b=btn('',()=>{if(b.isConnected)move(i)})
   b.dataset.square=coord(i);$('islandPlay').append(b)
  })
  paint()
 }
 render()
}

// All geometry uses the town's existing instanced brushes and roof cutaways.
function island3D(k,d){
 const {at,box,cir,orb,leaf,part,wire,shield,cream,milk,cedar,wood,gold,ink,indigo}=k
 const grove=d===4,won=S.excursions?.[d-4]>0,rose='#ff719c',pink='#ffabd1',petal='#ffe0ec',mint='#25aa93',blue='#6d65d2',night='#423d82',sky='#74e0ee'
 const tau=Math.PI*2,roof=islandRoofs.theatre(k,d,won)
 function flower(x,y,z,size,color){
  at(x,y,z,()=>{
   for(let j=0;j<5;j++)orb(color,.31*Math.sin(j*tau/5),.31*Math.cos(j*tau/5),0,.48,.5,.25)
   orb(gold,0,0,.13,.43,.43,.32)
  },-.38,0,0,size)
 }
 function star(x,y,z,k){
  for(let i=0;i<4;i++)part('o',i%2?gold:'#ffe681',x,y,z,.29*k,k*(i%2?.74:1),.24*k,0,0,i*tau/8)
 }
 function cloud(x,y,z,k){
  for(let [u,v,r] of [[0,0,1.7],[.7,.35,1.1],[-.7,.43,1.2],[.03,.68,1.4]]){
   orb(rose,x+u*k,y+(v-.18)*k,z,r*k,r*.8*k,r*k)
   orb(v>.5?petal:pink,x+u*k,y+v*k,z+.02,r*k,r*.8*k,r*k)
  }
  if(won)for(let s of [-1,1])flower(x+s*.52*k,y+.52*k,z+.61*k,k*.37,cream)
 }
 function crystal(x,z,k){
  for(let i of [-1,1,0])at(x+i*k*.43,0,z-i*.31,()=>{
   const h=i?1.26:2.08,c=i===-1?blue:i?sky:won?'#ffce65':'#a38cee'
   cir(c,0,h/2,0,.69,h,.69)
   part('p',c,0,h+.33,0,.7,.72,.7)
   box('#d9ffff',-.09,h*.64,.34,.076,h*.48,.032)
   if(won&&!i)star(.04,h+.97,0,.68)
  },0,0,-.19*i,k)
 }
 // Both guides can greet the nearest courier. A small pilot can now
 // join them over the island on a route earned at the flight school.
 cir(grove?mint:indigo,13,.13,13,1.9,.24,1.58)
 cir(cream,13,.27,13,1.71,.12,1.45)
 tinyPilots.outdoors(k,d)
 shield(27,10,1.72,4.35,()=>{
  if(grove){
   // A trellis looking out over the blossom walk.
   for(let s of [-1,1]){
    cir(wood,27+s*1.15,1.45,10,.22,2.9,.22)
    for(let y of [.33,1.4,2.1,2.8])leaf('#54b95b',27+s*1.15,y,10,.8,.9,.64)
   }
   box(cedar,27,2.95,10,3.18,.25,.52)
   for(let j=-2;j<=2;j++){
    leaf('#439d5b',27+.59*j,3.25,10,1.03,1.2,1.06)
    flower(27+.59*j,3.24,10.47,.61,j%2?rose:cream)
   }
   for(let j=-1;j<=1;j++){
    const x=27+.64*j,h=1.65+Math.abs(j)*.4
    wire(x,h,10,x,2.9,10,.075,wood)
    orb(j?gold:rose,x,h,10,.55,.72,.54)
    orb(cream,x,h-.36,10,.2,.13,.2)
   }
  }else{
   // An orrery made of enamel, brass and a little painted sun.
   cir(night,27,.21,10,2.9,.47,2.28)
   cir(gold,27,.46,10,2.46,.15,2.08)
   cir(blue,27,1.16,10,.26,1.85,.26)
   const hour=shorePlots.sky()
   orb([gold,'#ff8d31',cream][hour],27,2.36,10,1.34,1.34,1.34)
   if(hour===2)orb(blue,27.303,2.675,10.279,1.064,1.139,1.063)
   if(hour===1)for(let j=-1;j<2;j++)box(j===0?gold:cream,27+.064*j,2.346+.109*j,10.71,1.074-.202*j*j,.08,.066)
   for(let s of [-1,1])at(27,2.36,10,()=>{
    const r=s<0?1.03:1.52
    for(let j=0;j<20;j++){
     const a=tau*j/20,b=tau*(j+1)/20
     wire(r*Math.cos(a),0,r*Math.sin(a),r*Math.cos(b),0,r*Math.sin(b),.062,cream)
    }
    orb(s<0?sky:rose,r*s,0,0,.49,.49,.49)
   },.36,0,s*.71)
  }
 })
 for(const [m,[x,z]] of islandTrees.entries()){
  shield(x,z,1.868,4.9,()=>grove?roof.groveTree(x,z,m):roof.crystal(x,z,m))
 }
 // A shallow porch at the round wall gives both panels space to turn.
 function door(x,z,c){
  const guide=grove?cedar:night
  streetOpening(k,x,z,1.854,2.216,.867)
  for(let s of [-1,1]){
   box(guide,x+s*1.036,1.151,z-.316,.233,2.331,1.24)
   box(c,x+s*1.043,1.149,z+.329,.179,2.284,.159)
   for(let y of [.322,1.899,2.172])box(gold,x+s*1.047,y,z+.386,.265,.097,.188)
   k.hinge(x,z,-s*.926,()=>{
    box(guide,s*.459,1.133,.375,.915,2.143,.151)
    box(c,s*.459,1.113,.471,.799,2.039,.093)
    box(gold,s*.466,1.559,.512,.686,.874,.092)
    box(grove?'#8de6df':'#75b9fa',s*.466,1.561,.554,.557,.751,.087)
    box(milk,s*.469,1.596,.614,.08,.657,.04,0,0,-.336)
    box(guide,s*.459,.616,.531,.589,.625,.074)
    box(c,s*.452,.606,.569,.481,.502,.072)
    orb(gold,s*.194,1.004,.616,.234,.246,.187)
    orb(cream,s*.174,1.068,.686,.073,.077,.063)
   },-s,3.351)
  }
  for(let [i,color] of [guide,gold,c].entries()){
   cir(color,x,2.257,z+.142*i,2.366-i*.218,.963-i*.159,1.531-i*.233,Math.PI/2)
  }
  box(guide,x,2.287,z-.267,2.091,.173,1.357)
  box(gold,x,2.298,z+.677,2.372,.121,.149)
  if(grove)flower(x,2.581,z+.693,.808,cream)
  else star(x,2.617,z+.675,.764)
  box(guide,x,.078,z+.255,2.642,.154,1.061)
  box(cream,x,.167,z+.174,2.432,.078,1.124)
  for(let j=-1;j<=1;j++)part('o',gold,x+.34*j,.217,z+.682,.237,.027,.233)
 }
 // Keep the puzzle visible before the player opens its label. The enamel
 // squares repeat the player's actual arrangement after a clear.
 function puzzle(r){
  const x=r.x+flightSchool.shifts[r.i],z=r.z-.016,m=shorePlots.memory(d,r.i)
  const w=grove&&r.i===2?4:3,rim=grove?cedar:night
  const f=grove?mint:blue,linked=m!=null&&!grove?shorePlots.adjacent(m):[]
  shield(x,z,.866,2.521,()=>{
   for(let s of [-1,1]){
    cir(rim,x+s*.48,.489,z-.092,.171,.968,.166)
    cir(gold,x+s*.48,.174,z-.092,.233,.171,.216)
    orb(m==null?cream:gold,x+s*.594,2.182,z,.236,.265,.248)
   }
   box(rim,x,1.414,z-.087,1.587,1.643,.289)
   box(f,x,1.415,z+.067,1.438,1.454,.094)
   box(grove?cream:night,x,1.408,z+.139,1.323,1.319,.092)
   for(let j=0;j<w*w;j++){
    const u=x+1.291*((j%w+.5)/w-.5),y=1.414+1.29*(.5-(Math.floor(j/w)+.5)/w)
    if(grove){
     const i=m==null?[0,1,1,2,0,0,1,2,2,3,3,0,2,1,3,1][j]:+m[j]
     cir(cedar,u,y,z+.211,1.098/w,.052,1.101/w,Math.PI/2)
     cir(shorePlots.bloom[i],u,y,z+.243,.978/w,.053,.976/w,Math.PI/2)
     orb(gold,u,y,z+.279,.111,.11,.079)
    }else{
     const lit=linked.includes(j)||j===m||m==null&&[1,3,5,7].includes(j)
     for(let h of [0,1])part('o',lit?j===m?gold:cream:sky,u,y,z+.221,.158,.361,.129,0,0,h*Math.PI/2)
    }
   }
   box(rim,x,2.281,z,1.774,.148,.492)
   box(m==null?f:gold,x,2.364,z+.031,1.686,.096,.474)
  })
 }
 shield(20,11,4.88,9.47,()=>{
  if(grove){
   for(let i=0;i<9;i++)if(Math.sin(i*tau/9)>-.8)at(20,0,7.38,()=>orb(wood,2.19,.45,0,3.63,1.4,1.33,0,0,-.32),0,i*tau/9)
   part('t','#bf723e',20,2.97,7.067,6.93,5.95,5.663)
   for(const s of [-1,1])orb(wood,20+s*1.576,1.859,9.829,1.145,4.487,1.316,0,0,s*.076)
   for(let s of [-1,1]){
    wire(20+s*1.82,2.33,7.45,20+s*4.11,5.92,7.73,.88,wood)
    for(let j=0;j<3;j++)orb(wood,20+s*(1.58+j*.42),2,9.91-j*.38,.7,5,.71,0,0,.19*s)
    cloud(20+s*3.23,5.34,7.57,1.91)
    cloud(20+s*1.97,6.21,8.98,1.84)
   }
   cloud(20,6.95,7.72,2.17);cloud(20,5.68,9.57,1.54)
   flower(20,6.43,10.95,1.48,cream)
   roof.spirit()
   door(20,11,mint)
  }else{
   cir(blue,20,.24,7.036,7.83,.47,6.033)
   cir(cream,20,1.89,7.053,7.51,3.28,5.962)
   for(const s of [-1,1])box(cream,20+1.817*s,1.914,9.681,1.486,3.375,1.267)
   orb(blue,20,4.637,7.42,7.807,5.242,7.181)
   cir(blue,20,3.107,7.42,7.737,1.454,7.193)
   cir(night,20,3.35,7.42,8.14,.53,7.71)
   cir(gold,20,3.64,7.42,8.22,.16,7.8)
   for(let j=-3;j<=3;j++)at(20,0,7.42,()=>{
    if(j){
     box(night,0,1.96,3.51,1.08,1.59,.16)
     box(sky,0,1.97,3.63,.84,1.3,.13)
     box(milk,0,1.95,3.73,.072,1.34,.082)
    }
    star(0,4.44,3.56,j%2?.62:.97)
   },0,j*.51)
   roof.dome();door(20,11,indigo)
  }
 })
 for(const [i,x] of [7,33].entries()){
  shield(x,13,3.12,6.5,()=>{
   const c=grove?(i?'#ee9631':mint):i?blue:indigo
   cir(c,x,.22,10.129,5.94,.46,3.893)
   cir(cream,x,1.57,10.136,5.66,2.84,3.853)
   for(const s of [-1,1]){
    box(c,x+s*1.688,.237,11.643,1.433,.521,1.36)
    box(cream,x+s*1.714,1.671,11.6,1.484,2.446,1.311)
   }
   for(let s of [-1,1]){
    cir(cedar,x+1.86*s,1.79,12.25,1.21,.22,1.21,Math.PI/2)
    cir(sky,x+1.86*s,1.79,12.38,.93,.14,.93,Math.PI/2)
    box(milk,x+1.86*s,1.79,12.47,.08,.96,.067)
    box(milk,x+1.86*s,1.79,12.47,.96,.08,.067)
   }
   if(grove&&i){
    for(let j=0;j<5;j++){
     const size=6.1-j*.81
     cir(c,x,3.14+.55*j,10.5,size,.59,size)
     cir('#ffd047',x,3.31+.55*j,10.5,size+.05,.31,size+.05)
    }
    roof.beeStripes(x,10.5)
   }else{
    part('p',c,x,4.19,10.5,6.58,2.7,5.93)
    for(let j=0;j<16;j++)at(x,0,10.5,()=>{
     wire(0,5.43,0,0,2.95,3.172,.098,cream)
    },0,j*tau/16)
    roof.canopy(x,10.5,i)
   }
   roof.porch(flightSchool.wing(i+1,d))
   door(x,13,c)
  })
  const u=i?30:10
  cir(grove?'#cf7b55':night,u,.107,21.5,5.36,.27,3.35)
  cir(grove?'#6dbc54':'#269fc5',u,.25,21.5,5.03,.11,3.05)
  if(shorePlots.memory(d,i+1)!=null)continue
  for(let j=0;j<11;j++){
   const a=tau*j/11,px=u+Math.cos(a)*1.96,pz=21.5+Math.sin(a)*1.17
   if(grove){
    leaf('#258954',px,.46,pz,1.29,.72,.83)
    flower(px,.79,pz,.71,won?[pink,cream,rose][j%3]:gold)
   }else star(px,.37,pz,.48)
  }
  if(grove){
   cir(wood,u,.84,21.5,.15,1.23,.15)
   flower(u,1.4,21.5,1.26,won?rose:cream)
  }else crystal(u,21.5,.65)
 }
 for(const r of flightSchool.buildings[d-4])puzzle(r)
 if(shorePlots.memory(d,0)!=null)return
 for(let i=0;i<10;i++)at(20,.094,17,()=>{
  orb(grove?pink:blue,0,0,1.17,grove?1.17:.52,.027,i%2?1.71:2.42)
 },0,tau*i/10)
 cir(gold,20,.117,17,1.49,.02,1.49)
 cir(cream,20,.131,17,1.08,.018,1.08)
}

// The fallback paints the same landmarks as pixel sprites, including the
// island's new lights and flowers after a first win.
function islandFlat(kit,d){
 const {box,oval,edge,line,shape,shadow,building,flower,bush,shine,star}=kit
 const roof=islandRoofs.inks(kit,d,S.excursions?.[d-4]>0)
 const grove=d===4,won=S.excursions?.[d-4]>0
 const brown='#884738',cream='#fff4ce',ink='#403353',pink='#ffabd0',rose='#d94e86',teal='#29ae91',gold='#ffbf30',blue='#7b6ad7',navy='#51459a',sky='#86e4ed'
 function ball(x,y,r,c,base=ink){
  oval(x,y,r,r,base);oval(x,y-1,r-1,r-2,c);box(x-r/2,y-r/2,Math.ceil(r/3),Math.ceil(r/4),cream)
 }
 function cloud(x,y,k){
  for(const [u,v,r] of [[-10,0,12],[10,-3,13],[0,-8,16],[-4,-17,12]]){
   const a=x+u*k,b=y+v*k,t=Math.round(k*r)
   oval(a,b,t+1,t,rose);oval(a,b-2,t,t-1,pink);oval(a-3,b-5,t-4,t-5,'#ffdcdf')
  }
  if(won)for(const s of [-1,1])flower(x+s*7*k,y-4*k,cream)
 }
 function crystal(x,y,k=1){
  for(let s of [1,-1,0]){
   const h=(s?21:33)*k,u=x+s*7*k
   shape(u,y,[[-6,0],[-6,-h+6],[0,-h],[6,-h+6],[6,0]],navy)
   shape(u,y,[[-4,-1],[-4,-h+7],[0,-h+3],[5,-h+7],[5,-1]],s>0?sky:s?blue:won?gold:'#a48ae9')
   box(u-2,y-h+8,2,h-13,cream)
   if(!s&&won)shine(u,y-h-2)
  }
 }
 function door(x,y,c){
  oval(x,y-16,13,14,brown);edge(x-13,y-16,27,18,gold,brown)
  oval(x,y-16,11,12,gold);oval(x,y-15,9,10,c);box(x-9,y-15,19,15,c)
  box(x,y-16,1,15,cream);ball(x+4,y-9,2,gold);edge(x-16,y-1,33,5,cream,brown)
  if(grove)flower(x,y-16,cream);else shine(x,y-18)
 }
 for(let [m,[x,z]] of islandTrees.entries()){
  const a=Math.round(x*14),b=z*10
  if(grove)roof.crown(a,b,m)
  else roof.crystal(a,b,m)
 }
 for(const x of [98,462]){
  box(x-22,124,44,31,grove?'#fac870':navy)
  for(let j=0;j<3;j++){
   const y=130+8*j
   edge(x-21,y,43,8,grove?'#ffd995':'#a298e3',grove?brown:navy)
   box(x-7,y+1,14,6,grove?cream:'#ccc9f7')
   for(let s of [-1,1])box(x+s*18-1,y+3,3,2,grove?brown:sky)
  }
 }
 oval(182,130,14,5,navy);oval(182,129,12,4,cream)
 building(378,100,28,(x,y)=>{
  if(grove){
   for(let s of [-1,1])edge(x+s*16-2,y-35,5,35,'#aa693f',brown)
   bush(x-10,y-28);bush(x+10,y-28)
   for(let j=-1;j<=1;j++){
    line(x+j*9,y-34,x+j*9,y-18,brown);ball(x+j*9,y-19,4,j?gold:rose)
    flower(x+j*12,y-36,cream)
   }
  }else{
   const hour=shorePlots.sky(),h=y-26
   oval(x,y-2,21,6,ink);oval(x,y-4,19,6,gold);oval(x,y-6,17,4,'#e88252')
   edge(x-3,h,7,22,blue,ink);box(x-1,h,2,21,gold)
   for(let s of [-1,1])for(let j=0;j<36;j++){
    const a=j*Math.PI/18,u=17*Math.sin(a)
    box(x+u,h+s*.57*u+6*Math.cos(a),2,2,s>0?gold:sky)
   }
   ball(x,h,11,[gold,'#ff8948',cream][hour])
   if(hour===2)oval(x+4,h-3,8,8,navy)
   if(hour===1)for(let j=-1;j<2;j++)box(x-9,h+4+3*j,19,2,j?cream:gold)
   for(let s of [-1,1]){
    ball(x+17*s,h-s*9,4,s>0?sky:pink)
    shine(x-16*s,h-s*9)
   }
  }
 })
 building(280,110,82,(x,y)=>{
  shadow(x,y,55,10)
  if(grove){
   shape(x,y,[[-51,0],[-39,-31],[-48,-68],[48,-68],[39,-31],[51,0]],brown)
   shape(x,y,[[-44,-2],[-33,-30],[-44,-66],[44,-66],[33,-30],[44,-2]],'#dc884a')
   for(let s of [-1,1]){
    cloud(x+s*45,y-65,1.39)
   }
   cloud(x,y-73,1.62);ball(x,y-36,6,'#f3a93d')
   roof.branch(x,y)
   door(x,y,teal)
  }else{
   roof.main(x,y);door(x,y,blue)
  }
 },121,{animate:roof.animate,x:20,hinge:11,reach:3.351,pair:grove?teal:blue})
 for(const [i,a] of [98,462].entries()){
  building(a,130,49,(x,y)=>{
   const c=grove?i?'#ef9d37':teal:blue
   shadow(x,y,43,8);edge(x-37,y-39,75,39,cream,brown,2)
   for(const s of [-1,1])ball(x+s*24,y-18,8,sky)
   if(grove&&i){
    for(let j=0;j<5;j++){
     const w=41-j*6
     edge(x-w,y-37-j*8,w*2,10,c,brown);box(x-w+2,y-36-j*8,w*2-4,4,gold)
    }
    for(let j=-3;j<=3;j++){
     const h=y-30+Math.abs(j%3)
     oval(x+j*11,h,3,5,'#c9722e');oval(x+j*11,h-1,2,4,gold)
    }
    for(let s of [-1,1])for(let j=0;j<3;j++)ball(x+s*(22-j*4),y-44-9*j,4,'#d87538')
   }else{
    roof.awning(x,y,c)
    if(grove)roof.kitchen(x,y-72)
   }
   roof.sill(x,y,i)
   door(x,y,c)
  },114,{animate:roof.animate,x:a/14,hinge:13,reach:3.351,pair:grove?i?'#ef9d37':teal:blue})
  const u=i?420:140
  oval(u,215,38,18,brown);oval(u,213,36,16,grove?'#70bb4f':navy)
  if(grove){
   for(let j=-2;j<=2;j++)bush(u+10*j,216)
   for(let j=0;j<11;j++)flower(u+28*Math.sin(j*.57),209+11*Math.cos(j*.57),won?(j%2?pink:cream):gold)
  }else{crystal(u,215,.8);for(let j of [-28,-18,19,27])shine(u+j,209+j%5)}
 }
 for(const r of flightSchool.buildings[d-4]){
  const m=shorePlots.memory(d,r.i),n=grove&&r.i===2?4:3
  const linked=!grove&&m!=null?shorePlots.adjacent(m):[]
  const u=Math.round((r.x+flightSchool.shifts[r.i])*14),v=r.z*10
  building(u,v,13,(x,y)=>{
   for(let s of [-1,1])edge(x-1+s*6,y-14,4,14,brown,ink)
   edge(x-10,y-26,21,21,grove?cream:navy,ink,2)
   edge(x-11,y-28,23,4,m==null?grove?teal:blue:gold,ink)
   for(let j=0;j<n*n;j++){
    const a=x+(n===3?5:4)*(j%n-(n-1)/2),b=y-15+(n===3?5:4)*(Math.floor(j/n)-(n-1)/2)
    if(grove){
     const color=m==null?[0,1,1,2,0,0,1,2,2,3,3,0,2,1,3,1][j]:+m[j]
     oval(a,b,2,2,brown);oval(a,b,1,1,shorePlots.bloom[color]);box(a,b,1,1,gold)
    }else{
     const lit=linked.includes(j)||j===m||m==null&&[1,3,5,7].includes(j),c=lit?j===m?gold:cream:sky
     box(a-1,b,3,1,c);box(a,b-1,1,3,c)
    }
   }
  },29)
 }
 for(let j=0;j<5;j++)oval(280+Math.sin(j*1.257)*18,170+Math.cos(j*1.257)*12,11,8,grove?pink:blue)
 ball(280,169,9,gold)
}
