// The five signals follow the player's actual paint choices. A partner
// lights the lanterns in reverse order. One signal can wait for the other.
// No clock, scoring penalty, preview mutation or extra spend.
function floatMirror(el,p,parts,angle=0){
 el.replaceChildren()
 if(world.is3d)world.preview(el,{floatJob:p,parts},angle,'still')
 if(!el.firstChild){
  const cv=document.createElement('canvas')
  cv.width=cv.height=144
  cv.className='pixelOutfit'
  portPixels(cv.getContext('2d'),null,null,72,123,{floatJob:p,parts,rad:angle*Math.PI/2})
  el.append(cv)
 }
 el.firstChild.setAttribute('role','img')
 el.firstChild.setAttribute('aria-label',floatTitle(p))
}
const paradeLines=[
 ['Everyone has a seat. I’ll read the first page, then it’s your turn!','大家都坐好了。我來讀第一頁，然後就輪到你了！'],
 ['Those tiny tracks in the snow are our penguin’s first steps!','看雪上細小的腳印！小企鵝學會走路了！'],
 ['Two blinks, one bow and a cup of tea for the drummers.','眨兩下眼，鞠個躬，給鼓手送一杯熱茶。'],
 ['When the horn blows, even the bubbles dance.','小號一響，連泡泡都跳起舞來。'],
 ['Next stop, the hill where my grandpa planted his first pine.','下一站，是爺爺種下第一棵松樹的小山。'],
 ['I saved a biscuit window for us to share.','我特意留了一扇餅乾窗跟你分享。'],
 ['My little kite can see both sides of the river now!','小風箏飛得好高，把兩岸都看清楚了！'],
 ['A tiny tap of my tail makes every light in town wink.','我的尾巴輕輕一敲，全城的燈都眨了眨眼睛。'],
 ['Your dreams are on board. The moon will bring them home.','美夢都上車了，月亮會送它們回家。'],
 ['Turn the page. We’re flying over the whole bay!','翻到下一頁吧。我們飛過了整個海灣！']
]
function festivalShow(p,state){
 if(!floatReady(p))return festival.guide(p)
 const w=beyond(p.d),r=hideaways[p.index],code=floatParts(p)
 const duo=crew.on,count=duo?2:1
 state??={step:0,lanterns:[false,false],miss:-1}
 const done=()=>state.step>=5
 const redraw=()=>festivalShow(p,state)
 const shapes=[t('Circle','圓形'),t('Diamond','菱形')]
 const sign=n=>n?'◆':'●'
 const prompt=t('Light five lanterns. Match the sign above your buttons.','點亮五盞燈籠。按下與按鈕上方相同的圖案。')
 const html='<section id="floatStage"><div id="paradeArt"><canvas width="1280" height="720" id="paradePost" role="img" aria-label="'+floatTitle(p)+' · '+residentName(r)+'"></canvas></div>'+
 '<div id="floatStory" role="status"></div><div id="floatSignals"></div><div id="paradePhoto"></div>'+
 '<div hidden id="puppetBay"><div></div><div></div><div></div><div></div><div></div></div></section>'
 panel(floatTitle(p)+' · '+t('Parade','巡遊'),html,[[fairTitle(),()=>festival.guide(p)],[t('Back to town','返回遊戲'),closePanel]],redraw)
 const stage=$('floatStage'),c=$('paradePost'),actors=[...$('puppetBay').children]
 const story=$('floatStory'),controls=$('floatSignals'),owner=S
 sharedKeys(controls,'[data-light]',()=>owner===S,b=>hit(...b.dataset.light.split('-').map(Number)),()=>state.step)
 const now=()=>performance.now()
 const began=now()
 let distance=state.step,time=began
 function cast(){
  const pose=done()?'cheer':'walk'
  floatMirror(actors[0],p,code,-.102)
  castView(actors[1],{little:r.index},0,-.13,done()?'wave':'dance')
  castView(actors[2],lifeStyle(),0,.14,pose)
  if(duo)castView(actors[3],crew.look(),0,-.15,pose)
  if(skyRescue.rescued(p.index))castView(actors[4],{guardian:{i:p.index,storm:false}},0,.065,done()?'wave':'glide')
 }
 function hit(i,n){
  if(!stage.isConnected||owner!==S||!modal.open||preferences.open||done()||i>=count||state.lanterns[i])return
  if(n!==required(i)){
   state.miss=i
   hint()
   return
  }
  state.lanterns[i]=true;state.miss=-1
  if(state.lanterns.slice(0,count).every(Boolean)){
   state.step++
   state.lanterns=[false,false]
   sfx('got')
   if(done())cast()
  }else sfx('open')
  hint()
  paint(now(),true)
 }
 const column=i=>i?4-state.step:state.step
 const required=i=>Number(code[column(i)])-1
 const player=i=>'P'+(i+1)
 function hint(){
  controls.replaceChildren()
  if(done()){
   story.textContent='5/5 · '+residentName(r)+'　'+t(...paradeLines[p.index])
   const replay=btn(t('Parade again','再巡遊'),()=>festivalShow(p))
   const photo=btn(cameraGlyph(25,true)+' '+t('Keep a PNG','儲存 PNG'),download,'primary')
   photo.id='floatPng';replay.id='floatEncore'
   controls.append(replay,photo)
   return
  }
  story.textContent=state.step+'/5 · '+(state.miss<0?prompt:player(state.miss)+' · '+t('Try the other sign.','試試另一個圖案。')+' '+shapes[required(state.miss)])
  for(let i=0;i<count;i++){
   const group=document.createElement('div'),id=column(i),n=required(i),lit=state.lanterns[i]
   group.className='paradeHand'+(lit?' lit':'')
   group.innerHTML='<b>'+player(i)+' · '+t(...p.jobs[id].options[n])+'</b><span class="selectShape pad'+n+'" aria-label="'+shapes[n]+'">'+(lit?'✓':sign(n))+'</span>'
   for(let j=0;j<2;j++){
    const key=i?(j?'→':'←'):(j?'D':'A')
    const b=btn(sign(j)+' <small>'+key+'</small>',null,'pad'+j)
    b.setAttribute('aria-label',player(i)+' · '+shapes[j]+' · '+key)
    b.dataset.light=i+'-'+j
    b.disabled=lit
    group.append(b)
   }
   controls.append(group)
  }
 }
 stage.key=k=>{
  if(done())return false
  const j=['a','d','arrowleft','arrowright'].indexOf(k)
  if(j<0)return false
  hit(duo?j>>1:0,j%2)
  return true
 }
 stage.pad=(i,press)=>{
  if(done()||i>=count)return false
  if(press(14)||press(18))hit(i,0)
  else if(press(15)||press(19))hit(i,1)
  else return false
  return true
 }
 function paint(ms,still=false){
  distance=S.calm||still&&done()?state.step:distance+(state.step-distance)*(1-Math.exp(-Math.min(120,ms-time)*.0067))
  time=ms
  const sec=S.calm?0:(ms-began)/1000
  paintParade(c,w,p,actors,duo,sec,distance,state.step)
 }
 function tick(ms){
  if(!stage.isConnected||!modal.open)return
  if(!preferences.open&&ms-time>=39)paint(ms)
  requestAnimationFrame(tick)
 }
 function download(){
  if(!done()||!stage.isConnected)return
  paint(now(),true)
  const a=document.createElement('a')
  a.download='Kitepost-'+p.id+'-'+code+'.png'
  a.href=c.toDataURL('image/png')
  a.click();sfx('got')
  const img=document.createElement('img')
  img.src=a.href;img.alt=c.getAttribute('aria-label')
  $('paradePhoto').replaceChildren(t('Keep the PNG or press and hold this picture.','保留 PNG 或長按這張相片。'),img)
 }
 cast();hint();paint(began,true)
 if(!S.calm)requestAnimationFrame(tick)
}

