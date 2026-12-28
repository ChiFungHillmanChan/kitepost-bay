// Hand-cut paper around a portrait. The same composition is used on screen
// and on the saved PNG. Text and button hit targets live outside the image.
function teaInk(c){
 const oval=(v,x,y,r,h=r,angle=0)=>{c.fillStyle=v;c.beginPath();c.ellipse(x,y,r,h,angle,0,Math.PI*2);c.fill()}
 const box=(v,x,y,w,h)=>{c.fillStyle=v;c.fillRect(x,y,w,h)}
 const line=(v,x,y,u,w,n=3)=>{c.strokeStyle=v;c.lineWidth=n;c.beginPath();c.moveTo(x,y);c.lineTo(u,w);c.stroke()}
 const star=(x,y,r,v='#ffcc38',n=5)=>{
  c.fillStyle=v;c.beginPath()
  for(let j=0;j<2*n;j++){
   const a=j*Math.PI/n
   const q=j%2?r*(n===5?.519:.21):r
   c.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)
  }
  c.fill();c.closePath()
 }
 const heart=(x,y,r,v)=>{
  c.save();c.translate(x,y);c.scale(r*.1,r*.1)
  c.fillStyle=v;c.beginPath();c.moveTo(0,8)
  c.bezierCurveTo(-26,-13,-4,-15,0,-7)
  c.bezierCurveTo(4,-15,26,-13,0,8)
  c.fill();c.restore()
 }
 return {oval,box,line,star,heart}
}

function teaGarden(g){
 const cv=document.createElement('canvas')
 cv.width=1280;cv.height=720
 const c=cv.getContext('2d'),{box,oval,line,star}=teaInk(c)
 const sky=eveningFlight(g.w,g.phase,g.phase===0)
 c.drawImage(sky,0,0,1280,533)
 box(g.w.deep,0,516,1280,204)
 for(let j=0;j<19;j++){
  const x=j*76-37,y=359+38*Math.sin(g.i+.23*j)
  const tint=g.phase===2?'#315164':'#6aab5f'
  oval(tint,x,y+51,105,83)
  oval(g.phase===2?'#477366':'#98cf59',x+16,y+62,84,66)
  for(let q=0;q<3;q++){
   const u=x+31*Math.sin(3*j+q),v=y+51*Math.sin(j*4+.927*q)
   if((j+q)%2===0)continue
   const h=j%2?'#fffac4':g.w.bright
   for(let m=0;m<5;m++)oval(h,u+10*Math.cos(m*1.257),v+10*Math.sin(m*1.257),9,9)
   oval('#f29a28',u,v,7)
  }
 }
 for(let j=0;j<18;j++){
  const x=13+j*74
  box('#863e36',x,385,26,121)
  box('#e0994e',x+3,385,16,121)
 }
 box('#763434',0,396,1280,38)
 box('#f5b266',0,385,1280,28)
 box('#ffe49d',0,387,1280,11)
 for(let j=0;j<73;j+=1){
  const x=j*18
  const y=n=>21+Math.cos(n*Math.PI/342)*23
  line('#70402f',x,y(x),x+18,y(x+18),5)
  if(j%4===0){
   const v=[g.w.bright,'#ff6668','#ffad1d',g.w.deep,'#ffbb78'][j%5]
   c.fillStyle=v;c.beginPath();c.moveTo(x-21,y(x-21));c.lineTo(x+21,y(x+21));c.lineTo(x,y(x)+39);c.fill()
   if(g.ready.every(Boolean))star(x,y(x)+14,9,'#fff5a3')
  }
 }
 return cv
}

