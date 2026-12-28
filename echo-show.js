// Four simple silhouettes are shared by the instruments, the pads and
// the score strip. The entire performance is readable without sound.
function showBadge(k,i){
 const {path,star,oval,dot,line,spark,ink,red,gold,green,teal,blue,ice,milk,put,ring}=k
 if(i===0){
  path('M0 33C-12 27-38 5-36-13Q-34-28-21-29Q-9-31 0-18Q11-33 24-28Q36-24 36-10Q36 10 0 33Z',red,ink,4)
  line('M-26-10Q-24-21-15-18',milk,5.7)
  dot(16,4,3.27,'#ff9d76')
 }else if(i===1){
  star(0,0,1.111,gold,.073)
  star(0,1,.627,'#ffc434',ink,.073)
  spark(0,1,1.267,milk)
 }else if(i===2){
  path('M13-34C-1-23-2 8 33 6Q29 25 12 31C-24 45-52-2-21-27Q-5-40 13-34Z',blue,ink,4)
  line('M-23-5Q-23-13-15-19',ice,5)
  dot(-23,6,3.33,milk)
  spark(19,-13,1.44,blue)
 }else{
  for(let j=0;j<4;j++)put(0,0,1,Math.PI/2*j,()=>{
   path('M0 1C-26-18-20-32-12-32Q-10-38 0-32Q12-40 15-28Q22-17 0 1Z',green,ink,3.45)
   line('M0-8L0-22',teal,3.22)
  })
  ring(0,0,9.77,milk)
  dot(0,0,6.418,gold)
 }
}
function velvetLion(k,bob,strike,blink){
 const {dot,ring,line,oval,rect,put,milk,ink,red,berry,gold,sky,rose,path,streak,star}=k
 const sides=[-1,1]
 for(const s of sides){
  oval(s*27,69,18,17,red)
  oval(s*31,77,21,9,gold)
  for(let i of [-1,0,1])dot(s*30+i*8,77,3.84,milk)
 }
 oval(0,47,45,30,berry)
 for(let i=0;i<3;i++)oval(0,48+i*7,37-4*i,9,i%2?red:gold)
 put(0,-7-14*strike+2.76*bob,1,.073*bob,()=>{
  oval(0,2,59,42,red)
  put(0,6+16*strike,1,.03*bob,()=>{
   for(let i=-2;i<=2;i++)oval(9*i,41-Math.abs(i),5.77,18-Math.abs(i)*2,milk)
   rect(-31,13,62,29,berry,13)
   rect(-31,32,62,12,gold,6)
   for(let i=-2;i<=2;i++)rect(10*i-5,24,10,10,milk,2,ink,1.296)
  })
  for(let s of sides)put(0,0,s,0,()=>{
   put(45,-25,1,.048*bob+.411*strike,()=>{
    path('M-14-5Q8-31 23-18Q27 8-8 9Z',gold)
    oval(8,-10,8.226,5.66,rose)
   })
   for(let j=0;j<6;j++)ring(52-3*j,5+6*j,7.53,j%2?milk:gold,ink,1.546)
   ring(25,-1,23.45,milk)
   ring(25,-2,17.96,red,ink,1.617)
   ring(25,-2,14.62,gold,ink,1.476)
   if(blink)line('M15-3Q25 6 35-3',ink,4)
   else{
    dot(24,-2,12.601)
    dot(20,-6,4.613,milk)
    dot(30,.91,2.97,milk)
   }
   put(4,-26-8*strike,1,-.162*strike,()=>{
    path('M0 5Q10-20 36-10Q53-5 48 8Q44 16 38 6Q19-3 7 11Z',gold)
    line('M13 1Q21-7 33-4',milk,3.9)
   })
   oval(16,22,21,10,milk)
   oval(27,21,6,3.893,rose,null)
  },1)
  path('M-9-42Q0-50-4-62Q13-55 7-40Z',gold)
  ring(0,-31,14,gold)
  ring(0,-31,9,sky)
  star(0,-31,.195,milk)
  oval(0,15,15,9,berry)
  for(let s of sides)dot(s*6,15,2.824)
 })
}
function paperSwallow(k,bob,strike){
 const {path,put,ink,line,oval,ring,dot,milk,gold,night,teal,sky,red,green,ice}=k
 line('M0 9Q'+(-25-9*bob)+' 52 16 86',ink,2.5)
 for(const [j,y] of [49,64].entries())put(-2+j*6,y,1,.158*bob,()=>path('M0 2L-15-4L-13 5L0 4L16 6L13-4Z',j?teal:red))
 put(0,-4-23*strike,1,.142*bob-.236*strike,()=>{
  for(let s of [-1,1])put(0,0,s,0,()=>{
   path('M1 2Q32 22 38 59L8 38L0 29Z',night)
   path('M5 15L29 48L9 32Z',sky,null)
   put(0,3,1,-strike*.278+.043*bob,()=>{
    path('M0-12Q37-36 69-36Q66-4 24 23L0 11Z',night)
    path('M10-10Q44-28 60-26Q51 1 14 14Z',teal)
    path('M9 6L32-12L59-26L34 1L19 12Z',ice)
    line('M25-3L32-12L44-16',milk,3)
    ring(43,-11,7,gold)
    dot(43,-11,3.167,red)
   })
   dot(19,7,2.653,milk)
  },1)
  oval(0,6,19,29,milk)
  oval(0,-14,24,22,night)
  oval(0,-10,19,16,milk)
  for(let s of [-1,1]){
   dot(10*s,-13,5.108)
   dot(10*s-1,-15,1.85,milk)
  }
  path('M-7-7H7L0 1Z',gold)
  path('M0 7L-16 2L-16 16L0 10L16 17L16 3Z',red)
  ring(0,9,5,gold)
 })
}

