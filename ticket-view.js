// One ticket has seven illustrated pages. Use the real models and earned
// changes, so a room behind another door can be recognised before travelling.
// The temporary canvas never moves the party, plays audio or writes a save.
function viewEntries(w){
 return [null,...w.rooms,hideaways[w.d-6],fieldPaths[w.d-6],yardAt(w.d)]
}
function routePicture(canvas,w,room,brush,holder,skyOverride){
 const field=!!outdoor(room?.id),inside=room&&!field
 const large=document.createElement('canvas')
 large.width=860;large.height=534
 const pen=large.getContext('2d',{willReadFrequently:true})
 const X=x=>Math.round(150+x*14),Z=z=>Math.round(170+z*10)
 const rect=(c,x,y,a,b)=>{pen.fillStyle=c;pen.fillRect(x,y,a,b)}
 rect('#24b8c9',0,0,860,534)
 for(let j=0;j<32;j++)for(let i=0;i<24;i++){
  const x=i*28+104+(j*21)%29,z=47+j*14
  rect((i+j)%3?'#4acbd5':'#8ce6e9',x,z,6+(i*5+j)%11,2)
  if(i%5===1)rect('#65d1d9',x-3,z+3,5,1)
 }
 if(!room){
  const shore=coastline(w.d)
  for(const [i,c] of ['#57d8d9','#8eedda','#e0fffc','#b8794e','#ffdf98',w.turf].entries()){
   const scale=[2.21,1.77,1.14,.98,.79,0][i],dy=[7,6,5,5,4,0][i]
   pen.beginPath()
   for(const [x,z] of shore)pen.lineTo(X(x+(x/20-1)*scale),Z(z+(z/13.5-1)*scale)+dy)
   pen.closePath();pen.fillStyle=c;pen.fill()
  }
  for(let j=0;j<7;j++){
   const y=Z(26.17)+j*7
   rect('#85472d',X(17.21),y,78,7)
   rect(j%2?'#efab69':'#ef9b56',X(17.25),y,77,6)
  }
  const west=w.d%2===1
  for(let j=0;j<11;j++){
   const x=X(west?-2.6:37.41)+j*6,y=Z(15.37)
   rect('#85472d',x,y,6,34)
   rect(j%2?'#efab69':'#ef9b56',x,y,5,31)
  }
 }
 portPixels(pen,w,room,150,170,null,null,skyOverride)
 function walk(p,style,role=0,label){
  brush.pixelPreview(holder,style,'still',role)
  const x=X(p.x),y=Z(p.z)
  pen.drawImage(holder.firstChild,x-30,y-55)
  if(label){
   const c=label===1?'#cb402e':'#216cc5'
   rect('#fff4c6',x-13,y+2,26,14)
   rect(c,x-12,y+3,24,12)
   pen.fillStyle='#ffffff'
   pen.textAlign='center';pen.font='bold 11px system-ui'
   pen.fillText('P'+label,x,y+13)
  }
 }
 if(!room)for(const o of tourCast(w)){
  if(o.guardian)pen.drawImage(guardianStamp({i:o.guardian.i,storm:false}),X(o.x)-23,Z(o.z)-43,46,46)
  else walk(o,guestStyle(o.code))
 }
 else if(inside){
  const k=keeper(room)
  walk(k,k.look,k.role)
 }
 if(S.d===w.d&&(room?.id||'')===S.room){
  if(crew.on)walk(crew,festival.dress(crew.look(),1),0,2)
  walk(S,festival.dress(lifeStyle(),0),0,1)
 }
 const c=canvas.getContext('2d')
 c.imageSmoothingEnabled=false
 const [x,y,width,height]=inside?[250,201,360,228]:[130,field?89:101,600,380]
 c.drawImage(large,x,y,width,height,0,0,canvas.width,canvas.height)
 holder.replaceChildren()
}
function ticketWindow(w,selected,onChange){
 const views=viewEntries(w),current=views.findIndex(v=>S.d===w.d&&S.room===(v?.id||''))
 const lens=world.pixelPreview?world:flatWorld(document.createElement('canvas'),true)
 const flip=$('cardFlip'),caption=$('destinationName')
 let page=selected??Math.max(0,current)
 const plaza=t('Town square','廣場')
 function show(){
  const r=views[page]
  onChange(page)
  const title=r?who(r):plaza
  const where=page===0?w:page===4?venues[r.parent]:page>=5?w:r
  const short=page===0?t('The three doors run from left to right.','三扇門由左至右排列。'):
   page===4?t('Enter from ','入口在')+who(where)+' · '+residentName(r):
   page>=5?t(r.task,r.goal):keeper(r).name+' · '+venueLabel(r)+' · '+venueStops(r).service[0]
  const here=page===current
  $('sightCaption').textContent=short
  $('sightNum').textContent=(page+1)+' / '+views.length
  $('herePin').hidden=!here
  caption.textContent=title
  const button=$('ticketVisit')
  button.setAttribute('aria-label',title+' · '+(here?t('Resume','繼續'):t('Visit','前往')))
  button.onclick=()=>{
   if(here)return closePanel()
   if(!page)return travel(w.d)
   if(page===4)return findHideout(r)
   if(page===6)return festival.visit(r)
   if(page===5)return fieldEntry(r)
   visitVenue(r)
  }
  const map=$('streetPlan')
  map.setAttribute('aria-label',who(w)+' · '+title+(here?t(' · You are here',' · 你在這裏'):''))
  for(const el of flip.querySelectorAll('[data-sight]'))el.setAttribute('aria-pressed',Number(el.dataset.sight)===page)
  routePicture(map,w,r,lens,$('ticketActors'))
 }
 $('cardLeft').onclick=()=>{page=(page+views.length-1)%views.length;show()}
 $('cardRight').onclick=()=>{page=(page+1)%views.length;show()}
 for(const b of flip.querySelectorAll('[data-sight]'))b.onclick=()=>{page=+b.dataset.sight;show()}
 show()
}
function ticketPicture(w){
 const prev=t('Previous view','上一景'),next=t('Next view','下一景')
 const views=viewEntries(w)
 const sheets=views.map((r,i)=>{
  const label=r?who(r):t('Town square','廣場')
  return '<button data-sight="'+i+'" aria-label="'+label+'" title="'+label+'">'+(i===0?icon('map',25):i===4?'<b aria-hidden="true">♥</b>':i===5?cameraGlyph(24,false):i===6?icon('star',25):portSeal(r,26))+'</button>'
 }).join('')
 return '<div id="cardFlip"><div id="ticketScene"><canvas id="streetPlan" width="600" height="380" role="img"></canvas>'+
  '<i id="sightNum"></i><i id="herePin">'+t('Here','在這裏')+'</i></div><div id="cardBar">'+
  '<button id="cardLeft" aria-label="'+prev+'">‹</button><button id="ticketVisit"><span id="destinationName" aria-live="polite"></span> <b aria-hidden="true">↗</b></button><button id="cardRight" aria-label="'+next+'">›</button></div>'+
  '<div id="sightTabs">'+sheets+'</div><div id="sightCaption"></div><div hidden id="ticketActors"></div></div>'
}