function paperTea(g){
 const painter=world.teaPortrait?world:flatWorld(document.createElement('canvas'),true)
 const layers=g.seats.map(a=>{
  const tile=document.createElement('canvas')
  tile.width=60;tile.height=62
  return tile
 })
 const lamp=document.createElement('canvas')
 lamp.width=lamp.height=144
 portPixels(lamp.getContext('2d'),null,null,72,123,{lamp:g.i+1})
 const tray=document.createElement('canvas')
 tray.width=1280;tray.height=720
 const c=tray.getContext('2d'),{box,oval,line,star}=teaInk(c)
 const ink='#642f32',cedar='#b96637',cream='#fff4cc',white='#fffdf2',gold='#ef912e'
 box(ink,0,462,1280,258)
 box(g.w.floor,0,468,1280,231)
 for(let j=-1;j<17;j++){
  const x=j*84
  box(cream,x,468,41,221)
  for(let v=472;v<682;v+=41){
   box(cream,x,v,84,20)
   box(white,x,v,41,20)
  }
  oval(cream,x+21,702,41,21)
  oval(gold,x+21,707,7)
 }
 box(ink,0,680,1280,14)
 for(let x=9;x<1281;x+=32)box(gold,x,684,19,5)
 for(const a of g.seats){
  const x=640+100*a.x
  oval('#8f5732',x,508,56,26);oval(a.china,x,505,51,23);oval(white,x,504,45,17)
 }
 for(const [j,[x,z]] of teaSet.spots.entries()){
  const [u,v]=teaSet.place(x,1.28,z)
  oval(cedar,u,v+4,117,55);oval(cream,u,v-1,112,51)
  oval(g.ready[j]?teaSet.palette[j]:'#977668',u,v-1,108,48);oval(white,u,v-2,101,43)
  if(g.ready[j]){
   oval('#ad683c4c',u,v,88,34)
   c.drawImage(dayPlans.card(g.v.steps[j].id),u-111,v-185,222,222)
  }else{
   box('#cb874a',u-62,v-33,124,66);box('#ffefb5',u-59,v-31,118,60)
   for(const h of [-1,1])line('#af6638',u+57*h,v-29,u,v+5)
   oval(g.w.bright,u,v+4,16);star(u,v+4,8,white)
  }
 }
 for(const u of [68,1212]){
  oval(ink,u,472,49,47);oval(g.w.deep,u,470,43,42)
  box(gold,u-26,416,52,21)
  for(let j=-1;j<=1;j++){
   const x=u+j*29,v=339+Math.abs(j)*34
   line('#155e46',u,419,x,v,7)
   for(let i=0;i<5;i++)oval(white,x+15*Math.sin(i*1.257),v+16*Math.cos(i*1.257),13)
   oval(gold,x,v,11)
  }
 }
 function paint(ctx,clock,moods){
  const {box,oval,heart}=teaInk(ctx)
  ctx.imageSmoothingEnabled=false
  for(const x of [70,1210]){
   box(ink,x-12,0,24,510)
   box(cedar,x-8,0,15,510)
   for(let j=0;j<4;j++)box(gold,x-16,j*135+12,32,13)
   ctx.drawImage(lamp,x-91,80,182,182)
  }
  for(const [i,a] of g.seats.entries()){
   const x=640+a.x*100
   const {time,motion}=moods[i]
   oval(ink,x,429,145,164)
   oval(cedar,x,426,138,156)
   oval(a.china,x,439,124,131)
   const tile=layers[i]
   painter.teaPortrait(tile.getContext('2d'),a.look,time,motion)
   const zoom=a.look.items?.[0]?.theme==='roles'?8:8.5
   ctx.drawImage(tile,x-30*zoom,521-55*zoom,60*zoom,62*zoom)
  }
  ctx.drawImage(tray,0,0)
  for(const [i,a] of g.seats.entries()){
   const {lift,taste,order}=moods[i]
   const u=640+a.x*100,v=449-66*lift-15*taste
   const pet=hideaways[a.look.little]
   const hues=pet?.colors
   const paw=hues?hues[[5,6,7].includes(pet.index)?1:pet.index===8?4:0]:a.look.avatar?.skin||'#ffcb94'
   const sleeve=hues?.[3]||a.look.items?.[1]?.trim||a.look.jacket||a.look.avatar?.shirt||a.china
   const {line}=teaInk(ctx)
   for(const h of [-1,1]){
    const x=u+78*h,y=431-9*lift
    for(let j=0;j<2;j++){
     const color=j?sleeve:ink
     line(color,u+58*h,408,x,y,j?31:41)
     line(color,x,y,u+40*h,v,j?28:39)
     oval(color,x,y,j?16:21)
    }
    oval(gold,u+56*h,v*.61+y*.39,16,17)
   }
   if(order&&lift>.03){
    oval(ink,u,v,58,13);oval(cream,u,v-3,58,13)
    ctx.drawImage(dayPlans.card(g.v.steps[order-1].id),u-55,v-97,110,110)
   }else{
    box(ink,u-36,v-27,72,59)
    box(a.china,u-31,v-27,62,52)
    oval(cream,u,v+25,31,7)
    box('#ffe4aa',u-31,v+12,63,12)
    oval(ink,u,v-25,38,14);oval(cream,u,v-26,36,12);oval(cedar,u,v-26,29,8)
    heart(u,v,10,cream)
   }
   for(const h of [-1,1]){
    oval(ink,u+40*h,v,16,19)
    oval(paw,u+40*h,v-2,13,15)
    oval('#ffb38b',u+39*h,v+2,5,4)
   }
  }
  ctx.imageSmoothingEnabled=true
 }
 return {paint,dispose(){}}
}