function echoTable(k,id,state,t,age){
 const {row,count,show,last,done}=state
 const {put,oval,path,rect,ring,dot,spark,streak,grad,star,print,line,milk,ink,sky,teal,fir,green,tan,wood,red,rose,berry,blue,night,plum,ice,gold}=k
 const stage=id==='stage',bell=id==='bell',b=Math.sin(t*2.75),blink=Math.cos(t*2+.76)>.995
 const wave=last!=null?Math.sin(Math.PI*counterPhase(age,0,.482)):0
 const body=stage?'#803657':bell?night:teal
 rect(0,0,624,314,stage?grad(0,0,4,314,'#9a2f56','#f7795d','#ffd268'):
  bell?grad(0,0,100,315,'#404780','#72ddf6','#fff7e2'):grad(0,0,370,300,'#83ddd5','#e4fdb1','#b6d461'),0,null)
 if(stage){
  for(let i=0;i<9;i++){
   oval(26+74*i,10,47,43,red)
   line('M'+(74*i-13)+' 29q42 39 79-8',gold,6)
  }
  for(let i=0;i<8;i++){
   line('M'+(12+85*i)+' 0v32',ink,4)
   rect(85*i+5,31,14,33,gold,7)
  }
  for(let i=0;i<4;i++)spark(25+i*49,84-13*(i%2),1.17+.39*Math.sin(i+2*t))
 }else if(bell){
  for(let i=0;i<9;i++)path('M'+(i*90-65)+' 178l63-122l67 125Z',i%2?sky:ice,blue,1.971)
  for(let i=0;i<32;i++)dot((i*147)%631,((i*43+18*t)%216),2.47+i%4,milk)
  for(let i=0;i<10;i++)oval(i*80-10,193,70,27,i%2?milk:ice)
 }else{
  for(let i=0;i<8;i++)put(4+i*96,192,1,.193*Math.sin(i*3.11+t*.89),()=>{
   for(let j=0;j<3;j++)rect(-10,-72*(j+1),20,71,j%2?green:'#87ce89',4,teal,2.196)
   path('M-6-71Q-7-102-50-98Q-32-77-6-71Q1-102 33-110Q22-76-6-71Z',green,fir,2)
  })
 }
 rect(-9,182,642,40,stage?wood:bell?sky:teal,4)
 rect(-9,178,642,13,stage?gold:bell?milk:green,5)
 oval(91,184,76,8,'#50344854',null)
 const strike=done?.51+.472*b:wave
 put(89,stage?101:bell?112:92,stage?1.046:bell?1.18:1.09,0,()=>{
  if(stage)velvetLion(k,b,strike,blink)
  else if(bell)portVisitor(k,6,{whole:true,winter:true,grin:done||strike>.082,blink,tilt:b*.073+.178*strike,ear:b,wave:.054+.976*strike})
  else paperSwallow(k,b,strike)
 })
 if(!stage)rect(177,12,440,22,bell?ice:green,11)
 for(let i=0;i<4;i++){
  const x=i*109+231,hit=last===i?wave:0,s=Math.sin(t*3.42+i*2.73)
  const high=(last===i)||(done&&s>0)
  const col=[red,gold,sky,green][i]
  if(high)oval(x,114,51,68,'#fffdad71',null)
  if(stage){
   put(x,112+12*hit,1,.078*hit,()=>{
    rect(-37,4,74,65,wood,7)
    rect(-44,-34,88,85,berry,17)
    for(let j of [-1,1])line('M'+(j*34)+' 14v26',col,5)
    rect(-46,31,92,16,col,8)
    for(let j=-2;j<=2;j++)dot(j*17,39,3.609,milk)
    ring(0,-7,43,col)
    ring(0,-7,36,milk)
    put(0,-7,.737,0,()=>showBadge(k,i))
    put(47,-3,1,hit*-1.025+.217*s,()=>{
     rect(-4,-56,8,54,tan,4)
     ring(0,-51,10,gold)
    })
   })
  }else if(bell){
   const size=1.043-i*.063
   put(x,25,1,s*.057+hit*.212,()=>{
    const len=49+i*5
    line('M0 0V'+len,night,5.117)
    ring(0,0,8,gold)
    put(0,len+23,size,0,()=>{
     ring(0,47,12,gold)
     path('M-32-9Q-30-43 0-42Q30-43 32-9Q33 18 45 28V40H-45V28Q-34 18-32-9Z',col)
     ring(0,-1,31,milk,ink,2.326)
     rect(-48,29,96,14,gold,6)
     put(0,-1,.704,0,()=>showBadge(k,i))
     streak(-36,32,54,milk)
    })
   })
  }else{
   put(x,25,1,.031*s+hit*.237,()=>{
    const h=135-i*7.063
    line('M0 0V47',ink,4)
    rect(-33,40,66,h-25,green,15)
    rect(-28,43,44,h-30,'#bade6d',14,null)
    rect(-37,h-1,74,17,teal,8)
    oval(0,42,34,10,gold)
    oval(0,41,23,5,wood)
    ring(0,78,32,milk)
    put(0,78,.729,0,()=>showBadge(k,i))
   })
  }
  ring(x,189,17.626,high?gold:milk)
  print(i+1,x,189,24)
  if(high)for(let j of [-1,1])spark(x+38*j,70+63*(j+1)*.5-15*strike,1.405,milk)
 }
 rect(4,213,616,94,body,14)
 for(let i=0;i<row.length;i++){
  const x=312+85*(i-(row.length-1)/2),past=i<count,next=i===count
  rect(x-39,220,78,79,past?'#c1f6cc':next?'#fff0a2':milk,11,next?gold:ink,next?4:2)
  if(show||past)put(x,258,.86,0,()=>showBadge(k,row[i]))
  else print('?',x,260,41)
  if(past){
   ring(x+27,287,11,fir)
   line('M'+(x+22)+' 287l4 4l7-8',milk,3.036)
  }else if(next)path('M'+(x-13)+' 217h26l-13 13Z',gold)
 }
}

