// Star Pier. Shared ride rails, seat positions and time in metres/seconds.
// The deck and trestles are painted once. Only vehicles and water are live.
function starPierBrushes({box,oval,edge,line,soft,shape,shine,shadow,star,sprite,passenger,
 ctx,foothills,pixelPalm,boat,flower,bush,pixelBalloons,shell}){
 const {sin,cos,PI,abs,round,min,max}=Math
 const plum='#482f52',ink='#25375a',honey='#ffbe39',cream='#fff2c2',white='#fffef3'
 const brown='#905344',wood='#ce764a',coral='#ef4858',pink='#ff8c96',wine='#ab3556'
 const blue='#3879bb',navy='#275882',teal='#15838b',mint='#5dd6c8',ice='#cafbfa'
 const lights=[],cars=[],duckFrames=[]
 let hull,bow,sail
 const project=({x,y,z})=>[round(14*x),round(z*10-y*11)]
 function place(image,x,y,angle=0,size=1){
  const c=ctx()
  c.save();c.translate(round(x),round(y));c.rotate(angle);c.scale(size,size)
  c.imageSmoothingEnabled=false;c.drawImage(image,-image.width/2,-image.height/2);c.restore()
 }
 function tile(w,h,draw){
  return sprite(w,h,()=>{ctx().translate(w/2,h/2);draw()})
 }
 function disc(x,y,r,fill,trim=ink){
  oval(x,y,r,r,trim);oval(x,y,r-1,r-1,fill)
 }
 function lamp(x,y,on){
  if(on)oval(x,y,5,5,'#ffdc4b42')
  disc(x,y,3,on?honey:'#b4dae4',plum);box(x-1,y-1,2,2,on?white:ice)
 }
 function bollard(x,y,paint){
  shadow(x,y,6,2);edge(x-3,y-14,7,15,cream,brown)
  box(x-2,y-12,5,5,paint);box(x-2,y-4,5,3,paint)
  edge(x-4,y-16,9,5,cream,brown);box(x-2,y-15,4,1,white)
 }
 function bridge(){
  // Landing stays west of the luggage / plane plate at (5,17).
  box(-405,177,451,7,brown)
  for(let j=0;j<41;j++){
   const x=-405+j*11
   edge(x,149,12,32,j%2?'#ffcd86':'#ffda92',wood);box(x+1,150,1,29,cream)
   for(const y of [152,176])box(x+4,y,2,2,brown)
  }
  for(const y of [150,181]){
   line(-405,y-7,42,y-7,brown,3);line(-405,y-7,42,y-7,cream)
   for(let j=0;j<15;j++)bollard(42-j*32,y,j%2?blue:mint)
  }
  for(let u of [10,-54]){
   edge(u-1,118,4,23,wood,brown)
   shape(u,118,[[0,0],[-23,2],[-18,9],[-23,16],[0,14]],navy)
   shape(u,119,[[-1,0],[-21,2],[-16,8],[-21,14],[-1,12]],teal)
   star(u-10,126,honey);shine(u-11,125)
   box(u-4,119,2,12,white)
  }
  for(let u of [19,27]){
   line(u,159,u-5,164,blue,3);line(u-5,164,u,169,blue,3)
  }
 }
 function starBadge(x,y,r,color){
  const points=k=>Array.from({length:10},(_,i)=>{
   const a=i*PI/5,l=k*(i%2 ? .53 : 1)
   return [round(l*sin(a)),round(-l*cos(a)*.74)]
  })
  shape(x,y+2,points(r+2),wood);shape(x,y,points(r+1),white)
  shape(x,y,points(r-1),color);box(x-4,y-3,3,2,cream)
 }
 function jetty(){
  soft(-2,163,564,124,18,'#278ca5')
  soft(-1,158,562,126,15,navy)
  soft(0,157,560,124,14,'#4da4bf')
  for(let u=16;u<559;u+=24)edge(u,266,11,23,teal,navy,2)
  soft(0,153,560,123,12,cream)
  for(let i=0;i<46;i++){
   const x=4+i*12
   box(x,156,12,116,i%2?'#ffe7b9':'#ffedc4');box(x,156,1,116,'#f9daa6')
   for(let y of [161,265])box(x+5,y,2,1,'#ca966b')
  }
  // Pale promenade, two boarding bays, and a clear central return lane.
  soft(12,183,536,64,26,'#f1b778');soft(12,181,536,64,26,white)
  soft(16,184,528,58,24,'#92e0e2');soft(20,187,520,52,22,'#c8f3ed')
  for(let j=0;j<31;j++){
   const x=39+16*j,y=186+(j%2?4:2)
   box(x,y,7,2,white);box(x,424-y,7,2,white)
  }
  for(const [x,f] of [[140,pink],[420,'#ffd363']]){
   oval(x,176,47,25,white);oval(x,175,43,23,f);oval(x,175,37,20,'#fff5db')
   for(const i of [-1,1]){
    line(x+i*15,177,x+i*5,170,f,3);line(x+i*15,184,x+i*5,177,f,3)
   }
  }
  for(const [w,f] of [[61,white],[55,mint],[47,'#96e6ed']])box(280-round(w/2),131,w,147,f)
  for(let j=0;j<16;j++)box(257,133+j*9,46,1,'#72c9de')
  edge(253,122,54,5,cream,brown)
  for(const x of [253,280,307])bollard(x,133,teal)
  for(const [r,f] of [[52,white],[48,blue],[46,mint],[42,ice]])oval(280,210,r,round(.69*r),f)
  starBadge(280,211,30,honey)
  for(const i of [-1,1]){
   for(const [u,v] of [[55,200],[201,224]])star(u+(i>0?300:0),v,white)
   for(const x of [280+67*i,280+173*i]){
    shadow(x,266,20,3);bush(x,261);flower(x-5,265,coral);flower(x+2,265,honey)
   }
  }
  for(let y=275;y<634;y+=8)edge(252,y,57,9,'#ffe1a3',wood)
  for(const s of [-1,1]){
   edge(278+s*30,270,5,365,cream,brown)
   for(let j=0;j<14;j++)bollard(280+30*s,274+j*28,blue)
  }
  for(let j=0;j<2;j++){
   const y=245+7*j
   line(273,y,280,y+4,navy,3);line(280,y+4,287,y,navy,3)
  }
  for(const x of [10,550]){pixelPalm(x,157);pixelPalm(x,267)}
 }
 function bay(x){
  soft(x-126,27,252,125,31,navy);soft(x-125,22,250,128,29,cream)
  soft(x-121,24,242,122,27,'#72e2d9');soft(x-118,27,236,116,25,'#3cc0d7')
  soft(x-113,30,226,102,25,'#38b4cf')
  for(let i=0;i<42;i++)box(x-99+i*41%195,34+i*17%102,4+i%9,1,i%2?'#74d9de':'#2ba4bd')
 }
 function station(x,f){
  // Keep the centre of the loading platform unobstructed for boarding.
  soft(x-86,137,172,24,9,brown);soft(x-86,135,172,24,9,white)
  box(x-82,140,164,11,f)
  for(let j=-7;j<=7;j++)if(abs(j)>=3){
   edge(x+j*11-4,138,10,16,cream,wood);box(x+j*11-3,140,8,6,f)
  }
  for(let j=0;j<3;j++)edge(x-27+j*2,150+j*4,54-j*4,5,cream,wood)
  for(let i of [-1,1]){
   bollard(x+i*29,156,coral)
   bollard(x+i*88,154,blue)
  }
 }
 function rail(){
  const n=288,strip=[]
  for(let i=0;i<n;i++){
   const p=pierRail(i/n),[x,y]=project(p),{right}=railFrame(p)
   const point=k=>project({x:p.x+right[0]*k,y:p.y+right[1]*k,z:p.z+right[2]*k})
   strip.push({x,y,back:point(-.42),front:point(.42),floor:round(p.z*10)+6})
  }
  // Shadow bands and a row of flanged steel trestles.
  for(let i=0;i<n;i+=12){
   const {x,y,floor}=strip[i]
   shadow(x,floor,11,4)
   if(floor-y>18)for(const s of [-1,1]){
    line(x,y+4,x+s*9,floor,navy,3);line(x+1,y+4,x+1+s*9,floor,mint)
   }
   edge(x-3,y,7,floor-y+1,teal,navy);box(x-2,y+1,2,floor-y,mint)
   edge(x-6,floor-5,13,6,cream,navy);box(x-5,floor-2,11,2,'#67b9c5')
   edge(x-5,y+2,11,5,honey,navy)
  }
  // The elevated turn crosses the lower return rails. Paint in depth order.
  for(const [start,end] of [[122,n],[0,122]]){
   for(let i=start;i<end;i+=3){
    const {back:u,front:v}=strip[i]
    line(...u,...v,plum,4);line(u[0]+1,u[1],v[0]+1,v[1],cream,2)
   }
   for(const [color,width,off] of [[plum,5,-1],[wine,4,0],[coral,3,-1],['#ffb687',1,0]]){
    for(let i=start;i<end;i++)for(const side of ['back','front']){
     const [x,y]=strip[i][side],[u,v]=strip[(i+1)%n][side]
     line(x+off,y+off,u+off,v+off,color,width)
    }
   }
   for(let i=start;i<end;i+=8){
    const [x,y]=strip[i].front
    lights.push([x,y]);box(x-1,y-1,3,3,honey);box(x,y-1,1,1,white)
   }
  }
 }
 function davits(){
  for(const s of [-1,1]){
   const u=420+s*72
   shadow(u,137,15,4)
   for(const [dx,f,k] of [[-5,ink,10],[-4,navy,8],[-3,'#53bace',4],[-3,ice,1]])
    line(420+dx,24,u+dx,131,f,k)
   edge(u-9,124,19,14,coral,plum,2);edge(u-10,128,21,5,cream,brown)
   line(u,124,u,62,brown,2)
   shape(u,60,[[0,0],[s*25,6],[0,13]],coral)
   box(u+4*s,64,2,6,cream)
  }
  edge(411,9,19,21,plum,ink);disc(420,25,12,honey,plum);disc(420,25,8,blue)
  star(420,25,cream)
  line(419,12,419,-13,plum,3)
  shape(420,-13,[[0,0],[30,1],[25,8],[30,16],[0,15]],plum)
  shape(420,-12,[[1,0],[28,1],[23,7],[28,14],[1,13]],coral)
  star(432,-5,cream);disc(420,-14,3,honey,plum)
 }
 function carriage(i){
  const f=[coral,'#499fe5','#ffbb37','#3dd4bb'][i],dark=[wine,blue,'#ce7134',teal][i]
  const back=tile(56,48,()=>{
   soft(-18,-14,36,23,6,ink);soft(-16,-13,32,21,5,dark)
   soft(-14,-10,28,17,4,f);box(-13,-8,26,2,cream)
   for(const s of [-1,1]){
    edge(s*12-6,7,12,7,plum,ink)
    disc(s*11,12,5,'#55658b');disc(s*11,12,3,honey,plum)
   }
  })
  const front=tile(68,48,()=>{
   soft(-20,-1,40,13,5,plum);soft(-19,0,38,10,4,dark)
   soft(-18,0,36,8,3,f);edge(-20,-2,40,4,cream,plum)
   if(!i){
    for(const s of [-1,1])for(let j=2;j>=0;j--){
     const x=s*(20+j*3),y=5-j*3
     oval(x,y,5,3,navy);oval(x,y-1,4,2,white)
    }
    for(const [x,y,r] of [[-6,6,5],[6,6,5],[0,4,7]]){
     disc(x,y,r+1,ice,navy)
    }
    oval(0,6,10,5,ice);oval(0,4,7,5,white)
    for(const s of [-1,1]){box(s*4-1,3,2,3,ink);box(s*7-1,6,3,2,pink)}
    box(-1,7,3,1,plum);box(-2,6,1,1,plum);box(2,6,1,1,plum)
   }else star(0,6,cream)
   for(let j of [-15,15])disc(j,5,3,honey,plum)
  })
  return {front,back}
 }
 function buildShip(){
  hull=tile(156,88,()=>{
   shape(0,0,[[-65,-15],[-51,-17],[-42,-10],[42,-10],[51,-17],[65,-15],[53,11],[-53,11]],plum)
   shape(0,0,[[-62,-14],[-52,-15],[-40,-8],[40,-8],[52,-15],[62,-14],[49,8],[-49,8]],wood)
   for(const x of [-30,0,30]){
    soft(x-13,-15,26,23,5,plum);soft(x-11,-13,22,20,4,wine)
    box(x-10,-11,20,3,coral);box(x-10,-8,20,2,honey)
   }
  })
  bow=tile(156,88,()=>{
   const curve=(y,t,color)=>shape(0,y,[[-64,-13],[-44,-4],[-19,0],[19,0],[44,-4],[64,-13],
    [56,t-8],[37,t-2],[17,t],[-17,t],[-37,t-2],[-56,t-8]],color)
   curve(0,23,plum);curve(0,20,brown);curve(0,16,coral);curve(0,12,plum)
   curve(0,10,'#774056');curve(-1,5,honey);curve(-1,2,cream)
   for(const s of [-1,1]){
    for(let j of [25,42]){
     const x=j*s,y=j===25?8:5
     disc(x,y,6,honey,plum);disc(x,y,4,blue,ink);box(x-2,y-2,3,2,ice)
    }
    edge(s*60-3,-20,7,18,honey,brown);disc(s*60,-20,5,honey,brown)
    box(s*60-2,-23,2,3,cream)
   }
   disc(0,8,11,blue,plum);disc(0,8,9,navy,honey)
   disc(0,4,3,cream,blue);box(-1,4,3,10,white);box(-4,7,9,2,white)
   for(const i of [-1,1])line(0,13,i*6,10,white,2)
  })
  // A smiling cat on a cream topsail and a little red bandanna.
  sail=tile(64,42,()=>{
   shape(0,0,[[-26,-16],[26,-16],[23,-4],[27,14],[0,18],[-27,14],[-23,0]],plum)
   shape(0,0,[[-24,-14],[24,-14],[21,-4],[25,12],[0,16],[-25,12],[-21,0]],cream)
   edge(-28,-18,56,5,honey,brown)
   for(let i of [-1,1]){
    line(-11,i*9,11,-i*9,wood,3)
    shape(i*6,0,[[-4,-3],[3*i,-12],[4,-3]],plum)
   }
   oval(0,0,10,8,plum);oval(0,0,9,7,white);box(-5,6,11,4,white)
   for(let i of [-1,1])disc(4*i,0,2,ink)
   box(-1,3,3,2,brown);box(-8,-7,17,3,coral);box(-12,-6,4,4,coral)
   for(let x of [-2,2])box(x,8,1,2,brown)
  })
 }
 function build(){
  lights.length=0
  // Deep and shallow bands, with a pale reef wrapping around the deck.
  for(let j=0;j<6;j++){
   const depth=(6-j)*36
   box(-405,-321,1370,depth+139,'#1555ae12')
  }
  for(const [w,f] of [[40,'#46c7d4'],[23,'#54d6d8'],[13,'#79e3df']]){
   soft(-w,153-w,560+2*w,132+2*w,w+17,f)
   for(const x of [140,420])soft(x-126-w,22-w,252+2*w,139+2*w,w+29,f)
  }
  // Set the skyline well behind the crests so the silhouettes stay clear.
  for(let i=0;i<7;i++)foothills(122*i-90,-85+round(15*cos(i*4)),i%3)
  for(const x of [-124,706])foothills(x,127,0)
  jetty()
  bay(140);bay(420)
  rail();davits()
  station(140,pink);station(420,honey)
  if(S.detail){
   for(const [x,y] of [[35,118],[520,139]])pixelBalloons(x,y)
   for(const x of [75,360,464])shell(x,269)
  }
  if(!cars.length){
   for(let i=0;i<4;i++){
    cars.push(carriage(i))
    duckFrames.push(duck(i))
   }
   buildShip()
  }
 }
 function train(a,r,sit){
  const together=r?.pair
  const wagons=cars.map(({front,back},i)=>{
   const p=coasterTrack(r?rideTrack(r):a,together&&i?i+1.718:i),[x,y]=project(p),s=sin(p.yaw)
   const bank=(.76*cos(p.yaw)+.85*Math.tan(p.pitch))*s/(.5+s*s)-.38*p.roll
   const angle=max(-.58,min(.58,Math.atan(bank)))*(together&&i<2?.719:1)
   const size=together&&i<2?.818:r&&i===0 ? 1 : .51
   return {front,back,i,angle,size,x,y:y+6-round(size*12),z:p.z,facing:round(s)}
  })
  for(let i=1;i<wagons.length;i++){
   const u=wagons[i-1],v=wagons[i]
   if(together&&i===1){
    // A low luggage tender links the two full-size passenger sprites. Leave
    // enough track between their hats to see a friend's face on the descent.
    const [x,y]=project(coasterTrack(rideTrack(r),1.359))
    for(const a of [u,v]){line(a.x,a.y+3,x,y+2,ink,4);line(a.x,a.y+3,x,y+2,honey,2)}
    edge(x-10,y-3,21,8,blue,ink,1)
    for(let s of [-1,1]){disc(x+s*6,y+6,3,plum,ink);disc(x+s*6,y+6,1,honey)}
    edge(x-7,y-6,15,8,honey,plum)
    box(x-6,y-4,13,2,cream);box(x-1,y-5,3,6,coral)
   }else{line(u.x,u.y+3,v.x,v.y+3,ink,3);line(u.x+1,u.y+3,v.x+1,v.y+3,honey)}
  }
  // Draw the lead car last on a crossing, keeping the rider in view.
  wagons.sort((u,v)=>together&&Math.max(u.i,v.i)<2?u.y-v.y:Math.min(u.i,v.i)<(together?2:1)?v.i-u.i:u.z-v.z)
  for(const {front,back,i,x,y,angle,size,facing} of wagons){
   place(back,x,y,angle,size)
   if(r&&(!i||r.pair&&i===1))sit(x,y,facing,angle,size,i)
   else passenger(x,y,[1,2,3,6][i],a,angle,size,facing,max(0,sin(a*2+i)))
   place(front,x,y,angle,size)
   if(r&&!i)for(let j=0;j<3;j++){
    const d=8*(j-1),u=x+d*cos(angle)-14*sin(angle),v=y+d*sin(angle)+14*cos(angle)
    disc(round(u),round(v),2,j<r.level?honey:teal)
   }
  }
  return [140,57,288,226,111,96]
 }
 function swing(a,r,sit){
  const p=pirateSeat(r?rideTrack(r):a),[x,y]=project(p)
  // Project rotation about Z using the same metres as the deck and track.
  const angle=-Math.atan2(11*sin(p.roll),14*cos(p.roll)),sn=sin(angle),cs=cos(angle)
  const at=(u,v)=>[round(x+cs*u-sn*v),round(y+sn*u+cs*v)]
  shadow(x,130,37,5)
  line(418,29,x-2,y-4,plum,6);line(419,29,x-1,y-4,honey,3)
  for(const s of [-1,1]){
   const [u,v]=at(s*56,-12)
   line(419,26,u,v,plum,3);line(420,26,u+1,v+1,honey)
   line(420,27,...at(s*42,-8),wood)
  }
  // The sail hangs from the pivot rather than sliding along the deck.
  const sx=round(420+(x-420)*.32),sy=round(25+(y-25)*.32)
  place(sail,sx,sy,-p.roll*.64,.88)
  place(hull,x,y,angle)
  for(const s of [-1,1]){
   if(r?.pair&&s===1)sit(...at(34,-2),0,angle,1,1)
   else passenger(...at(s*31,-2),s===1?2:1,a,angle,.67,-s,max(0,sin(a*2+s)))
  }
  if(r)sit(x,y,0,angle,1)
  else passenger(x,y,4,a,angle,.81,0,max(0,sin(a*2)))
  place(bow,x,y,angle)
  if(r)for(let j=0;j<3;j++)disc(...at(8*(j-1),17),2,j<r.level?honey:teal)
  return [420,77,296,218,161,122]
 }
 function duck(direction){
  return tile(30,28,()=>{
   const side=[0,1,0,-1][direction],back=direction===2
   oval(0,5,9,5,brown);oval(0,4,8,5,honey);oval(0,3,7,4,'#ffe456')
   const head=3*side
   disc(head,-3,7,'#ffe54a',brown);box(head-4,-7,6,2,'#fff69c')
   if(!back){
    for(const i of side?[side]:[-1,1]){
     box(head+i*3-1,-5,2,3,ink);box(head+5*i-1,-1,2,1,pink)
    }
    const u=head+side*6
    oval(u,0,4,2,brown);oval(u,0,3,1,'#ff8f25');box(u,-1,2,1,honey)
   }
   for(const s of side?[-side]:[-1,1]){
    oval(s*6,4,3,2,'#ef9128');oval(s*6,3,3,2,'#fff177')
   }
  })
 }
 function ducklings(a){
  for(const [i,d] of pierDucklings(a).entries()){
   if(!d.visible)continue
   const x=round(14*d.x),floor=round(10*d.z),y=floor-round(11*d.y+9*d.size)
   const size=d.size,turn=d.turn||0,phase=round(d.yaw*2/PI)
   shadow(x,floor,9*size,2)
   for(let s of [-1,1]){
    const step=round(2*sin(11*a+i)*s)
    oval(x+s*3+step,y+round(size*9)-max(0,step),2,1,'#e6781b')
   }
   place(duckFrames[(phase%4+4)%4],x,y,d.tilt,size)
   if(!i){
    edge(x-5,y-12,11,5,white,navy);box(x-5,y-8,11,2,blue);box(x-1,y-11,2,2,honey)
   }
   if(turn>.4)for(let s of [-1,1])shine(x+s*12,y-12+round(4*sin(a*7+s)))
  }
 }
 function animate(a,r){
  if(S.detail){
   for(let i=0;i<41;i++){
    const x=i*97%712-76+sin(a+i)*5,y=i*139%65-68
    box(x,y,6+i%7,1,ice)
    if(sin(a*2+i)>.81)shine(x+7,y+3)
   }
   for(let j=0;j<19;j++){
    const x=18+29*j
    box(x+4*cos(a+j),292+3*sin(a+2*j),13,1,ice)
   }
   for(const [x,y] of [[-65,93],[654,218],[141,381],[480,358]])boat(x+sin(a*.35)*9,y+2*cos(a))
   for(const [i,[x,y]] of lights.entries())if((i+Math.floor(5*a))%5===0)shine(x,y)
   for(let i=0;i<12;i++){
    const x=328+17*i,y=46+i*27%84
    box(x+3*sin(a+i),y,8,1,'#95e3e8')
    if(cos(a*2+i)>.82)shine(x,y)
   }
  }
  if(r?.id!=='coaster')train(a)
  if(r?.id!=='ship')swing(a)
  if(!r&&typeof pierDucklings==='function')ducklings(a)
 }
 function ride(r,a,sit){
  const coaster=r.id==='coaster',x=coaster?140:420
  const bounds=coaster?train(a,r,sit):swing(a,r,sit)
  for(let j=0;j<3;j++)lamp(x-11+11*j,144,j<r.level)
  return bounds
 }
 return {build,bridge,animate,ride}
}