function teaFrame(c,g,clock,moods){
 const {star,heart,oval,line}=teaInk(c)
 const time=clock.actorTime
 // Curling steam and happy crumbs respond to the lift of each teacup.
 for(const [i,a] of g.seats.entries()){
  const {time:t,lift,taste,joy,order}=moods[i]
  const x=640+100*a.x
  if(!order||lift<.03){
   for(let p=0;p<3;p++){
    const f=(.38*p+t*.434)%1
    const radius=2.55+f*4.16
    const y=414-lift*43-40*f
    oval('rgba(255,255,240,'+(.6-.48*f)+')',x+9*Math.sin(f*6.28+p)+(p-1)*6,y,radius,radius*1.234)
   }
  }
  if(joy>.001){
   for(let j=0;j<3;j++){
    const u=(i===2||!g.duo&&i===1?-1:1)*(114+j*26)
    heart(x+u,249-j*41-44*joy,joy*(j%2?24:17),'#943048')
    heart(x+u,248-j*41-44*joy,joy*(j%2?21:15),'#ff7285')
   }
  }
  if(taste>.02)for(const h of [-1,1])star(x+h*72,342+h*31,17*taste,'#fff498',4)
 }
 for(const [j,[x,z]] of teaSet.spots.entries()){
  const [u,v]=teaSet.place(x,1.28,z)
  if(g.shared&(1<<(j+1))){
   star(u-72,v+31,24,'#be7222')
   star(u-72,v+31,21,'#ffda3e')
   star(u-76,v+25,8,'#fff4d7',4)
  }
 }
 if(g.celebrate){
  for(let j=0;j<23;j++){
   const x=(j*197+time*11)%1270,y=22+((j*81+time*22)%311)
   const v=['#ffb73d','#ffef99','#fff4c6','#ff8f79'][j%4]
   star(x,y,5+(j%5)+2*Math.cos(time*2.41+j),v,4)
  }
 }
 if(g.spirit){
  const x=g.duo?823:643
  const y=144+(clock.calm?0:Math.sin(time*3)*7)
  c.drawImage(g.spirit,x-79,y-78,158,158)
 }
 for(let j=0;j<7;j++){
  const x=29+j*209
  const v=25+Math.cos(x*Math.PI/342)*23
  oval('#cf5f383f',x,v,16)
  oval('#ffcf38',x,v,8);oval('#fff5a0',x-2,v-2,5)
  line('#fffadeb8',x-11,v,x+11,v,1.6)
 }
}
