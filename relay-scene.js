// Counter, two illuminated work areas, live player mirrors. The room is
// painted once. Only the little mechanisms move while a child is typing.
function relayScene(r){
 const news=r.id==='press',radio=r.id==='signal'
 const make=()=>{
  const canvas=document.createElement('canvas')
  canvas.width=1320;canvas.height=344
  const c=canvas.getContext('2d');c.scale(2,2)
  return portInk(c)
 }
 const base=make(),k=make(),cv=k.c.canvas
 cv.setAttribute('aria-hidden','true')
 const {ink,milk,red,coral,rose,ice,blue,teal,sky,night,berry,green,fir,plum,tan,wood,gold}=k
 const black='#312442'
 const insert=(side,x,fn)=>base.put(side?660-x:x,0,side?-1:1,0,fn,1)
 function room(){
  const {rect,line,dot,streak,path,oval,ring,spark,star,grad,put}=base
  rect(0,0,660,172,news?grad(0,5,0,156,'#ffb470','#ffebc5'):radio?grad(0,0,0,133,'#222046','#245894','#ea99f0'):grad(0,0,0,150,'#322451','#8a4b84'),0,null)
  if(radio){
   for(let i=0;i<104;i++)dot((i*137)%660,(i*131)%80,i%7===1?1.55:.75,milk)
   for(let i=0;i<30;i++){
    const x=i*22,y=41+(i*39)%57
    rect(x,y,22,95,i%2?'#3d3b7a':'#32295b',1,null)
    streak(x+1,y,20,i%3?sky:coral)
    for(let j=0;j<6;j++)streak(x+4,y+8+j*7,j%3?9:5,j%3?'#7978bb':gold)
   }
   ring(329,49,42,'#899af433',sky,1.5)
   ring(329,49,36,'#eef5ff','#ffc375',2)
   for(let i=-2;i<=2;i++)line('M0 '+(86+6*i)+'Q90 '+(108+6*i)+' 157 '+(48+6*i)+' M660 '+(86+6*i)+'Q580 '+(106+6*i)+' 511 '+(48+6*i),i%2?sky:night,2.4)
  }
  for(const side of [0,1])insert(side,0,()=>{
   if(news){
    const tile=side?teal:red
    rect(0,21,139,134,'#ab4641',2)
    rect(11,30,117,105,'#f3dfbf',3)
    rect(18,34,103,72,'#82c9dc',5)
    for(let j=0;j<4;j++){
     rect(19+26*j,65+j%2*8,24,37,side?'#5e9bad':'#5c89a3',1,null)
     for(let i=0;i<3;i++)streak(23+26*j,74+i*9+j%2*8,11,i%2?gold:milk)
    }
    line('M50 35V105M86 35V105M18 58H120',wood,6)
    line('M121 31L20 31',tan,6)
    line('M10 46H42M89 46H126',ink,3)
    for(let i=0;i<7;i++){
     rect(-5+i*22,-11,22,36,i%2?milk:tile,8,ink,2)
     rect(-1+i*22,-11,14,29,'#fffcf063',5,null)
    }
    rect(144,-5,189,172,'#a94b3d',2)
    for(let j=0;j<4;j++)line('M145 '+j*47+'h185',tan,3)
    rect(128,0,20,172,wood,2);rect(132,0,4,172,tan,1,null)
   }else if(!radio){
    rect(0,-5,149,137,'#412d55',3)
    for(let j=0;j<3;j++){
     for(let i=0;i<10;i++){
      const col=[plum,teal,berry,'#426f9c','#9b6043','#cc6945'][(i+3*side+j*4)%6]
      const h=25+(j*7+i*37)%14
      put(i*14+4,(j+1)*42,1,(i+j)%7===2?.14:0,()=>{
       rect(0,-h,13,h,col,2,black,1.3)
       streak(3,-h+5,7,i%3?gold:tan)
       streak(3,-7,7,'#fedea783')
      })
     }
     rect(-3,(j+1)*42,154,7,wood,2);streak(0,(j+1)*42+1,144,tan)
    }
    rect(127,-4,20,146,tan,2)
    rect(131,3,11,121,'#b56144',2,wood,1.5)
    rect(139,4,57,152,'#462d69',2)
    for(let i=0;i<9;i++)spark(151+i*21,(i*61)%146,1.15,gold)
    star(153,19,.28)
   }
   if(!radio){
    const v=news?red:gold
    line('M12 8V44')
    rect(1,36,22,18,v,4)
    oval(12,47,14,12,v);streak(4,45,16,milk)
    line('M12 59V67',gold,3.8)
   }
   rect(-2,130,342,50,news?'#c6693c':radio?'#403769':'#8b4746',0)
   rect(-5,123,342,13,radio?night:tan,1)
   rect(-2,125,343,4,radio?sky:'#ffd391',0,null)
   for(let i=0;i<11;i++)line('M'+i*32+' 136l-21 36',radio?'#5e64ac':'#893e39',1.5)
   oval(73,149,56,10,'#301e4255',null)
   if(radio){
    for(let i=0;i<4;i++){
     ring(24+i*32,7,4,i%2?gold:sky)
     line('M'+(12+i*32)+' 16h12',ice,1.5)
    }
    rect(125,47,28,99,night,5)
    for(let j=0;j<6;j++)streak(131,56+13*j,14,sky)
   }
  })
  if(news){
   rect(142,122,376,32,'#664551',7)
   rect(147,134,366,20,wood,3)
   for(let i=0;i<2;i++)rect(155+i*185,134,163,12,black,3)
   rect(168,3,324,19,teal,6);streak(181,7,296,ice)
  }else if(radio){
   rect(148,16,364,137,'#3b467b',21,sky,4)
   rect(154,23,352,123,black,18,'#9978c6',2)
  }else{
   put(330,137,1,0,()=>{
    path('M-185 8L-171-96Q-103-134 0-99Q96-132 171-96L185 8Q97 0 0 21Q-97 0-185 8Z',berry)
    rect(-10,4,20,20,gold,6)
   })
  }
 }
 room()
 const {c,rect,line,ring,oval,star,dot,grad,put,path,streak,spark}=k
 const led=(n,x,y,done)=>{
  for(let j=0;j<n;j++){
   const u=x+(j-(n-1)/2)*13
   ring(u,y,4.2,j<done?(radio?'#9dffda':teal):j===done?gold:milk,black,1.67)
   if(j<done&&!radio)dot(u-1,y-1,1.22,milk)
  }
 }
 function cog(x,y,a){
  put(x,y,1,a,()=>{
   for(let i=0;i<8;i++)put(0,0,1,i*Math.PI*.25,()=>rect(-4,-23,8,12,tan,1,ink,2))
   ring(0,0,17,gold);ring(0,0,10,wood)
   for(let i=0;i<3;i++)put(0,0,1,i*2.094,()=>line('M0 0V-11',tan,4))
   ring(0,0,5.5,ice,ink,1.6)
  })
 }
 const roller=(x,y,n,pulse,v)=>{
  rect(x-69,y-19,138,30,black,5)
  rect(x-67,y-17,134,24,v,5)
  for(let i=-1;i<=1;i++)ring(x+i*49,y-3,5.6,tan,wood,2)
  const s=2*n+5*pulse
  streak(x-52,y-13+3*Math.cos(s),94,'#ffffff73')
 }
 function mechanism(i,word,n,age){
  const sign=i?1:-1,x=330+92*sign,col=i?teal:red
  const lift=S.calm?0:Math.sin(Math.PI*Math.min(age/240,1))
  if(news){
   // A slip rises out of the slot as its roller advances.
   const y=23-2.9*n/word.length-4*lift
   cog(x+96*sign,46,.7*n+.5*lift)
   cog(x+98*sign,85,.33-.7*n-.5*lift)
   line('M'+(x+96*sign)+' 46v49',wood,4)
   rect(x-75,y+2,150,121,'#d5a175',4)
   rect(x-69,y,138,128,milk,5)
   for(const j of [-1,1])for(let m=0;m<8;m++)ring(x+j*60,y+10+12*m,2.1,tan,wood,.75)
   for(let m=-2;m<=2;m++)streak(x-7+m*19,y+5,13,m%2?teal:red)
   put(x-46,y+7,.96,0,()=>relayDrawing(k,word))
   roller(x,145,n,lift,col)
   led(word.length,x,140,n)
  }else if(radio){
   rect(x-81,16,162,136,night,16,ink,3)
   rect(x-76,21,152,122,black,15,i?sky:coral,2.5)
   rect(x-64,26,128,101,grad(0,27,0,126,milk,i?'#affdee':'#ffe7cf'),12)
   for(let j=0;j<8;j++)line('M'+(x-61)+' '+(37+11*j)+'h122','#31547318',1)
   put(x-48,27,1,0,()=>relayDrawing(k,word))
   const screen=x+(n/word.length-.5)*111
   if(lift>.003)rect(screen-10,28,22,94,'#ffffff58',9,null)
   led(word.length,x,135,n)
   for(let j=0;j<7;j++)rect(x+(i?94:-108),112-10*j,15,7,j/7<n/word.length?i?ice:gold:'#302652',2,black,1)
   for(let j of [-1,1])ring(x+j*63,133,3.9,i?sky:coral,ink,1.5)
  }else{
   // Offset page edges around the spine. A little quill follows the lights.
   put(330,0,sign,0,()=>{
    path('M0 43Q82 9 169 42L181 141Q76 126 0 153Z',tan)
    path('M0 34Q82 0 165 32L181 135Q80 119 0 148Z',milk)
    path('M0 36Q5 30 15 30V143L0 148Z','#edb777',null)
    line('M19 40Q101 11 158 39L170 127Q94 114 19 136',tan,2)
    for(let i=0;i<4;i++)ring(16,51+19*i,1.7,wood,null)
   },1)
   put(x-46,26,.957,0,()=>relayDrawing(k,word))
   led(word.length,x,121,n)
   put(x+sign*(57+n/word.length*21),115-lift*9,sign,.13*lift*sign,()=>{
    path('M0 0Q-3-38 24-50L20-31L14-29L18-26Q16-15 0 0Z',i?sky:rose)
    line('M16-38L-6 7',wood,2.2)
   },1)
  }
  if(lift){
   for(const j of [-1,1])spark(x+j*45,40-22*lift,1.5*lift,j===sign?gold:coral)
  }
 }
 function meter(number){
  const col=news?gold:radio?ice:gold
  rect(314,16,32,124,radio?'#1e2a52':'#65334e',13,black,2)
  for(let j=0;j<4;j++){
   const y=33+j*29
   if(j>=number)ring(330,y,8,'#453051',j===number?col:'#a6857b',j===number?3:1.5)
   else star(330,y,.341,col)
  }
 }
 let handle=0,last=-1
 function attach(node,pair,progress,step,clocks){
  cancelAnimationFrame(handle)
  node.prepend(cv)
  function paint(time){
   if(!cv.isConnected||!modal.open||node!==$('relayScene'))return
   const ages=clocks.map(v=>Math.max(0,time-v))
   if(time-last>=26||time<last||last===-1){
    c.drawImage(base.c.canvas,0,0,660,172)
    for(let i=0;i<2;i++)mechanism(i,pair[i*2],progress[i],ages[i])
    meter(step)
    last=time
   }
   if(!S.calm&&ages.some(a=>a<297))handle=requestAnimationFrame(paint)
  }
  last=-1
  paint(performance.now())
 }
 return attach
}
