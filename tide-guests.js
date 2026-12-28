// Tide-pool twins and star pairs. Each shape reads at small card size,
// even with the colour switched off, and animates again in the group scene.
const poolAnimals=[
 ['Clownfish','小丑魚'],['Jellyfish','水母'],['Sea turtle','海龜'],
 ['Pufferfish','河豚'],['Whale','鯨魚'],['Octopus','八爪魚']
]
const skyTwins=[
 ['Crescent','彎月'],['Sun','太陽'],['Ringed planet','星環行星'],
 ['Star','星星'],['Cloud','雲朵'],['Comet','彗星']
]
function littleFace(k,x,y,s,grin,blink=false){
 const {put,oval,dot,line,ink,milk,rose,path}=k
 put(x,y,s,0,()=>{
  for(let side of [-1,1]){
   const u=side*11.8
   if(grin||blink)line('M'+(u-4.19)+' -1q4.2 '+(grin?-8:5)+' 8.4 0',ink,3.3)
   else{
    oval(u,-2,3.77,5.21,ink,null)
    dot(u-1,-4.35,1.52,milk)
    dot(u+1.55,-1,1.07,'#c38362')
   }
   oval(side*17,4,4,2.73,rose,null)
   line('M'+(side*17-1)+' 4l1 -1.3','#ffebe6',1.34)
  }
  if(grin)path('M-5 1Q0 3 5 1C4 10-4 10-5 1Z','#ff867d',ink,2.1)
  else line('M-4 1q4 6 8 0',ink,2.48)
 })
}
function tideBaby(k,n,grin=false,phase=0){
 const {c,path,line,oval,ring,rect,put,dot,ink,milk,rose,red,coral,sky,blue,ice,berry,wood,gold,teal,green,fir,streak,plum}=k
 const sides=[-1,1],t=Math.sin(phase),a=Math.cos(phase)
 const shine=(x,y)=>{oval(x,y,6,2.7,'#ffffffab',null);dot(x+9.679,y,1.521,milk)}
 const reflect=(s,x,y,scale,turn,f)=>put(x,y,scale*s,turn,f,scale)
 if(n===0){
  put(-24,1,1,.22*t,()=>{
   path('M5-3C-19-25-25-11-19 1C-24 16-13 20 6 5Z',red)
   line('M-12-4l5 3M-12 7l5-4',gold,2.7)
  })
  path('M-18-16Q-4-38 16-14M-10 15Q-5 31 8 20',gold)
  oval(3,0,31,22,'#ff9135')
  path('M-21-13Q-27 1-18 15L-8 20Q-14 2-10-19Z',milk,ink,2.1)
  path('M-2-21Q-7-10-4 1L1-1Q1-12 7-21Z',milk,null)
  put(-11,7,1,.36*t,()=>path('M8-5C-4-2-9-1-6 6Q-1 14 7 6Z',red,ink,2.2))
  littleFace(k,14,1,.811,grin)
  shine(11,-13)
 }else if(n===1){
  for(let i=-2;i<=2;i++){
   const x=i*10,u=6*t*Math.cos(1.19*i),length=24-2*i*i
   const d='M'+x+' 6q'+(-u-5)+' 11 '+u+' '+length
   line(d,ink,8);line(d,i%2?ice:'#ffbcda',3.3)
  }
  path('M-31 6C-33-43 32-43 31 6Z','#efa8ef')
  path('M-31 6C-28-9-13 4 1 1S28-6 31 6Q34 19 20 12Q8 19 0 12Q-9 19-19 12Q-33 19-31 6Z','#c790d7')
  path('M-25-3Q-29-12-19-18M-18 4Q-12-12-25-6','#ffffff35',null)
  for(const s of sides)dot(22*s,4,2.71,milk)
  littleFace(k,0,-8,.947,grin)
  shine(-7,-23)
 }else if(n===2){
  for(const s of sides){
   reflect(s,12*s,9,.91,s*.34*t,()=>path('M0-11C35-22 29-5 17 2Q7 10-4 2Z',green))
   oval(16*s,18,8,10,green)
  }
  oval(0,6,24,22,fir)
  path('M-18 7Q0-2 18 7V16Q0 39-18 16Z','#9ece52')
  path('M0 4L10 10L7 21H-7L-10 10Z','#e4e959',fir,2)
  oval(0,-9,20,17,'#8fdd76')
  littleFace(k,0,-7,.832,grin)
  shine(-6,-20)
 }else if(n===3){
  put(-23,0,1,.35*t,()=>path('M6-4L-15-15L-17 10L5 4Z','#ee9146'))
  for(let j=0;j<11;j++){
   put(1,0,1,Math.PI*2*j/11,()=>path('M-5-22L1-34L7-20Z',gold,ink,2.2))
  }
  const r=26+1.176*t
  ring(1,-1,r,gold)
  oval(2,7,23,16,milk,null)
  path('M-18 7Q-35-1-27 12Q-20 22-16 10Z','#ff9049',ink,2.1)
  for(let j=0;j<5;j++)dot(8*j-14,-17+j*(j-4)*.585,2.83,'#dc8933')
  littleFace(k,5,2,1,grin)
  shine(-10,-12)
 }else if(n===4){
  put(12,-3,.906,-.246*t,()=>{
   path('M-1 5Q20 4 13-12Q6-21 7-28Q20-29 21-19Q28-28 32-24Q33-13 23-8Q24 12 4 19Z',blue)
  })
  oval(-6,2,30,22,'#66baff')
  path('M-34 9Q-13 12 4 5Q24 6 24 12C18 29-25 30-34 9Z',milk)
  path('M10 8Q7 25 22 18Q28 10 17 6',blue,ink,2.1)
  littleFace(k,-10,1,.99,grin)
  for(const s of sides){
   line('M-10-20q'+(s*2)+' -12 '+(s*11)+' -10',sky,3.3)
   ring(-9+15*s,-30+3*a*s,3.461,ice,'#468ad2',1.34)
  }
  shine(-13,-13)
 }else{
  for(let j=-2;j<3;j++){
   const u=t*(1-2*Math.abs(j%2)),x=11*j
   const d='M'+x+' 6q0 29 '+(2*j+3*u)+' '+(12+5*u)
   line(d,ink,14);line(d,'#fd809a',9)
   dot(x+2*j+3*u,18+5*u,2.3,milk)
  }
  oval(0,-5,27,23,'#ff8195')
  oval(-10,-23,10.6,7.4,'#ff8195',null)
  shine(-10,-21)
  littleFace(k,0,-5,1.14,grin)
 }
}
function skyBaby(k,n,grin=false,phase=0){
 const {c,path,line,oval,ring,rect,put,dot,ink,milk,rose,red,coral,sky,blue,ice,berry,wood,gold,teal,green,fir,streak,plum,spark,star}=k
 const side=[-1,1],t=Math.sin(phase)
 const goldlight='#ffe477',bluegrey='#857ad0'
 if(n===0){
  path('M14-30C-11-4 8 16 32 9C10 48-41 29-31-11Q-21-39 14-30Z',goldlight)
  littleFace(k,-13,6,.776,grin)
  star(19,-11,.375,rose,t*.3)
  spark(-15,-15,.6,milk);dot(-20,-11,1.43,milk)
 }else if(n===1){
  for(let j=0;j<10;j++)put(0,0,1,Math.PI*j/5+.058*t,()=>path('M-7-21L0-37L9-20Z',j%2?coral:gold))
  ring(0,0,25,'#ffb433')
  oval(0,1,20.4,19.3,goldlight,null)
  littleFace(k,0,1,1,grin)
  spark(-5,-13,.617,milk)
 }else if(n===2){
  put(0,0,1,-.34+.065*t,()=>{
   oval(0,2,40,11,rose)
   ring(0,0,27,'#a390ff')
   line('M-23-12Q-8-21 21-15','#f5c7ff',5)
   line('M-24 11Q-1 5 22 10',plum,5)
   path('M-38-1Q0 11 38-1Q40 14 0 14Q-41 13-38-1Z','#fcc5ce')
  })
  littleFace(k,-3,-6,.945,grin)
  dot(-17,18,3,milk);dot(-10,21,1.5,milk)
 }else if(n===3){
  star(0,0,1.142,gold,t*.081)
  star(0,0,.813,'#fff0be',t*.081)
  littleFace(k,0,3,.86,grin)
  spark(0,-17,.63,milk)
 }else if(n===4){
  for(let j=0;j<3;j++)line('M'+(-18+16*j)+' 4l-3 19',[rose,gold,sky][j],7.5)
  path('M-17 17C-40 18-41-10-24-11C-23-29 8-32 14-14C36-22 45 15 26 16Z',milk)
  oval(4,11,22,4,'#ceebff',null)
  littleFace(k,0,-1,1,grin)
  for(let i of [-1,0,1])spark(16*i-3,26+3*t*i,.717,[rose,gold,sky][i+1])
 }else{
  path('M-14 7Q-6-12 1-17L37-30L23-15L39-14L18-3L31-1Q21 12-14 19Z','#e67468')
  path('M-12 7Q3-13 23-19Q10-4 20-8L9 5Z',gold,null)
  ring(-12,8,24,'#61dae9')
  oval(-10,7,20,18,'#bcf8fb',null)
  littleFace(k,-12,9,1,grin)
  spark(35,10,.67,milk)
 }
}
