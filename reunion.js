// A hand-painted harbour backdrop. Every figure comes from the same fitting
// room as the walking world. Download draws the current scene on local canvas.
const bayReunion=(()=>{
 const W=1440,H=900
 const paper='#fff5d4',ink='#512e45',red='#f8584c',gold='#ffc439',teal='#197e80'
 function brush(c){
  const stamp=teaInk(c)
  function shape(v,points,stroke,w=5){
   c.fillStyle=v;c.beginPath()
   for(const [x,y] of points)c.lineTo(x,y)
   c.closePath();c.fill()
   if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
  }
  function round(v,x,y,w,h,r){
   c.fillStyle=v;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  }
  function curve(v,x,y,dx,dy,u,z,w){
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(dx,dy,u,z)
   c.strokeStyle=v;c.lineWidth=w;c.stroke()
  }
  function wash(a,b,y,h){
   const g=c.createLinearGradient(0,y,0,y+h)
   g.addColorStop(0,a);g.addColorStop(1,b)
   stamp.box(g,0,y,W,h)
  }
  return {...stamp,shape,round,curve,wash}
 }
 function sheet(){
  const o=document.createElement('canvas')
  o.width=W;o.height=H
  return o
 }
 function harbour(shore){
  const layer=sheet(),c=layer.getContext('2d')
  c.lineJoin=c.lineCap='round'
  const {box,round,line,curve,oval,shape,star,wash}=brush(c)
  if(shore)picnicArt.landscape(c,shore)
  else {
  wash(shore?'#57c6f1':'#6d7bd1',shore?'#fffcda':'#ffbc81',0,436)
  oval(shore?'#ffe089':'#ffad70',1060,245,129)
  oval('#fff3b7',1060,245,96)
  for(const [x,y,w] of [[330,108,123],[881,200,67],[1098,242,146],[32,262,195],[607,256,71],[1384,138,126]]){
   const color=shore?'#fffef4a9':'#ffecd59c'
   round(color,x-w,y,w*2,21,16)
   oval(color,x-.35*w,y,w*.37,w*.227)
   oval(color,x+.13*w,y-10,w*.312,w*.255)
   round(color,x-.75*w,y+27,w,8,7)
  }
  // Peaks, a harbour through the gap and two layers of tiny lit apartments.
  shape(shore?'#76a7a3':'#ad85ae',[[0,241],[70,278],[189,238],[295,314],[328,302],[473,338],[604,278],[798,333],[1031,296],[1133,329],[1343,258],[W,318],[W,435],[0,435]])
  shape(shore?'#518b90':'#866d9e',[[0,274],[253,310],[368,337],[494,298],[796,407],[1031,358],[1104,338],[1322,359],[W,249],[W,431],[0,431]])
  for(let j=0;j<38;j++){
   const x=39*j-7,y=403-(j*57%94),h=428-y
   const v=shore?['#78a099','#528d90','#498695']:['#866895','#795d93','#626391']
   round(v[j%3],x,y,46,h,3)
   if(j%5===0)line(v[j%3],x+21,y-30,x+21,y+15,6)
   if(j%3===2)round(v[j%3],x+13,y-15,22,22,5)
   for(let a=0;a<3;a++)for(let b=0;y+b*17<402;b++){
    if((a+b*3+j*17)%5<2)round(['#ffc573','#ffeaae','#fda598'][j%3],x+5+a*11,y+b*17+10,6,9,2)
   }
  }
  box(shore?'#496f7b':'#575080',0,422,W,14)
  wash(shore?'#43c9d4':'#7c85bc',shore?'#75e3d2':'#ec9da3',436,161)
  for(let i=0;i<70;i++){
   const x=i*113%W,y=446+i*41%121
   line(x>946&&x<1167?'#ffe791':i%2?'#ffffff75':'#526e9c38',x,y,x+9+i*13%76,y,3+i%6)
  }
  // Last green-and-cream ferry.
  for(const [x,y,s] of [[315,467,.843],[1026,463,.531]]){
   c.save();c.translate(x,y);c.scale(s,s)
   line('#fbe6c7',-97,6,-188,8,5);line(paper,-58,13,-151,19,4)
   round(ink,-83,-38,166,43,15)
   round('#118575',-79,-35,158,34,13)
   round(paper,-74,-61,148,39,9)
   line('#eed597',-81,-62,81,-62,7)
   round('#ab453e',-13,-81,22,19,4)
   line(ink,-13,-79,7,-79,5)
   line(ink,52,-79,52,-60,3)
   shape(red,[[52,-79],[31,-76],[52,-69]])
   for(let k=-3;k<=3;k++){
    round('#456e8c',k*20-8,-55,16,17,3)
    round('#fff0ab',k*20-7,-29,14,9,3)
   }
   for(const x of [-57,58]){oval(ink,x,-14,8);oval(paper,x,-14,4)}
   c.restore()
  }
  // Wheel on Glass Beach. Cabin suspension hangs vertically.
  const X=1243,Y=265,R=121
  line(ink,X-73,446,X,Y,22);line(ink,X+73,446,X,Y,22)
  line('#ffc45e',X-73,446,X,Y,11);line('#ffc45e',X+73,446,X,Y,11)
  for(const r of [R,R-27]){
   c.strokeStyle=paper;c.lineWidth=9;c.beginPath();c.arc(X,Y,r,0,Math.PI*2);c.stroke()
  }
  for(let i=0;i<14;i++){
   const a=i*Math.PI/7,x=X+R*Math.cos(a),y=Y+R*Math.sin(a)
   line('#fff5d4ce',X,Y,x,y,4)
   round(ink,x-18,y-4,36,41,13)
   round([red,teal,gold,'#9d71ac'][i%4],x-15,y-1,30,35,10)
   round('#ffedad',x-12,y+7,24,12,5)
   oval(gold,x,y,4)
  }
  oval(ink,X,Y,28);oval(red,X,Y,23);star(X,Y,16,paper)
  // Bo's watch light at the left, tiny bulb and a brass gallery.
  const x=153,y=481
  shape('#f9ddac',[[x-62,y],[x-35,239],[x+35,239],[x+61,y]],ink,7)
  for(let j=0;j<3;j++){
   const b=425-j*70,w=51-j*7
   shape(red,[[x-w,b],[x-w+4,b-38],[x+w-5,b-38],[x+w,b]])
   round(ink,x-13,b-27,26,36,12);round('#ffe999',x-8,b-21,16,24,6)
  }
  round(ink,x-41,175,82,74,10)
  round('#fff8a8',x-34,188,68,49,5)
  line(ink,x-14,185,x-14,242,5);line(ink,x+14,185,x+14,242,5)
  round(ink,x-61,239,122,12,6);round(gold,x-56,240,112,6,4)
  shape(red,[[x-55,182],[x-21,152],[x+21,152],[x+55,182]],ink,6)
  line(ink,x,153,x,132,5);oval(gold,x,129,8)
  for(let side of [-1,1]){
   for(let i=-1;i<=1;i++)line('#ffeeab',x+side*53,212+i*7,x+side*116,211+i*21,5)
  }
  for(let j=0;j<7;j++)oval(['#346e61','#438367','#648849'][j%3],22+j*37,470+j*7%33,59,27)
  }
  // The boardwalk keeps every character's contact shadow in the same light.
  for(const x of [26,278,570,870,1160,1415]){
   round('#773e46',x-18,473,36,138,6)
   round('#915256',x-10,480,15,130,7)
   oval('#f4b479',x,474,21,10)
   line('#ffd390',x-22,490,x+22,490,10)
   line('#ffe9b5',x-22,504,x+22,504,8)
   curve('#885146',x,500,x+142,558,x+292,500,10)
   curve('#ffc075',x,498,x+142,556,x+292,498,5)
  }
  box('#904c45',0,562,W,H-562)
  for(let y=567,j=0;y<H;y+=40,j++){
   box(['#df895f','#e89761','#e19669'][j%3],0,y,W,36)
   line('#f9b971',0,y,W,y,4)
   for(let i=0;i<4;i++){
    const x=j*137%512+i*512
    line('#a45242',x,y,x+6,y+38,4)
    oval(ink,x-11,y+9,3);oval(ink,x+13,y+30,3)
    line('#b663497b',x+29,y+11,x+107,y+11,4)
   }
  }
  // Fabric bunting. A little embroidered stitch marks each corner.
  for(let s of [1,-1]){
   c.save();c.translate(s>0?0:W,0);c.scale(s,1)
   const v=i=>18+Math.sin((i+1)*Math.PI/6)*43
   for(let i=0;i<5;i++){
    const j=i*88,b=v(i),e=v(i+1)
    line(ink,j,b,j+88,e,6)
    shape([teal,red,gold,'#bc6ca3'][i%4],[[j+4,b],[j+76,e],[j+47,b+77]],ink,4)
    star(j+42,b+24,12,paper)
   }
   c.restore()
  }
  return layer
 }


 function kite(c,k,x,y,time=0,size=1){
  const {box,oval,line,curve,shape,star}=brush(c)
  c.save();c.translate(x,y);c.scale(size,size)
  // A bridle and bow tail. Preserve every cell of the original 8 by 8
  // drawing, including the corners, with an integer canvas grid.
  const sway=83+16*Math.sin(time*2.31)
  c.save();c.scale(1,.842)
  curve(ink,0,165,-9,220,sway,262,7)
  curve(ink,sway,262,2*sway-9,310,2*sway-55,362,7)
  for(const [x1,y1,a,color] of [[sway,262,.36,red],[sway*1.53,309,.89,teal],[sway*2-55,361,2.03,gold]]){
   c.save();c.translate(x1,y1);c.rotate(a)
   for(let s of [-1,1])shape(color,[[0,0],[s*18,-28],[s*-18,-28]],ink,5)
   oval(paper,0,0,8);c.restore()
  }
  c.restore()
  const p=197
  shape(k.color,[[0,-p],[p,0],[0,p],[-p,0]],ink,8)
  for(let i=0;i<4;i++){
   c.save();c.rotate(i*Math.PI/2)
   shape(i%2?gold:paper,[[0,-186],[29,-157],[0,-131],[-29,-157]])
   star(0,-160,13,red,4)
   line(paper,-118,-60,-60,-117,5)
   oval(ink,-123,-53,4);oval(ink,-53,-122,4)
   c.restore()
  }
  if(k.patch){
   roundPatch(c,k.patch,0,0,20)
  }else{
   star(0,0,131,gold,14);oval(gold,0,0,87);oval('#ffe565',0,0,77)
   oval(ink,-36,-4,8,12);oval(ink,36,-4,8,12)
   curve(ink,-20,17,0,46,20,17,6)
   for(const s of [-1,1])oval('#ff915f',s*49,14,13,6)
  }
  c.restore()
 }
 function roundPatch(c,patch,x,y,n){
  const {box}=teaInk(c)
  box(ink,x-4*n-5,y-4*n-5,n*8+10,n*8+10)
  box(paper,x-4*n-2,y-4*n-2,n*8+4,n*8+4)
  patch.forEach((v,i)=>box(v,x+(i%8-4)*n,y+((i>>3)-4)*n,n,n))
 }
 function view(kit){
  const canvas=sheet(),c=canvas.getContext('2d')
  kite(c,kit,230,210,0,.94)
  const part=document.createElement('canvas')
  part.width=460;part.height=592
  part.getContext('2d').drawImage(canvas,0,0,460,592,0,0,460,592)
  return part.toDataURL('image/png')
 }
 // Take the same lit, dressed figures as the walkable game, with no
 // ongoing render loops. Trim transparent pixels so paws touch the planks.
 function photo(host,role,style,angle=0,pose='still'){
  const frame=document.createElement('div')
  frame.hidden=true;host.append(frame)
  castView(frame,style,role,angle,pose)
  const cv=frame.querySelector('canvas')
  const w=cv.width,h=cv.height
  const pixels=cv.getContext('2d').getImageData(0,0,w,h).data
  let top=h,bottom=0,left=w,right=0
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(pixels[(y*w+x)*4+3]<42)continue
   top=Math.min(y,top);bottom=Math.max(y,bottom)
   left=Math.min(x,left);right=Math.max(x,right)
  }
  const rect=bottom>top?[left,top,right-left+1,bottom-top+1]:[0,0,w,h]
  frame.remove()
  return {cv,rect,role,style,angle}
 }
 function paint(c,image,x,y,w,h){
  const {cv,rect:[sx,sy,u,v]}=image
  const z=Math.min(w/u,h/v),width=Math.round(u*z),height=Math.round(v*z)
  c.imageSmoothingEnabled=cv.width>128
  c.drawImage(cv,sx,sy,u,v,Math.round(x-width/2),Math.round(y-height),width,height)
  c.imageSmoothingEnabled=true
  return y-height
 }
 function group(host,spec){
  const cv=$('bayPicture'),c=cv.getContext('2d')
  const {line,shape,oval,curve,star,round,heart}=brush(c)
  const picnic=spec.host!=null,scene=harbour(spec.shore)
  const look=lifeStyle()
  const snap=(n,angle)=>photo(host,n,look,angle)
  const player=photo(host,0,look,.057)
  const buddy=crew.on?photo(host,0,crew.look(),-.053):null
  const dot=snap(7,-.079)
  const fox=picnic?spec.pet:S.club?.pet?bayFox.wardrobe():null
  const pet=fox&&photo(host,0,{kitFox:fox},-.086)
  const members=picnic?[spec.friend]:[1,2,3,4,5,6].map((role,j)=>snap(role,j<3?.088:-.075))
  const drawList=[]
  let accent=-1,cut=false,clock=0,last=0,tick
  function add(img,x,y,w,h,role=-1){
   drawList.push({img,x,y,w,h,role})
  }
  if(!picnic){
   const size=buddy?178:196
   const inset=buddy?102:124
   for(let j=0;j<6;j++)add(members[j],j<3?inset+j*size:W-inset-(5-j)*size,743-(j%3)*5,size-6,276,j)
   add(player,buddy?626:720,781,buddy?202:219,317)
   if(buddy)add(buddy,817,781,201,317)
   if(pet)add(pet,buddy?962:885,853,166,145)
  }else{
   add(members[0],951,751,340,399,spec.host)
   add(player,buddy?524:463,754,337,398)
   if(buddy)add(buddy,207,766,277,346)
   if(pet)add(pet,1243,805,248,227)
  }
  const foreground=sheet()
  const pen=foreground.getContext('2d'),bg=brush(pen)
  for(const {x,y,w,img} of drawList)if(img.cv.width>128)bg.oval('#66294163',x,y,w*.426,19)
  for(const person of drawList){
   const {img,x,y,w,h}=person
   if(picnic)person.top=paint(pen,img,x,y,w,h)
  }
  if(picnic)spec.table(pen,spec)
  let liveCast
  function speak(who){
   liveCast?.node.remove();liveCast=null
   if(!who||S.calm||picnic)return
   const node=document.createElement('div')
   node.hidden=true
   host.append(node)
   const {style,angle,role}=who.img
   castView(node,style,role,angle,'chat')
   liveCast={who,canvas:node.querySelector('canvas'),node,started:clock}
  }
  function drawFigures(){
   for(const p of drawList){
    if(p===liveCast?.who&&liveCast.canvas){
     const [sx,sy,u,v]=p.img.rect,cv=liveCast.canvas
     const z=Math.min(p.w/u,p.h/v)
     const x=p.x-(sx+u/2)*z,y=p.y-(sy+v)*z
     c.imageSmoothingEnabled=cv.width>128
     c.drawImage(cv,Math.round(x),Math.round(y),Math.round(cv.width*z),Math.round(cv.height*z))
     c.imageSmoothingEnabled=true
     p.top=p.y-v*z
    }else p.top=paint(c,p.img,p.x,p.y,p.w,p.h)
   }
  }
  function render(ms=clock){
   const time=ms/1000,progress=S.calm?1:Math.min(1,time*.72),rest=(1-progress)**3
   c.lineJoin=c.lineCap='round'
   c.drawImage(scene,0,0)
   const flutter=S.calm?0:Math.sin(1.57*time)
   const x=720-(picnic?23:99)*rest+flutter*16,y=(picnic?185:232)+(picnic?49:92)*rest+9*flutter
   curve(ink,x-6,y+141,510+flutter*18,524,picnic?431:702,681,5)
   kite(c,spec.kite,Math.round(x),Math.round(y),S.calm?0:time,picnic?.814:1)
   for(let j=0;j<14;j++){
    const u=(j*211+71)%W,v=167+j*97%323
    if(Math.abs(u-x)<251)continue
    const r=8+(j%4)*4+2*flutter
    star(u,v,r,j%2?gold:paper,4)
   }
   paint(c,dot,395+flutter*18,273-14*flutter,150,138)
   c.drawImage(foreground,0,0)
   if(!picnic)drawFigures()
   const p=drawList.find(a=>a.role===accent&&accent>=0)
   if(p){
    const k=p.x+(p.x<720?-35:35)
    heart(k,p.top-24+6*flutter,30,ink)
    heart(k,p.top-24+6*flutter,25,red)
    oval('#fff2d9',k-9,p.top-38+6*flutter,5)
   }
   for(let side of [-1,1]){
    for(let j=0;j<(picnic?6:16);j++){
     const xx=720+side*(153+j*36),yy=827+(j*57%55)
     if(pet&&side>0&&xx<(buddy?1056:989))continue
     c.save();c.translate(xx,yy);c.rotate(j)
     if(j%3===2)star(0,0,12,gold,4)
     else round(j%2?teal:paper,-9,-4,18,8,4)
     c.restore()
    }
   }
  }
  function live(ms){
   if(cut||!host.isConnected||!modal.open||S.calm){speak(null);return}
   if(!last||preferences.open||document.hidden)last=ms
   if(ms-last>43){
    clock+=Math.min(ms-last,100);last=ms
    if(liveCast&&clock-liveCast.started>=4090)speak(null)
    render()
   }
   if(clock<9700)tick=requestAnimationFrame(live)
  }
  function start(){
   if(tick)cancelAnimationFrame(tick)
   clock=last=0;render()
   if(!S.calm)tick=requestAnimationFrame(live)
  }
  function select(n){
   accent=n
   if(clock>5040){
    const stopped=clock>=9700;clock=3680;last=0
    if(!S.calm&&stopped)tick=requestAnimationFrame(live)
   }
   speak(n<0?null:drawList.find(p=>p.role===n))
   render()
  }
  function download(){
   if(!host.isConnected||!modal.open||preferences.open)return
   render(2050)
   const name=picnic?'Kitepost-Picnic':'Kitepost-Festival'
   const a=document.createElement('a')
   a.download=name+'.png';a.href=cv.toDataURL('image/png');a.click()
   const p=$('bayPrint'),img=document.createElement('img')
   img.src=a.href;img.alt=cv.getAttribute('aria-label')
   p.replaceChildren(t('Keep the PNG or press and hold the photo.','保留 PNG 圖檔，或長按這張相片。'),img)
   p.scrollIntoView({block:'nearest'})
   sfx('got')
  }
  start()
  return {select,start,download,drawList,stop:()=>{cut=true;speak(null);if(tick)cancelAnimationFrame(tick)}}
 }


 const thanks=[
  ['No more lost post. Look, the bakery sent a thank-you card!','信件都找到主人了。看，麵包店寄了張感謝卡來！'],
  ['I set out five buns again. Who wants the one with sesame?','我又擺好了五個麵包。誰想吃有芝麻的？'],
  ['See Dot flying beside the kite? Your signal brought us together.','看，點點飛到風箏旁了！是你的燈號讓我們重聚。'],
  ['I saw a little leaf ride the water all the way to the wheel.','我看着一片小葉子，順着你接好的水槽漂到水車。'],
  ['I rang the bells twice. A child on the carousel rang back!','我連敲兩下鈴，旋轉木馬上有個小朋友也敲了兩下！'],
  ['The moths are reading in the loft. Both sails are pulling equally now.','小精靈在閣樓看書，兩邊的風帆又平衡了。']
 ]
 const title=()=>t('The wind is back!','風回來了！')
 const photoLabel=()=>t('Save photo','儲存合照')
 const frame=(name)=>'<canvas id="bayPicture" width="'+W+'" height="'+H+'" role="img" aria-label="'+name+'"></canvas>'
 function choose(n=-1){
  if(S.n!==12)return
  const kit=S.festival||{color:'#fa614e'}
  const names=npcs.slice(0,6).map(who)
  const caption=t('Your kite above the harbour with Dot and ','你和點點一起在海旁放風箏，還有')+names.join('、')+(S.club?.pet?' · '+townLife.petName(S.club.pet):'')+(crew.on?' · P2':'')
  const html='<section id="lastDay">'+frame(caption)+
   '<div class="familyLine"><b>'+t('12 stories','12 個故事')+'</b><i>✦</i><b>'+t('36 finds','36 件物品')+'</b><i>✦</i><b>'+t('Kite festival','風箏節')+'</b></div>'+
   '<div id="fromTown">'+names.map((s,j)=>'<button data-town="'+j+'">'+portrait(npcs[j].en,34)+'<span>'+s+'</span></button>').join('')+'</div>'+
   '<div id="fromFriends" role="status"></div><div id="bayPrint"></div></section>'
  const again=()=>choose(n)
  let picture
  const actions=[
   [t('My album','我的相簿'),album],[photoLabel(),()=>picture?.download()],
   kitePicnic.opportunity(),[t('Explore','自由探索'),closePanel,'primary']
  ]
  panel(title(),html,actions,again)
  const host=$('lastDay'),buttons=[...$('fromTown').children]
  picture=group(host,{kite:kit})
  const set=(i,opening=false)=>{
   if(!host.isConnected||!modal.open||!opening&&preferences.open)return
   n=i
   picture.select(i)
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   if(i<0)$('fromFriends').textContent=t(...outcomes[11])+' '+t('Tap a friend for their message.','點選朋友，看看他們的留言。')
   else{
    $('fromFriends').replaceChildren(names[i]+' · '+t(...thanks[i]))
    const from=[0,1,2,3,6,9][i],count=i>2?3:1
    for(let j=from;j<from+count;j++){
     const open=btn(art(orders[j].reward,34),()=>souvenir(j))
     open.title=titleOf(orders[j].keep);open.setAttribute('aria-label',open.title)
     $('fromFriends').append(open)
    }
   }
  }
  for(let i=0;i<6;i++)buttons[i].onclick=()=>set(i)
  const cv=$('bayPicture')
  cv.onclick=e=>{
   const b=cv.getBoundingClientRect(),z=Math.min(b.width/W,b.height/H)
   const x=(e.clientX-b.x-b.width/2)/z+W/2,y=(e.clientY-b.y-b.height/2)/z+H/2
   const a=picture.drawList.find(p=>p.role>=0&&Math.abs(p.x-x)<p.w/2&&p.top<=y&&y<=p.y)
   if(a)set(a.role)
   else if(Math.abs(x-720)<216&&y<460)picture.start()
  }
  set(n,true)
 }
 return {choose,group,photo,brush,view,roundPatch,frame,photoLabel}
})()

