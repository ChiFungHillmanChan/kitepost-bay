// A two-pan balance. The pins travel along a single circle and the two
// pans stay level. Values and the selected pieces come from the same list.
function scaleGoods(k,id,n,blueSide=false){
 const {dot,path,line,ring,oval,rect,streak,ink,night,milk,blue,sky,red,rose,gold,teal,ice,plum,put,star,print,grad}=k
 if(id==='candy'){
  const v=blueSide?sky:rose,u=blueSide?blue:red
  for(const s of [-1,1])put(0,0,s,0,()=>{
   path('M12-8L37-23L36-10L43-1L36 8L37 23L11 8Z',v)
   line('M17-5L29-12M19 5L30 13',u,3.3)
  },1)
  ring(0,0,27,v)
  path('M-23-11Q4-8 10-23L18-17Q-2-1-25-2Z',milk,null)
  path('M-17 18Q2 10 14-20L22-12Q5 17-9 24Z',milk,null)
  dot(-14,-16,5,milk)
 }else if(id==='robot'){
  const v=blueSide?'#84eece':'#ffde67'
  rect(-14,-40,28,14,night,4)
  rect(-27,-32,54,70,blueSide?blue:'#f48332',8)
  rect(-22,-27,44,60,night,5)
  rect(-17,-22,34,50,v,3,null)
  path('M5-21L-12 4H-2L-7 26L14-2H4Z',milk,blueSide?teal:'#bf5b31',2.26)
 }else{
  path('M-34-23L0-36L34-23L29 11Q22 26 0 37Q-22 26-29 11Z',gold)
  const side=blueSide?plum:red
  path('M-27-18L0-28L27-18L23 10Q16 23 0 30Q-16 23-23 10Z',side)
  path('M-23-15L0-24V24Q-18 15-20 4Z','#ffeaa554',null)
  line('M-19-11L-4-17',milk,4.69)
  dot(19,-12,3.166,gold);dot(15,11,3.08,gold)
  star(0,1,.316,blueSide?ice:milk)
 }
 if(n!=null){
  ring(0,0,22.3,milk,ink,2.5)
  print(n,0,1,31)
 }
}

function scaleKeeper(k,id,done,amount,t,age){
 const {put,ring,oval,ink,night,gold,ice,sky,blue,teal,green,red,rose,milk,streak,spark,path,line,rect,dot}=k
 const sway=Math.sin(t*3.27),eyes=Math.sin(t*1.78+2.68)>.991
 const smile=done||age<.413
 const sides=[-1,1]
 if(id==='candy'){
  portVisitor(k,17,{whole:true,grin:smile,wave:done?.89+.29*sway:.071,blink:eyes,ear:sway,tilt:.045*sway})
  for(const s of sides)put(0,0,s,0,()=>{
   path('M0-38Q12-52 21-45Q28-31 16-29Z',red,ink,1.9)
   dot(15,-38,2.8,milk)
  },1)
  ring(0,-37,6.3,gold)
 }else if(id==='robot'){
  for(const s of sides){
   oval(14*s,47,12,10,blue)
   put(s*25,23,1,-s*((smile?1.85:.457)+.163*sway),()=>{
    rect(-6,0,12,24,ice,6)
    ring(0,19,8.2,gold)
   })
  }
  rect(-24,9,48,37,sky,8)
  rect(-17,22,34,15,night,4)
  for(let i=0;i<5;i++)rect(-14+5.92*i,24,4.333,10,i<amount?'#7af798':'#6765a7',1,null)
  put(0,-4,1,.062*sway,()=>{
   line('M4-17L10-33',ink,4.89)
   ring(11,-36,6,smile?gold:rose)
   for(const s of sides)rect(32*s-7,-9,14,21,gold,5)
   rect(-34,-22,68,46,blue,10)
   rect(-29,-17,58,36,night,8)
   for(const s of sides){
    if(smile)line('M'+(s*13-5)+' 1q4-10 10 0',ice,4)
    else rect(13*s-3.65,-8,7.3,eyes?1.683:13,ice,3.71,null)
    streak(16*s-4,9,8,rose)
   }
   line('M-4 8Q0 13 4 8','#8dffee',2.522)
  })
 }else{
  const jade='#42c8a6',amber='#ff8e38'
  for(const s of sides)put(0,0,s,0,()=>{
   put(17,33,1,sway*.109,()=>path('M0 2Q10-27 35-32Q26-21 34-11Q21-12 22 4L8 10Z',red))
   path('M11-25L17-45Q34-33 25-15Z',gold)
   path('M15-19Q34-32 40-23L26-7Z',green)
   oval(14,47,13,9,teal)
  },1)
  oval(0,27,22,24,jade)
  oval(0,32,14,17,'#fff0ad')
  for(let s of sides)oval(s*22,30,7,11,jade)
  put(0,0,1,sway*.033,()=>{
   oval(0,-1,33,28,jade)
   for(let s of sides){
    if(smile||eyes)line('M'+(s*16-5)+' 0q5 6 10 0',ink,3)
    else{
     oval(s*16,-2,3.9,5.6,ink,null)
     dot(s*16-1,-4,1.74,milk)
    }
    oval(25*s,7,4.4,3,rose,null)
   }
   for(const j of [-1,0,1])dot(j*7,-18+4*Math.abs(j),j?2.559:4,gold)
   oval(0,13,19,12,'#bbef90')
   for(let s of sides)dot(6*s,10,2.099)
   line('M-3 17Q0 20 3 17',ink,1.91)
   for(let i=0;i<2;i++){
    const h=(t*1.55+i*.5)%1
    ring(22+14*h,11-h*23,2+2*h,'#ffdda377','#fee9cf',1.253)
   }
  })
 }
}

