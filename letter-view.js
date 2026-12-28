// Looking inside a thank-you card uses the same joint positions as the
// bay. The mirror is shared with the fitting room and tea table.
function letterMirror(r,ending,buildProp,mirrorSize,disposeGroup){
 if(!mirrorSize(720,600))return
 const half=100/(r.id==='cafe'?42.653:48.8),tilt=Math.atan2(17.976,45.33)
 const high=half*.67/Math.cos(tilt)
 const camera=new T.OrthographicCamera(-half*1.2,half*1.2,half,-half,.1,42)
 camera.position.set(0,high+16*Math.sin(tilt),16*Math.cos(tilt))
 camera.lookAt(0,high,0)
 const scene=new T.Scene(),sun=new T.DirectionalLight('#fff1de',2.147)
 sun.position.set(-3.671,7.45,5.623)
 const fill=new T.DirectionalLight('#ffe5a4',.621)
 fill.position.set(3.84,1.256,-4.18)
 const joints=[]
 const puppet=buildProp(k=>letterFrame(k,r,(x,y,z,draw,pose)=>{
  joints.push({mesh:buildProp(draw),x,y,z,pose})
 },ending))
 for(let j of joints)puppet.add(j.mesh)
 scene.add(puppet,sun,fill,new T.HemisphereLight('#fffafb','#f8d2de',1.88))
 let closed=false
 return {
  paint(ctx,rad,progress,time){
   if(closed)return
   for(const {mesh,x,y,z,pose} of joints){
    const [u=0,v=0,h=0,rx=0,ry=0,rz=0,s=1]=pose(progress,time)
    mesh.position.set(x+u,y+v,z+h)
    mesh.rotation.set(rx,ry,rz)
    mesh.scale.setScalar(s)
   }
   puppet.rotation.y=rad
   const mirror=mirrorSize(720,600)
   mirror.render(scene,camera)
   ctx.clearRect(0,0,720,600)
   ctx.drawImage(mirror.domElement,0,0)
  },
  dispose(){
   if(closed)return
   closed=true;disposeGroup(scene)
  }
 }
}

