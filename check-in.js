// On the train platform and at the inn the visible ticket numbers,
// badges and faces stay with their owners even when the queue changes.
const guestHouse=(()=>{
 const residents=[6,7,9,8,10,11]
 const tickets=[12,13,21,23,31,32]
 const names=[['Pebble','小石'],['Flake','小雪'],['Fennel','茴香'],['Mallow','棉棉'],['Coco','小可'],['Bell','小鈴'],
  ['Noodle','麵仔'],['Popcorn','爆谷'],['Bagel','小圈'],['Pine','小松'],['Truffle','小菇'],['Plum','小梅']]
 const luggage=['#db5253','#69bef0','#a9c54e','#feb833','#a092ec','#f891b1']
 const words=[['Star','星星'],['Moon','月亮'],['Cloud','白雲'],['Sun','太陽'],['Flower','小花'],['Heart','愛心']]
 const floors=['#527bdc','#148c86','#8465c8']
 function tag(k,i,x,y,angle=0,size=1){
  const {put,path,line,star,ring,dot,oval,rose,gold,teal,red,ink,milk}=k
  put(x,y,size,angle,()=>{
   if(i===0)star(0,-1,.455,'#985331',.009)
   if(i===1)path('M5-14C-14-13-5 10 13 1Q10 17-6 13C-19 8-15-16 5-14Z','#5350ab')
   if(i===2)path('M-10 9C-18 7-19-4-10-4Q-6-18 6-9Q9-7 9-4C19-4 19 9 11 9Z','#72cbf7')
   if(i===3){
    for(let j=0;j<8;j++)put(0,0,1,j*Math.PI/4,()=>line('M0-12V-15','#ce5929',3.4))
    ring(0,0,9,gold,ink,2.1)
   }
   if(i===4){
    for(let j=0;j<5;j++)put(0,0,1,j*Math.PI*.4,()=>oval(0,-8,5,7,rose,ink,2))
    ring(0,0,5,gold,ink,1.9)
   }
   if(i===5)path('M0 14Q-18 3-14-7Q-10-16 0-8C12-19 25-3 0 14Z',red)
  })
 }
 function bag(k,i){
  const {rect,ring,put,streak,dot,milk,tan,gold,wood,ink}=k
  const cloth=luggage[i]
  rect(-15,-35,30,20,'#735260',5)
  rect(-9,-30,18,14,milk,2,null)
  for(const s of [-1,1])rect(s*23-6,23,12,11,ink,5)
  rect(-38,-23,76,53,'#ad693a',10)
  rect(-38,-27,76,52,cloth,9)
  rect(-37,13,74,10,'#841e3038',6,null)
  for(const s of [-1,1]){
   const x=s*25
   rect(x-4,-26,8,50,'#ffdd87',2,ink,1.9)
   rect(x-6,-5,12,10,gold,2,ink,2.05)
   dot(x,0,1.75)
  }
  streak(-18,-23,15);streak(0,-23,4)
  ring(0,0,18.9,milk)
  tag(k,i,0,0,0,.95)
 }
 function key(k,i){
  const {path,line,ring,dot,rect,put,streak,milk,gold,ink,ice,sky,blue,wood}=k
  const tone=floors[Math.floor(i/2)]
  put(-4,-3,1,.765,()=>{
   path('M-6-9H6V20H17V25H8V29H18V39H-6Z','#ed9233')
   path('M-5-9H5V17H17V22H5V27H17V34H-5Z',gold)
   line('M-1-4V28',milk,2.5)
   ring(0,-22,18,'#e68926')
   ring(0,-25,18,gold)
   ring(0,-25,13.5,tone,ink,2.2)
   for(let s=0;s<6;s++)put(0,-25,1,s*Math.PI/3,()=>{
    line('M0-10V0M-2.75-8L0-5L2.75-8',milk,1.83)
   })
   ring(0,-25,3.27,ice,blue,1.4)
  })
  line('M23-10Q33-6 26 3')
  put(20,14,1,.236,()=>{
   rect(-14,-13,28,37,tone,6)
   dot(0,-7,2.35,milk)
   const n=tickets[i]%10
   for(let j=0;j<n;j++)ring((j-(n-1)/2)*7.43,8,3.35,milk,ink,1.17)
  })
 }
 function decorate(k,i,hotel){k.put(48,49,1.094,0,()=>hotel?key(k,i):bag(k,i))}
 function face(k,i,hotel,pose){portVisitor(k,hotel?residents[i]:12+i,pose)}
 function inn(k,order,n,t,age){
  const {c,rect,path,line,ring,dot,oval,streak,spark,star,print,grad,put,sky,blue,milk,ice,ink,rose,red,gold,teal,tan,wood,berry}=k
  rect(0,0,625,269,grad(0,0,0,241,'#687ac7','#faa3be','#ffeab5'),0,null)
  dot(62,47,29,'#fff6bc')
  path('M-10 151L34 91L54 97L110 49L160 98L193 71L277 135L637 63V268H-5Z','#a8cdf5','#5b77b8')
  path('M75 79L110 49L141 79L122 75L114 80L98 69Z M177 86L193 71L221 92L198 86L193 90Z',milk,null)
  for(let i=0;i<14;i++){
   put(i*51-16,113+29*Math.sin(i*9),.5+((i+3)%4)*.11,.01,()=>{
    path('M0-92L25-39L16-41L34 6L20 4L44 52H-44L-20 4L-35 6L-16-41L-25-39Z','#208690','#27517b')
    path('M0-93L24-41L4-54L-6-48L-25-40ZM-16-41L-2-39L16-41L31-1L15-13L-5-9L-18-15L-32 0Z','#ecfffc',null)
   })
  }
  for(let i=0;i<49;i++)dot((i*122.21+6*Math.sin(t+i))%630,(27*i+19*t)%220,i%3+1.33,'#fff6f2e6')
  path('M-10 167Q100 126 218 151T630 152V273H-10Z',milk,'#81c8ed')
  for(const x of [256,563]){
   rect(x,1,22,34,'#b85546',4)
   rect(x-3,-3,28,10,milk,4)
  }
  rect(229,26,365,235,'#b56753',8)
  rect(237,36,349,214,'#ffda93',8)
  for(let i=0;i<3;i++){
   const y=222-68*i
   rect(223,y+10,376,11,floors[i],5)
   for(const x of [244,360,461,577])rect(x-4,y-50,9,60,'#e79872',0,'#924744',1.7)
  }
  rect(374,31,75,221,'#6b4354',7)
  for(const x of [384,438])rect(x,36,4,204,'#d69478',1,null)
  for(let i=0;i<3;i++){
   ring(411,209-68*i,20,'#482e4d','#ab6e5c')
   print(''+(i+1),411,209-68*i,20,'#ffd881')
  }
  const target=order[n-1]??0,from=order[n-2]??0,up=counterPhase(age,0,.387)
  put(411,209-68*(up*Math.floor(target/2)+(1-up)*Math.floor(from/2)),1,0,()=>{
   rect(-29,-26,58,50,gold,9)
   rect(-25,-21,50,41,red,6)
   line('M0-20V20','#b23d49',3)
   for(const s of [-1,1])rect(s*11-7,-16,14,22,'#a9f0ff',6)
   ring(0,8,12,milk,ink,2)
   print(''+(1+Math.floor((up<.5?from:target)/2)),0,8,17)
  })
  for(let j=0;j<6;j++){
   const x=j%2?517:302,y=202-Math.floor(j/2)*68
   const seen=order.indexOf(j)<n,v=order[n-1]===j?counterPhase(age,.17,.307):1
   rect(x-52,y-30,104,61,seen?'#ef6e55':floors[Math.floor(j/2)],9)
   rect(x-46,y-25,92,50,seen?'#ffe795':'#619ed5',8)
   if(seen){
    put(x,y,1,0,()=>{
     path('M-45-24H-16Q-15-4-45 13V-24ZM45-24H16Q19-3 45 13Z','#cc4a5e',ink,1.9)
     c.beginPath();c.rect(-46,-25,92,52);c.clip()
     const a=t*3+j
     put(7,3+42*(1-v)+Math.sin(a),.834,0,()=>face(k,j,true,{peek:true,grin:true,tilt:Math.sin(a)*.06,ear:Math.cos(a)}))
    })
   }else{
    rect(x-44,y-24,88,14,'#4a7fc0',6,null)
    for(let i=0;i<3;i++)line('M'+(x-16+i*11)+' '+(y+2)+'l14-17','#abd9ee',3)
    streak(x+22,y+14,17,ice)
   }
   rect(x-55,y+24,110,6,milk,4,ink,2)
   rect(x-53,y+3,38,25,milk,6)
   print(tickets[j],x-34,y+15.5,19)
   if(seen)spark(x+35,y-7,1.09+.17*Math.cos(j+t*4),milk)
  }
  path('M218 35L249 4H574L604 35Z',berry)
  for(let i=0;i<13;i++){
   const x=244+26*i
   path('M'+x+' 8l-11 26h15l9-26Z',red,null)
   ring(x+4,34,4.71,i%2?gold:milk,ink,1.6)
  }
  path('M225 23L243 3Q252-4 287 3H564Q576 0 595 22Q582 30 561 19Q537 27 505 16Q481 25 458 17Q386 28 356 16Q306 27 277 16Q250 27 225 23Z','#fffdf8')
  star(410,20,.555,gold)
 }
 function depot(k,order,n,t,age){
  const {c,rect,path,line,ring,dot,oval,streak,spark,star,print,grad,put,sky,blue,milk,ice,ink,rose,red,gold,teal,tan,wood,berry}=k
  rect(0,0,625,269,'#e88859',0,null)
  for(let j=0;j<13;j++)for(let i=-1;i<13;i++){
   const x=i*54+(j%2)*27,y=j*21
   if(x>216&&x<544)continue
   rect(x,y,53,20,j%3===(i+2)%5?'#ce6547':'#ed9261',3,'#a44a3b',1.6)
   streak(x+6,y+4,18,'#ffd29c')
  }
  put(106,34,1,0,()=>{
   const arch='M-87 171V61C-87-51 87-51 87 61V171Z'
   path(arch,'#9be2e8',ink,15)
   path(arch,grad(0,-24,0,122,'#6bc7e2','#ffe193'),milk,7)
   c.clip(new Path2D(arch))
   for(let i=0;i<15;i++){
    const x=i*14-93,y=72+Math.cos(i*11)*19
    oval(x,y,33,54,['#c8523b','#fdb839','#f28c2e'][i%3],'#cc552d',2)
    line('M'+x+' '+(y+79)+'v-93l-9-15',wood,4)
   }
   for(let i=0;i<16;i++)put((i*37+Math.cos(i+t)*16)%210-95,(i*37+t*24)%159-25,.91,Math.sin(i+t*3),()=>{
    path('M0-9Q10 0 0 7Q-11 3 0-9Z',i%2?gold:red,wood,1.3)
   })
   line('M-87 43H87M-43 42V-32M43 42V-32',milk,6)
  })
  rect(212,25,388,233,'#a05238',8)
  rect(221,33,370,208,'#ffdb8a',7)
  for(let j=0;j<6;j++){
   const x=285+j%3*121,y=86+Math.floor(j/3)*100,a=t*3.167+j*2
   const seen=order.indexOf(j)<n,v=order[n-1]===j?counterPhase(age,0,.481):1
   rect(x-55,y-43,110,89,seen?'#9be1c2':'#a55938',8)
   rect(x-49,y-37,98,75,seen?'#c3f4df':'#763e31',6,null)
   if(seen){
    put(x,y,1,0,()=>{
     c.beginPath();c.rect(-53,-41,106,82);c.clip()
     put(-7,-1+56*(1-v)+1.6*Math.sin(a),1.065,0,()=>face(k,j,false,{grin:true,peek:true,tilt:Math.sin(a)*.07}))
    })
    put(x+27,y+20,.5+.55*(1-v),-.152,()=>bag(k,j))
    spark(x+36,y-19,1.18+Math.cos(a)*.25,milk)
    spark(x-41,y-26,.82+Math.sin(a)*.17,gold)
   }else put(x,y-.7,1.115,0,()=>bag(k,j))
   rect(x-60,y+37,120,10,tan,3)
   rect(x-54,y+18,38,26,milk,6)
   print(tickets[j],x-35,y+31,19)
  }
  rect(205,15,403,18,'#33766c',6)
  for(let i=0;i<17;i++)rect(207+i*23.42,8,23.42,17,i%2?milk:red,6)
  rect(211,-7,391,18,teal,5)
  for(let i=0;i<3;i++)star(406+(i-1)*37,i===1?25:20,i===1?.577:.344,gold)
 }
 function scene(k,hotel,order,n,t,age){
  const {c,rect,path,line,ring,dot,oval,streak,spark,star,print,grad,put,sky,blue,milk,ice,ink,rose,red,gold,teal,tan,wood,berry}=k
  const i=order[n]??order[5],done=n===6,s=t*3.71+i*.69
  const enter=done?1:counterPhase(age,.01,.379)
  if(hotel)inn(k,order,n,t,age)
  else depot(k,order,n,t,age)
  put(105-77*(1-enter),104+2.8*Math.sin(s)+13*(1-enter),1.882,0,()=>{
   face(k,i,hotel,{whole:true,grin:done||age<.62,blink:Math.cos(s*.483+1.12)>.992,winter:hotel,wave:done||age<.91?.79+.29*Math.cos(2*s):.125,ear:Math.cos(s),tilt:.054*Math.sin(s)})
  })
  rect(-13,182,225,100,hotel?'#79365c':'#147274',9)
  rect(-11,176,231,19,tan,6)
  rect(-12,174,234,11,'#ffe4a4',6)
  for(const x of [11,199])for(const y of [206,255])ring(x,y,3.5,gold,ink,1.87)
  if(done){
   for(let j=0;j<3;j++)star(104+(j-1)*56,233-(j===1?9:0),j===1?.804:.634,gold,.156*Math.sin(s+j))
  }else{
   if(!hotel){
    put(66,229,1,.051*Math.sin(s),()=>{
     path('M-25-17L-9-26H24V25H-25Z',milk)
     dot(-15,-12,4)
     tag(k,i,2,3,-.011,1.27)
    })
    rect(99,205,74,47,'#ffebc3',8)
    print(tickets[i],136,228,35)
   }else for(let j=0;j<2;j++){
    const x=78+j*52
    rect(x-22,204,44,50,milk,8)
    print(String(tickets[i])[j],x,229,37,j===0?berry:ink)
   }
  }
  put(185,154,hotel?1:.765,.043*Math.sin(s),()=>{
   if(hotel){
    ring(0,-6,7,tan)
    path('M-19 14Q-19-5 0-4Q17-5 19 14Z',gold)
    line('M-11 7l4-4',milk,3.6)
    rect(-23,12,46,8,tan,4)
    rect(-27,19,54,6,wood,3)
    if(age<.58)for(const s of [-1,1])spark(16*s,-9,Math.sin(age*5.39),milk)
   }else bag(k,i)
  },hotel?1:.76)
  for(let j=0;j<4;j++)spark(31+159*(j%2),44+Math.sin(s+.4*j)*6+37*(j>>1),1.244+.27*Math.cos(j+s),j%2?gold:milk)
 }
 return {residents,tickets,names,words,tag,bag,key,decorate,face,scene}
})()
