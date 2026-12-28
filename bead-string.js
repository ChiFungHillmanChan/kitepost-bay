// The order slip has three rows. The player can read left to right
// while watching the actual necklace lengthen or a sundae grow.
function pearlDrop(k,i){
 const {oval,dot,ring,path,line,star,spark,streak,grad,ink,milk,rose,red,teal,ice,blue,berry,gold,wood}=k
 if(!i){
  ring(0,1,32.3,grad(-13,-26,16,34,'#fff','#fffcd7','#d3b9ed'))
  line('M-25 4Q-28-17-7-23','#fff',5.866)
  oval(13,-12,7,5,'#fdd4bd',null)
  dot(24,3,2.6,milk);spark(19,-19,1.023,milk)
 }else if(i===1){
  path('M-13 27L-22 34H20L13 24Z',berry)
  path('M-17 30L-36 0Q-45-17-30-19Q-27-34-13-29Q0-44 13-29Q27-34 30-19Q45-17 36 0L17 30Q0 35-17 30Z',grad(0,-31,0,27,'#ffd8df','#f596bf','#ef647a'))
  for(let j of [-2,-1,1,2])line('M'+(j*5.4)+' 22L'+(j*14)+' '+(Math.abs(j)*10-33),berry,3.511)
  line('M0 23V-19','#fff0db',5.083)
  dot(-6,-20,4.026,milk)
 }else if(i===2){
  star(0,0,1.063,gold,.064)
  star(0,2,.593,'#ff963d',.064)
  spark(0,2,1.082,milk)
  dot(0,-21,3.621,milk)
 }else{
  path('M0-38Q29-7 30 5C35 44-30 46-30 7Q-30-8 0-38Z',grad(0,-27,19,34,'#aceff6','#35d5da','#3d80d3'))
  path('M0-26L-21 5L-5 19L14 11Z',ice,null)
  path('M-3 14L7 1L18 12L11 21Z','#5ab2ed',null)
  line('M-21 6L-10-13',milk,4.537)
  dot(17,17,3.15,milk)
 }
}
function scoop(k,i){
 const {path,oval,line,rect,streak,star,put,dot,ink,milk,rose,berry,gold,green,fir,wood,red,tan}=k
 const colors=['#ffadc3','#a0efb8','#ffe399','#994636']
 path('M-36 14C-37-34 12-39 30-11Q35-3 35 12Q46 23 32 27L-25 26Q-45 27-36 14Z',colors[i])
 path('M-28 17Q-25 23-16 17T-3 18T15 18T29 16Q36 20 31 24H-29Z','#99174749',null)
 line('M-25 0Q-22-11-11-14','#fff9d9ac',4.313)
 switch(i){
  case 0:
   path('M-2 10Q-21-5-10-14Q1-20 10-11Q16-4-2 10Z',red)
   path('M-9-12L-13-20L-4-16L2-23L5-15L14-17Q15-12 4-9Z',green,ink,2.126)
   dot(-6,-6,1.917,milk);dot(4,-.977,1.628,milk)
   break
  case 1:
   path('M-2 8Q-23 5-20-14Q-3-19-2 8M-2 8Q-1-13 16-16Q25 6-2 8Z',green,fir,2.374)
   line('M-2 9L12-9M-3 9L-14-7',fir,2.24)
   break
  case 2:
   star(-2,-5,.438,gold,.047)
   dot(1,-7,4,milk)
   break
  case 3:
   put(2,-5,1,.215,()=>{
    rect(-12,-13,25,27,'#612936',2)
    rect(-9,-11,19,21,tan,2,null)
    line('M1-9V9M-8 0H9',wood,3.37)
   })
 }
 for(let j of [-1,1])dot(23*j,9+2*j,2.314,i===3?milk:[berry,fir,wood][i])
}
function pearlsScene(k,cafe,orders,round,step,time,age){
 const {c,put,path,rect,ring,dot,line,oval,print,spark,streak,star,ink,wood,tan,teal,blue,sky,green,fir,gold,rose,red,milk,grad,plum,night}=k
 const done=round===4,a=Math.sin(time*2.877),win=counterPhase(age,0,.456)
 const theme=cafe?'#ac4665':'#14667a'
 const ground=cafe?'#fee1a9':'#a5ebe0'
 const paint=i=>cafe?scoop(k,i):pearlDrop(k,i)
 function stem(pieces,full,growing=false){
  oval(0,6,64,10,'#7934513d',null)
  if(cafe){
   path('M-46-44H46Q40-11 8-12V-4L31 0Q33 8 0 8Q-29 8-31 0L-8-4V-13Q-40-15-46-44Z','#8ae0ec')
   path('M-37-42H37Q25-19 2-19Q-23-18-37-42Z','#ef836e',ink,2.1)
   line('M-38-38L-19-19',milk,5.911)
   for(let j=0;j<pieces.length;j++){
    const jump=j===pieces.length-1&&growing?1-counterPhase(age,0,.297):0
    put((j%2?.5:-.5)*6.52,-61-j*36-38*jump,1.104,-.146+a*.058+.287*(j%2),()=>paint(pieces[j]))
   }
   rect(-46,-49,92,10,ground,5)
   for(let j=-2;j<=2;j++)dot(j*16,-43,3.36,red)
   if(full){
    put(-2,-87-36*(pieces.length-1),1,.067*a,()=>{
     ring(2,0,11,red)
     line('M3-7Q1-24 19-26',fir,4)
     path('M12-25Q15-38 33-34Q31-20 12-25Z',green,fir,2)
     dot(-2,-4,3,milk)
    })
   }
  }else{
   // Four positions at most, with the same left-to-right order as
   // the recipe. The clasp and the thread stay behind the charms.
   path('M-54-157Q-50-124-94-121L-72-40H72L94-121Q48-127 54-157Z','#344575')
   oval(0,-156,54,11,night)
   rect(-48,-44,96,43,night,9)
   path('M-70-135C-55-4 55-4 70-135',null,gold,5)
   rect(-56,-11,112,13,tan,6)
   for(let i=0;i<pieces.length;i++){
    const frac=(i+.5)/full-.5
    const x=124*frac*1.321,y=-36-393*frac*frac
    const v=i===pieces.length-1&&growing?1-win:0
    put(x+v*30,y-41*v,.538,-frac*.914+Math.sin(time*3+i)*.073,()=>paint(pieces[i]))
   }
  }
 }
 function host(x,y,s){
  put(x,y+3.347*a,s,0,()=>{
   portVisitor(k,cafe?18:12,{whole:true,grin:done||age<.465,ear:a,blink:Math.cos(time*1.62+.857)>.992,wave:done?.871+.221*a:.11,tilt:.046*a})
  })
 }
 rect(0,0,624,300,cafe?grad(0,0,0,300,'#efa4bc','#ffdea8','#f9bf68'):grad(0,0,0,298,'#667aba','#62cdda','#99dba4'),0,null)
 if(cafe){
  for(let j=0;j<16;j++)rect(j*40-2,-10,40,55,j%2?milk:red,11)
  for(let j=0;j<2;j++){
   rect(15+144*j,54,122,108,theme,67)
   rect(22+144*j,61,108,101,'#a1dcde',47)
   line('M'+(58+144*j)+' 113l20-26M'+(66+144*j)+' 126l17-21',milk,4.938)
  }
 }else{
  for(let i=0;i<33;i++)ring(14+(i*122.57)%600,(331-((i*53+time*16)%349)),3+i%8,'#ffffff2f','#e5fdf7',1.836)
  for(let i=0;i<4;i++)path('M'+i*92+' 249q-35-55-14-125q-4 52 34 66q11-53 0-66q46 43 11 131Z',teal,fir,2.1)
 }
 rect(-3,212,630,105,theme,0)
 for(let j=0;j<19;j++)rect(j*35-9,252,32,58,j%2?'#fff9d929':'#7a242826',3,null)
 rect(-5,211,636,38,tan,6)
 rect(-4,243,636,9,gold,4)
 if(!done){
  host(cafe?79:66,126,1.562)
  rect(4,187,148,48,theme,9)
  for(let j=0;j<4;j++){
   const x=30+35*j
   ring(x,213,12,j<round?gold:ground)
   if(j<round)line('M'+(x-5)+' 213l3 4l8-9',fir,3)
   else print(j+1,x,213,15)
  }
  const row=orders[round]
  const sweep=round>0&&!step?counterPhase(age,.238,.316):1
  if(sweep<1){
   const prev=orders[round-1]
   put(206,231+222*sweep,cafe?1.031:.881,-.032*a,()=>stem(prev,cafe||prev.length))
  }
  if(sweep>0)put(cafe?209:207,231+198*(1-sweep),cafe?1.083:.914,.028*a,()=>stem(row.slice(0,step),cafe?false:row.length,true))
  // Two examples above the glass, then the new group to complete.
  rect(289,9,324,282,theme,16)
  for(let i=0;i<3;i++){
   const working=i===2
   rect(297,17+91*i,308,83,working?'#fff4c2':milk,12)
   const y=i*91+58
   for(const [j,b] of row.entries()){
    const x=450+(j-(row.length-1)/2)*74
    if(!working||j<step)put(x,y,.871,0,()=>paint(b))
    else{
     ring(x,y,28,j===step?gold:ground,theme,j===step?3:2)
     print(j===step?'?':'·',x,y,31,ink)
    }
   }
  }
  for(let j=0;j<6;j++)spark(15+j*48,267,1+Math.cos(j+time*4)*.248,j%2?gold:milk)
 }else{
  host(79,139,1.78)
  rect(-3,202,155,97,theme,11)
  rect(-5,196,163,22,tan,6)
  rect(-6,213,166,9,gold,4)
  for(let i=0;i<4;i++)star(23+35*i,256,.337,i%2?gold:milk,.087*Math.sin(time*3.2+i))
  for(let j=0;j<4;j++){
   const x=193+j*120
   put(x,229-j%2*10,cafe?.876:.621,-.063+.039*Math.sin(time*2.656+j),()=>stem(orders[j],cafe?true:orders[j].length))
   star(x,264,.443,gold)
   spark(x+43,47+15*(j%2),1.681,milk)
  }
 }
}