function openLetter(r,back=null,newly=false){
 const w=beyond(r.d),n=deliveryCount(w),owner=S,source=slot
 if(r.j>=n)return parcelGuide(w)
 const next=w.rooms[n],ending=n===3
 const action=letterCopy[r.id],page=parcelTales[r.d-6][4][r.j]
 const headline=()=>t('Thank-you card','心意卡')+' · '+who(r)
 let pos=1,rad=-.146,playing=false,elapsed=0
 const paintView=()=>{
  const awake=r.id==='hospital'&&ending
  const quote=awake?t('My forest! I love the little leaves above my bed.','是我的森林！我好喜歡床頭的小葉子。'):t(action[4],action[5])
  const move=awake?t('Say hello','打招呼'):t(action[0],action[1])
  const prev=t('Turn left','向左轉'),right=t('Turn right','向右轉')
  const detail=t('Move the picture','推動圖畫')
  const cap=()=>awake?t('Fern is awake. Can you see your leaves?','小蕨醒了。看見你畫的綠葉嗎？'):!newly?quote:t(page[8],page[9])
  const msg=cap()
  const ring=t('View','角度')
  const h='<section id="letterView" style="--sea-paper:'+w.floor+';--seal:'+w.deep+'">'+
   '<div class="paperScene"><div class="paperTheatre">'+
    '<canvas id="letterToy" role="img" aria-label="'+who(r)+' · '+msg+'"></canvas>'+
    '<span class="postalSeal">'+pennantIcon(w,62)+'</span>'+
    '<div class="stepLine" aria-hidden="true">'+[0,1,2].map(i=>'<i class="'+(i===r.j?'open':i<n?'known':'')+'"></i>').join('')+'</div>'+
    '<button id="turnCardL" aria-label="'+prev+'">‹</button><button id="turnCardR" aria-label="'+right+'">›</button></div>'+
    '<div class="letterWind"><button id="windCard"><b aria-hidden="true">▷</b> '+move+'</button>'+
    '<input type="range" id="letterSlider" value="'+Math.round(pos*100)+'" min="0" max="100" step="1" aria-label="'+detail+' · '+move+'"></div>'+
   '</div><div class="letterCaption"><div><b>'+parcelName(w)+'</b><small>'+who(w)+' · '+(r.j+1)+'/3</small></div><p>'+msg+'</p>'+
   (ending&&newly?'<strong>'+t('A little kite is in your bag!','背包裏有一隻新風箏！')+'</strong>':'')+
   '<div id="cardFeedback" class="note" role="status"></div>'+
   (crew.on?'<small class="paperDuo">P2 · ← → '+t('turn','轉動')+'　 / '+t('play','播放')+'</small>':'')+'</div></section>'
  const go=()=>{if(live())goParcel(next)}
  panel(newly?(next?t('Parcel delivered!','送到了！'):pennantName(w)+' ✓'):headline(),h,[
   back?[t('Back','返回'),back]:[t('Explore','繼續探索'),closePanel],
   [t('Route','路線'),()=>parcelGuide(w)],
   next?[t('Go to ','前往')+who(next),go,'primary']:
   S.ribbon===w.d?[t('Kite bag','風箏袋'),deliveryShelf,'primary']:[t('Fly together','帶着飛'),()=>{if(live())setRibbon(w)},'primary']
  ],paintView)
  const box=$('letterView'),cv=$('letterToy'),dial=$('letterSlider')
  const live=()=>modal.open&&box.isConnected&&slot===source&&owner===S&&deliveryCount(w)===n
  const mirror=world.letterStudio?.(r,ending)
  cv.width=mirror?720:240;cv.height=mirror?600:200
  if(!mirror)cv.className='pixelToy'
  const pen=cv.getContext('2d')
  let token=0,oldTick,lastPaint=-1
  const status=(msg)=>{$('cardFeedback').textContent=msg}
  function draw(){
   const t=pos*3.24
   dial.value=Math.round(pos*100)
   dial.setAttribute('aria-valuetext',Math.round(pos*100)+'%')
   if(mirror)mirror.paint(pen,rad,pos,t)
   else{
    pen.clearRect(0,0,240,200)
    portPixels(pen,null,null,120,167,{theatre:r,end:ending,rad,pos,tick:t})
   }
  }
  function pause(){
   playing=false
   cancelAnimationFrame(token);oldTick=undefined;lastPaint=-1
   box.classList.remove('winding')
  }
  function frame(now){
   if(!playing||!live())return
   if(preferences.open||document.hidden||!document.hasFocus()){
    oldTick=undefined
   }else{
    if(oldTick!=null)elapsed+=Math.min(70,now-oldTick)
    oldTick=now
    if(S.calm||elapsed>=2300){
     pause();pos=1;draw();status(quote);return
    }
    if(lastPaint===-1||now-lastPaint>=(mirror?25:49)){
     lastPaint=now
     const f=elapsed/2300
     pos=.5+.5*Math.cos(f*Math.PI*2)
     draw()
    }
   }
   token=requestAnimationFrame(frame)
  }
  function wind(){
   if(!live()||preferences.open)return
   pause()
   if(S.calm){
    pos=pos<.5?.5:pos<1?1:0;draw()
    status(pos===1?quote:move+' · '+(pos===0?'1/3':'2/3'))
   }else{
    pos=1;playing=true;elapsed=0
    box.classList.add('winding')
    status(move+'…')
    draw();token=requestAnimationFrame(frame)
   }
  }
  function turn(step){
   if(!live()||preferences.open)return
   rad+=step*Math.PI/4
   draw()
   status(ring+' · '+(1+((Math.round((rad+.146)*4/Math.PI)%8)+8)%8)+'/8')
  }
  $('turnCardL').onclick=()=>turn(-1)
  $('turnCardR').onclick=()=>turn(1)
  $('windCard').onclick=wind
  dial.oninput=()=>{
   if(!live()||preferences.open)return
   pause();pos=Number(dial.value)/100;draw();status(pos===1?quote:'')
  }
  box.key=key=>{
   if(!crew.on||!live()||document.activeElement===dial)return false
   if(key==='arrowleft'||key==='arrowright')turn(key==='arrowleft'?-1:1)
   else if(key==='/')wind()
   else return false
   return true
  }
  box.pad=(which,press)=>{
   if(!crew.on||!which||!live())return false
   if(press(14)||press(18))turn(-1)
   else if(press(15)||press(19))turn(1)
   else if(press(0))wind()
   else return false
   return true
  }
  box.dispose=()=>{
   cancelAnimationFrame(token)
   mirror?.dispose()
  }
  draw()
  if(playing){
   if(S.calm)pause()
   else{box.classList.add('winding');token=requestAnimationFrame(frame)}
  }
 }
 paintView()
}
