// Cottage layout and move previews. Geometry uses the very same two-metre
// floor tiles, patterns, furniture and wall display as the walkable room.
;(()=>{
'use strict'
const width=18,height=14.4,tilt=.8,centre=1.72
let webgl
function renderEngine(){
 if(!world.buildProp)return null
 if(!webgl){
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return null
  webgl=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
 }
 return webgl
}
function makeStage(deck,surface,tiles,floor,entries,cells){
 const style=lifeStyle()
 const frame=(element,x,z,w,d)=>{
  element.style.left=x*12.5+'%';element.style.top=z*100/6+'%'
  element.style.width=w*12.5+'%';element.style.height=d*100/6+'%'
 }
 const layout=f=>{
  const {x,z,w,d}=footprint(cells(f))
  return {x,z,w,d}
 }
 // Project the virtual floor onto the transparent keyboard and pointer targets.
 tiles.style.left=(width-16)*50/width+'%'
 tiles.style.top=((height/2+.6*centre-tilt*6)*100/height)+'%'
 tiles.style.width=(16*100/width)+'%'
 tiles.style.height=(12*tilt*100/height)+'%'
 const renderer=renderEngine()
 if(!renderer){
  deck.classList.add('paperRoom')
  const tint=style.house?.color||'#179a8d'
  deck.style.setProperty('--wallTrim',tint)
  surface.innerHTML='<div class="paperWall"><i></i><b></b><i></i></div><div class="paperFloor"><div class="floorRug"></div><div class="doorStep"></div></div>'
  if(style.house?.patch){
   const square=surface.querySelector('.floorRug')
   square.innerHTML=style.house.patch.map(c=>'<i style="background:'+c+'"></i>').join('')
  }
  const slab=surface.querySelector('.paperFloor')
  slab.style.cssText=tiles.style.cssText
  const paperArt=new Map()
  function paper(f,piece){
   const props=piece||document.createElement('div')
   props.className='paperPiece'
   const {x,z,w,d}=layout(f)
   frame(props,(x-12-w/2)/2,(z-10-d/2)/2,w/2,d/2)
   const entry=entries.get(f.id)
   if(world.paperFurniture){
    const key=f.id+'/'+f.r
    if(!paperArt.has(key))paperArt.set(key,world.paperFurniture(entry.design,f.r,w,d))
    const img=document.createElement('img')
    img.alt='';img.src=paperArt.get(key)
    img.style.height=100*(1+2/d)+'%'
    props.replaceChildren(img)
    props.style.zIndex=String(z+d/2)
   }else{
    props.innerHTML=entry.art
    props.firstElementChild.style.transform='rotate(-'+90*f.r+'deg)'
   }
   slab.append(props)
   return props
  }
  const fixtures=['<path d="M3 1h24v28H3Z" fill="#884827"/><path d="M5 3h9v24H5zm11 0h9v24h-9Z" fill="#ffc177"/><path d="M6 5h7v16H6zm11 0h7v16h-7Z" fill="#9be2ed"/><path d="M11 17h2v3h-2zm6 0h2v3h-2Z" fill="#6a3b20"/>',
   '<path d="M1 14h28v5H1zm2 5h4v8H3zm20 0h4v8h-4Z" fill="#853d23"/><path d="M6 4h18v10H6Z" fill="#176659"/><path d="M8 6h14v7H8Z" fill="#fffddd"/><path d="M15 6v7" stroke="#583644"/>']
  fixtures.forEach((el,n)=>{
   const o=document.createElement('div')
   o.className='paperPiece';frame(o,n*7,0,1,1)
   o.innerHTML='<svg viewBox="0 0 30 30">'+el+'</svg>';slab.append(o)
  })
  const pieces=floor.map(f=>paper(f))
  let draft
  return {preview(f,skip,valid){
   pieces.forEach((el,i)=>el.hidden=i===skip&&valid)
   draft?.remove()
   if(f&&valid)draft=paper(f)
  },thumb(el,entry){
    if(world.printPreview)world.printPreview(el,{kind:1,design:entry.design,r:0})
    else el.innerHTML=entry.art
   }}
 }

 const scene=new T.Scene(),light=new T.DirectionalLight('#fff1d5',2.18)
 light.position.set(-5,14,8)
 scene.add(light,new T.HemisphereLight('#fffaff','#c393b5',2.04))
 const camera=new T.OrthographicCamera(-width/2,width/2,height/2,-height/2,.1,120)
 camera.position.set(20,centre+40,16+30);camera.lookAt(20,centre,16)
 const props=fixtures.cottage.map(([i,kind])=>({kind,...footprint([i])}))
 const shell=world.buildProp(kit=>furnishedRoom(kit,{...style,floor:[]},'cottage',props))
 const solid=(entry,shade=false)=>world.buildProp(kit=>{
  craftedFurniture(kit,entry.design)
  if(shade){
   const form=entry.design.f
   kit.part('cs','#583331',.037,.135,.03,[3.85,1.79,3.92,3.85,1.72][form],.015,form===2?3.84:1.91)
  }
 })
 scene.add(shell)
 function position(piece,f,y=0){
  const {x,z}=layout(f)
  piece.position.set(x,y,z);piece.rotation.y=f.r*Math.PI/2
 }
 const pieces=floor.map(f=>{
  const obj=solid(entries.get(f.id),true);position(obj,f)
  scene.add(obj)
  return obj
 })
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=864
 surface.append(canvas)
 function draw(destination,env,lens){
  if(renderer.domElement.width!==destination.width||renderer.domElement.height!==destination.height)
   renderer.setSize(destination.width,destination.height,false)
  renderer.render(env,lens)
  const ctx=destination.getContext('2d')
  ctx.clearRect(0,0,destination.width,destination.height)
  ctx.drawImage(renderer.domElement,0,0)
 }
 const samples=new T.Scene(),side=new T.DirectionalLight('#fff1d5',2.2)
 side.position.set(-2,6,4)
 samples.add(side,new T.HemisphereLight('#fffaff','#d4bbdc',2.03))
 const sketches=new Map()
 function dispose(obj){
  obj.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
  obj.parent?.remove(obj)
 }
 function thumb(el,entry){
  if(!sketches.has(entry.id)){
   const tile=document.createElement('canvas')
   tile.width=220;tile.height=132
   const obj=solid(entry),kind=entry.design.f,cy=[1,.45,.6,1,.92][kind]
   const size=[2.54,1.75,2.99,2.54,2.05][kind]
   const lens=new T.OrthographicCamera(-size,size,size*.6,-size*.6,.1,40)
   lens.position.set(3,cy+5,10);lens.lookAt(0,cy,0)
   samples.add(obj);draw(tile,samples,lens);dispose(obj)
   sketches.set(entry.id,tile)
  }
  el.replaceChildren(sketches.get(entry.id))
 }
 let held,heldID
 function preview(f,skip,valid){
  pieces.forEach((piece,i)=>piece.visible=i!==skip||!valid)
  if(held)held.visible=false
  if(f&&valid){
   if(heldID!==f.id){
    if(held)dispose(held)
    held=solid(entries.get(f.id));heldID=f.id;scene.add(held)
   }
   held.visible=true
   position(held,f,.26)
  }
  draw(canvas,scene,camera)
 }
 // Release instance buffers on confirm, cancel, changing language or closing
 // the dialog. Geometry and materials belong to the main renderer.
 const cleanup=new MutationObserver(()=>{
  if(deck.isConnected&&modal.open)return
  cleanup.disconnect();dispose(scene);dispose(samples)
 })
 cleanup.observe($('body'),{childList:true})
 cleanup.observe(modal,{attributes:true,attributeFilter:['open']})
 // A shelf or a bench back can extend above its tile. Pick the actual
 // rendered surface, then grab the matching cell of a wide piece.
 const ray=new T.Raycaster()
 function pick(event){
  const rect=canvas.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2((event.clientX-rect.left)*2/rect.width-1,1-(event.clientY-rect.top)*2/rect.height),camera)
  const hit=ray.intersectObjects(pieces,true)[0]
  if(!hit)return
  const index=pieces.indexOf(hit.object.parent)
  if(index<0)return
  const i=Math.floor((hit.point.x-12)/2)+8*Math.floor((hit.point.z-10)/2)
  return {index,cell:cells(floor[index]).includes(i)?i:floor[index].i}
 }
 return {preview,thumb,pick}
}

const pict=(path,fill='#ffbe3f')=>'<svg width="25" height="25" viewBox="0 0 32 32" fill="'+fill+'" stroke="#663d31" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'
const crate=pict('<path d="M3 8h26v19H3Z"/><path fill="#ffe0a4" d="M2 6h28v6H2Z"/><path d="M6 14l8 10m12-10-8 10"/><path fill="#fffde9" d="M13 10h6v6h-6Z"/>')
const spin=pict('<path d="M21 7a10 10 0 1 0 5 11h-5a6 6 0 1 1-4-7l-3 3h12V2Z" fill="#80e6c7"/>')
const hammer=pict('<path d="M19 9l5 5L10 28a4 4 0 0 1-6-6Z"/><path fill="#92cee6" d="M8 5l9-2 11 11-6 6-8-8Z"/>')
const pin=pict('<path d="M6 12a10 10 0 1 1 20 0c0 7-10 17-10 17S6 19 6 12Z" fill="#ff6d66"/><circle fill="#fff6db" cx="16" cy="12" r="4"/>')
const confirm=pict('<path d="M3 15l5-5 6 6L25 4l5 5-16 17Z" fill="#5cefa4"/>')
const wrong=pict('<path d="M6 10l5-5 5 6 6-6 5 5-6 6 6 6-5 5-6-6-6 6-5-5 6-6Z" fill="#ff7156"/>')
const arrow=pict('<path d="M13 4v13H6l10 12 10-12h-7V4Z" fill="#fff7cf"/>')
const hand=pict('<path d="M9 25l-6-9q0-5 5-3l3 4V5q3-5 5 0v7q3-6 5 0 4-3 4 2 4-2 4 4l-4 8H11Z" fill="#fff4dc"/><path d="M10 25h15v5H10Z" fill="#2ac8b7"/>')

window.openDollhouse=function({v,move,offset,floor,entries,library,cells,problem,slots,coord,update,undo,studio,desk,wardrobe,designs,market,reset,again}){
 const redraw=()=>again(v,move,offset)
 const outside=()=>S.room==='cottage'?exitRoom():goMap()
 const enter=()=>S.room==='cottage'?closePanel():enterRoom('cottage')
 const h='<div class="kpl" id="dollhouse"><div class="decorSplit">'+
  '<div id="deck"><div id="miniRoom" aria-hidden="true"></div><div class="floor" role="group" aria-label="'+t('Room floor. Use arrows to move and Enter to select.','小屋地板。用方向鍵移動，按 Enter 選擇。')+'"></div></div>'+
  '<div id="cupboard"><div class="crateHeading">'+crate+'<strong>'+t('Storage','收納箱')+'</strong><small>'+floor.length+' / 24</small></div>'+
  '<div id="furnitureRack"></div><div id="cratePages"></div></div></div>'+
  '<div id="fitting"><div id="nudgeRow" role="group" aria-label="'+t('Move one tile','移動一格')+'" hidden></div><div id="floorHelp" role="status"></div><div id="moveTools"></div></div>'+
  '<div id="homeDoors"></div><div id="smallLinks"></div></div>'
 panel(t('My cottage','我的小屋'),h,[],redraw)
 const root=$('dollhouse'),deck=$('deck'),grid=deck.querySelector('.floor'),help=$('floorHelp')
 const rack=$('furnitureRack'),box=$('cupboard')
 box.dataset.drop=t('Drop here to store','放到這裏收起家具')
 const stage=makeStage(deck,$('miniRoom'),grid,floor,entries,cells)
 const tileOf=Array(48).fill(-1)
 floor.forEach((f,i)=>cells(f).forEach(j=>tileOf[j]=i))
 let drag=null,quietClick=false
 const add=(row,label,fn,css='')=>{
  const b=btn(label,fn,css)
  for(const img of b.querySelectorAll('svg'))img.setAttribute('aria-hidden','true')
  $(row).append(b)
  return b
 }
 add('homeDoors',icon('home',28)+t(S.room==='cottage'?'Walk around':'Walk inside',S.room==='cottage'?'四處走走':'進入小屋'),enter,'primary')
 add('homeDoors',townLife.fruit(1,28)+glassHouse.label(),glassHouse.enter).id='walkNursery'
 add('homeDoors',pin+t('Place home','選屋址'),()=>homestead('plots'))
 add('homeDoors',hammer+t('Upgrade','升級'),()=>homestead('build'))
 add('homeDoors',portrait('Player',28)+t('Skins','造型'),()=>homestead('skins'))
 add('homeDoors',icon('map',28)+(S.room==='cottage'?t('Outside','出門'):t('Map','地圖')),outside)
 for(const [name,fn] of [[t('Studio','創作室'),desk],[t('Wardrobe','衣櫃'),wardrobe],
  [t('My designs','我的作品'),designs],[t('Keepsakes','紀念品')+' '+S.n+'/12',()=>window.album()],
  [t('Market','市集'),market],[t('Starter look','初始外觀'),reset],[t('Kitchen garden','小菜園'),townLife.garden],
  [t('My pet','我的寵物'),townLife.pet]])add('smallLinks',name,fn)
 if(S.stamps?.length)add('smallLinks',modelHeading(),()=>modelShelf())
 const tools=['moveRotate','moveFind','moveStore','moveSet','moveCancel']
 for(const [i,[label,fn]] of [
  [spin+t('Rotate','旋轉'),()=>{v.r=(v.r+1)%4;paint()}],
  [t('Find space','尋找空位'),suggest],
  [crate+t('Store','收起'),storeIt],
  [confirm+t('Place here','放在這裏'),place],
  [t('Cancel','取消'),cancel]
 ].entries()){
  const button=add('moveTools',label,fn,i===3?'primary':'')
  button.id=tools[i]
 }
 if(undo)add('moveTools',spin+t('Undo move','復原移動'),()=>undo(offset)).id='moveUndo'

 function select(i){
  if(v){v.i=i;paint();return}
  const j=tileOf[i]
  if(j>=0){move=j;v={...floor[j]};paint();return}
  if(i===0)return wardrobe()
  if(i===7)return desk()
  if(i===43||i===44)return outside()
  help.textContent=t('Choose furniture from storage, then tap the floor.','在收納箱選家具，再輕點地板。')
 }
 const tiles=tileOf.map((owner,i)=>{
  const b=btn('',()=>select(i))
  const label=owner>=0?' '+entries.get(floor[owner].id).kind:slots[i]?' '+t(...slots[i]):''
  b.setAttribute('aria-label',coord(i)+label)
  b.dataset.tile=i
  if(owner>=0)b.classList.add('filled')
  if(slots[i])b.classList.add('fixed')
  b.onkeydown=e=>{
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[e.key]
   if(!delta)return
   e.preventDefault();e.stopPropagation()
   const j=i+delta
   if(j<0||j>=48||Math.abs(j%8-i%8)>1)return
   focusTile(j)
   if(v){v.i=j;paint()}
  }
  b.tabIndex=i===0?0:-1
  grid.append(b)
  return b
 })
 function focusTile(i){
  for(const b of tiles)b.tabIndex=-1
  tiles[i].tabIndex=0;tiles[i].focus({preventScroll:true})
 }
 // A large alternative to precise dragging on the 8×6 floor. Keep the
 // actual footprint and validation in the shared select/paint path.
 const nudges=[]
 for(const [delta,mark,en,zh] of [[-1,'←','left','向左'],[-8,'↑','up','向上'],[8,'↓','down','向下'],[1,'→','right','向右']]){
  if(delta===8)$('nudgeRow').insertAdjacentHTML('beforeend','<output id="tileRead"></output>')
  const b=add('nudgeRow',mark,()=>{
   if(v?.i==null||drag||!canShift(v.i,delta))return
   const next=v.i+delta
   for(const el of tiles)el.tabIndex=-1
   tiles[next].tabIndex=0
   select(next)
  })
  b.dataset.nudge=delta
  b.title=t('One tile '+en,zh+'一格');b.setAttribute('aria-label',b.title)
  nudges.push([b,delta])
 }
 function canShift(i,d){
  return i+d>=0&&i+d<48&&Math.abs(i%8-(i+d)%8)<=1
 }
 function choose(id){
  v={id,r:0,i:null};move=-1;paint()
 }
 function fillRack(){
  const size=5
  rack.replaceChildren();$('cratePages').replaceChildren()
  for(const id of library.slice(offset,offset+size)){
   const model=entries.get(id)
   const b=add('furnitureRack','<span aria-hidden="true"></span><b>'+model.name+'</b>',e=>{
    choose(id)
    if(e.detail===0)focusTile(19)
   })
   b.dataset.furniture=id;b.setAttribute('aria-label',model.name)
   b.onpointerdown=e=>arm(e,{id,r:0,i:null},-1)
   stage.thumb(b.firstChild,model)
  }
  add('furnitureRack','<span>'+icon('studio',45)+'</span><b>'+t('Make one','製作家具')+'</b>',studio,'newDecor')
  if(library.length>size){
   for(const dir of [-1,1]){
    const b=add('cratePages','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path transform="translate(9 9) scale('+dir+' 1)" d="M-3-6 4 0-3 6Z" fill="#ed9239" stroke="#5c3340" stroke-width="2.5" stroke-linejoin="round"/></svg>',()=>{
     offset+=dir*size;fillRack();paint()
    })
    b.disabled=dir===-1?!offset:offset+size>=library.length
    b.setAttribute('aria-label',dir===-1?t('Previous shelf','上一層'):t('Next shelf','下一層'))
    if(dir===-1)$('cratePages').insertAdjacentHTML('beforeend','<strong>'+(offset/size+1)+' / '+Math.ceil(library.length/size)+'</strong>')
   }
  }
 }
 const others=()=>floor.filter((_,i)=>i!==move)
 const trial=()=>[...others(),v]
 function place(){
  if(v&&v.i!=null&&!problem(trial()))update(trial(),offset)
 }
 function storeIt(){if(move>=0)update(others(),offset)}
 function cancel(){v=null;move=-1;paint()}
 function availableSpot(){
  const dist=i=>v.i==null?i:Math.abs(i%8-v.i%8)+Math.abs((i>>3)-(v.i>>3))
  const spot=tiles.map((_,i)=>i).sort((a,b)=>dist(a)-dist(b)).find(i=>!problem([...others(),{...v,i}]))
  return spot
 }
 function suggest(){
  const spot=availableSpot()
  if(spot==null)help.textContent=t('Store another item or try rotating.','請先收起另一件家具或旋轉。')
  else{select(spot);focusTile(spot)}
 }
 const drop=document.createElement('span')
 drop.id='floorDrop';drop.setAttribute('aria-hidden','true')
 grid.append(drop)
 function paint(){
  const active=v?.i!=null
  const reason=active?problem(trial()):''
  const ok=active&&!reason
  const hint=active&&reason&&!drag?.started?availableSpot():null
  for(const [n,tile] of tiles.entries())tile.classList.toggle('roomSuggestion',hint===n)
  root.classList.toggle('placing',!!v)
  for(const [i,id] of tools.entries())$(id).hidden=!v||i===1&&ok||i===2&&move<0
  $('moveSet').disabled=!ok
  if(undo)$('moveUndo').hidden=!!v
  for(const b of rack.querySelectorAll('[data-furniture]'))b.setAttribute('aria-pressed',move===-1&&String(v?.id)===b.dataset.furniture)
  drop.hidden=!active
  $('nudgeRow').hidden=!active||!!drag?.started
  if(active){
   for(const [b,d] of nudges)b.setAttribute('aria-disabled',!canShift(v.i,d))
   $('tileRead').value=coord(v.i)
   const {w,d}=footprint(cells({...v,i:0}))
   const col=v.i%8,row=v.i>>3
   drop.style.left=col*12.5+'%';drop.style.top=row*100/6+'%'
   drop.style.width=Math.min(w/2,8-col)*12.5+'%';drop.style.height=Math.min(d/2,6-row)*100/6+'%'
   drop.className=ok?'fits':'blocked'
   drop.innerHTML=(ok?confirm:wrong)+'<span style="transform:rotate(-'+90*v.r+'deg)">'+arrow+'</span>'
  }
  help.className=active?(ok?'fits':'blocked'):''
  help.innerHTML=active?(ok?confirm:wrong):hand
  const words=active?reason||t('Fits here!','這裏合適！'):v?t('Tap an empty spot.','輕點空位。'):t('Drag furniture, or tap a piece and a spot.','拖曳家具，或點選家具再輕點空位。')
  if(v){
   const {w,d}=footprint(cells({...v,i:0}))
   help.append(entries.get(v.id).kind+' · '+w/2+'×'+d/2+' · '+v.r*90+'°  '+words)
   if(hint!=null)help.append(t(' Try ★ ',' 試試 ★ ')+coord(hint)+t(' or Find space.','，或按「尋找空位」。'))
  }else help.append(words)
  stage.preview(v,move,ok)
 }
 // Record the grabbed cell of a multi-cell piece, so it stays under the
 // pointer when picked up by the far end. The model only snaps on the floor.
 function arm(e,source,index,delta=0){
  if(e.button!==0||!e.isPrimary||drag)return
  const el=e.currentTarget===deck?e.target:e.currentTarget
  drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,source,index,delta,before:v,prior:move}
  el.setPointerCapture(e.pointerId)
 }
 // Let clicks on raised details behave like the furniture underneath.
 // Keyboard and controller choices always target the named floor cell.
 if(stage.pick){
  deck.addEventListener('pointerdown',e=>{
   const hit=!v&&stage.pick(e)
   if(hit)arm(e,floor[hit.index],hit.index,hit.cell-floor[hit.index].i)
  },true)
  deck.addEventListener('click',e=>{
   const hit=!v&&e.detail&&stage.pick(e)
   if(hit){e.stopPropagation();select(hit.cell)}
  },true)
 }
 for(const [i,el] of tiles.entries())el.onpointerdown=e=>{
  const j=tileOf[i]
  if(v)arm(e,v,move,cells(v).includes(i)?i-v.i:0)
  else if(j>=0)arm(e,floor[j],j,i-floor[j].i)
 }
 function aim(e){
  const rect=grid.getBoundingClientRect(),grab=drag.delta
  const x=Math.floor((e.clientX-rect.x)*8/rect.width)-grab%8
  const y=Math.floor((e.clientY-rect.y)*6/rect.height)-(grab>>3)
  return x<0||x>=8||y<0||y>=6?null:x+y*8
 }
 function point(e){
  if(!drag||drag.id!==e.pointerId)return
  if(!drag.started){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return
   drag.started=true
   move=drag.index;v={...drag.source}
   root.classList.add('dragging')
   const float=document.createElement('div')
   float.id='dragCopy';float.setAttribute('aria-hidden','true');float.innerHTML=entries.get(v.id).art
   root.append(float);drag.float=float
  }
  const i=aim(e)
  const r=box.getBoundingClientRect()
  drag.store=move>=0&&e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom
  box.classList.toggle('returnHere',drag.store)
  const f=drag.float
  f.hidden=i!=null
  const b=root.getBoundingClientRect()
  f.style.left=e.clientX-b.left+'px';f.style.top=e.clientY-b.top+'px'
  if(drag.last===i)return
  drag.last=i;v.i=i;paint()
 }
 function finish(e,abort=false){
  if(!drag||e.pointerId!==drag.id)return
  if(!abort)point(e)
  const d=drag;drag=null
  if(!d.started)return
  d.float.remove()
  root.classList.remove('dragging')
  box.classList.remove('returnHere')
  quietClick=true
  setTimeout(()=>quietClick=false,0)
  if(!abort&&d.store)return storeIt()
  if(abort||v.i==null){move=d.prior;v=d.before;paint();return}
  if(!problem(trial()))place()
  else paint()
 }
 root.onpointermove=point
 root.onpointerup=e=>finish(e)
 root.onpointercancel=root.onlostpointercapture=e=>finish(e,true)
 root.addEventListener('click',e=>{
  if(quietClick&&e.detail){e.preventDefault();e.stopPropagation()}
 },true)
 fillRack();paint()
}
})()
