// A miniature in plan view. The train follows the ties, the water fills
// from the spring, and the bridge lanterns follow a crossing on foot.
function showJunction(k,id,mask,route,moved,distance,t,age){
 const {c,put,rect,path,line,dot,ring,oval,streak,star,spark,grad,ink,wood,milk,red,rose,sky,blue,teal,fir,green,tan,gold,plum,ice,berry}=k
 const train=id==='train',water=id==='water',bridge=!train&&!water
 const quarter=Math.PI*.5
 const {cell,link}=portJunction
 const deep=train?'#814234':water?'#346249':'#295271',shadow='#47285133',paper='#fff1bc'
 const ground=train?'#ffce69':water?'#bade66':'#76d6df'
 const sea=grad(0,0,42,384,'#2794c6','#25d4cd','#307fc0')
 function pine(x,y,s,n=0){
  put(x,y,s,0,()=>{
   const col=n?['#e27537','#ed553b','#ffc636'][n-1]:'#3a9a5a'
   oval(3,29,22,8,shadow,null)
   rect(-5,10,10,22,wood,1)
   path('M0-31L19-2L12-4L25 15Q0 22-24 15L-11-4L-18-1Z',col,ink,2.4)
   path('M0-28L16-4L6-6L20 13L0 16L5 9Z','#a636382d',null)
   line('M-8-12L-2-22M-12 6L-8-1',paper,2.57)
  })
 }
 function flowers(x,y,s,h){
  for(let j=0;j<5;j++){
   const a=Math.PI*2*j/5
   dot(x+5*s*Math.sin(a),y+5*s*Math.cos(a),4.87*s,h)
  }
  dot(x,y,s*4,gold)
 }
 function waterLines(x,y,s,j){
  put(x,y,s,0,()=>{
   const a=Math.sin(3*t+j)*4
   line('M-31 0Q-26 5-16 1T-1 1T13 1T28 1','#cffcf7',2.4)
   streak(-9+a,-9,11)
   streak(-2-a,8,14,'#d1fcfaaa')
  })
 }
 function pond(x,y,s){
  put(x,y,s,0,()=>{
   oval(0,0,53,44,'#6fac48',ink,2.2)
   oval(0,-2,48,39,'#27bfde',milk,2.6)
   waterLines(-12,-12,.886,5)
   waterLines(7,16,.565,3)
   path('M21 2L38 8A17 13 0 1 1 37-7Z','#8ccc55',fir,2.1)
   flowers(21,-4,.981,milk)
   for(let j=0;j<2;j++)put(-24+8*Math.sin(t+j*1.611),j*14-3,.61,j?3.25:.091,()=>{
    path('M-11 0L-23-8L-22 9Z',red,null)
    oval(0,0,17,6,milk,red,1.7)
    dot(7,-1,4.5,red)
   })
  })
 }
 function tent(x,y,s){
  put(x,y,s,0,()=>{
   oval(0,25,43,10,shadow,null)
   path('M-43 13L-24-26L11-34L42 12L9 24Z','#cf503a')
   path('M-17 21L11-34L42 12L10 26Z','#ffdc6a')
   path('M-5 22L11-13L24 19L9 25Z',wood)
   path('M-24-27L-19-16L15-23L11-34Z',gold)
   line('M11-33V-53')
   path('M11-51L30-45L11-40Z',red)
   line('M-26 3l9-16M-12 5l10-19',milk,3.2)
  })
 }
 function reed(x,y,s){
  put(x,y,s,0,()=>{
   rect(-6,-26,12,59,green,5,fir,2.13)
   for(let j=-1;j<2;j++)rect(-8,j*16+3,16,5,'#d7e959',2,fir,1.7)
   for(let b of [-1,1])put(0,9*b+1,b,0,()=>path('M0 2Q2-20 21-17Q16-4 0 2Z','#398e4b',fir,1.7),1)
  })
 }
 function sprout(x,y,s){
  put(x,y,s,0,()=>path('M0 6Q-5-6-13-6Q-7-11 0-4Q3-15 11-14Q4-6 3 6Z','#6bbc4b','#246943',1.84))
 }
 function banks(){
  rect(0,0,560,384,bridge?sea:ground,0,null)
  if(bridge){
   for(let j=0;j<17;j++)waterLines(60+((j*111.1+t*14)%481),j*21+24,.793,j)
   path('M-1 1L74-2Q105 42 65 127Q27 173 68 236T48 389H-3Z','#90cb59',milk,5)
   path('M473-2Q498 41 487 76Q463 141 516 198Q537 222 480 273Q451 329 497 390H572V-3Z','#96d35b',milk,5)
   for(let j of [0,1,2])pine(32+7*Math.cos(j*4),170+j*62,j===1?1.31:1.05)
   pine(540,36,1.21);pine(507,21,.874)
   flowers(14,122,.86,rose);flowers(51,333,.865,milk)
   for(let s of [-1,1])oval(498+11*s,191+25*s,19,11,teal,'#b9efea',2.4)
   for(let i of [2,5]){
    const [x,y]=cell(i)
    if(i===2){
     oval(x+8,y+18,48,23,teal,milk,2)
     oval(x+2,y+6,48,23,'#8bcd67',fir,2)
     pine(x-15,y-16,.997)
     flowers(x+23,y+2,.96,rose)
    }else{
     put(x,y-16,.98,Math.cos(t*1.5)*.13,()=>{
      oval(0,32,34,9,'#45c6cd','#bff7fc',2)
      path('M-35 11Q-30 31 4 32Q28 29 38 11Z',wood)
      line('M-28 18H30',gold,3)
      line('M-3 10V-39')
      path('M-6-35L-34 4H-6Z',red)
      path('M1-28L33 4H1Z',milk)
     })
    }
   }
  }else if(train){
   for(let i=0;i<23;i++)streak((i*221.6)%567,3+i*15.99,15,'#da84334f')
   for(let i=0;i<6;i++){
    pine(21+(i%3)*19,154+i*43,.867+.26*(i%2),(i%4))
    pine(497+(i%3)*18,19+i*37,.717+.195*(i%2),(i+1)%4)
   }
   for(let i=0;i<3;i++)pine(247+i*30,286+44*(i%2),1.209-i*.133,[0,3,2][i])
   pond(156,313,1.094)
   flowers(258,356,.806,milk);flowers(355,364,1.051,red)
   for(let i=0;i<2;i++)pine(117+i*39,274,.744,i)
   tent(523,232,.755)
  }else{
   for(let i=0;i<3;i++){
    const lit=route.segments.length>=3*(i+1)&&distance>=route.segments[i*3+2].start-18
    rect(0,i*128,560,127,lit?'#71db99':'#dfbd68',0,fir,3)
    for(let j of [16,43,70,97,126])line('M0 '+(i*128+j)+'h560',lit?'#359e65':'#b78653',2.76)
    for(let j=0;j<5;j++)for(let a=0;a<2;a++){
     const x=a?518:43,y=i*128+j*23+12
     if(i===0&&!a||i===2&&a)continue
     if(lit)sprout(x+(j%2?7:-11),y,1.072)
     else streak(x-12,y-5,16,paper)
    }
   }
   for(let j=0;j<4;j++){
    reed(11+7*(j%2),150+66*j,1.249)
    reed(545-9*(j%2),25+64*j,1.249)
   }
   flowers(49,145,.934,rose);flowers(493,116,.934,red)
  }
 }
 function track(p,on,dist){
  const path=p.path()
  const edge=on?'#844119':ink,metal=on?gold:'#d2e3df'
  if(train){
   line(path,edge,54)
   line(path,on?'#d19650':'#9e7051',48)
   const n=Math.round(p.len/15)
   for(let j=0;j<n;j++){
    const [x,y,a]=p.point((j+.5)*p.len/n)
    put(x,y,1,a,()=>{
     rect(-4,-22,8,44,on?'#bd6132':'#b88454',2,ink,1.9)
     for(let b of [-1,1])dot(0,b*17.96,1.57,ink)
    })
   }
   for(let b of [-1,1]){
    const side=p.path(0,p.len,12*b)
    line(side,ink,8);line(side,metal,4)
   }
  }else if(bridge){
   line(path,edge,59)
   line(path,wood,53)
   const n=Math.ceil(p.len/19)
   for(let j=0;j<n;j++){
    const [x,y,a]=p.point((j+.5)*p.len/n)
    put(x,y,1,a,()=>{
     const col=on?['#f9bb4c','#fca842']:['#de9c62','#e0ab69']
     if(p.straight)rect(-p.len/(n*2),-25,p.len/n,50,col[j%2],1.67,ink,1.93)
     else{
      const narrow=5.13,broad=11.46
      const v=Math.sin(p.point(p.len)[2]-p.point(0)[2])>0?1:-1
      k.path('M-'+narrow+' '+(25*v)+'h'+2*narrow+'L'+broad+' '+(-25*v)+'H-'+broad+'Z',col[j%2],ink,1.74)
     }
     for(let s of [-1,1])dot(0,s*18,1.923,wood)
     line('M-2 -11v'+(j%3===0?12:7),paper,2.15)
    })
   }
   for(let b of [-1,1])line(p.path(0,p.len,22*b),on?'#fffa9b':'#ffda96',1.87)
  }else{
   line(path,ink,59);line(path,'#6ca64a',54);line(path,'#f1dc88',47)
   line(path,'#6e4530',40);line(path,'#a46a40',33)
   for(let i=0;i<3;i++){
    const [x,y,r]=p.point((i+.5)*p.len/3)
    put(x,y,1,r,()=>line('M0-26V-22M0 26V22',fir,4.62))
   }
   if(dist>0){
    const end=Math.min(p.len,dist)
    line(p.path(0,end),teal,38);line(p.path(0,end),sky,32)
    if(end>10)line(p.path(2,end,-7),ice,4.111)
    for(let j=(t*27)%41+9;j<end-8;j+=41){
     const [u,v,a]=p.point(j)
     put(u,v,1,a,()=>line('M-4-6L2 0L-4 6',milk,2.74))
    }
   }
  }
 }
 function startAndEnd(){
  for(let i=0;i<2;i++){
   const x=i?472:0,y=i?320:64
   put(x,y,1,0,()=>{
    track({len:88,straight:true,path:(a=0,b=88,d=0)=>'M'+a+' '+d+'H'+b,point:(l,v=0)=>[l,v,0]},!i||route.done,i?distance-route.total+30:Math.max(31,distance+118))
    if(water){
     if(!i){
      put(40,0,1,t*.977,()=>{
       ring(0,0,31,tan,ink,3.31)
       ring(0,0,23,sky)
       for(let j=0;j<8;j++)put(0,0,1,j*Math.PI/4,()=>{
        rect(-2,-30,4,30,wood,1,null)
        rect(-9,-36,18,7,'#df7f33',2,ink,2)
       })
       ring(0,0,9,gold)
      })
     }else{
      const full=route.done&&distance>route.total
      oval(55,0,28,31,full?sky:'#d18250',fir)
      for(let j=0;j<2;j++)if(full)sprout(44+j*18,j?10:-5,1.141)
     }
    }else{
     rect(i?64:9,-31,11,62,red,2)
     for(let j=-1;j<=1;j++)rect(i?64:9,-20+j*17,10,8,milk,0,null)
    }
   })
   const signX=i?514:46,signY=i?261:118
   put(signX,signY,1,0,()=>{
    rect(-5,4,10,22,wood,3)
    path('M-27-13H10V-21L33 0L10 21V13H-27Z',i?gold:milk)
    if(i){
     for(let j=0;j<3;j++){
      rect(-21+j*9,-9,9,9,j%2?ink:milk,1,null)
      rect(-21+j*9,0,9,9,j%2?milk:ink,1,null)
     }
    }else line('M-18 0H13M6-6L13 0L6 6',berry,5.7)
   })
  }
 }
 function rider(){
  const [u,v,r]=route.position(distance),arrived=route.done&&distance>=route.total+45.9
  if(water){
   if(distance>=-20&&distance<route.total+21){
    put(u,v,1,r,()=>{
     oval(0,0,11,10,milk,teal,2)
     dot(-1,-1,5.27,sky)
     for(const b of [-1,1])dot(-6,13*b+Math.sin(3.3*t)*3,3.14,milk)
    })
   }
   return
  }
  if(bridge){
   oval(u,v+7,22,10,shadow,null)
   const step=distance<route.limit-1?Math.sin(distance/5):Math.sin(t*3)*.36
   put(u,v-16+1.791*step,.782,step*.04,()=>{
    for(const j of [-1,1])oval(j*12,34+step*j*4,7,6,wood)
    portVisitor(k,1,{whole:true,grin:arrived,tilt:.075*step,wave:arrived?.797+.231*Math.sin(5.11*t):.121,ear:step})
   })
  }else{
   if(distance>=42){
    const [x,y,a]=route.position(distance-53)
    put(x,y,1,a,()=>{
     rect(-20,-19,40,38,wood,6);rect(-16,-15,32,30,tan,3)
     for(let j=0;j<3;j++)rect(j*9-12,-13,7,26,j===1?gold:green,3,ink,2)
    })
   }
   put(u,v,1,r,()=>{
    rect(-30,-17,57,34,'#334269',4)
    for(const j of [-1,1]){
     for(let i=0;i<3;i++)rect(i*17-23,-5+j*18,11,10,ink,2)
     rect(-25,j*19-2,43,4,gold,1,null)
    }
    rect(-11,-13,38,26,red,5)
    for(const x of [1,21])rect(x-2,-13,4,26,gold,2,ink,2)
    rect(27,-9,4,18,paper,1)
    ring(11,0,9,'#35405a')
    ring(11,0,5,ink,'#806781',1.9)
    rect(-28,-20,22,40,red,4)
    rect(-24,-16,14,32,'#ff9763',4,ink,2)
    streak(-22,-13,9);dot(-17,-6,1.39,milk)
   })
   if(!S.calm)for(let i=0;i<3;i++){
    const d=(t*1.57+.33333*i)%1
    c.globalAlpha=.92*(1-d)
    dot(u+11*Math.cos(r)-d*19,v+11*Math.sin(r)-8-29*d,5+8*d,milk)
    c.globalAlpha=1
   }
  }
 }
 banks()
 startAndEnd()
 for(const [i,m] of mask.entries()){
  if(!m)continue
  const [x,y]=cell(i)
  const live=route.segments.find(p=>p.i===i)
  const p=live||link(i,m)
  // Turn artwork inside the tile. Buttons and their finger targets stay put.
  const turn=moved===i?quarter*(counterPhase(age,0,.179)-1):0
  c.save()
  c.beginPath();c.rect(x-64,y-64,128,128);c.clip()
  const land=train?live?'#ffd976':'#f1b55f':bridge?live?'#66e3d6':'#4dbae0':live?'#8ee47a':'#e0c36a'
  rect(x-63,y-63,126,126,land,12,live?'#d66924':deep,2.4)
  for(let j=0;j<4;j++){
   const u=x+(j%2?49:-49),v=y+(j>=2?49:-49)
   if(!train&&!bridge&&j===3)sprout(u,v,.815)
   else{
    ring(u,v,live?5:4,live?gold:paper,deep,1.92)
    dot(u-.88,v-1,1.4,milk)
   }
  }
  c.translate(x,y);c.rotate(turn);c.translate(-x,-y)
  const d=live?Math.max(0,distance-live.start+31):0
  track(p,!!live,d)
  if(!water&&live&&distance-p.start>p.len-3){
   const [a,b,theta]=p.point(p.len*.46)
   put(a,b,.86,theta,()=>{
    path('M-5-10L6 0L-5 10L2 10L14 0L2-10Z',milk,wood,1.8)
   })
  }
  c.restore()
  if(moved===i&&age<.414)for(let j=0;j<4;j++)spark(x+(j%2?1:-1)*(38+age*33),y+(j>1?1:-1)*41,1.46*Math.sin(age*7.54),milk)
 }
 rider()
 if(route.done){
  if(bridge)for(const [x,y] of [[50,242],[521,82],[430,244],[24,28]]){
   put(x,y,.881,Math.sin(t*2+x)*.091,()=>{
    dot(0,0,26,'#fffeb685')
    oval(0,0,14,18,gold)
    line('M0-17V17',paper,4.13)
    for(let s of [-1,1])rect(-8,s*15-2,16,5,red,1)
    line('M0 19V26',red,3)
   })
  }
  for(let i=0;i<12;i++){
   const x=(i*171)%524+20,y=23+(i*207)%328
   spark(x,y,1.487+.477*Math.sin(i*9+3.9*t),i%2?milk:gold)
  }
 }
}
