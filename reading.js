// Remember the spot in a book, including when a child changes language.
// Keep only numbers and keys within a single open dialog. No callbacks,
// detached buttons or references to another player's profile are saved.
const readingPlace=(()=>{
 let books=new Map(),current=null,anchor=null,turn=0
 const controls='button,select,input,textarea,canvas[tabindex],summary'
 const keys=['club','life','guide','ac','q','fit','challenge','pass','language','section','word','face','choice','bay','kday','town','buy','use','visit','cart','phrase','heart','friendHome','friendKey','friendPlay','friendMeet','growth','stat','goal','ask','next','exam','answer']
 const rootOf=el=>$('body').contains(el)?$('body'):$('actions').contains(el)?$('actions'):null
 function remember(el){
  const b=el?.closest?.(controls),root=rootOf(b)
  if(!root)return
  const key=keys.find(k=>b.dataset[k]!==undefined)
  anchor={id:b.id,key,value:key&&b.dataset[key],root:root.id,index:[...root.querySelectorAll(controls)].indexOf(b)}
 }
 function seek(a){
  if(!a)return
  const root=$(a.root)
  const group=root.querySelectorAll(controls)
  const el=a.id?$(a.id):a.key?[...group].find(b=>b.dataset[a.key]===a.value):group[a.index]
  return el&&root.contains(el)&&!el.disabled&&el.getClientRects().length?el:null
 }
 function snap(){
  const panes=[...$('body').querySelectorAll('[id]')].filter(b=>b.scrollTop||b.scrollLeft)
  return {anchor,y:modal.scrollTop,panes:panes.map(b=>[b.id,b.scrollLeft,b.scrollTop])}
 }
 function ensure(el,box=modal){
  if(!el||!box.open||box===modal&&preferences.open)return
  const bounds=box.getBoundingClientRect(),h=box.querySelector('header')?.getBoundingClientRect()
  const r=el.getBoundingClientRect(),top=Math.max(bounds.y,h?.bottom||0)
  if(r.top<top||r.bottom>bounds.bottom){
   el.scrollIntoView({block:'nearest',inline:'nearest'})
   const y=el.getBoundingClientRect().y
   if(y<top)box.scrollTop+=y-top-6
  }
 }
 function restore(place,focus=true){
  if(!place||!modal.open)return
  modal.scrollTop=place.y
  for(const [id,left,top] of place.panes){
   const pane=$(id)
   if(pane&&$('body').contains(pane)){pane.scrollLeft=left;pane.scrollTop=top}
  }
  anchor=place.anchor
  const el=seek(anchor)
  if(focus&&el&&!preferences.open){el.focus({preventScroll:true});ensure(el)}
 }
 function reset(){turn++;books.clear();anchor=current=null}
 // Some phones hide their scroll bar even when the next action is below
 // the fold. Keep a narrow thumb beside long town pages. Its pseudo-elements
 // live on the sticky title so neither the hit boxes nor the height change.
 let railFrame=0
 function rail(){
  if(railFrame)return
  railFrame=requestAnimationFrame(()=>{
   railFrame=0
   const head=modal.querySelector('header')
   if(!modal.open||!$('body').querySelector('.townPage')){
    modal.removeAttribute('data-reading')
    return
   }
   const visible=modal.clientHeight-head.offsetHeight
   const overflow=modal.scrollHeight-modal.clientHeight
   const length=visible-33
   if(length<56||overflow<7||modal.offsetWidth-modal.clientWidth>13){
    modal.removeAttribute('data-reading')
    return
   }
   const mark=Math.min(length-6,Math.max(24,Math.round(length*visible/(visible+overflow))))
   const offset=Math.round((length-mark)*Math.min(1,Math.max(0,modal.scrollTop/overflow)))
   head.style.setProperty('--rail',length+'px')
   head.style.setProperty('--thumb',mark+'px')
   head.style.setProperty('--read',offset+'px')
   modal.setAttribute('data-reading','')
  })
 }
 function change(title){
  rail()
  if(!modal.open)reset()
  else if(current&&$('body').querySelector('.bayBook,.kpl,#openBag,#items,#profiles,#album,#controls')){
   books.set(current,snap())
   if(books.size>16)books.delete(books.keys().next().value)
  }
  const next=books.get(title),id=++turn
  anchor=null;current=title
  if(next&&!preferences.open)queueMicrotask(()=>{
   if(turn===id&&modal.open&&!preferences.open)restore(next)
  })
 }
 function bind(){
  modal.addEventListener('scroll',rail,{passive:true})
  const watch=new ResizeObserver(rail)
  for(const el of [modal,$('body'),$('actions'),modal.querySelector('header')])watch.observe(el)
  // Native Tab can bring a control directly underneath the sticky title.
  // Let the browser perform its own scroll first, then reveal that one row.
  for(const box of [modal,preferences])box.addEventListener('keydown',e=>{
   if(e.key!=='Tab')return
   requestAnimationFrame(()=>{
    const focused=document.activeElement
    if(box.open&&box.contains(focused)&&!focused.closest('header'))ensure(focused,box)
   })
  })
  modal.addEventListener('focusin',e=>remember(e.target))
  modal.addEventListener('pointerdown',e=>remember(e.target),true)
  window.addEventListener('resize',()=>{
   if(!modal.open||preferences.open)return
   const focused=document.activeElement
   if(focused&&rootOf(focused))requestAnimationFrame(()=>{if(focused.isConnected)ensure(focused)})
  })
 }
 return {bind,change,reset,snap,restore,ensure}
})()
