// Six planes of scenery, from sky and moon to mist, kites and spell arcs.
// The skyline is painted once per flight. Its silhouette is an island clue.
function eveningFlight(w,phase,morning=false){
 const i=w.d-6,night=phase===2
 const skies=[
  ['#103154','#328690','#ffa975','#246563','#4d414f','#a8ed69'],
  ['#284886','#75b1da','#ffcfce','#83badd','#354780','#ebfaff'],
  ['#3b214e','#a63854','#ffad65','#ac4243','#562c48','#ffcc45'],
  ['#12367b','#176899','#7af3d8','#388db5','#244178','#94f9ef'],
  ['#532551','#c85561','#ffd873','#d75c47','#673553','#ffb94e'],
  ['#7155a5','#fa8db3','#ffdfa1','#dd75a1','#773752','#ffe5e4'],
  ['#113853','#258874','#ffd982','#449780','#195665','#9deb74'],
  ['#221947','#522f93','#ff5599','#5a42a0','#222458','#67ecff'],
  ['#282366','#6c52c6','#ffcdec','#a88dde','#4d4188','#ffe792'],
  ['#2d1945','#942e57','#ff7b40','#833453','#321f49','#ffbe39']
 ]
 const [top,mid,base,far,near,rim]=skies[i]
 const layer=document.createElement('canvas');layer.width=1320;layer.height=488
 const c=layer.getContext('2d')
 const gradient=c.createLinearGradient(0,0,0,474)
 gradient.addColorStop(0,morning?'#59bbe9':night?'#101332':top)
 gradient.addColorStop(.57,morning?'#c1f4fa':phase===1?'#e77679':night?top:mid)
 gradient.addColorStop(1,morning?'#ffe7a5':night?mid:base)
 c.fillStyle=gradient;c.fillRect(0,0,1320,488)
 let seed=7331+137*i
 const vary=()=>((seed=seed*16807%2147483647)/2147483647)
 const disc=(x,y,r,h,col,angle=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,angle,0,6.284);c.fill()}
 const block=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)}
 const face=(col,...points)=>{
  c.fillStyle=col;c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  c.closePath();c.fill()
 }
 // Thin rainbows of peach light behind the keeper's silk screen.
 for(let n=0;n<9;n++){
  disc(660,216,174+n*23,174+n*23,n%2?'#fff59b03':'#fffbb507')
 }
 const halo=c.createRadialGradient(665,183,13,660,212,338)
 halo.addColorStop(0,'#fffaf2db');halo.addColorStop(.48,rim+'80');halo.addColorStop(.94,rim+'00')
 c.fillStyle=halo;c.fillRect(216,0,890,488)
 const moonX=i%2?1140:180,y=109
 for(let k=0;k<3;k++)disc(moonX,y,64+24*k,64+24*k,'#fff0a111')
 disc(moonX,y,58,58,'#fff4c98f')
 disc(moonX,y,53,53,morning?'#ffe980':'#fff3bb')
 if(morning){
  for(let n=0;n<12;n++){
   const a=n*Math.PI/6
   disc(moonX+71*Math.sin(a),y+71*Math.cos(a),5,13,'#fff4ba',-a)
  }
 }
 if(!morning)for(const [dx,dy,r] of [[-31,5,9],[8,27,11],[-4,-31,5],[28,-3,14]])disc(moonX+dx,y+dy,r,r,'#ffbb6983')
 for(let j=0;j<128;j++){
  const x=vary()*1320,y=vary()*346,r=1+vary()*2
  if(morning){
   if(j%17===0){
    disc(x,y,69,17,'#fff8efb3');disc(x+23,y-9,38,18,'#fff8ef9b')
   }
   continue
  }
  disc(x,y,r,r,j%2?'#ffe69588':'#fff9d7b2')
  if(j%6===0)for(let s=0;s<2;s++)disc(x,y,1.15,r*3.68,'#fff4bbcd',s*1.57)
 }
 for(let j=0;j<13;j++){
  const u=vary()*1490-150,v=40+vary()*249
  block(u,v,121,4,'#ffd9b835')
  block(u+87,v+7,139,3,'#fff8cd28')
  disc(u+155,v-2,29,7,'#ffffcd29')
 }
 function lattice(x,y,col,k){
  for(let j=0;j<k;j++){
   const y0=y-j*41
   const a=45-5*j
   block(x-a*.62,y0,a*1.24,50,col)
   for(let q=-2;q<=2;q++)block(x+q*.205*a-1,y0+14,4,15,rim+'82')
   face(col,[x-a-14,y0-11],[x-a*.71,y0-5],[x,y0-28],[x+a*.71,y0-5],[x+a+14,y0-11],[x+a,y0+8],[x-a,y0+8])
   block(x-a,y0+7,2*a,3,rim+'78')
   for(let s of [-1,1])disc(x+s*a*.92,y0+17,5,8,'#f8a64b')
  }
  block(x-2,y-41*k-13,4,55,col);disc(x,y-41*k-10,6,6,rim)
 }
 // Distant mountains, slopes and a band of lit windows.
 for(let row=0;row<2;row++){
  const col=row?near:far
  for(let j=0;j<18;j++){
   const x=j*97-61+57*vary(),y=(row?341:275)-125*vary()
   if(i===1||i===9||i===4||i===3){
    const cut=i===9?43:3
    face(col,[x-171,502],[x-cut,y],[x+cut,y+4],[x+188,506])
    face(i===9?rim:'#fff4ecad',[x-cut,y-2],[x+cut,y+1],[x+cut+51,y+81],[x+10,y+59],[x-4,y+74],[x-31,y+47],[x-52,y+75])
    face('#24174e2b',[x,y+15],[x+cut+4,y+5],[x+192,506],[x-47,506])
    if(i===9)for(let k=0;k<10;k++)disc(x+57*vary()-26,y-76*vary(),2,8,rim+'b1',.39)
   }else if(i===8){
    const top=y+54+vary()*58
    for(let k=0;k<5;k++)disc(x+k*44,top+vary()*36,59,44,col)
    block(x,top+39,207,210,col)
   }else if(i===7||i===2){
    const v=y+41+(i===2?64:0)
    block(x-62,v,104,352,col)
    block(x-57,v-19,69,24,col)
    block(x-17,v-61,5,69,col)
    disc(x-15,v-61,4,4,rim)
    block(x-63,v,111,5,i===7?(j%2?rim:'#ff52a6'):rim+'a6')
    for(let b=0;b<6;b++)for(let a=0;a<5;a++)block(x-52+17*a,v+17+b*23,9,14,vary()>.49?rim+'9c':'#ffd19e15')
   }else{
    for(let k=0;k<4;k++)disc(x+22*k,y+72+17*vary(),72,67,col)
    block(x-49,y+101,146,219,col)
   }
  }
  if(!row){
   const fog=c.createLinearGradient(0,119,0,471)
   fog.addColorStop(0,mid+'00');fog.addColorStop(1,mid+'c5')
   c.fillStyle=fog;c.fillRect(0,119,1320,381)
  }
 }
 for(let n=0;n<4;n++){
  const x=[27,432,853,1277][n],y=[288,415,392,263][n]
  if(i===0){
   block(x-11,y-41,22,298,near)
   for(let k=0;k<3;k++){
    const a=y-143+k*51,b=64+k*23
    face(near,[x,a-73],[x+b,a+67],[x,a+43],[x-b,a+67])
    for(let j=0;j<4;j++)disc(x+(.5-vary())*b*1.37,a+vary()*25,4,5,rim+'9b')
   }
  }else if(i===1){
   for(let k=0;k<5;k++){
    const v=x+k*29-44,h=y+118+.014*(k-2)**2*1266
    face(far,[v,511],[v-9,h-128],[v+28,h-166],[v+49,h-106],[v+48,496])
    face(rim,[v-9,h-128],[v+28,h-166],[v+21,h-77],[v,511])
   }
  }else if(i===2||i===8)lattice(x,y+94,near,i===8?3:5)
  else if(i===3){
   for(const sign of [-1,1]){
    c.strokeStyle=near;c.lineCap='round';c.lineWidth=12
    c.beginPath();c.moveTo(x,555);c.quadraticCurveTo(x-18*sign,y+33,x+41*sign,y-66);c.stroke()
    for(let j=0;j<6;j++)disc(x+35*sign+26*Math.cos(j),y-66+14*Math.sin(j),57,13,near,-.31+j*.58)
   }
  }else if(i===5){
   block(x-12,y-87,24,383,near)
   for(let a=0;a<3;a++)disc(x,y-77,79-19*a,79-19*a,a%2?far:near)
   for(let j=0;j<6;j++)disc(x+62*Math.cos(j),y-77+62*Math.sin(j),9,14,rim,j)
  }else if(i===6){
   for(let j=0;j<4;j++){
    const u=x+(j-2)*28
    for(let l=0;l<7;l++){
     block(u,y+171-62*l,14,58,near)
     block(u-2,y+165-62*l,18,6,far)
     disc(u+22*(l%2?1:-1),y+167-62*l,32,6,rim+'67',-.471*l)
    }
   }
  }else if(i===7){
   block(x-21,y-91,42,443,near)
   block(x-54,y-88,108,42,near)
   for(let j=-1;j<=1;j++)block(x+28*j-5,y-82,10,27,j?'#f95fa1':rim)
   block(x-4,y-157,8,84,near);disc(x,y-158,10,10,rim)
  }else if(i===9){
   block(x-44,y-18,88,330,near)
   block(x-56,y-38,112,32,near)
   for(let j=-2;j<3;j++)block(x-9+23*j,y-54,18,36,near)
   for(let j=-1;j<2;j++)block(x-5+21*j,y+8,10,26,'#ffdc51')
  }
 }
 if(i===4){
  // The viaduct passes behind the players.
  c.lineWidth=26;c.strokeStyle=near
  for(let j=0;j<6;j++){
   c.beginPath();c.arc(j*245,485,119,Math.PI,Math.PI*2);c.stroke()
   block(j*245+109,364,26,142,near)
  }
  block(0,342,1320,31,near);block(0,352,1320,4,rim)
 }
 return layer
}

