// Camera at the watch post. Keep the articulated actors, motion and
// graphics buffers between moves. A different lesson or a language change
// releases them. The caller passes discrete lane state, never screen pixels.
function watchTable(){
 const looks=[lifeStyle(),crew.look()].map(v=>({...v,propSet:null}))
 let director,backend,root,field,lights,actors,views,palms,beacon,state,pens,observer
 let width,height,size,then=-1,elapsed=0,last=-1,ticket=0
 const step=watchSteps.create()
 function build(){
  if(backend===world)return
  director?.close()
  backend=world
  director=world.guardLens?.(looks)||guardPixels(world.teaPortrait?world:flatWorld(document.createElement('canvas'),true),looks)
  pens=Array.from({length:3},()=>{
   const c=document.createElement('canvas')
   c.width=director.size;c.height=director.height
   if(director.size===60)c.className='pixelWatch'
   c.setAttribute('aria-hidden','true')
   return c.getContext('2d')
  })
  lights=document.createElement('canvas')
  lights.className='watchLights'
  lights.setAttribute('aria-hidden','true')
 }
 function measure(){
  width=field.clientWidth;height=field.clientHeight
  size=state.bow?Math.min(width/3,height*1.04):Math.min(width*.23,height*.49)
  const target=field.querySelector('.beacon')
  beacon=target?target.offsetTop+target.offsetHeight/2:height*.33
  if(!width||!height||!size)return
  if(lights.width!==width*2||lights.height!==height*2){
   lights.width=width*2;lights.height=height*2
   lights.getContext('2d').scale(2,2)
  }
  paint()
 }
 function paint(){
  if(!width||!height||!root.isConnected||!modal.open)return
  const frame=step(state,elapsed,width/(3*size)*5,S.calm)
  director.draw(pens,state.kind,frame)
  for(const [i,a] of actors.entries()){
   const v=frame.pilots[i]
   v.size=v.scale*size
   v.height=v.size*director.height/director.size
   const lift=state.bow?0:Math.min(12,Math.max(0,19-v.size*.14))
   v.bottom=(state.bow?0:5)+lift+(v.hop*.766-v.lower*.28)*size
   a.style.setProperty('--badge',(-lift-3+v.lower*.28*size)+'px')
   a.style.left=(v.x-state.players[i])*width/3-v.size/2-(state.players[i]&&!state.bow?1:0)+'px'
   a.style.width=v.size+'px'
   a.style.bottom=v.bottom+'px'
   if(palms[i]){
    palms[i].style.left=(v.palm.x-.09)*100+'%'
    palms[i].style.top=(v.palm.y*v.height-.09*v.size)+'px'
   }
   a.style.zIndex=String(i?4:5)
   a.style.setProperty('--reach',String(v.light))
  }
  watchLighting(lights.getContext('2d'),frame,width,height,state.goals,size,state.bow,beacon)
 }
 function run(now){
  if(!field.isConnected||!modal.open)return close()
  if(backend!==world)return setup(root,state)
  if(preferences.open||document.hidden)then=now
  else if(now-last>=1000/32){
   elapsed+=then<0?0:Math.max(0,Math.min(85,now-then))*.001
   then=last=now;paint()
  }
  ticket=requestAnimationFrame(run)
 }
 function setup(host,frame){
  cancelAnimationFrame(ticket)
  observer?.disconnect()
  root=host
  state=frame
  build()
  field=root.querySelector('.guardField')
  actors=[0,1].map(i=>field.querySelector('.f'+i))
  palms=actors.map(a=>a.querySelector('.palm'))
  views=[...actors.map(a=>a.querySelector('.contestHero')),field.querySelector('.watchGuest')]
  for(const [j,v] of views.entries())v.replaceChildren(pens[j].canvas)
  field.append(lights)
  root.dispose=close
  measure()
  observer=new ResizeObserver(()=>{
   if(director&&root===host&&root.isConnected&&modal.open)measure()
  })
  observer.observe(field)
  if(!S.calm)ticket=requestAnimationFrame(run)
 }
 function close(){
  cancelAnimationFrame(ticket)
  observer?.disconnect()
  director?.close();director=null;backend=null;then=-1
  if(root)root.dispose=null
 }
 return {setup,close}
}

function watchFinal(r,count,seen,stage,remember,practice=false){
 const h='<div class="guardField paradeLine">'+signalSky(r.id==='keep')+
  '<div class="guardLane"><div class="fighter f0">'+contestHero(0)+'</div></div>'+
  '<div class="guardLane"><div class="watchGuest"></div></div>'+
  '<div class="guardLane"><div class="fighter f1">'+contestHero(1)+'</div></div></div>'
 const tip=t('Tap a friend to greet them.','點一下，跟他們打個招呼。')
 const list=Array.from({length:count},(_,n)=>{
  const i=n===count-1?5:n
  return '<button data-imp="'+i+'" aria-label="'+t(...watchGuests[i])+'" aria-pressed="'+(i===seen)+'">'+incomingSpell(i,true,i===5)+'</button>'
 }).join('')
 stage.innerHTML=h+'<div class="paradeNames">'+list+'</div><div class="watchThanks" role="status"></div>'
 const table=watchTable(),owner=S
 const invite=!practice&&nightWatch.show(r)?nightWatch.invite(r,owner,remember):null
 const lines=[
  ['One leaf to shade the lamp, one to keep it dry.','一片葉子遮光，另一片擋雨。'],
  ['My bells can wake the harbour now!','鈴鐺又能叫醒港口了！'],
  ['I can light the tiny lanterns under the stairs.','我可以點亮樓梯下的小燈籠了。'],
  ['I see my reflection in the bay again!','我又看見自己在海灣的倒影了！'],
  ['I’ll guide the last boat home.','我來帶最後一艘船回家。'],
  ['Thank you both. We can see our way home!','謝謝你們，我們看得見回家的路了！']
 ]
 function hello(j){
  table.setup(stage,{players:[0,2],locks:[true,true],goals:[1,1],kind:j,round:0,bow:true})
  for(const b of stage.querySelectorAll('[data-imp]'))b.setAttribute('aria-pressed',String(+b.dataset.imp===j))
  invite?.(j)
  stage.querySelector('.watchThanks').textContent=t(...watchGuests[j])+' · '+t(...lines[j])+' '+tip
 }
 for(const b of stage.querySelectorAll('[data-imp]'))b.onclick=()=>{
  if(!stage.isConnected||!modal.open||owner!==S||preferences.open)return
  seen=+b.dataset.imp;remember(seen);hello(seen)
 }
 hello(seen)
}
