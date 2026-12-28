// A workshop belongs to the active player's life record. Untouched older slots
// use this empty view until the first explicit change.
;(()=>{
'use strict'
const starter=()=>({plot:0,theme:0,built:[],costume:0,skins:[],wood:0,glass:0,claimed:0})
const owned=()=>S.life?.workshop||starter()
const houses=[
 {wood:0,glass:0,look:null},
 {wood:2,glass:1,look:{color:'#de4f76',f:1,deco:7}},
 {wood:3,glass:3,look:{color:'#524e9d',f:2,deco:6}}
]
const skinIDs=skinCatalog.filter(Boolean).map(v=>v.id),prices={wood:3,glass:5}
const completed=()=>[0,1,2].reduce((n,i)=>n+jobXP(i)/10,0)
window.workshopStock=()=>{
 const {wood,glass,claimed}=owned()
 return {wood,glass,available:Math.max(0,completed()-claimed)}
}
window.cottageLook=i=>houses[i].look
window.costumeName=i=>i?t(...skinCatalog[i].names):t('Everyday','日常服飾')
const themeName=i=>t(['Seaside cottage','Berry cottage','Moon tower'],['海邊小屋','草莓小屋','月亮塔'])[i]
const plotName=i=>i?t('By the bakery','麵包店旁'):t('By the post office','郵局旁')
const material=k=>k==='wood'?t('Cedar','杉木'):t('Sea glass','海玻璃')
const coins=n=>n+t(n===1?' Shell':' Shells',' 貝幣')
const tabs=()=>({plots:t('Place home','選屋址'),build:t('Upgrade','升級'),skins:t('Skins','造型'),supplies:t('Supplies','材料')})
const plank='<path fill="#ec994e" d="M2 18L19 5l11 4v6L13 28 2 24z"/><path fill="#ffda8a" d="M2 18L19 5l11 4-17 13z"/><path d="M13 22v6m-8-8v4m3-3v4M10 16l7-5m2 2 4-3" stroke="#a34f30" stroke-width="1.4" fill="none"/>'
const gem='<path fill="#35c9b7" d="M2 13l6-7 16-1 6 9-14 14z"/><path fill="#affcea" d="M2 13l6-7 16-1 6 9z"/><path fill="#6de8ee" d="M10 13l6-7 6 8-6 14z"/><path d="M5 7l2-5 2 5 4 2-4 2-2 5-2-5-4-2z" fill="#fff9be" stroke-width="1.3"/>'
const supplyIcon=(k,size=28)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 32 32" stroke="#493249" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(k==='wood'?plank:gem)+'</svg>'
const stock=()=>{
 const w=owned()
 return '<div class="wh-stock"><span>'+icon('coin',26)+coins(S.money)+'</span>'+['wood','glass'].map(k=>'<span>'+supplyIcon(k)+material(k)+' × '+w[k]+'</span>').join('')+'</div>'
}
// Packs and house builds change materials without producing Shell income.
// Keep their record separate from the wallet so the count of payments stays exact.
const supplyRecords=(()=>{
 function valid(w,num){
  if(w.notes===undefined)return true
  return Array.isArray(w.notes)&&w.notes.length<=20&&w.notes.every(row=>{
   if(!Array.isArray(row)||row.length!==6)return false
   const [type,a,b,c,d,balance]=row
   if(!num(type,4)||!num(a,14)||!num(b,13)||!num(c,14)||!num(d,13)||!num(balance,Number.MAX_SAFE_INTEGER))return false
   return [c>a&&c-a===d-b,c>a&&d===b,c===a&&d>b,a-c===2&&b-d===1,a-c===3&&b-d===3][type]
  })
 }
 function record(old,w,wallet){
  const {wood:a,glass:b}=old,{wood:c,glass:d}=w
  if(a===c&&b===d)return
  const type=w.claimed>old.claimed?0:c>a?1:d>b?2:2+w.theme
  const note=[type,a,b,c,d,wallet]
  w.notes=[...old.notes||[],note]
  return note
 }
 function name(note){
  const [type,a,b,c,d]=note
  if(!type)return t('Case packs','任務材料包')+' × '+(c-a)
  if(type<=2)return material(type===1?'wood':'glass')+' × '+(type===1?c-a:d-b)
  return themeName(type-2)
 }
 function row(note,all=false){
  const [type,a,b,c,d,balance]=note
  const item=(k,u,v)=>u===v?'':'<span>'+supplyIcon(k,23)+material(k)+' '+u+' → '+v+'</span>'
  return '<div class="supplyNote">'+(all?'<b>'+name(note)+'</b>':'')+item('wood',a,c)+item('glass',b,d)+
   (all?'<span>'+icon('coin',23)+coins(balance)+'</span>':'')+'</div>'
 }
 function history(back){
  const items=(owned().notes||[]).slice().reverse().map(n=>row(n,true)).join('')
  panel(t('What did I use?','用過甚麼材料？'),stock()+items,[[t('Back','返回'),back,'primary']],()=>history(back))
 }
 function reason(r){
  if(r.source==='workshop'){
   if(Number.isInteger(r.costume)&&skinCatalog[r.costume])return costumeName(r.costume)
   const row=Number.isInteger(r.note)&&owned().notes?.[r.note]
   if(row)return name(row)
  }
  return ''
 }
 return {valid,record,row,reason,history}
})()
window.supplyRecords=supplyRecords
// Illustrate the selected address, including the player's Studio roof swatch.
// Geometry uses a 480 × 170 postcard. The shoreline is west on the left.
const paint=(d,fill,stroke='none',w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const placed=(x,y,body,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>'
const ivory='#fff7d8',ink='#533347',gold='#ffcb49',nut='#9e572f'
const dot=(x,y,r,c,s='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const line=(d,col,w=2)=>paint(d,'none',col,w)
const bloom=(x,y,c)=>placed(x,y,dot(0,-3,3,c)+dot(-3,1,3,c)+dot(3,1,3,c)+dot(0,4,3,c)+dot(0,0,2,gold))
const plant=(x,y,s)=>placed(x,y,paint('M-21 0Q-28-16-15-17Q-9-36 5-22Q17-23 18-11Q27-8 21 0Z','#45b479','#247353')+
 paint('M-18-9Q-20-15-12-15Q-4-32 8-18Q-5-20-2-9Q-11-14-18-9','#bedd56')+
 bloom(-8,-12,ivory)+bloom(11,-7,'#ffa0ac'),s)
const view=(label,body)=>'<svg class="wh-art" role="img" aria-label="'+label.replaceAll('"','&quot;')+'" viewBox="0 0 480 170" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
function backdrop(){
 const cloud=paint('M0 0Q3-8 16-9Q22-31 45-20Q55-16 55-9Q71-14 78 0Z',ivory)
 let art=paint('M0 0h480v170H0Z','#85dbff')+dot(422,36,27,'#fff59d')+placed(-12,44,cloud,1.15)+placed(363,50,cloud,.85)+placed(114,24,cloud,.55)
 art+=paint('M0 81Q16 38 70 63T152 68Q201 40 226 67T294 71Q326 34 355 59Q403 39 445 68Q472 40 480 50V100H0Z','#65c99f')
 for(let i=0;i<19;i++){
  const x=12+24*i,y=62+(i*7)%25
  art+=placed(x,y,paint('M-10 36V0H8V36',i%2?'#54b1bf':'#71c7cc')+line('M-6 5H-4M1 5H3M-6 12H-4M1 12H3M-6 19H-4M1 19H3','#cef3dd',3))
 }
 art+=paint('M0 89H480V170H0Z','#41cdd4')+line('M0 88H480M8 98h37m9 0h13m300 2h20m11 0h40m-30-7h30M32 160h36m325 3h18m13 0h26','#d3ffec',3)
 art+=paint('M7 135Q3 106 65 107H434Q467 107 473 135Q460 153 410 153H65Q20 151 7 135Z','#d5945d',nut)
 art+=paint('M4 128Q9 102 68 102H412Q472 103 477 127Q462 145 419 145H72Q12 143 4 128Z','#aada61','#6e9a35')
 for(const x of [38,440]){
  art+=placed(x,122,paint('M-6 0L-4-32H4L6 0Z','#cc8655',nut)+paint('M-2-68Q19-68 22-53Q33-54 35-36Q38-13 13-16Q0-6-11-17Q-36-16-34-39Q-34-54-22-55Q-16-72-2-68Z','#369963','#216d58')+
   paint('M-28-34Q-34-48-20-51Q-12-76 11-60Q20-55 17-43Q4-40-3-45Q-10-28-28-34Z','#81d856')+
   line('M-10-54q5-7 13-4','#c9f767',5)+dot(16,-37,6,'#f47952',nut)+dot(-17,-31,5,'#f47952',nut)+dot(13,-39,2,ivory)+dot(-19,-32,1.7,ivory))
 }
 for(const x of [64,300]){
  art+=placed(x,125,paint('M0-13H114V-5H0Z',ivory,nut))
  for(let j=0;j<7;j++)art+=placed(x+j*18,125,paint('M-5 0V-16L0-21L5-16V0Z',ivory,nut)+dot(0,-10,1.5,nut))
 }
 return art+plant(29,134,1.25)+plant(459,131,1.2)
}
function drawnHouse(i,look){
 const {f=0,color='#299d86',deco=-1,patch}=look||{}
 const trim=[ink,'#87374e','#392f69'][i]
 let roof=f===2?'M-82-57L-74-73H-60L-49-92H-38L-25-109H25L38-92H49L60-73H74L82-57Z':
  f===1?'M-82-57Q-68-57-29-98Q-3-124 28-99Q65-57 82-57Z':'M-82-57Q-72-102-31-103H32Q70-102 82-57Z'
 let h=paint('M-68-60H68V0H-68Z',i===1?'#fff2c6':i===2?'#e5dcff':'#ffdd8f',trim,3)
 h+=paint('M-71-9H71V0H-71Z','#dd9059',trim)
 h+=paint('M-18-1V-26A18 18 0 0 1 18-26V-1Z',color,trim,3)+paint('M-10-23A10 10 0 0 1 10-23Z','#bdf2ff',trim)+dot(10,-13,3,gold,trim,1.4)
 for(let s of [-1,1]){
  let window=deco===6?dot(0,0,14,'#7fdaf1',trim,3):paint('M-13 13V-3Q-12-16 0-16T13-3V13Z','#7fdaf1',trim,3)
  window+=line('M0-13V10M-11 0H11',ivory,3)+line('M-10-5l3-4',ivory,2)
  window+=paint('M-17 9H17L14 17H-14Z','#d77744',trim)+bloom(-8,9,'#ff7488')+bloom(4,7,ivory)+bloom(11,10,'#ff7488')
  h+=placed(s*43,-27,window)
 }
 h+=paint(roof,color,trim,3)+line(f===2?'M-50-86H50M-67-68H67':f===1?'M-59-68Q-37-81-17-101M13-102L49-70':'M-61-76Q-46-96-21-96M38-90L53-80','#fff6dc',3)
 h+=paint('M-81-61H81Q90-56 80-49H-80Q-90-55-81-61Z',i===2?gold:color,trim,3)
 if(deco===7)for(let j=-6;j<=6;j++)h+=placed(j*12,-55,paint('M-6 0H6V9Q0 15-6 9Z',j%2?'#fa677b':ivory,trim,1.3))
 if(deco===8)h+=paint('M37-86V-126L64-115L37-106','#fa7064',trim,2)
 h+=dot(0,-68,22,ivory,trim,3)
 if(patch){
  h+='<g shape-rendering="crispEdges">'+patch.map((c,n)=>paint('M'+(n%8*3.5-14)+' '+((n>>3)*3.5-82)+'h3.5v3.5h-3.5z',c)).join('')+'</g>'
 }else h+=placed(0,-69,paint('M0 14C-28-3-9-18 0-8C11-19 27-3 0 14','#ff636f',trim,2))
 if(i===1)h+=placed(0,-112,paint('M0 16C-23 4-14-14 0-7C16-14 22 4 0 16Z','#ff516e',trim)+paint('M-12-12L-4-11L0-17L5-11L13-12L4-5L0-3L-6-6Z','#8ade68','#357856')+line('M-7 0v2M0 5v2M6 0v2',ivory,2.5))
 if(i===2)h+=placed(0,-114,paint('M6-17C-6 1 12 10 18 2A18 18 0 1 1 6-17Z',gold,trim)+paint('M12-18L15-13L20-11L15-8L12-3L9-8L4-11L9-13Z',ivory,trim,1.4))
 return h+plant(-72,1,.93)+plant(73,3,.88)
}
const workshopAt=(i,roof)=>drawnHouse(i,roof?.patch?roof:houses[i].look)
window.cottagePreview=(theme=owned().theme)=>{
 const w=owned(),look=lifeStyle().house
 const sign=paint('M-24-41H23V-10H-24Z','#ffe29d',nut,3)+paint('M-4-10H4V5H-4Z',nut,ink)
 const scene=backdrop()+paint('M217 126H263L290 147H190Z','#ffdb92')+placed(240,138,workshopAt(theme,look))+
  placed(102,125,sign+placed(-16,-42,icon(w.plot?'market':'book',32)))+placed(375,122,plant(0,9,1.3))
 return view(themeName(theme)+' · '+plotName(w.plot),scene)
}
function address(plot){
 let body=backdrop()
 const office=paint('M-58-60H58V0H-58Z','#efe2fb',ink,3)+
  paint('M-72-55L-48-92H48L72-55Z','#8574c1',ink,3)+line('M-63-62H63M-51-78H51','#c8b7fa',4)+
  paint('M-15 0V-29A15 15 0 0 1 15-29V0Z','#7964b0',ink,3)+dot(8,-16,3,gold,ink,1.4)+placed(-25,-97,icon('jobs',50))+
  [-38,38].map(x=>dot(x,-28,13,'#85dbff',ink)+line('M'+(x-10)+'-28h20M'+x+'-38v20',ivory,3)+plant(x*1.45,2,.71)).join('')
 for(let i=0;i<2;i++){
  const x=i===0?130:350,y=133
  body+=placed(x,y,i===plot?workshopAt(owned().theme,lifeStyle().house):office,.78)
  if(i===plot)body+=placed(x,y+1,paint('M-8 24L0 9L8 24Z','#fd6364',ink)+dot(0,24,10,'#fd6364',ink)+dot(0,24,4,ivory))
 }
 body+=placed(220,84,icon('kite',40))
 return view(plotName(plot),body)
}
function fashion(i){
 const stage=placed(240,142,paint('M-87 6Q-87-7 0-7Q87-7 87 6V11Q87 22 0 22Q-87 22-87 11Z','#de874d',nut,3)+line('M-64 12Q0 22 63 12',ivory,3),.86)
 const house=placed(88,135,workshopAt(owned().theme,lifeStyle().house),.58)
 return '<div class="wh-mirror">'+view(costumeName(i),backdrop()+stage+house+plant(376,131,1.35))+
  '<div data-skin-preview="'+i+'">'+suitPreview(i)+'</div></div>'
}
function mirror(){
 const el=$('body').querySelector('[data-skin-preview]')
 if(el)world.preview?.(el,previewSuit(+el.dataset.skinPreview),0)
}
// The caller sees the exact balance before spending. Pass an immutable plan
// from that screen to the confirm button, and accept it only while current.
const due=(k,w)=>houses.reduce((n,h,i)=>n+(w.built.includes(i)?0:h[k]),0)-w[k]
function transact(plan,result){
 const {life,wallet,screen,price=0,update}=plan
 if(life!==S.life||screen!==$('wh-screen')||wallet!==S.money||price>wallet||protectedSlot)return
 const w=owned(),next={...life,workshop:{...w,built:[...w.built],skins:[...w.skins]}}
 if(update(next.workshop,next)===false)return
 const note=supplyRecords.record(w,next.workshop,wallet-price)
 S.life=next
 S.money-=price
 if(!save())return
 sfx('got')
 refresh()
 result(note)
}
function receipt(tab,i,label,price=0,note){
 const again=()=>receipt(tab,i,label,price,note)
 const message=typeof label==='function'?label():t(...label)
 const view=tab==='skins'?fashion(i):tab==='supplies'?'':cottagePreview()
 const text='<div class="wh-slip"><strong>'+message+'</strong>'+(price?coins(S.money+price)+' − '+price+' → '+coins(S.money):'')+'</div>'
 const actions=[[t('Workshop','工房'),()=>homestead(tab,i)]]
 if(tab==='supplies')actions.push([t('Upgrade','升級'),()=>homestead('build',i),'primary'])
 else if(tab==='skins')actions.push([t('Wardrobe','衣櫃'),classics],[t('Clothes','服飾'),wardrobe],[t('Go play','去玩吧'),closePanel,'primary'])
 else actions.push([t('See my house','看看小屋'),()=>travel(0,()=>{
  const [x,z]=doors.cottage
  stop();S.x=x;S.z=z+1.1;S.theta=0;save();refresh()
 }),'primary'])
 panel(t('All set!','完成了！'),view+text+(note?supplyRecords.row(note):'')+stock(),actions,again)
 mirror()
}
function buySupply(k,qty,i){
 const price=prices[k]*qty,life=S.life,wallet=S.money
 const again=()=>buySupply(k,qty,i)
 const back=()=>homestead('supplies',i)
 const summary='<div id="wh-screen"><div class="wh-slip">'+supplyIcon(k,60)+'<strong>'+material(k)+' × '+qty+'</strong>'+
   (price>wallet?t('You need ','還欠 ')+coins(price-wallet):coins(wallet)+' − '+price+' → '+coins(wallet-price))+'</div>'+stock()+'</div>'
 const buttons=[[t('Back','返回'),back]]
 if(price>wallet)buttons.push([t('Earn at work','工作賺錢'),careers,'primary'])
 else buttons.push([t('Buy for ','購買 · ')+coins(price),()=>transact(plan,note=>receipt('supplies',i,()=>material(k)+' +'+qty,price,note)),'primary'])
 panel(t('Check your order','核對訂單'),summary,buttons,again)
 const plan={screen:$('wh-screen'),life,wallet,price,update:w=>{
  if(qty<1||qty>due(k,w))return false
  w[k]+=qty
 }}
}
function workshop(tab='plots',selected){
 const w=owned(),life=S.life,wallet=S.money,available=workshopStock().available
 if(tab==='skins'&&!skinIDs.includes(selected))selected=skinIDs.includes(w.costume)?w.costume:skinIDs[0]
 const i=selected??(tab==='plots'?w.plot:[1,2].find(k=>!w.built.includes(k))||w.theme)
 const again=()=>workshop(tab,i),open=(part,index)=>()=>workshop(part,index)
 const handlers=[]
 function button(text,fn,on){
  const id=handlers.push(fn)-1
  const style=on===undefined?'':' aria-pressed="'+on+'"'+(on?' class="selected"':'')
  return '<button data-workshop="'+id+'"'+style+'>'+text+'</button>'
 }
 function options(list,label,chosen){
  return '<div class="wh-options">'+list.map(n=>button(label(n)+(chosen(n)?' ✓':''),open(tab,n),i===n)).join('')+'</div>'
 }
 const walletLine=price=>'<div class="wh-needed">'+icon('coin',25)+(price>wallet?t('You need ','還欠 ')+coins(price-wallet):coins(wallet)+' − '+price+' → '+coins(wallet-price))+'</div>'
 const nav=Object.entries(tabs()).map(([key,title])=>button(title+(key==='supplies'&&available?' +'+available:''),open(key),tab===key)).join('')
 let content='',actions=[[t('Home','小屋'),home]]
 const primary=(label,fn)=>actions.push([label,fn,'primary'])
 const apply=(price,update,label)=>()=>transact({screen,life,wallet,price,update},note=>receipt(tab,i,label,price,note))
 if(tab==='plots'){
  content=address(i)+options([0,1],plotName,n=>n===w.plot)
  content+='<p class="wh-blurb">'+(w.plot===i?t('Your home is here. Pick the other side to see it there.','你的小屋在這裏。選另一邊看看效果。'):
   t('Swap places with the job centre for free. All your furniture comes with you.','免費與職業中心交換位置，所有家具會跟你一起搬。'))+'</p>'
  if(w.plot!==i)primary(t('Move here','搬到這裏'),apply(0,v=>{v.plot=i},()=>plotName(i)))
  else primary(t('Walk inside','進入小屋'),()=>S.room==='cottage'?closePanel():enterRoom('cottage'))
 }else if(tab==='build'){
  const built=!i||w.built.includes(i),recipe=houses[i],needsCase=i===2&&completed()===0
  content=cottagePreview(i)+options([0,1,2],themeName,n=>n===w.theme)
  if(!built){
   content+='<div class="wh-needed">'+['wood','glass'].map(k=>'<span'+(w[k]<recipe[k]?' class="wh-missing"':'')+'>'+supplyIcon(k)+material(k)+' '+w[k]+'/'+recipe[k]+'</span>').join('')+
    (i===2?'<span>'+icon('jobs',26)+t('Case','任務')+' '+(needsCase?0:1)+'/1</span>':'')+'</div>'
  }
  content+='<p class="wh-blurb">'+(w.theme===i?t('Your current house. Choose another style to preview it.','這是你現在的小屋。選擇其他款式來預覽。'):
   built?t('You already own this style. Switch for free.','你已擁有這款小屋，可免費換上。'):
   needsCase?t('Finish a case at any job to open the Moon tower plans.','在任何職業完成一個任務，解鎖月亮塔圖則。'):
   t('Build once and keep this style. You can switch back any time.','建好後就永久擁有，隨時可以換回原來的款式。'))+'</p>'
  if(life.roof)content+='<p class="wh-blurb">'+t('Your roof pattern stays on top.','屋頂會保留你的圖案。')+'</p>'
  if(w.theme===i)primary(t('Design a roof','設計屋頂'),()=>roofStudio())
  else if(needsCase)primary(t('Choose a job','選擇職業'),careers)
  else if(!built&&(w.wood<recipe.wood||w.glass<recipe.glass))primary(t('Get supplies','收集材料'),open('supplies',i))
  else primary(built?t('Use this style','換上款式'):t('Build now','建造小屋'),apply(0,v=>{
   if(!built){
    if(v.built.includes(i)||v.wood<recipe.wood||v.glass<recipe.glass)return false
    v.wood-=recipe.wood;v.glass-=recipe.glass;v.built.push(i)
   }
   v.theme=i
  },()=>themeName(i)))
 }else if(tab==='skins'){
  const own=w.skins.includes(i),price=own?0:skinCatalog[i].price
  content=fashion(i)+options(skinIDs,costumeName,n=>w.skins.includes(n))+(price?walletLine(price):'')
  content+='<p class="wh-blurb">'+(!S.mascot&&!S.islandWear&&w.costume===i&&life.cap==null&&(!life.closet||life.closet.worn===basicClothes)?t('You’re wearing this skin. Your clothes are in the wardrobe.','你已穿上這個造型。其他衣服都在衣櫃裏。'):
   own?t('This skin is yours. Wear it any time.','你已擁有這個造型，隨時可以穿上。'):
   t('Keep the suit and its matching hat. Your other outfits stay in your wardrobe.','套裝和帽子可以永久保留，其他服飾會留在衣櫃裏。'))+'</p>'
  actions.push([t('Wardrobe','衣櫃'),classics],[t('Clothes','服飾'),wardrobe])
  if(life.wear)content+='<p class="wh-blurb">'+t('Your jacket stays on. Choose Full suit in Wardrobe to see the matching top.','頭套可配搭你的外套。到衣櫃選「穿整套」就能換上配套上衣。')+'</p>'
  if(!S.mascot&&!S.islandWear&&w.costume===i&&life.cap==null&&(!life.closet||life.closet.worn===basicClothes))primary(t('Go play','去玩吧'),closePanel)
  else if(price>wallet)primary(t('Earn at work','工作賺錢'),careers)
  else primary(own?t('Wear','穿上'):t('Buy and wear','購買並穿上'),apply(price,(v,x)=>{
   if(!own)v.skins.push(i)
   town.casual();delete S.mascot;delete S.islandWear;v.costume=i;x.cap=x.uniform=null
   if(x.closet)x.closet={...x.closet,worn:basicClothes}
  },()=>costumeName(i)))
 }else{
  content='<div class="wh-script">'+icon('jobs',32)+' '+t('Each new case earns one cedar plank and one piece of sea glass. Replays earn Shells.','首次完成每個任務可獲得一塊杉木和一片海玻璃。重玩可以賺取貝幣。')+
   '<br>'+(available?button(t('Collect packs','領取材料包')+' × '+available,apply(0,v=>{
    if(available!==completed()-v.claimed)return false
    v.claimed+=available;v.wood+=available;v.glass+=available
   },()=>t('Packs collected','已領取材料包')+' × '+available)):
   t('Packs collected','已領取材料包')+' '+w.claimed+'/9')+'</div>'
  if(w.built.length<2){
   if(available)content+='<p class="wh-blurb">'+t('Collect your free packs before shopping.','請先領取免費材料包。')+'</p>'
   else for(let k of ['wood','glass']){
    const wanted=w.built.includes(i)?0:houses[i][k]-w[k],qty=Math.min(due(k,w),Math.max(1,wanted))
    content+='<div class="wh-buy">'+supplyIcon(k,52)+'<span>'+material(k)+'<small>'+coins(prices[k])+t(' each',' 一份')+'</small></span>'+
     (qty>0?button(t('Order ','訂購 ')+qty+' · '+coins(prices[k]*qty),()=>buySupply(k,qty,i)):
      t('Enough for both houses','足夠建造兩間小屋'))+'</div>'
   }
   if(!available)content+='<p class="wh-blurb">'+themeName(i)+t(' needs ','需要 ')+material('wood')+' × '+houses[i].wood+' · '+material('glass')+' × '+houses[i].glass+'</p>'
  }else content+='<p>'+t('All house styles are yours!','你已擁有全部小屋款式！')+'</p>'
  if(w.notes?.length)content+=button(t('Material records','材料紀錄')+' · '+w.notes.length,()=>supplyRecords.history(again))
  actions.push([t('Jobs','職業'),careers])
  primary(t('House plans','小屋圖則'),open('build',i))
 }
 const old=document.activeElement?.dataset?.workshop
 const scroll=modal.scrollTop
 const title=innerWidth<390?{plots:t('Plots','屋址'),build:t('Plans','圖則'),skins:t('Try on','試穿'),supplies:t('Shop','材料店')}[tab]:t('Workshop','工房')
 panel(title,'<div id="wh-screen"><div class="wh-tabs">'+nav+'</div>'+stock()+content+'</div>',actions,again)
 const screen=$('wh-screen')
 mirror()
 const buttons=screen.querySelectorAll('[data-workshop]')
 buttons.forEach((el,n)=>el.onclick=()=>{
  if(screen===$('wh-screen')&&modal.open&&!preferences.open&&life===S.life)handlers[n]()
 })
 if(old!=null&&old>3&&buttons[old]){
  buttons[old].focus({preventScroll:true});modal.scrollTop=scroll
 }
}
window.homestead=workshop
})()
