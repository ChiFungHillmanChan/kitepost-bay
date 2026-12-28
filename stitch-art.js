// The sample tile on the work table, the actual prize and the framed
// wall hanging use one chart. Individual yarn crossings keep the same
// direction in all three sizes.
function stitchCloth(k,id,dye,x,y,s,onPaper=false){
 const {c,put,rect,ring,dot,path,line,ink,milk}=k
 const [main,bg,trim]=stitchGames.theme(id,dye),pattern=stitchGames.pattern(id)
 put(x,y,s,0,()=>{
  rect(-111,-111,222,222,ink,9)
  rect(-107,-107,214,214,trim,8)
  rect(-102,-102,204,204,bg,4)
  for(let j=0;j<25;j++){
   const u=(j%5-2)*40,v=((j/5|0)-2)*40
   const fill=pattern[j]===1
   rect(u-19.75,v-19.75,39.5,39.5,fill?main:bg,1,'#63426070',1.479)
   if(fill){
    put(u,v,1,0,()=>{
     if(id==='gallery'){
      line('M-12-11L-3-14M-12-4L-6-6','#ffffff6b',3.843)
      line('M3 13L14 11','#5e344453',3.461)
     }else if(id==='camp'){
      line('M-13 13L13-13M-13-13L13 13','#fff3bb60',6.58)
      line('M-13-13L13 13','#4a2e5744',3.75)
     }else{
      for(let z=-1;z<=1;z++){
       rect(z*11-4,-16,9,33,z?'#66365230':'#fffffd58',3,null)
       rect(z*11-4,z===0?-14:2,8,11,'#fff8c973',2,null)
      }
     }
    })
   }
  }
  if(!onPaper)for(let j=0;j<4;j++)put(0,0,1,j*Math.PI*.5,()=>{
   for(let i=-5;i<=5;i++)line('M'+(i*17-4)+' -106h9',milk,1.977)
  })
 })
}
function stitchSample(k,id,dye,time){
 const {rect,path,line,oval,dot,ring,put,star,grad,streak,ink,tan,wood,gold,teal,sky,red,milk,green,rose,night}=k
 const gallery=id==='gallery',camp=id==='camp'
 const phase=Math.sin(time*3.27),tint=stitchGames.theme(id,dye)[0]
 rect(0,0,288,322,camp?'#a6d58e':gallery?'#a9ecdf':'#7161af',0,null)
 for(let j=0;j<30;j++){
  const x=j*173%284,y=(j*97+5)%320
  if(camp)path('M'+x+' '+y+'l-9 20h18Z','#69a153',null)
  else if(gallery)dot(x,y,j%3*4+6,'#e5f6bc')
  else k.spark(x,y,.854+.282*Math.sin(j+time*3),j%2?milk:gold)
 }
 for(let j of [-1,1]){
  rect(140+j*94,57,11,266,wood,5)
  if(!camp)ring(146+j*94,67,11,gold)
 }
 put(144,54,1.221,0,()=>portVisitor(k,gallery?1:camp?15:7,{peek:true,ear:phase,blink:Math.cos(time*2+1.547)>.99,tilt:.046*phase}))
 rect(13,83,262,213,camp?wood:tan,13)
 stitchCloth(k,id,dye,144,191,.979)
 if(gallery){
  put(54,60,.927,-.63+phase*.092,()=>{
   rect(-6,-29,12,58,red,5)
   path('M-7-25L-9-39L9-39L7-25Z',sky)
   path('M-8-39Q-13-46 1-60Q16-45 8-39Z',tint)
  })
  for(let j of [0,1,2])ring(219+j*23,307,8.7,[gold,tint,sky][j])
 }else if(camp){
  for(let s of [-1,1]){
   rect(137+s*114,92,14,183,'#9a512f',4)
   ring(144+s*114,96,7,gold)
  }
  rect(96,298,96,13,'#468f64',4)
  for(let j=-1;j<=1;j++)star(144+j*26,304,.225,gold)
 }else{
  for(let i=-4;i<=4;i++)put(144+22*i,300,1,.063*phase,()=>{
   rect(-5,-2,10,19,i%2?gold:tint,4)
  })
  star(231,52,.574,gold,-.236)
 }
}
function stitchBanner(k,id,dye,t){
 const {put,line,oval,dot,ring,path,rect,star,spark,grad,streak,ink,rose,milk,gold,teal,sky,green,red,tan,wood,night}=k
 const gallery=id==='gallery',camp=id==='camp',loom=id==='loom'
 const deep=gallery?teal:camp?wood:night
 const [main,bg,trim]=stitchGames.theme(id,dye)
 const s=Math.sin(t*3.421+.263)
 rect(0,0,624,254,loom?grad(0,0,0,231,'#352459','#8a60d2','#ef93cd'):camp?'#ffcf82':'#bfebe9',0,null)
 if(camp){
  dot(122,50,35,'#fff9bd')
  path('M0 172L76 79L93 98L201 22L280 92L368 12L556 126L625 59V230H0Z','#d7844a',wood)
  path('M160 51L201 22L241 55L213 50L195 63L183 52Z',milk,null)
  for(let j=0;j<21;j++){
   const x=15+j*31,y=89+47*Math.sin(j*4.99)
   put(x,y,.716+.195*Math.sin(j+2.44),0,()=>{
    rect(-5,19,11,71,wood,2)
    path('M0-36L24 14H16L35 52H-35L-16 14H-23Z',[red,'#ec863c',teal][j%3])
   })
  }
  path('M0 152Q241 93 628 148V260H0Z','#999d36')
 }else if(gallery){
  for(let j=0;j<12;j++)rect(-4+55*j,0,48,230,j%2?'#90d5cf':'#79c9bc',1,null)
  rect(0,192,628,64,'#c27643')
  rect(-4,185,631,12,tan,3)
  for(const x of [3,204,524]){
   rect(x+2,11,96,89,wood,3)
   rect(x+7,15,86,80,milk,3)
   path('M'+(x+10)+' 76l21-24l23 8l10-18l16 14v33h-70Z',green,null)
   dot(x+26,37,13,gold)
  }
 }else{
  dot(50,54,32,gold);dot(62,45,26,'#493375')
  for(let j=1;j<23;j++)spark(5+((j*231)%616),11+((j*73)%223),j%4*.31+.623,j%2?milk:gold)
  for(let j=0;j<14;j++)oval(j*49,249+7*Math.sin(j*4.827+t),51,j%2?29:42,'#f6e4ff',null)
 }
 // The animal gets to keep its piece: an easel painting, a sewn hiking
 // badge, or a banner behind the owl's telescope.
 put(128,107+3.742*s,2.074,0,()=>{
  portVisitor(k,gallery?1:camp?15:7,{whole:true,grin:true,ear:s,tilt:.061*s,wave:.718+.269*s,winter:loom})
 })
 if(camp){
  for(let j of [-1,1])rect(378+j*104,35,46,191,'#713937',13)
  rect(287,24,225,211,'#506845',42)
  rect(270,74,41,148,wood,13)
  rect(482,74,41,148,wood,13)
  rect(300,89,201,135,'#f6b562',21)
  rect(290,14,218,85,'#80ac50',24)
  for(let j of [-1,1]){
   const x=388+j*91
   rect(x,19,18,101,wood,4);rect(x-3,91,24,21,gold,3)
   dot(x+8,102,3.5)
  }
  put(397,126,.909,-.057,()=>{
   ring(0,0,122,wood)
   ring(0,0,117,trim)
   ring(0,0,107,bg)
   stitchCloth(k,id,dye,0,0,.706)
   star(-65,86,.381,gold,-.257)
   star(63,86,.381,gold,.257)
  })
  star(234,68,.641,gold,.21)
 }else if(gallery){
  for(let j of [-1,1])put(392+j*72,127,1,-j*.158,()=>rect(-9,-121,18,257,wood,3))
  rect(251,206,280,13,tan,4)
  rect(269,13,243,202,milk,4)
  stitchCloth(k,id,dye,391,113,.84)
  put(551,161,.947,.09,()=>{
   for(let j of [-1,1])put(j*11,7,1,j*.253,()=>{
    rect(-6,-57,12,88,tan,4)
    path('M-9-53V-69Q0-78 9-69V-53Z',j===1?main:trim)
   })
   path('M-32-1H36L23 72H-22Z',teal)
   rect(-34,-3,72,9,milk,4);dot(0,31,14,gold)
  })
 }else{
  for(let j of [-1,1])rect(378+j*116,21,9,231,wood,4)
  rect(247,21,281,17,tan,4)
  for(let j=-5;j<=5;j++)rect(384+j*18,198,9,32+j%2*7,j%2?main:trim,4)
  stitchCloth(k,id,dye,384,123,.872)
  for(let j of [-1,1])star(384+j*137,30,.627,gold,.271*j)
  put(552,149,1,.051*s,()=>{
   line('M0 0L-20 80M0 0L23 80',wood,8)
   put(0,0,1,-.579,()=>{
    rect(-42,-8,78,16,teal,3)
    rect(-4,-14,52,28,gold,3)
    rect(32,-19,14,38,teal,4)
   })
  })
 }
 for(let i=0;i<8;i++)spark(36+i*79,35+Math.cos(i*7.812+t)*13+i%3*73,.863+.4*Math.sin(i+4.133*t),i%2?milk:gold)
}