function rescueArt(cv,state,show,ms){
 const c=cv.getContext('2d')
 const {actors,w}=show
 const time=S.calm?0:(ms-show.clock)/1000
 const home=state.phase==='home'
 const s=Math.sin,a=Math.cos
 const slide=(n,l)=>s(n+time*l)
 const gold='#ffd05d',warm='#ff7547',mint='#7dffeb',ice='#46cfff',milk='#fffee4',night='#272443'
 const swatches=[warm,ice],twins=[gold,mint],deep=['#8b2946','#2a3f8d']
 const disc=(u,v,r,h,col,turn=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(u,v,r,h,turn,0,Math.PI*2);c.fill()}
 const path=(fill,...points)=>{
  c.beginPath()
  points.forEach(p=>c.lineTo(...p));c.closePath()
  c.fillStyle=fill;c.fill()
 }
 const brush=(color,width)=>{c.lineWidth=width;c.strokeStyle=color;c.lineCap='round';c.stroke()}
 const sun=(x,y,r,col)=>{
  const tint=c.createRadialGradient(x,y,0,x,y,r)
  tint.addColorStop(0,col+'b9');tint.addColorStop(.47,col+'67');tint.addColorStop(1,col+'00')
  c.fillStyle=tint;c.fillRect(x-r,y-r,r*2,r*2)
 }
 const spark=(x,y,r,col)=>{
  path(col,[x-r*.91,y],[x-r*.204,y-r*.281],[x,y-r*1.364],[x+r*.207,y-r*.282],[x+r*.912,y],[x+r*.191,y+r*.266],[x,y+r*1.35],[x-r*.186,y+.31*r])
 }
 const actor=(j,x,y,width)=>{
  const doll=actors[j].firstChild
  const small=doll.width<=144,pixel=doll.width<80
  const scale=width*(pixel?1.121:1)
  const h=scale*doll.height/doll.width
  c.save()
  c.imageSmoothingEnabled=!small
  c.shadowColor='#24133e87';c.shadowBlur=10;c.shadowOffsetY=9
  c.drawImage(doll,x-scale/2,y-h*(pixel?.877:.913),scale,h)
  c.restore()
 }
 show.back??=eveningFlight(w,show.sky)
 c.drawImage(show.back,0,0)
 // Three wisps pass at different heights and lengths. High contrast
 // stance and shadow stay readable when still motion is preferred.
 for(let j=0;j<37;j++){
  const x=((j*433.4+(j%3+1)*21*time)%1650)-173,y=(j*271)%395+17
  if(j%4===1)spark(x,y,5+3*slide(j,3),milk)
  else disc(x,y,33*(1+j%5),1+j%2,j%4?'#ffeeb62c':'#ffffff27')
 }
 const blast=home?0:Math.min(1,Math.max(0,(ms-show.burst)/767))
 const lift=7*slide(.3,2.61)
 const center=[660,186+lift]
 // A brass and pearl clock around the guardian loses one ink seal per word.
 for(let j=0;j<3;j++){
  c.beginPath();c.arc(...center,173+j*23,0,6.284)
  if(j===1)c.setLineDash([12,9])
  brush(j===2?'#fff2ae81':'#fff3c462',j===2?3:5)
  c.setLineDash([])
 }
 for(let j=0;j<18;j++){
  const angle=j*.349+.024*time
  const u=center[0]+219*s(angle),v=center[1]+219*a(angle)
  disc(u,v,7,7,'#e6a759');disc(u,v,5,5,milk)
 }
 disc(660,451,275,23,'#24143855')
 const flare=home?mint:'#773579'
 sun(660,182,241,flare)
 if(!home){
  for(let j=0;j<14;j++){
   const angle=time*.423+j*.448
   const x=660+(206+13*s(time*2+j))*a(angle),y=center[1]+149*s(angle)
   for(let k=0;k<4;k++)disc(x-k*6,y+4*slide(j+k,2),12-k*2,10-k*2,['#27143fb4','#58244bcd','#321c5184','#542d795b'][k])
   disc(x+4,y+slide(j,2)*4,3,2,'#f03283')
  }
 }
 actor(0,660,392+lift-(home||S.calm?0:39*s(blast*Math.PI)),401)
 // Dip a string from each rider's own skyboard to a handmade kite.
 for(let p=0;p<2;p++){
  const sign=p?1:-1,x=660+sign*378,y=375+slide(1+p,2.46)*8
  const kx=x+sign*(161+slide(p,1.63)*19),ky=201+27*slide(p+1.62,1.968)
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(kx,y+17,kx,ky+71)
  brush('#34233f',7);brush(milk,4)
  for(let j=0;j<4;j++){
   disc(kx-sign*(j*7+3),ky+68+25*j,10,7,j%2?gold:swatches[p],-.452*sign)
   disc(kx-sign*(j*7+3),ky+66+25*j,4,4,milk)
  }
  for(const [radius,col] of [[86,night],[79,swatches[p]],[64,milk]]){
   path(col,[kx,ky-radius],[kx+radius*.91,ky],[kx,ky+radius*1.065],[kx-radius*.91,ky])
  }
  show.pattern??=lifeStyle().patch||S.festival?.patch||pennantPixels(w)
  for(const [j,cx] of show.pattern.entries()){
   c.fillStyle=cx||milk;c.fillRect(Math.round(kx)-28+(j%8)*7,Math.round(ky)-28+(j>>3)*7,7,7)
  }
  spark(kx,ky-56,9,milk)
  for(let j=0;j<7;j++)disc(x+sign*(66+j*36),y+30+4*slide(p+j,2.31),54-j*2,8-j*.84,[twins[p],swatches[p]][j%2]+'8c')
  // Lacquered skiff with a tapered paper prow and lit wave motif.
  path(night,[x-148,y-11],[x-121,y+5],[x+128,y+4],[x+147,y-11],[x+111,y+36],[x,y+54],[x-109,y+37])
  path(swatches[p],[x-133,y+1],[x-112,y+11],[x+116,y+9],[x+131,y+4],[x+102,y+32],[x,y+46],[x-105,y+31])
  disc(x,y,123,16,deep[p]);disc(x,y-4,115,12,twins[p])
  for(let j=0;j<7;j++)disc(x-85+j*28,y+21,6,6,milk)
  const atBase=state.phase==='study'||home
  const ready=!atBase&&wingDone(state,p)
  if(ready||home)sun(x,y-77,178,twins[p])
  actor(p+1,x,y-2,293)
  const v=y+44
  disc(x,v,56,27,night);disc(x,v,51,22,deep[p])
  c.fillStyle=milk;c.font='900 26px ui-rounded,system-ui';c.textAlign='center'
  c.fillText((p?'◆ ':'● ')+'P'+(p+1)+(ready?' ✓':''),x,v+10,93)
  const bars=state.phase==='block'?nowWave(state).paths[p].length:state.phase==='spell'?nowWave(state).routes[p].length:1
  for(let j=0;j<bars;j++){
   const u=x-sign*(123+7*j),v=y-91-39*j
   const lit=home||ready||j<state.progress[p]
   disc(u,v,19,19,night);disc(u,v,15,15,lit?twins[p]:deep[p])
   if(lit)spark(u,v,9,deep[p])
   else disc(u,v,5,5,milk)
  }

  if(state.phase==='block'||state.phase==='cast'){
   const u=x-144*sign,v=y-143
   const full=ready||state.phase==='cast'
   const gem=full?twins[p]:swatches[p]
   c.beginPath();c.moveTo(u-42,v-34);c.lineTo(u,v-49);c.lineTo(u+42,v-34)
   c.quadraticCurveTo(u+44,v+19,u,v+56);c.quadraticCurveTo(u-44,v+21,u-42,v-34)
   c.closePath();c.fillStyle=deep[p]+'da';c.fill();brush(night,13);brush(gem,8)
   if(full)spark(u,v,24,gem)
   else{
    c.fillStyle=milk;c.font='1000 49px system-ui';c.fillText(rescueGlyph[nowWave(state).paths[p][state.progress[p]]],u,v+13,62)
   }
  }
 }
 if(!S.calm)for(const effect of show.pulses){
  const p=effect.p,sg=p?1:-1
  const snap=effect.phase==='cast',rad=660+sg*336
  const f=Math.max(0,Math.min(1,(ms-effect.at)/565))
  const curve=h=>[rad-sg*309*h,245-129*s(Math.PI*h)-54*h]
  for(let j=0;j<12;j++){
   const [u,v]=curve(Math.max(0,f-j*.018))
   disc(u,v,(12-j)*(snap?1.91:1),12-j,twins[p])
  }
  sun(...curve(f),snap?93:55,twins[p])
  spark(...curve(f),snap?42:22,milk)
 }
 if(home||!S.calm&&blast<1){
  for(let j=0;j<28;j++){
   const f=home?.65+.25*slide(j,1.522):blast
   spark(660+(181+238*f)*a(j*.672),205+(82+117*f)*s(j*.672),home?12+6*slide(j,3):26*(1-f),[milk,mint,gold][j%3])
  }
 }
 // A real silhouette of the rescued friend's lantern on the pier.
 show.lamp??=(()=>{
  const cv=document.createElement('canvas')
  cv.width=cv.height=144
  portPixels(cv.getContext('2d'),null,null,72,123,{lamp:state.i+1})
  return cv
 })()
 sun(660,419,home?120:67,gold)
 c.fillStyle='#482648';c.fillRect(603,464,114,24)
 c.fillStyle='#f3a53d';c.fillRect(606,463,108,14)
 c.drawImage(show.lamp,603,357,114,114)
}