// Moonlit harbour, distant flats, moving pier boards and paper lanterns.
// All layers share the exported canvas so a saved ticket matches the pose.
function paintParade(canvas,w,p,actors,duo,time,travel,step){
 const c=canvas.getContext('2d')
 const ink='#332146',cream='#fff6ce',gold='#ffc350',coral='#ef4441',aqua='#31d5cf'
 const hues=[w.bright,gold,coral,aqua,'#ff97b5']
 const tau=Math.PI*2,night=['#15285c','#254484','#492953','#224878','#492452','#642b58','#193563','#1d1641','#462266','#491d40'][p.index]
 const path=(col,points)=>{
  c.beginPath();c.moveTo(...points[0]);for(const a of points.slice(1))c.lineTo(...a)
  c.closePath();c.fillStyle=col;c.fill()
 }
 const line=(col,x,y,a,b,d)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=d;c.lineCap='round';c.strokeStyle=col;c.stroke()
 }
 const oval=(col,x,y,a,b=a)=>{
  c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fillStyle=col;c.fill()
 }
 const rect=(col,x,y,a,b)=>{c.fillStyle=col;c.fillRect(x,y,a,b)}
 const star=(col,x,y,r,cut=.39)=>{
  const pts=[]
  for(let i=0;i<10;i++){
   const a=tau*i/10-1.57,h=r*(i%2?cut:1)
   pts.push([x+h*Math.cos(a),y+h*Math.sin(a)])
  }
  path(col,pts)
 }
 const fade=(y,z,top,bottom)=>{
  const g=c.createLinearGradient(0,y,0,z);g.addColorStop(0,top);g.addColorStop(1,bottom);return g
 }
 const mod=(a,n)=>(a%n+n)%n
 const back=fade(16,410,night,'#ffaba6')
 rect(back,0,0,1280,720)
 oval('#fff4dc24',1167,129,99);oval('#fff4dc37',1167,129,85)
 oval('#fff3c0',1167,129,66);oval('#ffe59b',1195,160,15);oval('#ffde91',1172,142,8)
 for(let j=0;j<79;j++){
  const x=mod(j*167-6*travel,1280),y=18+mod(j*51,268)
  if(j%4===1)star(cream,x,y,4+Math.sin(time*2+j))
  else oval('#ffffffa3',x,y,1.2+(j%3))
 }
 // Five fireworks follow the five calls. Calm mode shows fully open stars.
 for(let j=0;j<step;j++){
  const x=[180,982,79,1214,339][j],y=[138,160,265,230,195][j]
  const h=mod(time*.57+j*.37,1),a=S.calm?.79:h
  c.globalAlpha=S.calm?.95:Math.min(.92,a*9,(1-a)*3.6)
  for(let n=0;n<15;n++){
   const r=a*(j===0||j===1?145:102),t=n*tau/15
   const dx=Math.cos(t)*r,dy=Math.sin(t)*r
   const hue=[hues[j],gold,'#fffac3',aqua][n%4]
   line(hue,x+dx*.72,y+dy*.72+a*a*14,x+dx,y+dy+a*a*21,3.4)
   if(n%3===0)star(cream,x+dx,y+dy+a*a*21,8)
   else oval(cream,x+dx,y+dy+a*a*21,3.1)
  }
  c.globalAlpha=1
 }
 for(let j=0;j<17;j++){
  const x=mod(j*109-31*travel,1853)-171,y=358-(j*47+p.index*37)%103
  oval('#614e84',x,y+117,179,135)
 }
 for(let i=0;i<22;i++){
  const x=mod(i*65-57*travel,1430)-76,y=244+mod(93*i+7*p.index,132)
  rect(i%2?'#312a5b':'#443671',x,y,68,446-y)
  rect(i%2?'#373469':'#4f4279',x+9,y-19,48,20)
  if(i%3===0){
   line('#47356c',x+38,y,x+38,y-50,6);oval('#ff6765',x+38,y-52,4)
  }
  for(let j=0;j<3;j++)for(let h=0;h<6&&y+23+21*h<411;h++){
   rect((h*j+i*3)%5===1?'#a2edef':(h*47+i+j)%4===1?'#ffe587':'#685588',x+7+j*19,y+9+h*21,10,12)
  }
 }
 // A double-deck ferry passes the windows.
 rect(fade(401,532,'#275694','#4ab1bf'),0,401,1280,134)
 for(let j=0;j<105;j++){
  const x=mod(j*131+8*Math.sin(time*2+j)-65*travel,1280),y=409+(j*13)%103
  rect(j%4?'#8bd4e9aa':'#ffcc9599',x,y,j%5*6+9,3)
 }
 const bx=mod(167+time*11+travel*234,1530)-138,by=441+Math.sin(time*1.7)*3
 path(ink,[[bx-99,by-5],[bx+99,by-5],[bx+81,by+14],[bx-81,by+14]])
 rect(cream,bx-76,by-46,152,41);rect('#2a7e77',bx-83,by-51,166,7)
 rect('#2a7e77',bx-82,by-30,164,7);rect('#2a7e77',bx-24,by-68,48,18)
 for(let i=0;i<9;i++)for(let j=0;j<2;j++)rect(i%3===0?gold:night,bx-70+i*16,by-43+21*j,11,10)
 for(let i=0;i<16;i++){
  const x=mod(i*96-travel*204,1536)-112
  rect(ink,x-6,465,12,97);oval(gold,x,463,8)
 }
 rect(ink,0,469,1280,9);rect(ink,0,497,1280,5)
 rect('#81384b',0,535,1280,185);rect(gold,0,529,1280,8)
 for(let i=0;i<15;i++){
  const x=mod(i*113-travel*308,1695)-179
  path(i%2?'#e9965e':'#efaa69',[[x,537],[x+111,537],[x+168,720],[x+57,720]])
  for(const offset of [14,96])oval('#9d533c',x+offset,550,3.8,2.8)
 }
 rect('#f5cb7e',0,571,1280,6)
 rect('#ab514d',0,644,1280,7)
 rect('#723651',0,651,1280,69)
 for(let i=0;i<32;i++){
  const x=mod(i*43-travel*308,1376)-50
  path(hues[i%5],[[x,653],[x+42,653],[x+21,705]])
 }
 // Scale the game's current costumes and poses. The near puppets face in.
 function put(n,x,y,size){
  const tile=actors[n]?.firstChild
  if(!tile)return
  const pixel=tile.width<200
  const height=size*tile.height/tile.width
  const bob=step===5||S.calm?0:Math.abs(Math.sin(time*4.23+.89*n))*(n?7:2.8)
  const foot=n?(pixel?.888:.915):(pixel?.935:.886)
  oval('#49203943',x,y+8,size*(n?.249:.379),size*.051)
  c.save();c.shadowColor='#41244577';c.shadowBlur=11;c.shadowOffsetY=7;c.imageSmoothingEnabled=!pixel
  c.drawImage(tile,x-size/2,y-height*foot-bob,size,height);c.restore()
 }
 const slide=S.calm?0:Math.sin(time*1.26)*7
 put(0,640+slide,569,577)
 put(1,duo?197:221,555,duo?284:371)
 put(2,duo?367:1052,628,duo?316:374)
 if(duo)put(3,1023,623,375)
 if(actors[4]?.firstChild){
  const guardian=actors[4].firstChild
  c.save();c.imageSmoothingEnabled=guardian.width>144
  c.drawImage(guardian,88+slide,116+slide,177,177)
  c.restore()
 }
 // The first five lamps double as a large progress indicator.
 const yOnString=x=>22+56*Math.sin(x*Math.PI/1280)
 for(let i=0;i<32;i++){
  const x=i*40,y=yOnString(x)
  line(ink,x,y,x+40,yOnString(x+40),5)
  if(i<10||i>20)path(hues[i%5],[[x,y],[x+40,yOnString(x+40)],[x+20,y+38]])
 }
 for(let j=0;j<5;j++){
  const lit=j<step,x=430+105*j,y=yOnString(x)+43
  rect(ink,x-4,y-47,8,100);rect(gold,x-4,y+31,8,22)
  if(lit)oval('#ffd65761',x,y,49,53)
  oval(ink,x,y,35,39);oval(lit?coral:'#413361',x,y,32,36)
  oval(lit?'#ff8656':'#685190',x,y,20,35)
  for(let s of [-1,1])rect(lit?gold:cream,x-15,y+s*33-4,30,7)
  star(lit?'#fff7b5':'#aca4d4',x,y,lit?21:14,.5)
 }
 if(step===5)for(let i=0;i<44;i++){
  const x=mod(i*137+12*Math.cos(time+i),1280),y=95+mod(i*43+time*(54+i%8),521)
  if(x>270&&x<1020&&y>255)continue
  line(hues[i%5],x,y,x+10*Math.cos(i+time),y+11*Math.sin(i+time),5)
 }
 rect('#fff4cf',0,674,1280,46)
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.font='800 25px system-ui'
 c.fillText(districtName(p.d)+'   ✦   '+floatTitle(p),640,696)
 for(const x of [34,1246])star(coral,x,696,16)
}
