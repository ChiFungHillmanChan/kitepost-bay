// Handy things: bought for a few Shells or earned from a quest, used up on
// the street. Each one does something the player can see straight away.
const satchel=(()=>{
 const art={
  tea:'<path d="M12 26h30v18q0 11-15 11T12 44Z" fill="#fff3d6"/><path d="M42 30q13-2 12 8t-14 9" fill="none" stroke-width="5"/><path d="M15 31h24v6H15Z" fill="#e8963c" stroke="none"/><path d="M20 20q-5-6 0-12m9 12q-5-6 0-12" fill="none" stroke="#c98a5b"/>',
  bubbles:'<path d="M14 30h24v24H14Z" fill="#ff8fb3"/><path d="M12 23h28v9H12Z" fill="#fff"/><circle cx="46" cy="18" r="10" fill="#c9f2ff"/><circle cx="30" cy="11" r="7" fill="#d9fbe6"/><circle cx="52" cy="37" r="6" fill="#ffe4f2"/>',
  card:'<path d="M7 17h50v35H7Z" fill="#fff7de"/><path d="M7 18l25 20 25-20" fill="none"/><path d="M32 47C16 37 24 25 32 33C40 25 48 37 32 47Z" fill="#f0576a"/>',
  lens:'<circle cx="26" cy="26" r="18" fill="#d5f5ff"/><path d="M39 39l16 16" stroke-width="9"/><path d="M26 13l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#ffcb3d"/>',
  brolly:'<path d="M32 9V50q0 7 7 7t7-7" fill="none" stroke-width="5"/><path d="M5 34Q8 9 32 9T59 34Q50 27 45 34Q38 27 32 34Q26 27 19 34Q13 27 5 34Z" fill="#4e8ee0"/><path d="M19 34Q20 15 32 9Q44 15 45 34Q38 27 32 34Q26 27 19 34Z" fill="#ffd45a"/>',
  feed:'<path d="M14 20h36l5 36H9Z" fill="#c98b4e"/><path d="M18 10h28v11H18Z" fill="#f2cf92"/><path d="M32 49V34Q20 36 20 27Q32 26 32 35Q33 25 45 26Q45 36 32 36" fill="#5cbf57"/>'
 }
 const picture=(id,n=46)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 64 64" stroke="#5a333a" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">'+art[id]+'</svg>'
 const find=id=>townRules.items.find(v=>v.id===id)
 const title=id=>t(find(id).en,find(id).zh)
 const count=id=>town.data().items[id]||0
 const room=(c,id,n=1)=>(c.items[id]||0)+n<=townRules.FULL
 const add=(c,id,n=1)=>c.items[id]=Math.min(townRules.FULL,(c.items[id]||0)+n)
 // Keep the uncollected part with the quest giver. Claiming is another
 // verified transfer, so a full bag or a failed write never loses a prize.
 function stow(c,q,gifts=q.pay){
  const waiting={}
  for(const [id,n] of Object.entries(gifts)){
   const fit=Math.min(n,townRules.FULL-(c.items[id]||0))
   if(fit)add(c,id,fit)
   if(n>fit)waiting[id]=n-fit
  }
  if(Object.keys(waiting).length)c.gifts[q.id]=waiting
  else delete c.gifts[q.id]
 }
 function claim(q,token){
  const c=town.data(),due=c.gifts[q.id]
  if(!due||!c.done.includes(q.id))return false
  if(!Object.keys(due).some(id=>room(c,id)))return false
  if(!town.commit(c=>stow(c,q,due),0,token))return false
  sfx('got')
  return true
 }
 const spend=(c,id)=>{c.items[id]--;if(!c.items[id])delete c.items[id]}
 const total=()=>Object.values(town.data().items).reduce((a,b)=>a+b,0)
 function buy(id,token=town.ticket('buy-'+id),done){
  const v=find(id),c=town.data()
  if(!v||!room(c,id))return note(t('That pocket is full.','這個口袋滿了。'),id)
  if(S.money<v.price)return note(t('You need ','還差 ')+(v.price-S.money)+t(' Shells. Help a friend or try a shift.',' 貝幣。可以幫助朋友或工作賺取貝幣。'),id)
  if(town.commit(c=>add(c,id),-v.price,token,'satchel','item:'+id)){
   sfx('got')
   if(done)return done()
   open(id);note(title(id)+' +1 · '+t('Left ','餘額 ')+S.money,id)
  }
 }
 const note=(s,id)=>{
  const m=id&&document.querySelector('#things [data-item="'+id+'"] .itemNote')||$('townNote')
  if(m){m.textContent=s;m.scrollIntoView({block:'nearest'})}
  else toast(s)
 }
 // Soap bubbles drift up from the courier. Reduced motion keeps them still.
 function blow(){
  const [x,y]=world.project(S.x,1.7,S.z),host=$('kids')
  for(let i=0;i<14;i++){
   const el=document.createElement('i'),r=9+Math.random()*22
   el.className='soap';el.style.cssText='width:'+r+'px;height:'+r+'px;left:'+(x+(Math.random()-.5)*(S.calm?150:46))+'px;top:'+(y-(S.calm?Math.random()*110:0))+'px;--dx:'+Math.round((Math.random()-.5)*230)+'px;--dy:'+-Math.round(90+Math.random()*170)+'px;animation-delay:'+(i*.13).toFixed(2)+'s'
   host.append(el);setTimeout(()=>el.remove(),5200)
  }
  players.send({type:'bubbles'})
 }
 function fertilise(token){
  if(!count('feed')||!townLife.growing())return false
  if(!town.commit(c=>{spend(c,'feed');townLife.grow(S.club)},0,token))return false
  sfx('got')
  return true
 }
 function use(id,token=town.ticket('use-'+id)){
  const c=town.data(),tip=s=>note(s,id)
  if(!count(id))return tip(t('None left. You can buy more.','已經用完了，可以再買。'))
  if(id==='tea'){
   if(!c.sniffle){
    if(errands.asking().some(p=>p.ask.trouble===2))return errands.request()
    return tip(t('You feel fine. Give tea to a sneezing friend.','你沒有打噴嚏。可以把茶送給打噴嚏的朋友。'))
   }
   if(!town.commit(c=>{spend(c,id);c.sniffle=false},0,token))return
   closePanel();toast(t('Warm and well again!','暖暖的，精神回來了！'));greetings.play(0,'cheer',true)
  }else if(id==='bubbles'){
   if(S.room||S.pier||patrol.active())return tip(t('Use it out on the street.','請到街上再用。'))
   if(!town.commit(c=>spend(c,id),0,token))return
   closePanel();blow()
  }else if(id==='card'){
   if(players.here().length)return streetBar.directory(true)
   return tip(t('Meet a friend out on the street.','請先到街上找一位朋友。'))
  }else if(id==='lens'){
   if(!questBook.active().length)return tip(t('Start a request first.','請先接受一項朋友委託。'))
   return questBook.lensPicker()
  }else if(id==='brolly'){
   if(c.shield)return tip(t('Your umbrella is already up.','守護傘已經打開了。'))
   if(!town.commit(c=>{spend(c,id);c.shield=true},0,token))return
   open(id);tip(t('Ready for the next Ink Moth.','守護傘可以擋住下一隻墨影。'))
  }else if(id==='feed'){
   if(!townLife.growing()&&S.club?.beds?.some(Boolean))return tip(t('Ripe fruit! Visit the kitchen garden to pick it.','水果成熟了！到小菜園採收吧。'))
   if(!townLife.growing())return tip(t('No growing pots yet. Plant a seed in the kitchen garden.','還沒有正在生長的花盆。請先到小菜園播種。'))
   const before=S.club.beds.slice()
   if(!fertilise(token))return
   open(id)
   $('things').querySelectorAll('[data-bed]').forEach((v,i)=>{if(before[i]!==S.club.beds[i])v.classList.add('justFed')})
   tip(t('Each growing pot grew one step!','每盆正在生長的作物都長大了一步！'))
  }
 }
 function give(id,p,who,token,line){
  if(line!==undefined&&(id!=='card'||!heartLines.includes(line)))return false
  if(!['card','tea'].includes(id)||!count(id)||!streetBar.nearby(p,who))return false
  const ok=town.commit(c=>{spend(c,id);c.kind++;questBook.gifted(c,id,p.id)},0,token)
  if(ok)players.send({type:'gift',item:id,to:p.id,line})
  return ok
 }
 function open(focus){
  const c=town.data(),waiting=Object.keys(c.gifts).length
  panel(t('Handy things','道具'),'<div class="townPage"><p>'+icon('coin',24)+' <b>'+S.money+'</b> · '+t('Up to nine of each','每樣最多九件')+(c.shield?' · '+t('Umbrella up','守護傘已打開'):'')+'</p>'+
   (waiting?'<p class="giftNotice">'+t('Gifts waiting in the request book','委託頁有待領取的禮物')+' × '+waiting+'</p>':'')+
   '<div class="townList" id="things"></div><p id="townNote" role="status"></p></div>',
   [[t('Quest book','任務簿'),()=>questBook.open(2)],[t('Kitchen garden','小菜園'),()=>townLife.garden()],[t('Close','關閉'),closePanel,'primary']],()=>open(focus))
  for(const v of townRules.items){
   const row=document.createElement('div'),n=count(v.id)
   row.className='townCard';row.dataset.item=v.id
   row.innerHTML=picture(v.id)+'<div><h4>'+title(v.id)+' × '+n+'</h4><small>'+t(...v.note)+'</small>'+(v.id==='feed'?townLife.potStrip():'')+'<div class="row"></div><small class="itemNote" role="status"></small></div>'
   const buying=town.ticket('buy-'+v.id),using=town.ticket('use-'+v.id)
   const go=btn(t('Use','使用'),()=>use(v.id,using),n?'primary':'')
   go.disabled=!n;go.dataset.use=v.id
   const full=n>=townRules.FULL
   const get=btn(full?t('Pocket full','已滿'):t('Buy','購買')+' · '+v.price,()=>buy(v.id,buying))
   get.disabled=full;get.dataset.buy=v.id
   const rowTools=row.querySelector('.row')
   rowTools.append(go,get)
   if(v.id==='tea'){
    const cart=btn(gingerCart.station()?gingerCart.banner():t('Forest Hospital · Tea cart','森林醫院 · 沖茶'),gingerCart.visit,'teaTrip')
    cart.id='pocketTea'
    rowTools.append(cart)
   }
   $('things').append(row)
   if(focus===v.id){
    const next=full?go:get
    next.focus({preventScroll:true})
    row.scrollIntoView({block:'nearest'})
   }
  }
 }
 return {open,buy,use,give,fertilise,count,add,claim,stow,room,spend,picture,title,total,blow}
})()

