// Both the game and the offline designer use the same selection and rendering.
// The designer has no profile. In the game a draft is local until confirmed.
function clothes(start='',desk=null,prize=null){
 const standalone=!!desk
 const under=standalone?{avatar:{skin:'#ffcb94',hair:'#713923',pants:'#364064',hat:'#ed5141'},jacket:'#328be1'}:wardrobeBase()
 const stock=()=>!standalone&&S.life.closet||{worn:basicClothes,owned:[],saved:[null,null,null]}
 const labels=[...clothesLabels,['Sets','套裝']]
 const initial=lookSets.find(v=>v.key===start)?.id||collections.findIndex(v=>v?.key===start)
 let code=initial!==-1?String(initial).repeat(5):stock().worn,slot=start?5:0,angle=0,pose='still'
 let menu='',note='',typed='',error=false
 let preview3D=!!world?.preview
 const coin=n=>n+t(n===1?' Shell':' Shells',' 貝幣')
 const rideLabels=()=>({wheel:t('Shell Wheel','貝殼摩天輪'),lantern:t('Lantern Carousel','燈籠旋轉木馬'),boat:t('Harbour Boats','港灣小船')})
 const needs=v=>clothesNeed(v,stock().owned,S.rides?.cards)
 const baseName=()=>t('Original','原來的服飾')
 const label=(digit,i)=>digit==='0'?baseName():t(...(i===5?clothesById[digit].name:clothesById[digit].items[i]))
 const mix=(digit,i)=>i===5?digit.repeat(5):code.slice(0,i)+digit+code.slice(i+1)
 if(initial!==-1&&prize){
  const index=clothesById[initial].cost.indexOf(prize)
  if(index>=0){slot=index;angle=slot===4?2:0;code=stock().worn;code=mix(String(initial),slot)}
 }
 const chosen=i=>i===5?(code===code[0].repeat(5)?code[0]:''):code[i]
 const button=(id,body,pressed,cls='')=>'<button type="button" class="'+cls+'" data-fit="'+id+'"'+(pressed==null?'':' aria-pressed="'+pressed+'"')+'>'+body+'</button>'
 // The shelf and scene are preview state. Try-ons never write to a profile.
 const pageOf=v=>Math.max(0,lookShelves.findIndex(([key])=>key===clothesById[v[0]]?.theme))
 let page=prize?0:pageOf(code),scene=page
 if(page&&chosen(5))slot=5
 const reset=()=>{menu=note='';error=false}
 function chooseShelf(n,first=false){
  reset()
  scene=page=(n+lookShelves.length)%lookShelves.length
  if(first){
   slot=5;angle=0
   code=lookSets.find(c=>c.theme===lookShelves[page][0]).id.repeat(5)
  }
  render()
 }
 function selector(id,index,name){
  return '<select data-fit="'+id+'" aria-label="'+name+'">'+lookShelves.map(([,en,zh],i)=>
   '<option value="'+i+'"'+(i===index?' selected':'')+'>'+t(en,zh)+'</option>').join('')+'</select>'
 }
 // Render real miniatures with the player's face. Only keep the last six
 // still frames, so trying pieces and switching language stay inexpensive.
 const stamps=new Map()
 function miniatures(root,flat){
  const cards=root.querySelectorAll('[data-stamp]')
  if(!cards.length)return
  const live=new Set(Array.from(cards,el=>el.dataset.stamp))
  for(const k of stamps.keys())if(!live.has(k))stamps.delete(k)
  for(const el of cards){
   const id=el.dataset.stamp
   if(!stamps.has(id)){
    const outfit=dressed(under,id.repeat(5))
    if(preview3D)world.preview(el,outfit)
    else flat.pixelPreview(el,outfit)
    if(preview3D&&el.firstChild){
     // Prefilter the 512px render before fitting it into a small card.
     const small=document.createElement('canvas'),pen=small.getContext('2d')
     small.width=small.height=192
     pen.imageSmoothingQuality='high'
     pen.drawImage(el.firstChild,0,0,192,192)
     el.replaceChildren(small)
    }
    if(el.firstChild)stamps.set(id,el.firstChild)
   }else el.replaceChildren(stamps.get(id))
  }
 }
 function render(){
  const current=stock(),life=S.life,balance=S.money
  const need=needs(code),short=need.price>balance,locked=need.rides[0]
  const old=desk||$('rack'),prev=old?.contains(document.activeElement)?document.activeElement.dataset.fit:null
  const scroll=standalone?0:modal.scrollTop
  const controls=[['still','Stand','站立'],['walk','Walk','步行'],['wave','Wave','揮手'],['cheer','Cheer','歡呼']]
  const canMove=standalone?!matchMedia('(prefers-reduced-motion: reduce)').matches:!S.calm
  const rotate=(id,txt)=>button(id,txt,null,'rackTurn '+id)
  const [,themeEn,themeZh]=lookShelves[page]
  const pick=clothesById[chosen(5)],highlight=pick?.rank>=3&&canMove
  const scape=scene?lookScene(lookShelves[scene][0]):
   '<svg class="rackScape" aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="none">'+
   '<circle cx="302" cy="114" r="60" fill="#fff1ad"/><path fill="#fffdea" d="M-20 113q16-30 52-16a36 36 0 0 1 68 5q21-7 33 13ZM258 146q16-26 40-17a36 36 0 0 1 61 2q31-7 52 17Z"/>'+
   '<path fill="#69caba" d="M0 255V170Q60 179 127 247Q186 193 257 221Q320 155 400 164V256Z"/>'+
   '<path fill="#219fa5" d="M0 255V206H30V176H52V212H68V189H92V231H137V209H159V255ZM262 255V199H289V218H312V171H343V204H356V185H384V228H400V255Z"/>'+
   '<path stroke="#a4e5d6" stroke-width="6" d="M37 184v17m8-17v17m35 6v13m240-39v14m12-14v14m36 4v22"/>'+
   '<path fill="#44c4d3" d="M0 250H400V400H0Z"/><path stroke="#bffff3" stroke-width="6" stroke-linecap="round" d="M5 254h390M4 286h22m10 0h22m263-18h41m14 0h11M61 266h22m225 24h82"/>'+
   '<path fill="#f9ac5d" stroke="#ac603c" stroke-width="3" d="M-4 313H404V405H-4Z"/><path stroke="#cc7046" stroke-width="4" d="M0 345H400M75 315L0 389M325 315L400 389M200 315V400M0 386H400"/>'+
   '<g stroke="#602f42" stroke-width="4"><path fill="#ef7055" d="M67 332H333V352A133 24 0 0 1 67 352Z"/><ellipse cx="200" cy="332" rx="133" ry="24" fill="#fff3ba"/></g>'+
   '<path d="M90 357l18 4m187 0l15-3" stroke="#ffd66d" stroke-width="5" stroke-linecap="round"/></svg>'
  const mirror='<div class="rackMirror"><div class="rackStage" data-scene="'+lookShelves[scene][0]+'">'+scape+
   '<div id="rackModel"></div>'+
   (highlight?'<div class="rackLights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>':'')+
   rotate('left','‹')+rotate('right','›')+
   '</div><div class="rackScene"><span>'+t('Scene','場景')+'</span>'+selector('backdrop',scene,t('Scene','場景'))+button('seat',t('Sit','坐下'),pose==='sit')+'</div>'+
   '<div class="rackPoses">'+(canMove?controls.map(([k,en,zh])=>button(k,t(en,zh),pose===k)).join(''):t('Reduced motion','減少動態'))+'</div></div>'
  const tabs=labels.map((name,i)=>button('slot'+i,clothesIcon(chosen(i)>'0'?chosen(i):[3,1,4,2,6,2][i],i)+'<span>'+t(...name)+'</span>',slot===i)).join('')
  const list=page?lookSets.filter(v=>v.theme===lookShelves[page][0]):collections.slice(1)
  const shelf='<div class="rackShelf">'+
   button('prevShelf','‹',null,'flipShelf')+
   selector('shelf',page,t('Collection','系列'))+
   button('nextShelf','›',null,'flipShelf')+
   (page?'<span class="rackPage">'+t('Free','免費')+' · '+page+'/9</span>':
    button('newSkins',t('54 new skins','54 款新造型')+' <span>›</span>',null,'newSkins'))+'</div>'
  const grid=list.map((set,n)=>{
   const digit=set.id||String(n+1)
   const check=needs(slot===5?digit.repeat(5):basicClothes.slice(0,slot)+digit+basicClothes.slice(slot+1))
   const price=slot===5?set.cost.some(Boolean):set.cost[slot]
   const tag=set.theme?t(...lookRanks[set.rank]):standalone?'':check.rides.length?t('Park prize','樂園獎品'):check.price?coin(check.price):price?t('Owned','已擁有'):t('Free','免費')
   const art=slot===5&&page?'<span class="rackStamp" aria-hidden="true" data-stamp="'+digit+'"></span>':clothesIcon(digit,slot)
   return button('item'+digit,art+'<strong>'+label(digit,slot)+'</strong><small>'+tag+'</small>',digit===chosen(slot),'rackItem'+(page?' grade'+set.rank:''))
  }).join('')
  const full=pick?.theme?t(...pick.name)+' · '+(pick.credit?t(...pick.credit):t(...lookRanks[pick.rank])):''
  let info=full||(note?label(note,slot):page?t(themeEn,themeZh)+t(' · Try any piece for free.',' · 免費試穿。'):slot===5?t('Try a set, then change any piece.','試穿套裝，再自由配搭。'):t('Tap an item to try it on. Tap again to take it off.','點一下試穿，再點一下脫下。'))
  if(!standalone&&locked)info=t('Win a postcard on ','完成以下遊戲，贏取明信片 · ')+rideLabels()[locked]
  else if(!standalone&&short)info=t('You need ','還欠 ')+coin(need.price-balance)
  const tools=button('off',slot===5?t('Clear set','脫下套裝'):t('Take off','脫下'),null,'takeOff')+
   button('reset',t('Reset','還原'))+button('code',t('Look code','造型碼')+' <b>'+code+'</b>',menu==='code')+
   (!standalone?button('favourites',t('Saved looks','收藏配搭'),menu==='favourites'):'')
  let inventory='<div class="rackTabs">'+tabs+'</div>'+shelf+'<div class="rackGrid">'+grid+'</div><div class="rackTools">'+tools+'</div>'
  if(menu){
   let head='',body=''
   if(menu==='code'){
    head=t('Look code','造型碼')+' · '+code
    body='<p>'+t('Enter five letters or numbers, one per piece. A and a are different. Try AAAAA for the Jade dragon.','輸入五個英文字母或數字，每個代表一件服飾。大寫和小寫有別。輸入 AAAAA 試穿碧玉龍。')+'</p>'+
     '<div class="rackTools"><input id="outfitNumber" type="text" spellcheck="false" autocorrect="off" autocapitalize="off" maxlength="5" autocomplete="off" placeholder="12345" aria-label="'+t('Five characters','五個字元')+'">'+button('load',t('Try on','試穿'))+'</div>'+
     (error?'<p role="alert">'+t('Use five characters from A–Z, a–z or 0–8.','請輸入五個字元，可用 A–Z、a–z 或 0–8。')+'</p>':'')
   }else if(menu==='confirm'){
    head=t('Buy these items?','購買這些服飾？')
    body=need.buy.map(([i,digit])=>'<div class="rackLine">'+clothesIcon(digit,+i)+label(digit,+i)+'<b>'+coin(+clothesPrice(digit,+i))+'</b></div>').join('')+
     '<p>'+coin(balance)+' − '+need.price+' → '+coin(balance-need.price)+'</p>'+button('buy',t('Buy and wear','購買並穿上'),null,'primary')
   }else{
    head=t('Saved looks','收藏配搭')
    body='<p>'+t('Save this mix of five items. Empty slots use your original clothes.','收藏這五件服飾的配搭。空格會沿用原來的服飾。')+'</p>'+
     current.saved.map((v,i)=>'<div class="rackLine"><strong>'+(i+1)+'</strong>'+
      (v?button('pick'+i,Array.from(v,(d,k)=>d==='0'?'<span>·</span>':clothesIcon(d,k)).join('')+'<small>'+v+'</small>',code===v,'savedLook'):'<span>'+t('Empty','未使用')+'</span>')+
      (v===code?'✓':button('save'+i,v?t('Replace','替換'):t('Save','收藏')))+'</div>').join('')
    if(locked||need.price)body+='<p>'+t('Collect or buy the items before saving.','請先取得或購買服飾，再收藏配搭。')+'</p>'
   }
   inventory='<div class="rackSub">'+button('back','‹ '+t('Back','返回'))+'<h3>'+head+'</h3>'+body+'</div>'
  }
  const toolsGame=standalone||menu?'':'<div class="rackLinks">'+
   button('look',t('My look','我的造型'))+button('classic',t('Work & Studio','制服與作品'))+button('skins',t('Animal suits','動物套裝'))+button('friends',suitTitle())+button('roles',roleTitle()+' · 50')+
   button('greet',t('Wave in town','向街坊揮手'))+button('celebrate',t('Cheer in town','在街上歡呼'))+'</div>'
  const summary=standalone?'<span role="status">'+(full||t('In the game, open Clothes and enter your look code.','在遊戲中選擇「服飾」，然後輸入造型碼。'))+'</span>':
   '<span role="status">'+info+'</span><strong>'+icon('coin',25)+' '+balance+'</strong>'
  const ready=locked?t('Visit park','去樂園'):short?t('Jobs','工作'):need.price?t('Review · ','核對 · ')+coin(need.price):t('Wear outfit','穿上配搭')
  const footer=menu?'':'<div class="rackFoot">'+summary+(standalone?'':button('wear',ready,null,'primary'))+'</div>'
  const html='<div id="rack"><div class="rackMain">'+mirror+'<div class="rackInventory">'+inventory+'</div></div>'+footer+toolsGame+'</div>'
  if(standalone)desk.innerHTML=html
  else panel(t('Wardrobe','衣櫃'),html,[],render)
  const root=$('rack')
  const look=dressed(under,code)
  // Age is a property of the child, never a garment or a shared code.
  if(!standalone&&town.baby())look.avatar.pacifier=true
  let flat
  const draw=()=>{
   const target=$('rackModel')
   target.replaceChildren()
   if(standalone)S.calm=!canMove
   // The world can fall back to pixels while a draft is open.
   if(preview3D&&world?.preview)world.preview(target,look,angle,pose)
   if(!target.firstChild){
    if(preview3D)stamps.clear()
    preview3D=false
    flat=standalone?pixelDesk:world.pixelPreview?world:flatWorld(document.createElement('canvas'),true)
    flat.pixelPreview(target,{...look,avatar:{...look.avatar,studioTurn:angle}},pose)
   }
   miniatures(root,flat)
   const chair=root.querySelector('[data-fit="seat"]')
   chair.textContent=pose==='sit'?t('Stand up','起身'):t('Sit','坐下')
   chair.setAttribute('aria-pressed',pose==='sit')
   for(const [key] of controls)root.querySelector('[data-fit="'+key+'"]')?.setAttribute('aria-pressed',key===pose)
  }
  draw()
  const find=id=>root.querySelector('[data-fit="'+id+'"]')
  find('left').setAttribute('aria-label',t('Turn left','向左轉'))
  find('right').setAttribute('aria-label',t('Turn right','向右轉'))
  const shelfSelect=find('shelf')
  if(shelfSelect){
   shelfSelect.onchange=()=>chooseShelf(+shelfSelect.value)
   find('prevShelf').setAttribute('aria-label',t('Previous collection','上一個系列'))
   find('nextShelf').setAttribute('aria-label',t('Next collection','下一個系列'))
  }
  find('backdrop').onchange=e=>{scene=+e.target.value;render()}
  if(menu==='code'){
   const field=$('outfitNumber')
   field.value=typed
   field.oninput=()=>{typed=field.value}
   field.onkeydown=e=>{if(e.key==='Enter')find('load').click()}
  }
  if(prev&&find(prev)){
   find(prev).focus({preventScroll:true})
   if(!standalone)modal.scrollTop=scroll
  }else if(menu==='code')$('outfitNumber').focus({preventScroll:true})
  else if(prev==='newSkins')find('itemA').focus({preventScroll:true})
  else if(prev)(find('back')||find('slot'+slot))?.focus({preventScroll:true})
  function commit(saveSlot){
   if(standalone||protectedSlot||!modal.open||$('rack')!==root||S.life!==life||S.money!==balance||locked||short)return
   const next={...current,saved:[...current.saved]}
   if(saveSlot!=null){
    if(need.price)return
    next.saved[saveSlot]=code
   }else{
    if(need.price&&menu!=='confirm')return
    next.worn=code;next.owned=current.owned.concat(need.buy)
   }
   if(!validCloset(next,S.rides?.cards))return
   if(saveSlot==null){delete S.mascot;delete S.islandWear;town.casual()}
   S.money-=saveSlot==null?need.price:0
   S.life={...life,closet:next}
   if(!save())return
   sfx('got')
   if(saveSlot==null){closePanel();toast(t('Outfit on!','已換好服飾！')+(need.price?'  −'+coin(need.price):''))}
   else render()
  }
  for(const el of root.querySelectorAll('button[data-fit]'))el.onclick=()=>{
   if(!root.isConnected||$('rack')!==root)return
   const id=el.dataset.fit,idx=Number(id.at(-1))
   if(id==='seat'){pose=pose==='sit'?'still':'sit';draw();return}
   if(controls.some(([key])=>key===id)){pose=id;draw();return}
   if(id==='left'||id==='right'){angle=(angle+(id==='left'?3:1))%4;draw();return}
   if(id==='newSkins')return chooseShelf(1,true)
   if(id==='prevShelf'||id==='nextShelf')return chooseShelf(page+(id==='prevShelf'?-1:1))
   if(id==='wear'){
    if(locked)return travel(2,park)
    if(short)return careers()
    if(!need.price)return commit()
    menu='confirm'
   }else if(id==='buy')return commit()
   else if(id==='look')return avatarEditor()
   else if(id==='classic')return classics()
   else if(id==='skins')return homestead('skins')
   else if(id==='friends')return suitCloset()
   else if(id==='roles')return islandRack()
   else if(id==='greet'||id==='celebrate'){closePanel();return id==='greet'?greetTown():cheerTown()}
   else if(id==='load'){
    if(validClothes(typed)){code=typed;reset();angle=0;page=scene=pageOf(code);slot=5}
    else error=true
   }else if(id.startsWith('save'))return commit(idx)
   else if(id==='code'||id==='favourites'){menu=id;typed='';error=false}
   else{
    reset()
    if(id.startsWith('slot')){slot=idx;angle=slot===4?2:0}
    if(id.startsWith('item')){
     const value=chosen(slot)===id.slice(4)?'0':id.slice(4)
     code=mix(value,slot)
     note=value
    }
    if(id==='off')code=mix('0',slot)
    if(id==='reset'){code=current.worn;angle=0;page=scene=pageOf(code)}
    if(id.startsWith('pick')){code=current.saved[idx];angle=0;page=scene=pageOf(code);slot=5}
   }
   render()
  }
  find('off')?.toggleAttribute('disabled',slot===5?code===basicClothes:code[slot]==='0')
  if(menu==='favourites')current.saved.forEach((v,i)=>{
   if(find('save'+i))find('save'+i).disabled=!!(need.price||locked)
   find('pick'+i)?.setAttribute('aria-label',t('Try look ','試穿造型 ')+(i+1)+' · '+v)
  })
 }
 render()
 return render
}
