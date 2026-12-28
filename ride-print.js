// A local print from the actual seat camera. A single unmarked still is
// held by the open dialog, plus the three print panels at their native
// resolutions when GL is available. Nothing enters the challenge record.
const ridePrint=(()=>{
 const inks=[
  ['#155266','#fff3d2','#fa7858','#50cec7','#ffcb42'],
  ['#47315b','#fff2ed','#eb5272','#87aafa','#ffa451'],
  ['#243b66','#e9faff','#5790ec','#3abba1','#ffd761']
 ]
 function take(r){
  if(r!==activeRide||r.printing||r.leaving||preferences.open||modal.open)return
  // Render synchronously while the browser's drawing buffer is available.
  world.draw(performance.now()*.001,false)
  if(!r.rider||!r.vehicle)return
  const src=$('world'),still=document.createElement('canvas'),scale=Math.min(1,2200/Math.max(src.width,src.height))
  still.width=Math.round(src.width*scale);still.height=Math.round(src.height*scale)
  const brush=still.getContext('2d')
  brush.imageSmoothingEnabled=!!world.is3d
  brush.drawImage(src,0,0,still.width,still.height)
  const pixel=!world.is3d
  const pt=p=>{
   const [x,y]=pixel?[p.x,p.y]:world.project(p.x,p.y,p.z)
   return [x/innerWidth,y/innerHeight]
  }
  const face=pt(pixel?r.rider:r.portraitCentre||r.rider),seat=pt(r.vehicle),portrait=still.height>still.width*1.07
  const together=r.pair&&r.guest&&r.nextSeat
  const pal=together?pt(pixel?r.guest:r.partnerCentre||r.guest):null,pivot=together?pt(r.nextSeat):null
  const frame=[.5,.5+(r.top-r.bottom)/(2*innerHeight)],photoHeight=r.photoUnit*still.height/innerHeight
  const slotAtShutter=slot,ride=r.id,wide=r.wide
  const live=()=>activeRide===r&&slot===slotAtShutter&&r.printing&&modal.open
  let paper=r.sky||0,layout=0,postage=0
  const rider=()=>seaplane.party()
  const printName=()=>t('Ride photo','樂園留影')
  const caption=()=>{
   const wheel=t(['Blossom cabin','Moon cabin','Clover cabin'],['櫻花車廂','月亮車廂','幸運草車廂'])
   const seats={wheel:wheel[r.seat],lantern:t('Lantern pony','花燈小馬'),boat:t('Duck boat','鴨仔船'),
    coaster:t('Front car','第一卡車廂'),ship:t('Sailor’s bench','水手座位')}
   const skies=t(['Day','Sunset','Night'],['日間','黃昏','夜晚'])
   return (isPierRide(ride)?t('Star Pier','星光碼頭'):t('Glass Beach','玻璃灘'))+
    '  ·  '+(together&&ride==='coaster'?t('First two cars','第一、二卡車廂'):seats[ride])+(ride==='wheel'?'  ·  '+skies[r.sky]:'')+
    (together?'  ·  '+t('Together','同遊'):'')
  }
  const single=portrait?[1060,1480]:[1536,1050]
  const gap=24,w=1536-80,first=together?w-368-gap:Math.round(w*(portrait?.49:.645))
  const panels=[
   [40,46,single[0]-80,single[1]-290,1,false],
   [40,46,first,760,1,false],
   ...(together?[[40+first+gap,46,368,368,1,true,face],[40+first+gap,438,368,368,1,true,pal]]:
    [[40+first+gap,46,w-first-gap,760,wide?2.37:1.58,true]])
  ].map(spec=>framePlan(...spec))
  if(!pixel&&S.detail)world.expose(panels)
  // Keep the face and the boarding pivot in the frame on wide phones.
  function framePlan(x,y,w,h,zoom,detail,person){
   const sw=still.width,sh=still.height
   const full=Math.min(sw,sh*w/h)
   if(person){
    const target=photoHeight*(pixel?3.018:2.193)
    zoom=Math.max(1,full/Math.max(1,target))
   }else if(detail){
    // In a close camera the seat can fill the frame. Do not magnify
    // through the top of a hat, even when the bottom game is expanded.
    const height=photoHeight
    if(height>0)zoom=Math.max(1,Math.min(zoom,full*h/w/(height*2.47)))
   }
   const cw=full/zoom,ch=cw*h/w
   const center=(index,ratio)=>{
    if(person)return person[index]+(index===1?photoHeight*(pixel?-.006:-.045)/sh:0)
    const mid=face[index]*.63+seat[index]*.37
    if(together){
     const bounds=[face[index],pal[index],seat[index],pivot[index]]
     const lo=Math.min(...bounds),hi=Math.max(...bounds)
     const lead=frame[index]*.81+(hi+lo)*.095
     const a=hi-.367*ratio,b=lo+.302*ratio
     return a<b?Math.max(a,Math.min(b,lead)):(lo+hi)*.5
    }
    if(detail)return face[index]*.882+seat[index]*.118
    const lead=frame[index]*.86+mid*.14
    const low=Math.max(face[index],seat[index])-.365*ratio
    const high=Math.min(face[index],seat[index])+.32*ratio
    return low<high?Math.max(low,Math.min(high,lead)):mid
   }
   const sx=Math.max(0,Math.min(sw-cw,center(0,cw/sw)*sw-cw*.5))
   const sy=Math.max(0,Math.min(sh-ch,center(1,ch/sh)*sh-ch*.5))
   return {x,y,w,h,sx,sy,cw,ch,view:[sx/sw,sy/sh,cw/sw,ch/sh]}
  }
  function paint(){
   if(!live())return
   const canvas=$('rideNegative'),c=canvas.getContext('2d')
   const W=canvas.width=layout===2?still.width:layout?1536:single[0]
   const H=canvas.height=layout===2?still.height:layout?1050:single[1]
   const look=rider()[postage]||rider()[0]
   const title=parkArt.title()[ride],credit=caption()
   canvas.setAttribute('aria-label',title+' · '+credit+' · '+(wide?t('Wide view','遠景'):t('Close view','近景'))+
    (layout!==2?' · '+t('Stamp','郵票')+' · '+look[1]:''))
   c.imageSmoothingEnabled=!pixel
   if(layout===2){c.drawImage(still,0,0);return}
   const [ink,cream,red,sea,gold]=inks[paper]
   const disk=(x,y,r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
   }
   const card=(x,y,w,h,rad,fill,stroke,line=0)=>{
    c.beginPath();c.roundRect(x,y,w,h,rad)
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
   }
   const text=(s,x,y,px,w,color)=>{
    c.fillStyle=color
    c.font='900 '+px+'px ui-rounded,"PingFang HK",system-ui,sans-serif'
    while(c.measureText(s).width>w&&px>16)c.font='900 '+(--px)+'px ui-rounded,"PingFang HK",system-ui,sans-serif'
    c.fillText(s,x,y)
   }
   function crop({x,y,w,h,sx,sy,cw,ch,image}){
    c.save();card(x,y,w,h,17,ink);c.clip()
    if(image)c.drawImage(image,x,y)
    else c.drawImage(still,sx,sy,cw,ch,x,y,w,h)
    c.restore();card(x,y,w,h,17,null,ink,5)
   }
   c.fillStyle=cream;c.fillRect(0,0,W,H)
   // Air-mail stripes and hand-cut registration holes.
   for(let x=-72;x<W;x+=96)for(const y of [0,H-18]){
    c.fillStyle=x%192===-72||x%192===120?red:sea
    c.beginPath();c.moveTo(x,y+18);c.lineTo(x+19,y);c.lineTo(x+79,y);c.lineTo(x+60,y+18);c.fill()
   }
   if(layout===0)crop(panels[0])
   else{
    crop(panels[1]);crop(panels[2])
    if(together){
     crop(panels[3])
     for(const [i,p] of panels.slice(2).entries()){
      card(p.x+7,p.y+308,76,46,16,i?'#21679e':'#ab3845',cream,3)
      text(i?'P2':'P1',p.x+22,p.y+343,33,57,'#fff9d8')
     }
    }
   }
   const base=H-209
   for(let x=55;x<W-47;x+=26)disk(x,base-11,3,'#d0b599')
   // The place line and optional foil star reflect the selected ride.
   const won=!!S.rides?.cards?.[ride]
   card(41,base+17,116,133,17,ink)
   disk(99,base+75,36,won?gold:sea)
   c.save();c.translate(99,base+75);c.fillStyle=ink
   c.beginPath()
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5,r=i%2?12:26
    c.lineTo(Math.sin(a)*r,-Math.cos(a)*r)
   }
   c.closePath();c.fill();c.restore()
   for(const x of [69,99,129])disk(x,base+128,5,cream)
   text(title,185,base+77,66,W-490,ink)
   text(credit,188,base+138,39,W-490,ink)
   c.save();c.translate(W-133,base+84);c.rotate(.085)
   for(let j=-72;j<=72;j+=16){disk(j,-74,8,'#c39777');disk(j,74,8,'#c39777');disk(-74,j,8,'#c39777');disk(74,j,8,'#c39777')}
   card(-75,-75,150,150,4,'#fffdf5')
   card(-66,-66,132,132,4,sea,ink,4);c.clip()
   disk(0,7,61,cream)
   const holder=$('rideFace')
   castView(holder,look[2],look[3],-.065,'still')
   const actor=holder.querySelector('canvas')
   if(actor){
    const pix=actor.width<100,pet=look[0]==='pet'||look[0]==='dot'
    const size=pet?(pix?198:162):(pix?233:202)
    c.imageSmoothingEnabled=!pix
    c.drawImage(actor,-size*.5,-size*(pix?.52:pet?.48:.453),size,size*actor.height/actor.width)
   }
   c.restore()
   c.save()
   c.translate(W-248,base+69);c.rotate(-.19)
   c.strokeStyle=ink;c.lineWidth=4;c.globalAlpha=.74;c.lineCap='round'
   for(let j=0;j<3;j++){
    const y=j*16
    c.beginPath();c.moveTo(0,y);c.bezierCurveTo(34,y-19,48,y+14,77,y-7);c.stroke()
   }
   c.restore()
  }

  function saveImage(){
   if(!live())return
   const cv=$('rideNegative'),a=document.createElement('a')
   a.href=cv.toDataURL('image/png')
   a.download='Kitepost-'+ride+'-'+['postcard','double','photo'][layout]+'.png'
   a.click()
   const copy=document.createElement('img')
   copy.src=a.href;copy.alt=cv.getAttribute('aria-label')
   $('ridePaperCopy').replaceChildren(t('Keep the PNG or press and hold this copy.','保留 PNG 圖片，或長按這張副本。'),copy)
   $('ridePaperCopy').scrollIntoView({block:'nearest'})
  }
  function show(){
   const pick=(k,list,i)=>'<select id="'+k+'">'+list.map((v,j)=>'<option value="'+j+'"'+(j===i?' selected':'')+'>'+v+'</option>').join('')+'</select>'
   const html='<section id="ridePrint"><canvas id="rideNegative" role="img"></canvas><div id="ridePrintTools">'+
    '<strong>'+caption()+'</strong><label>'+t('Layout','版面')+
    pick('rideLayout',t(['Postcard',together?'Friends & faces':'Two views','Photo only'],['明信片',together?'合照和大頭照':'雙鏡頭','原相']),layout)+'</label>'+
    '<label>'+t('Paper','相紙')+pick('ridePaper',t(['Harbour','Peach','Sky'],['海港','蜜桃','藍天']),paper)+'</label>'+
    '<label>'+t('Stamp','郵票')+pick('ridePostage',rider().map(v=>v[1]),postage)+'</label>'+
    '<span class="note">'+(S.rides?.cards?.[ride]?t('Gold star! This ride is in your album.','金星！這個遊戲的明信片已經放入相簿。'):t('Win the game to add its card to your album.','完成遊戲，收集相簿裏的明信片。'))+'</span></div>'+
    '<span hidden id="rideFace"></span></section><div role="status" class="note" id="ridePaperCopy"></div>'
   panel(printName(),html,[[t('Back to ride','返回設施'),closePanel],[t('Save PNG','儲存圖片'),saveImage,'primary']],show)
   for(const key of ['rideLayout','ridePaper','ridePostage']){
    $(key).onchange=()=>{
     if(!live()||preferences.open)return
     layout=+$('rideLayout').value;paper=+$('ridePaper').value;postage=+$('ridePostage').value
     $('ridePaperCopy').replaceChildren();develop()
    }
   }
   function develop(){
    $('ridePaper').disabled=$('ridePostage').disabled=layout===2
    paint()
   }
   develop()
  }
  r.printing=true
  show()
 }
 return {take}
})()