// A pocket-sized mark of a street incident. It rides beside the courier,
// entirely outside the wardrobe and the portrait saved on a postcard.
// The same two silhouettes, yellow raincap and lavender moth, are hand
// drawn on the pixel grid. Neither has a hit box or a movement penalty.
const pocketWeather=(()=>{
 const phase=()=>S.town?.sniffle?2:S.town?.shield?1:0
 const side=()=>S.x>34?-1:1
 const plum='#613f92',violet='#955ad5',lilac='#e5bcff',blue='#3176cd',sky='#78e7ff',gold='#ffe16b',berry='#f75b57',paper='#fffce7',ink='#39254e'
 function model({orb,wire,part,at},state,wing=0){
  if(state===1){
   // Brass ferrule, bent cherry-wood handle and alternating cloth gores.
   wire(0,-.282,0,0,.413,0,.071,ink)
   orb(berry,0,.457,0,.114,.146,.114)
   orb(paper,-.028,.495,.039,.045,.047,.039)
   for(let j=0;j<8;j++){
    const a=j*Math.PI/8,b=a+Math.PI/8
    wire(.102-.102*Math.cos(a),-.277-.102*Math.sin(a),0,.102-.102*Math.cos(b),-.277-.102*Math.sin(b),0,.073,berry)
   }
   orb(berry,.205,-.272,0,.084,.096,.087)
   orb(blue,0,.174,0,.82,.438,.819)
   for(let j=0;j<8;j++){
    const a=j*Math.PI/4
    at(0,.021,0,()=>{
     orb(j%2?blue:gold,0,.194,.221,.321,.207,.539,.571)
     orb(j%2?'#2559ae':'#ffaf36',0,.088,.391,.328,.095,.128)
     orb(paper,.135,.071,.361,.063,.08,.063)
    },0,a)
   }
   orb(gold,0,.368,0,.263,.12,.257)
   return
  }
  if(wing){
   const s=wing
   orb(plum,.238*s,.122,.007,.38,.581,.13,0,0,-s*.69)
   orb(violet,.246*s,.121,.052,.308,.499,.11,0,0,-s*.69)
   orb(lilac,.173*s,-.109,0,.287,.396,.144,0,0,s*.53)
   orb(plum,.206*s,-.145,.07,.091,.106,.032)
   orb(gold,.309*s,.198,.117,.109,.148,.04,0,0,-s*.63)
   orb(paper,.199*s,.078,.123,.066,.066,.025)
   return
  }
  for(const s of [-1,1]){
   wire(0,.141,0,.121*s,.362,0,.027,ink)
   orb(gold,.125*s,.359,0,.074,.087,.074)
  }
  orb(ink,0,-.064,.051,.23,.474,.228)
  orb(plum,0,.054,.112,.295,.249,.138)
  for(const s of [-1,1]){
   orb(paper,.061*s,.075,.181,.041,.067,.036)
   orb(berry,.1*s,.016,.159,.051,.035,.033)
  }
  // A tiny folded handkerchief, with two damp corners.
  part('b',paper,0,-.148,.174,.226,.184,.045,-.021,.051,.739)
  orb(sky,.023,-.123,.21,.096,.13,.044)
 }
 const sprites=[
  [],
  ['......r......','....#yyy#....','...bbbybbb...','..bkbyyybkb..','.bkbbyyybbkb.','bkbbbyyybbbkb','bbbyyyyyyybbb','b..b..#..b..b','......#......','......#......','......r..r...','......rrrr...'],
  ['.#..y...y..#.','#pp..#.#..pp#','#gwp.###.pwg#','#ppgg###ggpp#','.pgpw#w#wpgg.','..pp#####pp..','..llrwwwrll..','.lpllwwwllpl.','.plllwkwlllp.','..ll..w..ll..','......#......']
 ]
 const paints={'#':ink,r:berry,y:gold,w:paper,p:plum,g:violet,l:lilac,k:sky,b:blue}
 function pixel(box,x,y,time){
  const state=phase()
  if(!state)return
  const sx=x+side()*17-6,sy=y-32+Math.round(Math.sin(time*3.7))
  const folded=state===2&&Math.sin(time*10)<-.36
  const rows=sprites[state]
  for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
   const colour=paints[rows[j][i]]
   if(!colour)continue
   const u=folded&&Math.abs(i-6)>2?6+Math.round((i-6)*.63):i
   box(sx+u,sy+j,1,1,colour)
  }
 }
 return {side,phase,model,pixel}
})()
