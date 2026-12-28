// Island outfits leave the older wardrobe, patterns and paid purchases
// underneath. A P2 trial is a session draft until the pair screen confirms it.
const roleTitle=()=>t('Island roles','小島扮裝')
function roleGuest(code){
 return typeof code==='string'&&code[0]==='!'&&validAttire(code.slice(1))
}
function roleOptions(selection){
 const custom=roleGuest(selection)&&!islandRoles.some(v=>'!'+attireCode(v)===selection)
 const mixed=custom?'<option value="'+selection+'" selected>'+t('My island mix','我的小島配搭')+'</option>':''
 return mixed+farLands.map(w=>'<optgroup label="'+who(w)+'">'+roleOutfits(w.d).map(v=>{
  const code='!'+attireCode(v)
  return '<option value="'+code+'"'+(code===selection?' selected':'')+'>'+who(v)+'</option>'
 }).join('')+'</optgroup>').join('')
}
// The mirror, the paper portrait and the tiny walk cycle are projected from
// the actual model. Small sprites have a hand-width contour and solid ink.
const accessoryPaint={hat:new WeakMap(),held:new WeakMap()}
function roleDrawing(set,key){
 const found=accessoryPaint[key].get(set)
 if(found)return found
 const source=document.createElement('canvas')
 source.width=source.height=144
 portPixels(source.getContext('2d',{willReadFrequently:true}),null,null,72,123,{[key]:set})
 const entry={source}
 accessoryPaint[key].set(set,entry)
 return entry
}
function roleImage(set,key){
 const entry=roleDrawing(set,key)
 return entry.uri??=entry.source.toDataURL()
}
function rolePixel(set,key,angle=0){
 let entry=roleDrawing(set,key)
 if(angle){
  const steps=entry.frames??=new Map()
  if(!steps.has(angle)){
   const source=document.createElement('canvas')
   source.width=source.height=144
   portPixels(source.getContext('2d',{willReadFrequently:true}),null,null,72,123,{[key]:set,...(key==='hat'?{rad:angle*Math.PI/2}:{tilt:angle/12})})
   steps.set(angle,{source})
  }
  entry=steps.get(angle)
 }
 if(entry.sprite)return entry.sprite
 const small=key==='held',edge=small?19:45
 const sprite=document.createElement('canvas')
 sprite.width=sprite.height=edge
 const c=sprite.getContext('2d',{willReadFrequently:true})
 c.drawImage(entry.source,0,0,edge,edge)
 const frame=c.getImageData(0,0,edge,edge),data=frame.data
 // A hard alpha edge prevents pale fringes on dark hair. For thin handles,
 // count a fraction of a pixel as a full stitch.
 const filled=new Uint8Array(edge*edge)
 for(let i=0;i<filled.length;i++)filled[i]=data[4*i+3]>(small?51:103)
 for(let i=0;i<filled.length;i++){
  if(filled[i])data[4*i+3]=255
  else if(filled[i-1]||filled[i+1]||filled[i-edge]||filled[i+edge])data.set([65,39,60,255],i*4)
  else data[i*4+3]=0
 }
 c.putImageData(frame,0,0)
 return entry.sprite=sprite
}
function roleBadge(set){
 return '<image href="'+roleImage(set,'hat')+'" x="-19" y="-24" width="138" height="122" preserveAspectRatio="none"/>'
}
function roleLink(d,j){
 const v=roleOutfits(d)[j]
 return '<button id="roleSpot"><img width="50" height="50" alt="" src="'+roleImage(v,'hat')+'"><span>'+who(v)+'<small>'+t('Try on for free','免費試穿')+'</small></span><b>›</b></button>'
}
function roleLabels(){
 return [t('Set','套裝'),t('Hat','帽子'),t('Top','上衣'),t('Bottom','下裝'),t('Shoes','鞋子'),t('Pack','背包'),t('Prop','道具')]
}
const roleTool=v=>v?t(v.tool,v.toolZh):t('Empty hand','空手')
const roleFull=code=>code===code.slice(0,2).repeat(6)
function roleName(code){
 const v=rolePieces[code.slice(0,2)]
 return roleFull(code)?who(v):t('My island mix','我的小島配搭')
}
function rolePin(v,i,size=60){
 const label=' width="'+size+'" height="'+size+'"'
 if(!v)return '<span class="palmDash">−</span>'
 if(i===0||i===5)return '<img alt=""'+label+' src="'+roleImage(v,i?'held':'hat')+'">'
 return '<svg aria-hidden="true" viewBox="0 0 64 64"'+label+'>'+lookItemIcon(v,i)+'</svg>'
}
function islandRack(dest,pick,visitor){
 const owner=slot
 const current=visitor?.selection||crew.code
 const initial=visitor?roleGuest(current)?current.slice(1):null:S.islandWear
 const local=initial?roleParts(initial)[0].d:dayTrip()?.d||6
 let d=dest||local,code=dest||!initial?attireCode(roleOutfits(d)[pick??0]):initial
 let tab=0,angle=0,pose='still',undone=null,menu=false,typed='',wrong=false
 let hand=code.endsWith('00')?code.slice(0,2):code.slice(-2)
 const poses=['still','walk','wave','cheer']
 const live=root=>root?.isConnected&&modal.open&&slot===owner&&$('islandAtelier')===root
 const look=id=>visitor?crew.look('!'+id,visitor.trial):roleStyle(lifeStyle(),id)
 function apply(root,remove=false){
  if(!live(root)||protectedSlot||!validAttire(code))return
  if(visitor)return crew.menu('!'+code,visitor.trial)
  town.casual()
  if(remove)delete S.islandWear
  else{delete S.mascot;S.islandWear=code}
  if(!save())return
  closePanel();sfx('got')
  toast(remove?t('Back to my outfit!','換回原來的服裝！'):roleName(code)+' · '+t('Outfit on!','換好裝了！'))
 }
 function choose(v){
  return !tab?attireCode(v):code.slice(0,(tab-1)*2)+v.code+code.slice(tab*2)
 }
 function swap(next,all=false){
  if(code!==next)undone=code
  code=next
  if(!code.endsWith('00'))hand=code.slice(-2)
  if(all){tab=0;d=roleParts(code)[0].d;angle=0}
 }
 function browse(to,focus){
  d=to
  if(!tab)swap(attireCode(roleOutfits(d)[0]))
  redraw(focus)
 }
 function redraw(focus){
  const scroll=modal.scrollTop
  if(menu)book()
  else show()
  if(focus&&$(focus)){
   $(focus).focus({preventScroll:true});modal.scrollTop=scroll
   const r=$(focus).getBoundingClientRect(),m=modal.getBoundingClientRect()
   if(r.top<m.top+68||r.bottom>m.bottom)$(focus).scrollIntoView({block:'center'})
  }
 }
 function show(){
  const labels=roleLabels(),items=roleParts(code),w=beyond(d),list=roleOutfits(d)
  const selected=tab?items[tab-1]:roleFull(code)?items[0]:null
  const title=tab===0?roleName(code):tab===6?roleTool(selected):who(selected)
  const sets=farLands.map(n=>'<option value="'+n.d+'"'+(n.d===d?' selected':'')+'>'+who(n)+'</option>').join('')
  const cabinet='<div class="roleRail"><button id="prevRail" aria-label="'+t('Previous island','上一個島')+'">‹</button>'+
   '<select id="roleIsland" aria-label="'+t('Choose island','選擇島嶼')+'">'+sets+'</select>'+
   '<button id="nextRail" aria-label="'+t('Next island','下一個島')+'">›</button></div>'
  const slots=labels.map((name,i)=>{
   const info=i>0?name+' · '+(i===6?roleTool(items[i-1]):who(items[i-1])):name
   return '<button id="clasp'+i+'" aria-pressed="'+(i===tab)+'" aria-label="'+info+'" title="'+info+'">'+(i?rolePin(items[i-1],i-1,42):icon('star',32))+'<span>'+name+'</span></button>'
  }).join('')
  const left='<div class="roleStage"><div id="roleFigure"></div><div class="roleMoves">'+
   '<button id="turnRole">↻ '+t('Turn','轉身')+'</button><button id="seatRole">'+t('Sit','坐下')+'</button>'+
   (S.calm?'':'<button id="poseRole">'+t('Pose','動作')+'</button>')+'</div></div>'
  const right='<div class="roleSide"><div id="roleNow" aria-live="polite"><b>'+title+'</b><span>'+(!tab?roleTool(items[5]):labels[tab])+'</span></div>'+
   '<div class="roleSlots">'+slots+'</div><div class="roleEdit">'+
   '<button id="handOff">'+(items[5]?t('Put away prop','收起道具'):t('Hold prop','拿起道具'))+'</button>'+
   '<button id="undoRole"'+(undone?'':' disabled')+'>'+t('Undo','還原')+'</button>'+
   '<button id="roleBook">'+t('Codes','造型碼')+'</button></div></div>'
  const shelf=list.map((v,i)=>'<button id="hook'+i+'" data-isuit="'+v.code+'" aria-pressed="'+(selected===v)+'">'+
   '<span class="roleTag">'+v.code+'</span><div class="roleSample">'+(tab?rolePin(v,tab-1,96):'')+'</div>'+
   '<span>'+(tab===6?roleTool(v):who(v))+'</span></button>').join('')
  const h='<section id="islandAtelier" style="--lining:'+w.floor+';--thread:'+w.turf+';--edge:'+w.deep+'">'+cabinet+
   '<div class="roleTop">'+left+right+'</div><div id="roleHangers">'+shelf+'</div>'+
   '<div class="roleTips">'+(items[5]&&!S.calm?'<button id="performRole" aria-pressed="'+(pose==='use')+'"><img width="37" height="37" alt="" src="'+roleImage(items[5],'held')+'">'+who(propActs[items[5].i])+'　'+(visitor?'Y':'T')+'</button>':'')+
   t('Pick a set or mix all 50. Everything is free.','選套裝或混搭五十套服裝。全部免費。')+'</div></section>'
  panel((visitor?'P2 · ':'')+roleTitle()+' · 50',h,visitor?[
    [t('Cancel','取消'),()=>crew.menu(current,visitor.trial)],[t('Try as P2','玩家二試穿'),()=>apply(root),'primary']
   ]:[
    [t('Wardrobe','衣櫃'),wardrobe],
    ...(S.islandWear?[[t('Take off','換回原裝'),()=>apply(root,true)]]:[]),
    [t('Try as P2','玩家二試穿'),()=>crew.menu('!'+code)],
    [t('Wear as P1','玩家一穿上'),()=>apply(root),'primary']
   ],()=>redraw())
  const root=$('islandAtelier')
  const mirror=()=>{
   const el=$('roleFigure')
   if(!items[5]&&pose==='use')pose='still'
   const outfit=look(code)
   if(!world.is3d)outfit.avatar={...outfit.avatar,studioTurn:(Math.round(angle)+4)%4}
   castView(el,outfit,0,angle,pose)
   $('seatRole').textContent=pose==='sit'?t('Stand up','起身'):t('Sit','坐下')
   $('seatRole').setAttribute('aria-pressed',pose==='sit')
   if($('performRole'))$('performRole').setAttribute('aria-pressed',pose==='use')
   el.firstChild.setAttribute('aria-label',roleName(code)+' · '+roleTool(items[5]))
  }
  mirror()
  for(const [i,v] of list.entries()){
   const b=$('hook'+i)
   if(!tab){
    castView(b.querySelector('.roleSample'),look(attireCode(v)),0,.09,'still')
    b.querySelector('canvas')?.setAttribute('aria-hidden','true')
   }
   b.onclick=()=>{
    swap(choose(v))
    redraw('hook'+i)
    if(modal.clientWidth<540)$('roleFigure').scrollIntoView({block:'center'})
   }
  }
  for(let i=0;i<labels.length;i++)$('clasp'+i).onclick=()=>{
   tab=i;angle=i===5?2:i===6?-.24:0
   redraw('clasp'+i)
  }
  $('roleIsland').onchange=e=>browse(+e.target.value,'roleIsland')
  $('prevRail').onclick=()=>browse(6+(d-6+9)%10,'prevRail')
  $('nextRail').onclick=()=>browse(6+(d-6+1)%10,'nextRail')
  $('seatRole').onclick=()=>{pose=pose==='sit'?'still':'sit';mirror()}
  $('turnRole').onclick=()=>{angle=(Math.round(angle)+1)%4;mirror()}
  if($('performRole'))$('performRole').onclick=()=>{pose=pose==='use'?'still':'use';mirror()}
  if($('poseRole'))$('poseRole').onclick=()=>{pose=poses[(poses.indexOf(pose)+1)%poses.length];mirror()}
  $('handOff').onclick=()=>{swap(code.slice(0,10)+(items[5]?'00':hand));redraw('handOff')}
  $('undoRole').onclick=()=>{if(undone){swap(undone,true);redraw('undoRole')}}
  $('roleBook').onclick=()=>{menu=true;typed='';wrong=false;book()}
 }

 // Only numeric IDs are copied. Names, faces, progress and account details
 // never enter the card. The favourites belong to the host profile.
 function book(){
  const display=id=>id.match(/../g).join(' ')
  const pins=id=>roleParts(id).map((v,i)=>rolePin(v,i,42)).join('')
  const slots=S.rolePins||[null,null,null]
  const cards=visitor?'':'<h3>'+t('My favourite mixes','我的心水配搭')+'</h3>'+slots.map((v,i)=>
   '<div class="buttonPair"><b>'+(i+1)+'</b>'+(v?
    '<button class="recallRole" data-use="'+i+'" aria-label="'+t('Try outfit ','試穿 ')+(i+1)+' · '+display(v)+'">'+pins(v)+'</button>':
    '<span>'+t('Empty','未使用')+'</span>')+
    (v===code?'✓':'<button data-hang="'+i+'">'+(v?t('Replace','替換'):t('Save','收藏'))+'</button>')+'</div>').join('')
  const h='<section id="islandAtelier"><div id="roleNumbers">'+
   '<b>'+roleName(code)+'</b><div class="roleToken">'+pins(code)+'</div><code>'+display(code)+'</code></div>'+
   '<p class="note">'+t('Give these six pairs of numbers to a friend. Only your clothes and prop come with the code.','把這六組數字告訴朋友。造型碼只包括服裝和道具。')+'</p>'+
   '<label for="roleDigits">'+t('Try another code','試試其他造型碼')+'</label>'+
   '<div class="roleDigits"><input inputmode="numeric" autocomplete="off" maxlength="24" id="roleDigits" placeholder="01 02 03 04 05 06">'+
   '<button id="roleRead">'+t('Preview','預覽')+'</button></div>'+
   (wrong?'<p role="alert">'+t('Use six pairs from 01 to 50. The last pair can be 00 for an empty hand.','請用六組由 01 至 50 的數字。最後一組可填 00，代表不拿道具。')+'</p>':'')+cards+'</section>'
  panel(t('Island outfit codes','小島造型碼'),h,[[t('Back to outfits','返回試身室'),()=>{menu=false;redraw('roleBook')},'primary']],book)
  const root=$('islandAtelier')
  const read=id=>{swap(id,true);menu=false;redraw('clasp0')}
  $('roleDigits').value=typed
  $('roleDigits').oninput=e=>{typed=e.target.value}
  $('roleDigits').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('roleRead').click()}}
  $('roleRead').onclick=()=>{
   const next=typed.normalize('NFKC').replace(/[\s-]/g,'')
   if(validAttire(next))return read(next)
   wrong=true;redraw('roleDigits')
  }
  for(const b of root.querySelectorAll('[data-use]'))b.onclick=()=>read(slots[+b.dataset.use])
  for(const b of root.querySelectorAll('[data-hang]'))b.onclick=()=>{
   if(visitor||protectedSlot||!live(root)||!validAttire(code))return
   const n=Number(b.dataset.hang)
   const copy=slots.slice();copy[n]=code
   S.rolePins=copy
   if(!save())return
   sfx('got');book()
   $('islandAtelier').querySelector('[data-use="'+n+'"]')?.focus()
  }
 }
 show()
}
