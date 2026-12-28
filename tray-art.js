// A request can be read entirely in pictures. Each small button uses
// exactly the same silhouette, filling and decoration as the serving tray.
function portion(k,id,i,t=0,steam=false){
 const {c,put,grad,rect,path,line,ring,dot,oval,smile,star,spark,streak,ink,milk,tan,wood,gold,red,rose,coral,sky,blue,fir,teal,green,ice,berry}=k
 const sides=[-1,1],biscuit='#e69439',toast='#ffdc83',cream='#fff8dc',edge='#994128',sugar='#fff'
 if(id==='tea'){
  if(i===0){
   // Peach bun in a woven dim sum basket.
   path('M-37 2L-33 27Q-22 44 32 30L37 3Z',biscuit)
   oval(0,4,37,16,tan)
   oval(0,4,31,11,wood,edge,2.15)
   path('M-26 5Q-37-11-23-19Q-19-32-5-29Q5-38 16-25Q32-23 30-4Q32 15-4 14Q-22 14-26 5Z',grad(0,-32,0,19,'#ffadbf',milk,'#ffdda1'))
   line('M-5-27Q2-22 3-18M10-28L4-20M20-18L8-17',edge,2.152)
   smile(2,-4,.994)
   line('M-31 22Q0 36 33 22',toast,5)
   for(let j=-2;j<=2;j++)line('M'+j*12+' '+(23-Math.abs(j)*2)+'l-1 7',edge,2.08)
  }else if(i===1){
   path('M18-15Q42-24 41 0Q41 17 21 23L16 13Q34 11 32-1Q31-8 19-4Z',milk)
   oval(-3,24,37,11,ice)
   path('M-32-14Q-33 26-12 27H7Q27 23 26-14Z',milk)
   oval(-3,-14,29,11,ice)
   oval(-3,-11,24,6.998,'#ac5424')
   line('M-16-11Q-9-15 0-13','#ffba60',2.72)
   line('M-29-2Q-4 6 24-3',teal,4)
   path('M-4 19Q-17 19-17 6Q-5 4-4 19M-4 19Q-4 6 12 4Q11 19-4 19Z',green,fir,1.99)
   if(steam)for(let j=-1;j<=1;j++)put(-3+11*j,-24+1.97*Math.sin(t*3+j),1,.127*Math.cos(t*4+j),()=>line('M0 0Q5-5 0-9Q-4-12 0-16','#ffffffcd',3.24))
  }else{
   oval(0,24,39,10,milk)
   path('M-27 24L-36 18Q-44 15-36 2L23-4L31 2Q41 13 30 20L-17 28Z',edge)
   path('M-28 15Q-35 24-37 14Q-39 9-31 7L34-2L33 11L-15 20Z',gold)
   path('M-27 10Q-42 11-38 1L-22-21Q-12-37 4-29L32-17Q45-9 34-1L7 15Q-14 20-27 10Z',tan)
   path('M-25 6L-31 1Q-17-24-8-25L30-10Q21 1-2 10Z',toast,edge,1.979)
   path('M-13-11L4-17L17-9L3-1L-13-5Z',gold,ink,2)
   streak(-5,-12,8)
  }
 }else if(id==='oven'){
  if(i===0){
   ring(0,3,35,edge)
   ring(0,-2,35,tan)
   ring(0,-3,29,toast,biscuit,2)
   for(let j=0;j<7;j++){
    const x=Math.cos(1.01*j)*22,y=Math.sin(1.01*j)*21-3
    if(j%2)rect(x-4,y-4,8,9,wood,2,ink,1.91)
    else dot(x,y,4.6,edge)
   }
   dot(3,-8,4.5,wood);dot(-6,3,3.88,edge);dot(9,14,3,biscuit)
  }else if(i===1){
   path('M-33 22V-11L8-26L34-16V18L-3 33Z','#dd504b')
   path('M-33 18V9L-4 16L34 4V14L-3 27Z',toast)
   path('M-33 6V-3L-4 4L34-8V1L-3 15Z',milk,wood,1.85)
   path('M-34-11L8-27L35-17L-3 0Z',milk)
   path('M-33-10L-3 0L32-14L33-8L-2 6L-32-4Z',rose,null)
   path('M-19-21Q-14-40 5-36Q22-29 10-14Q-2-4-19-21Z',red)
   path('M-14-34L-5-42L-2-37L5-41L9-34L-4-29Z',green,fir,2)
   for(let j=-1;j<=1;j++)dot(-3+7*j,-21-4*Math.abs(j),1.885,milk)
  }else{
   star(0,3,1.092,wood,-.071);star(0,-3,1.09,tan,-.071)
   star(0,-3,.83,milk,-.071)
   star(0,-3,.521,red,-.071)
   spark(-3,-8,.605,milk)
  }
 }else if(i===0){
  put(-6,-1,.999,.37,()=>{
   path('M-16 29Q-16-10 0-40Q15-15 18 28Q11 42-16 29Z','#c7e557')
   path('M-12 3L8-12L14 8L-16 25Z',green,fir,2.377)
   path('M-12 5L-11-10L2-16L9-10Z',gold,fir,2)
   line('M-16 25L16 8',fir,2.5)
   streak(-6,18,7,milk)
   path('M-6-8Q-7-32-26-36Q-25-19-6-8M11-2Q26-6 27-30Q8-23 11-2Z',green,fir,2.48)
  })
 }else if(i===1){
  oval(0,20,39,13,green)
  for(let j=-2;j<=2;j++)put(0,15,.93,j*.628,()=>path('M0-49Q34-14 0 5Q-25-13 0-49Z',j%2?'#ff739b':'#ffc9ce',berry,2.19))
  for(let j of sides)put(0,16,j,0,()=>path('M-1 6Q1-14 22-22Q26 2-1 6Z',rose,berry,2.54),1)
  oval(0,11,12,9,gold)
 }else{
  rect(-27,-23,54,56,'#eb7638',15)
  rect(-22,-16,44,40,'#ffbf30',12,null)
  rect(-24,-32,48,14,tan,4)
  path('M-25-22H25Q25-13 17-14C18 4 7 3 9-12Q-6-13-10-15Q-18-4-25-12Z',gold)
  rect(-27,2,54,19,milk,4)
  oval(0,11,13,9,gold,ink,2)
  for(let s of sides)line('M'+(s*4)+' 5v12',ink,2.88)
  dot(-11,6,4,cream);dot(8,10,1.62)
  streak(-19,-2,9)
 }
}
function dishMarket(k,id,order,cart,count,last,t,age){
 const {put,path,line,ring,oval,rect,dot,star,grad,streak,spark,print,milk,ink,tan,wood,gold,green,teal,fir,rose,berry,red,sky,plum}=k
 const tea=id==='tea',oven=id==='oven',panda=id==='nursery',done=count===3
 const header=tea?'#983947':oven?'#b74671':'#1e726a',cloth=tea?'#f29138':oven?'#f69096':'#b0cf53'
 rect(0,0,624,284,grad(0,0,0,284,tea?'#f6a349':oven?'#f5ad77':'#a0d8d7',milk),0,null)
 const board=()=>{
  if(panda){
   for(let i=0;i<8;i++){
    const x=4+i*26
    put(x,97,1,.05*Math.sin(i+t),()=>{
     rect(-8,-111,16,204,i%2?'#3db06d':'#83c750',4,fir,2)
     for(let j=0;j<4;j++)rect(-10,-93+j*51,20,6,'#e0da51',3,fir,1.81)
     path('M5-76Q16-97 37-92Q32-74 5-76Z',green,fir,2)
    })
   }
  }else if(oven){
   path('M11 181V76C11-3 165-18 182 78V183Z','#c25843',ink,5)
   path('M22 181V78C34 6 152 10 169 81V181Z','#623543',tan,6)
   for(let j=0;j<7;j++)oval(33+j*21,129,13,44,'#ff823e',null)
  }else{
   for(let i=0;i<8;i++)rect(1+i*25,-4,22,160,i%2?'#ee6f39':'#d84b40',4,wood,1.742)
   for(let x of [25,166])put(x,49,.855,.047*Math.sin(t*2.754+x),()=>{
    line('M0-79V54');oval(0,0,29,39,red)
    oval(0,0,15,39,'#ff8c39',berry,2.56)
    for(let j of [-1,1])rect(-15,-37*j-4,30,8,gold,3)
    line('M0 43V63',gold,5)
   })
  }
 }
 board()
 rect(170,0,480,197,cloth,0,header,4)
 for(let j=0;j<26;j++)rect(169+18*j,-8,18,181,j%2?'#4d222e17':'#ffffff24',2,null)
 rect(0,155,625,138,header)
 rect(-4,152,637,16,tan,3)
 rect(0,157,630,4,gold,1,null)
 const anim=counterPhase(age,0,.42)
 function visitor(j,s,grin){
  portVisitor(k,panda?3:[0,16,1][j],{whole:true,grin,blink:Math.cos(s*.39+1.64)>.99,ear:Math.cos(s),wave:grin?.714+.308*Math.sin(s*1.591):.097,tilt:.057*Math.sin(s)})
  if(panda){
   put(17,-17,.37,.27,()=>{
    if(!j)path('M-9 1Q-21-23 2-33Q17-19-9 1Z',green,ink,4)
    else if(j===1)star(0,-4,1.035,gold)
    else for(let b of [-1,1])oval(9*b,0,13,13,rose)
   })
  }
 }
 if(done){
  for(let i=0;i<3;i++){
   const a=t*2.64+i*2.667
   put(108+i*204,93+Math.sin(a)*4-i%2*4,1.797,0,()=>visitor(i,a,true))
   rect(5+i*203,154,199,102,i%2?cloth:tan,16)
   oval(104+i*203,214,81,21,milk)
   for(let j=-1;j<2;j++)put(104+i*203+49*j,204-Math.abs(j)*6,.681,-j*.133,()=>portion(k,id,j+1,t,true))
   star(174+203*i,49,.646,gold,.13)
   spark(45+203*i,71,1.096+Math.sin(a)*.38,gold)
  }
  return
 }
 const f=t*3.47+count*1.239
 const entering=last?.serve?1-anim:0
 put(91-138*entering,89+2.672*Math.sin(f),1.665,0,()=>visitor(count,f,false))
 if(entering>.001)put(91+198*anim,89,1.665,0,()=>visitor(count-1,f,true))
 rect(0,153,184,132,header,0,null)
 rect(-6,148,182,17,tan,6)
 rect(184,14,423,118,header,16)
 rect(190,19,411,107,milk,11)
 for(let j=0;j<5;j++){
  const x=236+j*79
  if(j<order.length){
   oval(x,76,34.5,37.9,'#ffedc8',null)
   put(x,73,.949,0,()=>portion(k,id,order[j],t,true))
  }else line('M'+(x-21)+' 71h42','#ebcdab',5.597)
 }
 // Three place markers under the customer indicate the whole shift.
 for(let j=0;j<3;j++){
  const x=39+j*46
  ring(x,208,19,j<count?gold:j===count?milk:cloth,ink,2.81)
  if(j<count)line('M'+(x-8)+' 208l6 7l11-14',fir,5)
  else print(''+(j+1),x,208,22)
 }
 for(let j=0;j<10;j++)dot(8+j*17,253,4,gold)
 const tray=()=>{
  rect(178,171,436,102,'#673442',18)
  rect(183,175,426,91,cloth,14)
  rect(188,181,416,79,'#fff4cf',14)
  for(let j=0;j<5;j++){
   const x=236+79*j
   oval(x,228,35,24,'#97d7d5',teal,2.351)
   oval(x,225,30,18,milk,null)
   const b=cart[j]
   if(b==null)continue
   const e=j===cart.length-1&&last?.add?1-counterPhase(age,0,.243):0
   put(x,217+e*51,.896-e*.195,.206*e,()=>portion(k,id,b,t,true))
  }
 }
 put(-entering*493,0,1,0,tray)
 if(entering>.001&&last?.served){
  put(151-95*anim,165+17*anim,.573,0,()=>{
   oval(0,0,144,26,milk)
   last.served.forEach((v,j)=>put((j-(last.served.length-1)*.5)*47,-17,.734,0,()=>portion(k,id,v)))
  })
 }
}
