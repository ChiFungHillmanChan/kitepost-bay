// The shelf is the same size at every viewport. The camera records a
// full model, with wings, lids and a tiny reflected light in each eye.
const guestFrames=(()=>{
 function page(w,h){
  const a=document.createElement('canvas');a.width=w;a.height=h;return a
 }
 function portrait(n){
  return '<div class="friendWindow"><canvas id="guestLens" width="960" height="428" role="img" aria-label="'+who(n)+' · '+t(n.hint,n.clue)+'"></canvas></div>'
 }
 function sculpt(n,build,mirror,dispose){
  const stage=new T.Scene,lens=new T.OrthographicCamera(-84/44.55,84/44.55,84/44.55,-84/44.55,.1,30)
  const h=56/43.72,light=new T.DirectionalLight('#fff3d6',2.961)
  light.position.set(-4.216,6.11,6.251)
  lens.position.set(0,h+1.959,10)
  lens.lookAt(0,h,0)
  stage.add(light,new T.HemisphereLight('#fffafd','#ecc7e9',1.919))
  const shells=[],eyes=[]
  const pivotAt=(x,y,z,draw,pose)=>{
   const children=[]
   const eyelid=(v,fn)=>{
    const lid=build(fn)
    eyes.push({lid,v});children.push(lid)
   }
   const group=build(k=>{
    const old=kit.eyelid
    kit.eyelid=eyelid
    try{draw()}finally{kit.eyelid=old}
   })
   group.position.set(x,y,z)
   for(const child of children)group.add(child)
   stage.add(group)
   shells.push({group,pose})
  }
  let kit
  const root=build(k=>{kit={...k,pivotAt};fieldCreature(kit,n)})
  dispose(root)
  return {
   image(t,calm){
    for(const {group,pose} of shells)pose(group,t,calm)
    for(const {lid,v} of eyes){
     lid.scale.y=n.mood.eye
     lid.position.y=v*(1-n.mood.eye)
    }
    const gl=mirror(560,560)
    if(!gl||gl.getContext().isContextLost())return
    gl.render(stage,lens)
    return gl.domElement
   },
   dispose(){for(const {group} of shells)dispose(group)}
  }
 }
 function pixels(n){
  const canvas=page(168,168),pen=canvas.getContext('2d')
  const frames={actor:page(168,168).getContext('2d')}
  portPixels(pen,null,null,84,140,{guest:n},frames)
  return {
   image(t,calm){
    pen.clearRect(0,0,168,168)
    frames.paint(pen,t,calm)
    return frames.actor.canvas
   },
   dispose(){}
  }
 }
 // Vector drawing at postcard size, also used for the three tabletop toys.
 function brushes(c){
  function dot(x,y,a,b,f,r=0,l=0,s='#613342'){
   c.beginPath();c.ellipse(x,y,a,b,r,0,Math.PI*2)
   if(f){c.fillStyle=f;c.fill()}
   if(l){c.lineWidth=l;c.strokeStyle=s;c.stroke()}
  }
  function box(x,y,w,h,f,r=0,l=0,s='#613342'){
   c.beginPath()
   if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
   if(f){c.fillStyle=f;c.fill()}
   if(l){c.lineWidth=l;c.strokeStyle=s;c.stroke()}
  }
  function path(d,f,l=0,s='#613342'){
   const p=new Path2D(d)
   if(f){c.fillStyle=f;c.fill(p)}
   if(l){c.lineWidth=l;c.strokeStyle=s;c.stroke(p)}
  }
  function at(x,y,fn,r=0,k=1){
   c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);fn();c.restore()
  }
  function heart(x,y,f,s=1){
   at(x,y,()=>path('M0 14 C-40 -9 -9 -28 0 -12 C9 -28 40 -9 0 14',f,2.4,'#fff8d6'),0,s)
  }
  function star(x,y,f,s=1){
   at(x,y,()=>path('M0 -21 L7 -8 L22 -6 L11 5 L14 20 L0 12 L-14 20 L-11 5 L-22 -6 L-7 -8 Z',f,2.4,'#fff8d6'),.161,s)
  }
  return {c,dot,box,path,at,heart,star}
 }
 function shelf(n,play,tone){
  const image=page(960,428),c=image.getContext('2d'),{box,dot,path,at,star}=brushes(c)
  const x=play?259:480,water=windowGuests.lake(n)
  const green='#217d67',glow='#ffeca7',biscuit='#b86b3e',milk='#fff7d9'
  const sky=c.createLinearGradient(0,0,0,240)
  sky.addColorStop(0,'#62cfe4');sky.addColorStop(.91,'#feffc9')
  box(0,0,960,428,sky)
  dot(683,64,57,57,'#fff3aa')
  for(const [u,y,k] of [[69,47,.98],[811,131,1],[563,112,.62],[328,141,.94]])at(u,y,()=>{
   for(const [a,b,r] of [[0,0,37],[51,11,29],[-27,13,23],[-63,15,17]])dot(a,b,r,r,'#fffbe0')
   box(-87,12,178,22,'#fffbe0',13)
  },0,k)
  for(let i=0;i<11;i++){
   const p=i*103,r=57+17*Math.cos(i*1.79)
   dot(p,262,r*1.729,r*1.96,i%2?'#8fcab8':'#84bcad')
   for(let j=0;j<3;j++){
    const u=p+j*23,y=205-(j*17+i*37)%65
    box(u,y,22,109,j===1?'#ffd690':'#fff2be',4)
    for(let q=0;q<3;q++)box(u+4,y+7+q*13,14,7,'#61b2ba',1)
   }
  }
  box(0,214,960,54,'#64cfce')
  for(let i=0;i<21;i++)box((i*279)%961,216+(i*51)%29,i%3?37:68,4,'#d5fdea',2)
  box(0,116,960,15,'#b67b49')
  box(0,115,960,10,'#fff0b0')
  for(const u of [96,473,852]){
   const p=u===473&&!play?655:u
   box(p-5,-2,26,284,'#af6644')
   box(p-5,-2,18,284,'#ffcc71')
   box(p-5,-2,6,284,'#fff1a2')
  }
  // The glass dome's round frame and two hanging catches.
  path('M-4 258 Q-3 75 165 -3 H-4 Z M964 258 Q963 75 795 -3 H964 Z',green,18,'#105855')
  for(const q of [-1,1])at(q<0?0:960,0,()=>{
   if(q>0)c.scale(-1,1)
   path('M6 246 Q10 63 207 -7',null,16,'#ffcf75')
   box(152,0,5,68,biscuit)
   dot(154,40,11,11,'#ff7055')
   star(154,71,'#ffb525',.94)
  })
  for(let i=0;i<36;i++){
   const u=i*28,h=21+13*Math.sin(i*2.12)
   dot(u,259,30,h+21,'#4da66c')
   dot(u,247,20,h+13,i%2?'#88c853':'#aed55b')
   dot(u,234-h,9,8,i%3===2?'#ff9880':'#fff99f')
  }
  box(0,251,960,38,'#ca783f',3)
  box(0,250,960,15,'#fff1ad',4)
  box(0,279,960,171,'#ffdb8a')
  for(let i=0;i<12;i++){
   box(i*156%1002,292+i*41%133,84,6,'#f9b461',5)
   box(i*278%1009,297+i*47%131,63,4,'#ffe7aa',4)
  }
  for(const side of [-1,1])at(side>0?934:26,258,()=>{
   if(side>0)c.scale(-1,1)
   box(-36,-16,101,84,'#a34a3a',24)
   box(-24,-17,80,74,'#e76c4d',19);box(-49,-33,123,32,'#ff9952',11)
   for(let i=0;i<9;i++){
    const u=i*19%85-32,y=-47-i*17%77
    dot(u,y,20,61,i%2?'#1f8561':'#95bd39',.35+i*1.4)
    if(i%3===0){
     for(let q=0;q<6;q++)dot(u+18*Math.cos(q*1.047),y-19+19*Math.sin(q*1.047),14,14,i%4?'#fff9d1':'#ff9f8d')
     dot(u,y-19,13,13,'#ffb12f')
    }
   }
  })
  // Stitched cushion. The piping keeps the child's selected cloth visible
  // as a band on a pond as well as on a dry pillow.
  dot(x,373,213,42,'#d6813e')
  box(x-197,304,394,92,tone,52,7,'#8d4c3c')
  dot(x,343,198,46,tone,0,5,'#fff2a8')
  dot(x,329,193,49,water?'#a1fcff':tone)
  for(let i=-5;i<=5;i++)dot(x+31*i,373-i*i*.57,6,4,milk,-i*.047)
  if(water){
   dot(x,325,182,42,'#39c3d9')
   for(let i=0;i<7;i++)box(x-141+37*i,336+i*7%19,39,6,'#c5ffef',4)
  }
  c.save();c.globalAlpha=.16
  dot(x,333,118,22,water?'#174c8c':'#72273a');c.restore()
  return image
 }
 function pose(n,t,calm,age,side=0){
  const phase=(t+.137*(n.i+1)+.556*n.d)%4.281
  const blink=calm?0:Math.max(0,Math.min(1,(.122-Math.abs(phase-1.725))/.079))
  const joy=age>=0&&age<1.251&&!calm?Math.sin(Math.PI*age/1.251)**2:0
  return {eye:1-.946*Math.max(blink,.36*joy),joy,
   turn:side+(calm?0:.132*Math.sin(t*1.721-.63)),jump:!calm&&age>=0&&age<.681?4*age*(.681-age)*.493:0}
 }
 function attach(note,g={}){
  const live=$('guestLens'),view=live.getContext('2d'),pen=brushes(view)
  const play=g.toy>=0,owner=S,chair=slot,water=windowGuests.lake(note)
  const n={...note,x:0,z:0,mood:{eye:1},social:true,base:-.153}
  const x=play?259:480,unit=n.shape==='bunny'||n.shape==='capy'?115:128
  const background=shelf(n,play,windowGuests.colours[g.tone??windowGuests.cloth(n)])
  let figure=world.windowLens?.(n)||pixels(n),last=0,stopped=false,next=0
  const active=()=>!stopped&&live.isConnected&&modal.open&&owner===S&&slot===chair
  live.dispose=()=>{if(!stopped){stopped=true;cancelAnimationFrame(next);figure.dispose()}}
  function draw(){
   if(!active())return
   const calm=S.calm,t=calm?0:(g.time||0),age=g.event==null?-1:t-g.event
   n.mood=pose(n,t,calm,age,play?.255:0)
   view.drawImage(background,0,0)
   let picture=figure.image(t,calm)
   if(!picture){
    figure.dispose();figure=pixels(n);picture=figure.image(t,calm)
   }
   const size=unit*168/44.55,bottom=334-(water?1:0)
   view.imageSmoothingEnabled=picture.width>168
   view.drawImage(picture,x-size/2,bottom-size*140/168,size,size)
   if(water){
    // A short broken ripple crosses the feet and makes the contact
    // point visible even when a frog or eel is in mid-bounce.
    view.save()
    const width=87+(calm?0:4*Math.sin(t*2.19))
    view.lineWidth=5;view.strokeStyle='#befffc';view.lineCap='round'
    for(const [a,b] of [[.014,.793],[.947,1.334],[2.094,3.28]]){
     view.beginPath();view.ellipse(x,333,width,12,0,a,b);view.stroke()
    }
    view.restore()
   }
   if(play)g.paint?.(pen,t,age,calm)
   if(windowGuests.close(n)||g.done){
    for(let i=0;i<3;i++){
     const sy=calm?0:8*Math.sin(t*1.713+i*1.62)
     pen.heart(x-151+i*42,91-(i%2)*29+sy,i===1?'#ff3e57':'#ff8291',i===1?1.206:.842)
    }
   }
   if(!calm&&age>0&&age<.914)for(let i=0;i<6;i++){
    const d=i%2?-1:1,h=Math.floor(i/2)
    pen.star(x+d*(83+h*27+102*age),231-h*43-125*age,'#ffbd21',Math.sin(age*Math.PI/.914)*.797)
   }
  }
  const tick=now=>{
   if(!active())return live.dispose()
   if(document.hidden||preferences.open||S.calm)last=now
   if(now-last>=1000/30){
    g.time=(g.time||0)+Math.min(.107,(now-last)/1000)
    last=now
    draw()
   }
   next=requestAnimationFrame(tick)
  }
  live.draw=draw
  draw()
  last=performance.now()
  next=requestAnimationFrame(tick)
  return live
 }
 return {portrait,attach,pose,sculpt,brushes}
})()
