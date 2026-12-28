// Cottage conservatory. Reuses the three beds, inventory, adoption, feeding
// and market transactions. The pot number always follows its painted dots.
const glassHouse=(()=>{
 const label=()=>t('Glasshouse','玻璃花房')
 const inside=()=>S.room==='glasshouse'
 const enter=()=>enterRoom('glasshouse')
 const potX=i=>16+i*4
 const props=()=>[0,1,2].map(i=>({x:potX(i),z:11.82,kind:'bed'+i,w:2.49,d:2.32,front:[potX(i),13.93]})).concat([
  {kind:'nest',x:13.44,z:15.73,w:2.39,d:1.97,front:[13.5,17.67]},
  {kind:'pantry',x:26.52,z:15.41,w:2.49,d:1.92,front:[26.49,17.41]},
  ...(S.sightings?.length?[{...windowGuests.room}]:[]),
  {kind:'postbox',x:26.77,z:19.63,w:1.69,d:1.22,front:[25.07,19.63]}
 ])
 const potName=i=>t('Pot ','花盆 ')+(i+1)
 function action(i){
  return t(['Plant','Water','Grow','Pick'],['播種','澆水','生長','採收'])[cropStage(S.club?.beds[i])]
 }
 function stops(){
  const list={
   nest:[S.club?.pet?townLife.petName(S.club.pet):t('Adopt','領養'),townLife.pet],
   pantry:[t('Farm stall','農墟'),townLife.stall],
   windowSeat:[windowGuests.here()?who(windowGuests.here()):windowGuests.label(),windowGuests.open],
   postbox:[t('Gift post','禮物郵局'),townLife.post]
  }
  for(let i=0;i<3;i++)list['bed'+i]=[String(i+1)+' · '+action(i),()=>pot(i)]
  return list
 }
 function pot(i){
  if(!inside())return
  const c=S.club,v=c?.beds[i]||0,kind=cropKind(v),stage=cropStage(v)
  const count=c?.food[kind]||0,ripe=stage===3,room=count<9999
  const image=kind>=0?townLife.fruit(kind,53):icon('star',46)
  const txt=[
   t('Choose a seed. It’s free!','選一顆免費種子吧！'),
   t('Give the sprout a drink.','小苗口渴了，幫它澆水吧。'),
   t('Learn a new word, find a story item or finish a game to ripen your fruit.','學一個新詞、找到一件故事物品或完成一場遊戲，水果就會成熟。'),
   room?t('Pick it for your bag.','把水果摘下來，放進背包。'):t('Your basket is full. Give a fruit to a friend or sell one first.','果籃滿了。先送一個給朋友或賣一個吧。')
  ][stage]
  const head=potName(i)+(v?' · '+townLife.crop(kind):'')
  const after=seed=>{
   if(!inside()||(S.club?.beds[i]||0)!==v)return
   if(!townLife.care(i,seed))return
   closePanel();tuckLabel()
   if(v&&stage===3)sfx('got')
   const done=stage===0?t('Planted! Tap the pot to water it.','已播種！再點花盆澆水。'):ripe?townLife.crop(kind)+' +1  ·  '+t('In basket ','果籃 ')+S.club.food[kind]:
    t('Watered! Learn a new word or play to help it grow.','澆水了！學生字或玩遊戲幫它長大。')
   toast(potName(i)+' · '+done)
  }
  const choices=stage===2?[[t('Find a word','找生字'),()=>townLife.words(0),'primary'],[t('Story','故事'),journal],[t('Play','玩遊戲'),townLife.trails]]:
   !stage?[]:ripe&&!room?[[t('Gift post','禮物郵局'),townLife.post],[t('Sell fruit','賣水果'),townLife.stall,'primary']]:
   [[ripe?t('Pick one','摘一個'):t('Water','澆水'),()=>after(kind),'primary'],[t('Later','稍後'),closePanel]]
  panel(head,'<div id="plantCare">'+image+'<strong>'+txt+'</strong></div>'+
   (v?'<div class="vineSteps">'+[t('Planted','已播種'),t('Watered','已澆水'),t('Ripe','成熟')].map((name,n)=>'<span class="'+(n<stage?'open':'')+'">'+(n<stage?'✓ ':'')+name+'</span>').join('')+'</div>':'<div class="seedPackets"></div>'),choices,()=>pot(i))
  if(!stage)for(let j=0;j<3;j++){
   const b=btn(townLife.fruit(j,59)+'<b>'+townLife.crop(j)+'</b>',()=>after(j))
   b.dataset.seed=j
   document.querySelector('.seedPackets').append(b)
  }
 }
 function windowPin(pin){
  const title=label()
  pin({id:'greenWindow',x:15.19,z:10.36,wall:true},title,title,'person counter vineSign',5.264,enter)
 }
 return {label,enter,inside,props,stops,windowPin,potX}
})()