function balanceTable(k,id,state,time,age){
 const {put,path,line,ring,oval,dot,rect,print,star,spark,streak,grad,ink,teal,wood,tan,milk,blue,sky,red,rose,green,gold,ice,night,plum,berry}=k
 const {angle,goal,total,selected,matched,done,last}=state
 const candy=id==='candy',robot=id==='robot'
 const surface=candy?berry:robot?night:'#75313c',shade=candy?'#f9d9c2':robot?ice:'#ffb16c'
 const tilt=angle(age),height=79,arm=190
 const bob=Math.sin(time*2.53)
 rect(0,0,624,312,grad(0,0,0,316,candy?'#f78187':robot?'#6166bf':'#522f65',shade),0,null)
 // Shop windows, control strips or glowing coals.
 if(candy){
  for(let i=0;i<15;i++){
   rect(43*i-11,-10,43,58,i%2?'#ff5e78':milk,17,berry,2.317)
   if(i%2)dot(43*i+10,27,7,milk)
  }
  for(let i=0;i<4;i++){
   const x=49+173*i
   for(let j=0;j<5;j++)dot(x+(j%2)*17,70+j*46,6,'#fff7e874')
  }
 }else if(robot){
  for(let j=0;j<21;j++){
   rect(15+30*j,-4,20,38,night,5)
   rect(18+30*j,7,14,16,Math.cos(time*3.361+j)>0?ice:sky,2,null)
  }
  for(let s of [-1,1])put(s===1?0:624,0,s,0,()=>{
   line('M-8 91H23L39 107V207L25 221H-4M3 75H30L57 102V234L31 265H-7',blue,5.688)
   for(let y of [107,151,190])ring(39,y,9,'#80ffc8',night,2.58)
  },1)
 }else{
  for(let i=0;i<9;i++){
   let x=80*i
   rect(x-36,-10,71,82-(i%2)*11,'#65344f',12)
   path('M'+(x-46)+' 271l1-83q8 19 27 19l-2-50q31 33 33 50l14-35q25 44 14 98Z','#ef6f35',null)
  }
  for(let i=0;i<30;i++)spark((i*97)%632,303-(i*31+time*20)%320,.571+.37*Math.sin(i),gold)
 }
 rect(-6,262,638,54,surface,6)
 rect(-4,260,632,13,candy?tan:robot?teal:'#c85036',3)
 for(let i=0;i<21;i++)streak(i*30+6,290,14,shade)
 // Column and dial. The centre pin and pointer both lie on the beam.
 path('M294 85L331 85L352 249H274Z',surface)
 rect(228,5,168,48,surface,19)
 for(let i=0;i<5;i++){
  const x=251+i*30
  ring(x,29,12,i<matched?gold:milk)
  if(i<matched)line('M'+(x-5)+' 29l3 4l8-9',teal,3.522)
  else print(i+1,x,29,15)
 }
 put(312,height,1,tilt,()=>{
  rect(-200,-10,400,20,surface,10)
  rect(-183,-6,366,7,gold,4,null)
  path('M-11-6L0-25L11-6L0 12Z',red)
  ring(0,0,15,gold)
  ring(0,0,7,milk)
 })
 put(312,182+1.68*bob,1.332,0,()=>scaleKeeper(k,id,done||last,matched,time,age))
 rect(227,238,170,58,surface,17)
 rect(234,244,156,45,milk,14)
 print(goal+(goal===total?' = ':total>goal?' < ':' > ')+total,312,267,31,ink,149)
 for(let s of [-1,1]){
  const x=312+s*arm*Math.cos(tilt),y=height+s*arm*Math.sin(tilt)
  const left=s===-1,value=left?goal:total
  const color=left?red:blue
  put(x,y,1,0,()=>{
   for(const u of [-1,1]){
    line('M0 0L'+(86*u)+' 117',ink,6.472)
    line('M0 0L'+(86*u)+' 117',gold,2.886)
   }
   ring(0,0,9.787,gold)
   dot(0,0,3.157,surface)
   path('M-98 114L-79 142Q-73 151-60 151H60Q74 151 79 142L98 114Z',color)
   rect(-99,109,198,11,gold,4)
   if(left)put(0,75,.952,0,()=>scaleGoods(k,id))
   else if(!selected.length){
    ring(0,77,26,milk,ink,3.7)
    print('?',0,77,39)
   }else selected.forEach((n,i)=>{
    const first=Math.min(selected.length,3)
    const pos=i<3?i-(first-1)/2:i-3-(selected.length-4)/2
    const h=i<3?90:51,unit=selected.length===1?.837:id==='candy'?.552:.594
    put(pos*45,selected.length===1?76:h,unit,0,()=>scaleGoods(k,id,n,true))
   })
   rect(-45,111,90,48,milk,12)
   print(value,0,135,41,ink)
  })
  if(done||last)for(let j=0;j<3;j++)spark(x+(j-1)*62,y+48-12*j,1.18+.661*Math.cos(time*5.355+j),milk)
 }
}

