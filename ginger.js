// A second way to find the same pocket item in town. Brewing, putting
// the cup down and leaving are free. Only taking a cup away is a sale.
// No ingredients, timers, slot fields or rewards are created by the puzzle.
const gingerCart=(()=>{
 const station=()=>S.room==='hospital'?'service':S.room==='jobs'?'doctor':''
 const price=()=>townRules.items.find(v=>v.id==='tea').price
 const banner=()=>t('Ginger tea cart','暖薑茶小車')
 const route=()=>station()?banner():t('Visit the tea cart at Forest Hospital','前往森林醫院的暖薑茶小車')
 function visit(){
  const player=S,home=slot
  const here=()=>player===S&&slot===home&&!travelTimer&&!modal.open
  function follow(pin,fn){
   if(!here())return
   const m=markers.find(m=>m.b.dataset.pin===pin)
   if(m)walk(m.o,()=>{if(here())fn()})
  }
  function atDesk(){if(station())follow(station(),()=>{if(station())start()})}
  if(station()){closePanel();atDesk();return}
  const r=venue('hospital')
  travel(r.d,()=>follow(r.id,()=>{enterRoom(r.id);if(S.room===r.id)atDesk()}))
 }
 const svg=(art,w,h,cl='')=>'<svg class="'+cl+'" aria-hidden="true" viewBox="0 0 '+w+' '+h+'" fill="none" stroke="#673a37" stroke-linejoin="round" stroke-width="3.3" stroke-linecap="round">'+art+'</svg>'
 const slice='<path fill="#efa957" d="M5 23C6 7 15 5 26 9Q36 3 42 16C58 24 45 38 32 35Q13 43 5 23Z"/><path fill="#ffdf81" d="M6 19C7 5 16 4 25 7Q38 1 42 13C55 20 44 33 32 30Q13 40 6 19Z"/><path d="m15 17 3 3m12-7-2 3m9 3-3 2m-11 4-1-2" stroke="#ce8133"/>'
 const kettle='<path d="M14 23Q12 1 29 1Q46 1 46 26" stroke-width="6"/><path d="M14 26 4 21 2 25 13 39" fill="#e39743"/><path d="M20 15Q4 31 14 44Q29 49 45 44Q54 35 39 15Z" fill="#ffc44a"/><path d="M16 18Q28 2 43 18Q30 24 16 18Z" fill="#ff8c41"/><circle cx="29" cy="9" r="4" fill="#ef6055"/><path d="M22 27Q17 31 19 36" stroke="#fff6bd" stroke-width="5"/>'
 const spoon='<path d="m22 28 14-23Q40 0 45 4T46 14L28 33C30 53 1 51 7 37Q10 28 22 28Z" fill="#dd955c"/><path d="M11 39Q12 34 18 34" stroke="#fff3c8"/><path d="M39 7 30 19" stroke="#ffcf7a"/>'
 const face='<circle cx="121" cy="115" r="9" fill="#ffa09a" stroke="none"/><circle cx="198" cy="115" r="9" fill="#ffa09a" stroke="none"/><path d="M129 102v4m61-4v4" stroke-width="7"/><path d="M149 110Q154 118 160 110Q166 118 171 110"/><path d="M155 104h10l-5 5Z" fill="#633438"/>'
 const ribbon='<path d="M140 60H85l16-9-12-12h45m44 21h52l-15-10 12-12h-41" fill="#f05d58"/><path d="m134 44 13 14-13 3m49-18-12 15 12 3" fill="#bc4643"/>'
 function art(n){
  const hot=n>=2,ready=n>=3,packed=n===4
  return svg('<rect x="1" y="1" width="318" height="164" rx="20" stroke="none" fill="#c6ebd3"/>'+
   '<path d="M1 94h318v51a20 20 0 0 1-20 20H21a20 20 0 0 1-20-20Z" stroke="none" fill="#f7cf8b"/>'+
   '<path d="M2 104H319M3 139H318" stroke="#d9ab69"/><ellipse cx="160" cy="137" rx="107" ry="18" stroke="none" fill="#d5a464"/>'+
   '<ellipse cx="160" cy="131" rx="97" ry="16" fill="#fff9df"/><ellipse cx="160" cy="131" rx="80" ry="11" stroke="#ebad5c"/>'+
   '<path d="M224 70C286 35 275 122 215 116L219 103C261 98 256 66 225 84Z" fill="#fff1ca"/>'+
   '<path d="M87 68H232Q226 136 199 136H119Q95 136 87 68Z" fill="#fff7dc"/>'+
   '<path d="M94 100Q100 132 119 135H199Q211 135 217 121Q117 143 94 100" fill="#ffd8a2" stroke="none"/>'+
   '<ellipse cx="159" cy="68" rx="72" ry="17" fill="#edb97b"/><ellipse cx="159" cy="69" rx="63" ry="12" stroke="none" fill="'+(ready?'#e88b2c':hot?'#ffd980':'#ffe9bd')+'"/>'+
   (n?'<g transform="translate(124 59) scale(.8 .5)">'+slice+'</g><g transform="translate(153 59) scale(.85 .5)">'+slice+'</g>':'')+
   (n===1?'<g transform="translate(223 18) rotate(-10) scale(.9)">'+kettle+'</g>':'')+
   (n===2?'<g transform="translate(164 7) scale(1.4)">'+spoon+'</g>':'')+
   (hot?'<path d="M102 70Q111 65 120 65M197 72Q216 71 214 67" stroke="#fffae6"/>':'')+
   (ready&&!packed?'<path class="cartMist" d="M127 43q-12-9 0-16t0-14m29 25q-11-8 0-16t0-14m30 35q-11-8 1-16t-1-14" stroke="#fffdf0" stroke-width="6"/>':'')+
   (packed?ribbon+'<path d="M93 68Q93 50 159 48Q226 50 226 68Q157 91 93 68Z" fill="#e45e54"/><path d="M139 53C88 36 121 4 157 41C188 1 229 34 179 53Z" fill="#ff6e63"/><circle cx="158" cy="45" r="13" fill="#ffe97d"/>':'')+face+
   (n===0?'<g transform="translate(25 101) scale(.83)">'+slice+'</g>':'')+
   (ready?'<path fill="#ffda51" d="m50 29 6 13 12 6-12 6-6 13-6-13-12-6 12-6ZM269 20l5 10 10 5-10 4-5 10-5-10-10-4 10-5Z"/>':''),
   320,166,'cartCup')
 }

 function start(step=0,mistake=false){
  if(!station()||!Number.isInteger(step)||step<0||step>5)return
  const player=S,home=slot,room=S.room,steps=t(['Add the ginger','Pour warm water','Stir gently'],['放入薑片','加入溫水','輕輕攪拌'])
  const n=satchel.count('tea'),canSip=town.data().sniffle,canPack=n<townRules.FULL&&S.money>=price()
  const result=step>3
  const lead=step<3?(mistake?t('Have another go. ','再試一次。'):'')+steps[step]:
   step===3?t('Tea is ready!','茶沖好了！'):
   step===4?t('Packed one cup for you!','已為你包好一杯暖薑茶！'):t('All warm again. The Ink Moth flew away!','暖暖的，墨影飛走了！')
  const note=step===4?t('Find it in Bag → Handy things. Give a cup to a sneezing friend.','到背包的「道具」查看。你可以送茶給打噴嚏的朋友。'):
   step===5?t('You rested here for free.','你已在這裏免費休息。'):
   step===3&&!canPack?n>=townRules.FULL?t('Tea pocket full','暖薑茶已滿九杯。'):t('You need ','還差 ')+(price()-S.money)+t(' more Shells.',' 貝幣。'):
   t('A cup to take away costs ','帶走一杯需要 ')+price()+t(' Shells.',' 貝幣。')
  panel(banner(),'<section class="townPage gingerBooth" id="gingerBooth" data-brew="'+step+'"><div class="cartInfo"><span>'+icon('coin',24)+S.money+'</span><span>'+satchel.picture('tea',28)+n+' / '+townRules.FULL+'</span></div>'+
   art(step)+'<div class="cartTask" role="status"><b>'+(step<3?step+1+' / 3 · ':'')+lead+'</b><p>'+note+'</p></div><div id="cartTools" class="'+(step<3?'cartHands':'row')+'"></div></section>',
   [[t('Doctor','醫生'),()=>jobDesk(2)],[t('Handy things','道具'),()=>satchel.open('tea')]],
   ()=>start(step,mistake))
  const host=$('cartTools')
  const add=(key,label,fn,primary=false,off=false)=>{
   const b=btn(label,()=>{
    if(host.isConnected&&modal.open&&player===S&&slot===home&&room===S.room&&station()&&!protectedSlot)fn()
   },primary?'primary':'')
   b.dataset.cart=key;b.disabled=off;host.append(b)
   return b
  }
  if(step<3){
   const names=t(['Ginger','Kettle','Spoon'],['薑片','水壺','小匙'])
   for(const i of [1,2,0]){
    const b=add(['ginger','water','stir'][i],svg([slice,kettle,spoon][i],54,51)+names[i],()=>{
     if(i===step){sfx('open');start(step+1)}
     else start(step,true)
    },mistake&&i===step,i<step)
    if(i<step)b.append(' ✓')
   }
  }else if(!result){
   const token=town.ticket('buy-tea')
   add('pack',t('Take away','帶走一杯')+' · '+price()+t(' Shells',' 貝幣'),()=>satchel.buy('tea',token,()=>start(4)),canPack,!canPack)
   if(canSip)add('sip',t('Sip here · Free','喝茶休息 · 免費'),()=>{
    if(errands.cure()){sfx('got');start(5)}
   },true)
  }else{
   if(step===4&&canSip)add('drink',t('Drink from bag','喝背包裏的茶'),()=>satchel.use('tea'),true)
   add('again',t('Brew another cup','再沖一杯'),()=>start())
  }
 }
 return {visit,banner,route,start,station}
})()
