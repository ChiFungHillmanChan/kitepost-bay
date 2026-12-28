// A stamp unlocks one matching shop-window model. A single wall bracket in
// the cottage can show any earned piece without changing the floor plan.
const modelName=r=>t(...modelNames[r.id].slice(0,2))
const modelInfo=r=>t(...modelNames[r.id].slice(2))
const modelHeading=()=>t('Miniature shelf','迷你模型架')
function pixelModel(r,turn=0){
 const c=document.createElement('canvas')
 c.width=c.height=144
 portPixels(c.getContext('2d'),null,null,72,123,{r,rad:turn*Math.PI/2})
 return c
}
function windowShelf(k,r,cottage=false){
 const {box,at,orb}=k
 const w=beyond(r.d)
 const scale=cottage?.486:r.j===1?.468:.397
 const wide=3.99*scale,tall=3.81*scale
 box('#9c4c37',0,tall*.5,-.12,wide+.278,tall+.327,.188)
 box('#ffd166',0,tall*.5,-.029,wide+.19,tall+.22,.162)
 box('#292345',0,tall*.5,.052,wide,tall+.046,.174)
 box('#9b5a39',0,-.062,.37,wide+.393,.182,.96)
 box('#ffbe41',0,.003,.38,wide+.189,.137,.821)
 for(const s of [-1,1]){
  box('#c86529',s*(wide*.5+.016),tall*.483,.208,.126,tall+.146,.203)
  for(let i=0;i<3;i++)orb('#fff3c0',s*wide*(.19+.138*i),tall+.039,.201,.094,.107,.128)
 }
 at(0,.037,.36,()=>miniature(k,r),0,-.165,0,scale)
}
function modelShelf(r,turn=0,notice=''){
 if(!r)r=venues[S.memento]||venues[S.stamps?.at(-1)]||dayTrip()?.rooms[0]||venues.workshop
 const w=beyond(r.d),earned=worldClear(r),placed=S.memento===r.id,curr=slot
 const show=()=>modelShelf(r,turn,notice)
 const menu=farLands.map(a=>'<option value="'+a.d+'"'+(a===w?' selected':'')+'>'+who(a)+' · '+stampCount(a)+'/3</option>').join('')
 const stamps=w.rooms.map(q=>'<button data-model="'+q.id+'" aria-pressed="'+(q===r)+'">'+portSeal(q,47)+'<span>'+(S.memento===q.id?'◆ ':worldClear(q)?'✓ ':'')+who(q)+'</span></button>').join('')
 const heading=modelHeading()+' · '+(S.stamps?.length||0)+'/30'
 const h='<section id="shelfBox"><select aria-label="'+t('Choose an island','選擇島嶼')+'" id="modelIsland">'+menu+'</select><div class="shelfMarks">'+stamps+'</div>'+
  '<div id="toyTurn"><button id="toyBack" aria-label="'+t('Turn left','向左轉')+'">‹</button><div id="modelGlass" style="--glow:'+w.floor+'">'+
  (earned?'':portSeal(r,135))+'</div><button id="toyForward" aria-label="'+t('Turn right','向右轉')+'">›</button></div>'+
  '<strong>'+(placed?'◆ ':'')+modelName(r)+'</strong><p>'+(earned?modelInfo(r):t('Finish ','完成「')+venueLabel(r)+t(' to put a model in this shop window.','」，店舖櫥窗便會擺出一件模型。'))+'</p>'+
  (earned?'<div class="note" role="status">'+(placed?t('On your cottage shelf','已擺在小屋的模型架上'):notice==='away'?t('Back in your bag.','已收回背包。'):t('The shelf holds one model. All the rest stay in your bag.','小屋的架上可放一件模型，其餘的會留在背包。'))+'</div>':'')+
  '</section>'
 const apply=()=>{
  if(!modal.open||curr!==slot||!root.isConnected||!worldClear(r))return
  if(placed)delete S.memento
  else S.memento=r.id
  if(!save())return
  refresh()
  sfx('got')
  modelShelf(r,turn,placed?'away':'shelf')
 }
 panel(heading,h,[
  [t('Bag','背包'),bag],
  earned?[t('Cottage','小屋'),()=>enterRoom('cottage')]:[who(w),()=>worldChart(w.d)],
  earned?[placed?t('Put away','收起'):t('Display at home','擺在小屋'),apply,'primary']:[t('Go play','去玩'),()=>visitVenue(r,true),'primary']
 ],show)
 const root=$('shelfBox'),glass=$('modelGlass')
 if(earned)stitchGames.shelf(root,r,show)
 if(earned)nightWatch.link(root,r,show)
 if(earned&&r.game==='type'){
  const book=btn(editionName(r)+' · '+t('Read all 5','重溫五句話')+' ›',()=>openEdition(r,relayWords[r.id],show))
  book.id='editionLink';root.append(book)
 }
 $('modelIsland').onchange=e=>{modelShelf(beyond(+e.target.value).rooms[0]);$('modelIsland').focus({preventScroll:true})}
 for(const b of root.querySelectorAll('[data-model]'))b.onclick=()=>{
  modelShelf(venues[b.dataset.model])
  document.querySelector('[data-model="'+b.dataset.model+'"]').focus({preventScroll:true})
 }
 function paint(){
  if(world.is3d)world.preview(glass,{collectible:r},turn)
  if(!glass.firstChild)glass.append(pixelModel(r,turn))
  glass.firstChild.role='img'
  glass.firstChild.setAttribute('aria-label',modelName(r)+' · '+Math.round(turn*90)+'°')
 }
 for(let i of [-1,1]){
  const b=$(i<0?'toyBack':'toyForward')
  if(!earned)b.disabled=true
  else b.onclick=()=>{turn=(turn+i*.5+4)%4;glass.replaceChildren();paint()}
 }
 if(earned)paint()
}
