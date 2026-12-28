// Pixel furnishings for the four walkable rooms at Sunwharf.
// One pixel grid for stations and lettering. Only the small moving parts
// are repainted each frame. The head follows the nearest player's steps.
function workroomPixels(p){
 const {box,edge,oval,soft,line,shape,star,heart,envelope,ink,brown,wood,white,cream,red,yellow}=p
 const sides=[-1,1],tau=Math.PI*2,round=Math.round,sin=Math.sin,cos=Math.cos
 const navy='#263f79',sea='#387fc1',blue='#2963ac',sky='#80d8ec',pink='#fe8586',orange='#f47843',caramel='#bd623f',flame='#d74449',rose='#aa3e4c',pine='#186467',pool='#2ab3aa',mint='#85eaba',plum='#6f3d5a',purp='#a264cd'
 const swatch=v=>[[sea,navy,sky],[flame,rose,pink],[pool,pine,mint]][v.i]
 const little=(x,y,f,w=2)=>shape(x,y,[[0,-w],[w,0],[0,w],[-w,0]],f)
 const disc=(x,y,rx,ry,c,d=ink)=>{
  oval(x,y,rx,ry,d)
  oval(x,y,rx-1,ry-1,c)
 }
 function carpet(room,accent){
  const X=280,Y=164
  if(room==='post'){
   edge(211,139,139,51,cream,navy)
   for(let s of sides){
    for(let j=-9;j<=9;j++){
     const u=X+7*j,v=Y+s*22
     for(let i=-2;i<=1;i++)box(u+i,v+i,4,1,j%2?flame:sea)
    }
    for(let j=-2;j<=2;j++)for(let i=-2;i<=1;i++)box(X+s*66+i-1,Y+7*j-i,4,1,j%2?sea:flame)
   }
   edge(217,144,127,41,'#59a9d9',navy)
   for(let s of sides){
    line(X+s*62,145,X,167,blue,2)
    line(X+s*61,183,X+s*16,166,sky)
    for(let j=1;j<9;j++)box(X+s*j*7-2,169-round(j*2.4),4,1,white)
   }
   disc(X,166,12,9,flame,rose)
   oval(X,165,9,6,'#f5694c');star(X,165,cream)
  }else if(room==='bakery'){
   disc(X,Y,72,29,red,brown)
   for(let j=0;j<32;j++){
    const x=X+round(64*sin(j*tau/32)),y=Y+round(24*cos(j*tau/32))
    oval(x,y,7,4,j%2?white:cream);box(x-1,y-1,3,2,j%2?flame:orange)
   }
   disc(X,Y,62,23,'#f16a54',rose)
   disc(X,Y,33,18,orange,brown)
   oval(X,Y-2,31,15,'#ffbc4f')
   for(let j=-1;j<=1;j++)line(X+j*11-2,Y-11+j*j*2,X+j*11+2,Y-5,cream,3)
   for(let s of sides){
    oval(X+10*s,Y+3,1,2,brown);oval(X+16*s,Y+5,3,1,pink)
    disc(X+45*s,Y,5,5,red,cream)
    box(X+45*s,Y-3,2,2,white)
    line(X+45*s,Y-4,X+51*s,Y-8,pine,2);oval(X+44*s,Y-7,4,1,mint)
   }
   box(X-2,Y+6,5,1,brown);box(X-3,Y+5,1,1,brown);box(X+3,Y+5,1,1,brown)
  }else if(room==='jobs'){
   for(let s of sides)for(let i=-2;i<=2;i++){
    const x=X+s*(53-4*Math.abs(i)),y=Y+i*7
    edge(x-18,y-4,37,9,pool,pine)
    for(let j of [0,1,2])little(x+(2-j)*s*6,y,j%2?mint:cream)
   }
   for(let [i,c] of [pine,yellow,cream,pine,pool].entries())oval(X,Y,41-i*2,30-i,c)
   for(let j=0;j<24;j++){
    const a=j*tau/24
    little(X+30*sin(a),Y+22*cos(a),j%6?cream:yellow,j%6?1:2)
   }
   for(let s of sides){
    shape(X,Y,[[-4,-2],[13*s,-19*s],[4,2]],s===1?flame:cream)
    shape(X,Y,[[2,-4],[22*s,9*s],[-2,4]],s===1?sky:mint)
   }
   disc(X,Y,8,6,yellow,pine);little(X,Y,cream,4)
  }else{
   for(let [i,c] of [brown,cream,accent,brown,accent].entries())soft(220+i*2,138+i,120-i*4,52-i*2,10-i,c)
   for(let s of sides){
    for(let j=-8;j<=8;j++){
     little(280+5*j,164+20*s,j%2?cream:yellow)
     box(280+j*6,164+s*27-1,3,3,j%2?accent:brown)
    }
    for(let j of sides){
     const x=280+40*s+j*4,y=164+8*j
     oval(x,y,4,2,cream)
     for(let u=-1;u<=1;u++)oval(x+u*3,y-5+u*u,1,1,cream)
    }
   }
  }
 }
 function wall(room){
  const v=workingRooms.staff[room]
  if(!v)return
  const {i}=v,x=round(v.x*14),[base,dark,light]=swatch(v)
  edge(163,52,234,52,i===2?'#bde9dc':'#ffdea4',brown,2)
  for(let x=166;x<394;x+=8)box(x,57,1,41,i===2?'#7bc5ba':'#eda760')
  edge(165,82,230,20,dark,brown)
  for(let x=168;x<390;x+=8)box(x,85,7,14,base)
  edge(161,52,238,7,base,dark);box(163,53,234,2,light);box(165,58,231,1,cream)
  const awning=(x,y,n,col=base)=>{
   for(let j=-n;j<=n;j++){
    const u=x+j*6
    oval(u,y+5,3,2,dark)
    oval(u,y+4,3,2,j%2?white:col)
    box(u-3,y-1,6,5,j%2?cream:col)
    box(u-3,y+1,6,1,'#ffffff5e')
   }
  }
  if(i!==2){
   const w=i===0?358:311
   edge(w-15,60,31,25,sky,brown,2)
   box(w-13,73,27,11,sea)
   for(let s of sides){
    oval(w+7*s,73,7,4,pine);box(w+6*s,74,6,1,white)
    box(w+6*s,62,2,21,cream)
   }
   box(w-14,70,29,2,cream)
   awning(w,57,2)
  }
  if(!i){
   for(let j=0;j<7;j++)for(let s of sides){
    const u=184+6*s
    for(let y=0;y<5;y++)box(u+round(y/3)-3,60+5*j+y,6,1,j%2?red:sea)
   }
   edge(201,57,79,21,navy,brown)
   for(let j=0;j<3;j++){
    const u=213+j*27,y=67,done=wharf.earned(j)
    edge(u-10,y-7,21,15,cream,done?yellow:brown,2)
    if(j===0){
     for(let s of sides)oval(u+2*s,y+1,3,4,red)
     line(u,y-2,u+2,y-5,brown);oval(u+3,y-4,2,1,pine);box(u-3,y-1,2,1,white)
    }else if(j===1){
     shape(u,y,[[-7,1],[7,1],[4,4],[-4,4]],sea)
     line(u,y+1,u,y-5,brown)
     shape(u,y,[[-5,0],[-1,0],[-1,-5]],flame)
     shape(u,y,[[1,0],[6,0],[1,-4]],yellow)
    }else{
     for(let a=-2;a<=2;a++)line(u,y+3,u+3*a-1,y-4+a*a,purp,2)
     oval(u,y+2,2,1,white)
    }
    disc(u+7,y+4,3,3,done?pool:wood,brown)
    if(done){
     line(u+5,y+4,u+7,y+6,cream)
     line(u+7,y+6,u+9,y+2,cream)
    }
   }
   edge(184,50,104,5,yellow,brown)
   for(let i=0;i<6;i++)edge(185+20*i,49,4,7,orange,brown)
  }else if(i===1){
   for(let j=0;j<5;j++)for(let d=-1;d<=1;d++)edge(190+11*d,51+j*7,12,8,j%2?red:orange,brown)
   edge(175,47,43,7,rose,brown)
   for(let s of sides){
    const u=196+20*s
    line(u,54,u,74,brown)
    disc(u,72,3,3,yellow)
   }
   edge(330,59,60,23,caramel,brown,2)
   for(let j=0;j<6;j++){
    const u=336+j*9
    edge(u-3,65,8,10,[red,pink,orange,yellow,pool,purp][j],brown)
    edge(u-4,63,10,4,cream,brown)
    little(u,70,white)
   }
   awning(360,55,4)
  }else{
   for(let j=0;j<3;j++){
    const x=[192,285,369][j],c=[sea,orange,flame][j]
    edge(x-18,58,37,25,cream,brown,2)
    if(!j){oval(x,68,8,7,sea);star(x,68,yellow)}
    else if(j===1){
     oval(x,68,9,5,yellow)
     for(let n=0;n<3;n++)oval(x-6+n*5,66+n,2,2,[blue,flame,mint][n])
     line(x-5,73,x+9,64,brown,2);oval(x+9,64,2,2,purp)
    }else{
     heart(x,68,red);box(x-3,67,7,2,white);box(x-1,65,2,6,white)
    }
    for(let j2=0;j2<3;j2++){
     const won=S.jobs?.wins?.[dutyBook.cases[j][j2]],u=x+(j2-1)*9
     box(u-2,77,5,5,won?red:wood)
     disc(u,77,3,3,won?yellow:cream,brown)
     if(won)box(u-1,76,2,2,c)
    }
    awning(x,53,2,c)
   }
   edge(317,57,16,42,navy,brown,2)
  }
  disc(x,57,21,16,dark)
  edge(x-20,55,41,49,wood,brown)
  edge(x-17,56,35,31,dark,brown)
  oval(x,55,16,9,dark)
  for(let s of sides){
   const u=x+18*s
   for(let y=0;y<3;y++)box(u-2,55+12*y,4,2,yellow)
   for(let j=0;j<3;j++){
    const h=56+j*10
    if(!i)envelope(x+s*12,h+2)
    else edge(x+s*13-3,h,7,7,j%2?cream:base,brown)
    box(x+s*12-5,h+7,10,2,caramel)
   }
  }
  edge(x-16,90,33,14,base,ink)
  edge(x-18,85,37,11,'#efad6e',brown,2)
  box(x-16,87,33,2,cream)
  for(let j=-2;j<=2;j++)little(x+6*j,99,j%2?white:light)
 }
 function staff(v,t){
  const {i,coat,dark,skin,mark,fur,light,nose}=v
  const C=round(v.x*14),m=workingRooms.gesture(v,t,S.calm),x=C+round(m.turn*6),Y=round(64-11*m.lift),n=round(m.turn*5)
  // Coat, two lapels and a tie peek out below the soft cheeks.
  disc(C,78,11,7,coat)
  edge(C-8,73,17,13,coat)
  box(C-4,76,9,9,i===1?white:dark)
  for(let s of sides){
   line(C+s*6,75,C+s*2,80,cream,2)
   oval(C+s*2,78,2,1,i===1?pink:yellow)
  }
  box(C-1,77,3,3,red);box(C,82,2,2,yellow)
  for(let s of sides){
   if(i===0){
    for(let h=0;h<3;h++){
     line(x+s*7,Y-4+h*3,x+s*13,Y-7+h*4,ink,2)
     line(x+s*7,Y-3+h*3,x+s*12,Y-6+h*4,mark,2)
    }
   }else if(i===1){
    disc(x+s*10,Y-1,5,4,fur);oval(x+s*12,Y,2,1,pink)
   }else{
    disc(x+s*9,Y-6,4,5,mark);oval(x+s*9,Y-6,2,3,pink)
   }
  }
  disc(x,Y,12,11,fur)
  oval(x+n,Y+2,10,8,skin)
  for(let s of sides){
   const u=x+9*s+n
   if(i===2)oval(u-4*s,Y+1,6,4,mark)
   if(i===1){
    for(let j=0;j<3;j++)oval(x+s*(10-j*2),Y-3-j*3,3,3,light)
    line(x+s*5+n,Y-3,x+s*7+n,Y-4,caramel)
   }
   if(i===0){
    oval(x+s*6,Y-3,5,2,fur);box(x+s*6-1,Y-4,3,1,light)
   }
   const y=Y+1+round(m.tilt*6*s),u2=x+5*s+n
   if(m.eye>.435){
    if(i===2)oval(u2,y,2,3,white)
    oval(u2,y,2,2,ink)
    box(u2-1,y-2,2,2,white)
    box(u2,y+1,1,1,i===0?sky:pink)
    if(i===1)box(u2+2*s,y-2,1,1,ink)
   }else line(u2-1,y,u2+1,y,ink,1)
   oval(x+7*s+n,Y+5,2,1,pink);box(x+7*s+n,Y+5,1,1,cream)
  }
  if(!i){
   disc(x+n,Y+5,4,3,nose,brown)
   oval(x+n,Y+4,3,1,yellow)
   box(x-1+n,Y+4,1,1,brown);box(x+1+n,Y+4,1,1,brown)
  }else{
   oval(x+n,Y+5,4,3,cream);oval(x+n,Y+3,2,1,nose)
   if(m.f>.5)oval(x+n,Y+6,2,1,rose)
   else for(let s of sides)line(x+n,Y+6,x+n+s*2,Y+5,brown)
  }
  if(i===0){
   disc(x-1,Y-10,11,5,coat)
   oval(x-1,Y-12,7,1,sea)
   edge(x-10+n,Y-9,21,3,dark)
   box(x-8+n,Y-6,17,1,yellow)
   envelope(x+n,Y-10)
   oval(x-1+n,Y-5,9,1,dark)
  }else if(i===1){
   for(let i=-1;i<=1;i++)oval(x+5*i,Y-11+i*i,6,6,brown)
   for(let i=-1;i<=1;i++)oval(x+5*i,Y-11+i*i,5,5,white)
   edge(x-8+n,Y-9,17,4,pink,brown)
   for(let i=-1;i<=1;i++)oval(x+6*i,Y-6+i*i,4,2,light)
   oval(x+3+n,Y-13,3,1,pool)
   oval(x+1+n,Y-11,3,2,flame);box(x+n,Y-12,2,1,white)
  }else{
   disc(x+n,Y-10,9,4,coat)
   edge(x+n-9,Y-8,19,3,dark)
   for(let s of sides){
    const u=x+4*s+n
    disc(u,Y-10,4,4,yellow)
    disc(u,Y-10,3,3,sky,dark)
    line(u-2,Y-10,u,Y-12,white)
   }
  }
  for(let s of sides){
   line(C+7*s,77,C+10*s,80,ink,3)
   line(C+8*s-1,77,C+10*s-1,81,i===2?mark:fur,3)
  }
  if(i===0){
   edge(C-11,86,23,8,white,brown)
   for(let s of sides)line(C-3+6*s,87,C-3,90,red)
   box(C-4,90,3,2,yellow)
   if(m.stamp<.55)little(C+7,90,red)
   disc(C-9,85,4,3,fur)
   const y=80+round(m.stamp*9)
   line(C+10,80,C+8,y-2,fur,3)
   disc(C+7,y-3,4,3,fur)
   edge(C+4,y-5,5,6,caramel,ink)
   edge(C+2,y-1,9,3,rose)
   disc(C+6,y-6,4,3,red)
  }else if(i===1){
   edge(C-13,86,27,8,cream,brown)
   disc(C,89,9+round(m.roll*4),4,'#ffd18a',orange)
   const y=87+round(m.roll*12)
   for(let s of sides){
    line(C+s*10-2,79,C+s*10-1,y-1,fur,4)
    disc(C+11*s,y-2,4,4,fur)
    oval(C+11*s,y,3,2,skin)
   }
   edge(C-15,y-1,31,4,caramel,ink)
   edge(C-8,y-2,17,6,orange,brown)
   box(C-7,y+round(1.77*sin(5.44*m.roll)),15,1,yellow)
  }else{
   const y=85
   for(let j=0;j<9;j++){
    const a=j*tau/9-m.wheel
    edge(C+6*cos(a)-2,y+6*sin(a)-2,5,5,yellow,brown)
   }
   disc(C,y,7,7,yellow,brown)
   oval(C,y,4,4,dark)
   for(let j=0;j<4;j++){
    const a=j*tau/4-m.wheel
    line(C,y,C+4*cos(a),y+4*sin(a),orange)
   }
   oval(C,y,2,2,yellow)
   for(let s of sides){
    const u=C+s*10,v=84+round(s*m.beat*2)
    disc(u,v,4,4,mark)
    oval(u,v+2,3,2,cream)
    if(s===1){
     line(u-4,v+5,u+1,v-3,sky,2)
     edge(u-1,v-6,5,7,caramel)
    }
   }
  }
 }
 function animate(room,t){
  const v=workingRooms.staff[room]
  if(!v)return
  if(S.calm)t=0
  if(!v.i){
   const f=(t*.167+.228)%1,progress=round(96*f)
   const x=187+progress
   envelope(x,51+(f<.06?5-progress:f>.94?progress-90:0))
  }else if(v.i===2){
   const x=325,y=63,u=x+round(4*sin(t*2.881))
   line(x,y,u,y+22,yellow,2)
   disc(u,y+22,3,4,yellow)
   disc(x,y,13,13,yellow)
   disc(x,y,11,11,cream,brown)
   for(let j=0;j<12;j++){
    const a=tau*j/12
    box(x+9*sin(a)-1,y-9*cos(a)-1,2,2,j%3?pine:flame)
   }
   for(let s of sides){
    const a=s<0?1.289-t/73:-1.032-t/6.083,r=s<0?4:7
    line(x,y,x-r*sin(a),y-r*cos(a),s<0?red:pine,2)
   }
   oval(x,y,1,1,yellow)
  }
  staff(v,t)
 }
 const sprig=(x,y,c)=>{
  for(let [a,b] of [[0,-2],[0,2],[-2,0],[2,0]])oval(x+a,y+b,1,1,c)
  box(x-1,y-1,3,3,yellow)
 }
 function pier(s){
  const x=280+134*s
  p.shadow(x,167,21,9)
  edge(x-16,101,33,70,caramel,brown,2)
  for(let j=0;j<10;j++){
   box(x-15,103+j*6,31,5,j%2?wood:'#ffa75b')
   box(x-13,103+j*6,25,1,'#ffc27a')
  }
  for(let y of [101,127,156]){
   for(let d of sides){
    const u=x+d*13
    edge(u-3,y-4,7,11,wood,brown)
    box(u-2,y+2,5,2,cream)
    disc(u,y-3,4,3,'#f9c48b',brown)
   }
  }
  edge(x-2,74,5,36,wood,brown)
  disc(x,75,3,3,yellow)
  edge(x-7,97,15,7,red,brown)
  for(let u of sides)box(x+u*4-1,98,3,5,cream)
  for(let j=0;j<2;j++){
   const u=x+(j?3:-4),y=124+j*17,c=j?blue:red
   edge(u-6,y-6,14,12,'#f79842',brown)
   box(u-5,y-5,12,3,'#fbc681')
   box(u-1,y-5,3,10,c)
   box(u-5,y-2,12,3,c)
  }
 }
 function mailboat(s,t){
  const x=280+s*171,y=128+round(2.132*sin(t*1.776+s)),col=s===1?sea:flame
  for(let j of sides){
   line(x-s*16,y+16*j,x-s*24,130+j*24,brown,2)
   oval(x+j*4,y+30,10,4,sky)
   oval(x+j*4,y+29,7,2,white)
  }
  disc(x,y+3,17,28,col)
  oval(x,y,15,28,cream)
  edge(x-13,y-23,27,28,col,ink,2)
  box(x-11,y-6,23,8,navy)
  for(let i=-1;i<=1;i++){
   box(x+7*i-3,y-5,6,6,sky);box(x+7*i-2,y-5,1,3,white)
   for(let s of sides)disc(x+16*s,y+i*11,2,3,cream)
  }
  for(let x2 of [x-6,x+7]){
   edge(x2-3,y-31,7,11,ink,brown)
   box(x2-2,y-28,5,3,white)
  }
  envelope(x,y-15);envelope(x,y+11)
  line(x-10,y+14,x,y+20,col,2);line(x+10,y+14,x,y+20,col,2)
 }
 function garden(s,color){
  const x=280+s*115
  for(let [j,w] of [47,43,36,29].entries()){
   const h=103+28*j
   for(let [d,c] of [[9,'#71dfde'],[6,cream],[3,'#a9db5c'],[0,'#8aca55']])oval(x,h+d,w+d,26+d,c)
   for(let n of [-1,0,1]){
    const u=x+(w-8+n)*s,v=h+n*8
    disc(u,v,5,4,pine,green)
    oval(u-1,v-2,4,2,'#6abc49')
    if(n)sprig(u,v-3,n===-1?color:white)
   }
  }
 }
 const green='#2a804c'
 function tower(){
  const x=420
  edge(x-13,75,27,67,wood,brown,2)
  box(x-11,77,23,56,cream)
  edge(x-15,116,31,5,pool,brown)
  for(let s of sides)box(x+10*s,82,2,56,brown)
  shape(x,80,[[-19,0],[-10,-9],[0,-27],[11,-9],[19,0]],ink)
  shape(x,78,[[-16,0],[-6,-11],[0,-22],[10,-7],[16,0]],pool)
  disc(x,55,3,3,yellow)
  edge(x-17,78,35,6,pine,ink)
  disc(x,99,13,14,navy,brown)
  for(let j=0;j<12;j++)box(x-1+10*sin(j*tau/12),98+11*cos(j*tau/12),2,2,j%3?white:yellow)
  line(x-5,103,x+6,95,yellow,2)
  box(x-1,98,3,3,red)
  for(let j=0;j<3;j++){
   const y=148+j*19,u=420-5*j,c=[sea,orange,flame][j]
   edge(u-7,y,15,9,c,brown)
   edge(u-8,y-2,17,4,cream,brown)
   for(let n=0;n<3;n++){
    oval(u+5*n-5,y-4,4,3,green)
    if(S.jobs?.wins?.[dutyBook.cases[j][n]])sprig(u+5*n-5,y-7,c)
   }
  }
 }
 
 function yard(room){
  for(let s of sides){
   if(room==='post'){pier(s);continue}
   const x=280+140*s
   garden(s,room==='jobs'?purp:pink)
   if(room==='jobs'){
    if(s>0)tower()
    else{
     for(let j=-1;j<=1;j++)edge(x+j*8-2,102,5,53,wood,brown)
     for(let j of sides)edge(x+j*7-2,163,5,28,wood,brown)
     edge(x-13,166,27,18,ink,brown,2)
     for(let j=0;j<3;j++)for(let n=0;n<3;n++){
      const got=S.jobs?.wins?.[dutyBook.cases[j][n]]
      box(x-10+j*7,178-n*4,6,3,got?[sky,orange,pink][j]:wood)
     }
    }
   }else if(room==='bakery'){
    if(s<0){
     edge(x-13,89,27,44,cream,brown)
     shape(x,90,[[-18,0],[0,-26],[18,0]],ink)
     shape(x,89,[[-16,0],[0,-22],[16,0]],flame)
     edge(x-16,89,33,5,rose,brown)
     edge(x-13,109,27,5,orange,brown)
     for(let d of sides)edge(x+8*d-3,112,7,12,sky,wood)
    }else{
     p.tree(x,113,1)
     for(let j=-1;j<=1;j++){
      const a=x+27,b=99+j*13
      shape(a,b,[[-10,0],[1,-20],[10,0]],caramel)
      shape(a,b,[[-8,-2],[1,-16],[8,-2]],yellow)
      line(a-6,b-6,a+6,b-6,brown)
     }
    }
    p.tree(x,157,0)
    for(let j of [-13,0,11])for(let k of [115,129]){
     const u=x+j,y=k+(j===0?5:0)
     disc(u,y,4,4,flame,brown)
     box(u-2,y-2,2,1,white);line(u,y-4,u+3,y-7,green,2)
    }
    for(let j=-1;j<=1;j++)for(let n=0;n<3;n++){
     const u=x+8*j+s*(3-n*3),y=163+n*10+j*j*4
     line(u,y-11,u,y,caramel,2)
     for(let k=0;k<3;k++)for(let d of sides)oval(u+d,y-13+k*2,1,2,k===1?yellow:orange)
    }
    edge(x-11,187,27,5,cream,brown)
    for(let j of [-1,0,1])edge(x-1+j*10,181,5,15,white,brown)
   }else{
    if(s<0){
     edge(x-17,81,35,52,wood,brown,2)
     edge(x-14,84,29,34,pine,cream)
     shape(x,86,[[-20,0],[0,-26],[20,0]],ink)
     shape(x,84,[[-18,0],[0,-21],[18,0]],pool)
     for(let j of sides)line(x,63,x+7*j,83,cream,2)
     edge(x-19,81,39,5,pool,brown);disc(x,62,3,3,yellow)
     for(let j=0;j<3;j++){
      const u=x+(j-1)*9,f=S.club?.beds[j]||0,h=cropStage(f)
      edge(u-3,110,8,7,orange,brown)
      box(u-3,110,8,2,cream)
      if(h){
       line(u,109,u,109-4*h,mint,2)
       oval(u+2,108-3*h,2,1,mint)
       disc(u,107-4*h,3,3,h===3?produceColors[cropKind(f)]:h===2?sky:pink)
      }
     }
    }else{
     p.tree(x,131,1)
     for(let j=-2;j<=2;j++){
      oval(x+6*j,95+j*j*3,8,10,j%2?pink:'#ffc7cc')
      sprig(x+6*j,99+3*j*j,white)
     }
    }
    for(let j=0;j<3;j++){
     const u=x-4*s*j,y=147+j*18
     p.bush(u,y)
     for(let k=-1;k<=1;k++)sprig(u+8*k,y-10+k*k*4,[pink,white,purp][(j+k+1)%3])
    }
    edge(x-s*7-15,184,31,5,white,brown)
    for(let j of [-1,0,1]){
     const u=x+j*12-s*7
     edge(u-2,181,5,12,cream,brown)
     disc(u,179,3,3,lifeStyle().house?.color||pool,brown)
    }
   }
  }
 }
 function glide(room,t){
  if(!S.detail||room==='cottage')return
  if(room==='post'){
   for(const s of sides)mailboat(s,t)
  }else if(room==='bakery'){
   const x=140,y=102
   for(let j=0;j<4;j++){
    const a=.523+j*Math.PI*.5+t*.399,u=cos(a),v=sin(a)
    for(let q=1;q<=5;q++)line(x+7*u-q*v,y+7*v+q*u,x+19*u-q*v,y+19*v+q*u,q===5?wood:white,2)
    line(x,y,x+20*u,y+20*v,brown,2)
    line(x+16*u,y+16*v,x+16*u-4*v,y+16*v+4*u,red,2)
   }
   disc(x,y,4,4,wood);oval(x,y,2,2,yellow)
  }else if(room==='jobs'){
   for(let [i,[x,y,r,n]] of [[139,117,16,12],[151,137,7,5],[115,130,9,7],[131,94,7,5]].entries()){
    for(let j=0;j<n;j++){
     const a=tau*j/n+(i?-.319:.319)*12*t/n-.191*i
     edge(x+r*sin(a)-2,y+r*cos(a)-2,6,6,i?orange:yellow,brown)
    }
    disc(x,y,r,r,i?orange:yellow,brown)
    disc(x,y,r-3,r-3,sea,navy)
    for(let j=0;j<6;j++){
     const a=tau*j/6+(i?-.319:.319)*12*t/n-.191*i
     line(x,y,x+.81*r*sin(a),y+.81*r*cos(a),yellow,2)
    }
    disc(x,y,3,3,cream)
   }
  }
 }
 return {carpet,wall,animate,staff,yard,glide}
}
