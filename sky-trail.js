// Three tabletop maps. A sled on runners, a swimming turtle and a
// balloon with a hanging basket should each feel different to steer.
function paintSkyTrail(k,id,s,here,held,moves,trails,current,t,done){
 const {put,rect,ring,dot,oval,star,spark,streak,path,line,print,grad,ink,milk,gold,red,coral,berry,teal,sky,ice,blue,night,rose,plum,green,wood,tan,fir,c}=k
 const dive=id==='dive',iceCap=id==='sled',air=id==='air',duet=here.length>1
 const colours=['#de3933','#115baf'],paper='#fff4c9'
 const [first,last,waters,shade]=iceCap?['#b8e9ff','#f7ffff','#74c6ea','#4189be']:dive?['#44d7dc','#29a6cd','#159aba','#205786']:['#ffdda7','#e4b5ec','#d098e2','#955396']
 const coord=i=>[50+i%5*100,50+(i/5|0)*100]
 const sides=[-1,1]
 function clouds(x,y,v){
  put(x,y,v,0,()=>{
   path('M-34 9C-44 8-48-9-26-9Q-21-22-7-18C-1-36 25-33 23-12Q39-16 40 2Q37 10 27 9Z','#fffbebad',null)
   streak(-16,15,42,'#fffbeb8c')
  })
 }
 function spray(x,y,j){
  const a=Math.sin(t*1.91+j)*5
  ring(x+a,y+6*Math.cos(j+t*2),3.58,'#59c6fc29','#d2f7ff',1.8)
  dot(x-2+a,y+6*Math.cos(j+t*2)-1,1,milk)
 }
 function branch(x,y,angle,s,col){
  put(x,y,s,angle,()=>{
   const d='M0 0Q3-8 0-16Q-3-23-2-38M1-12Q12-11 13-17L14-24M-2-24Q-10-21-14-29'
   line(d,ink,11);line(d,col,6.53)
   streak(-2,-39,2.3)
  })
 }
 function pine(x,y,s){
  put(x,y,s,0,()=>{
   rect(-5,11,10,21,wood,3)
   path('M0-33L18-6H12L26 17Q3 31-26 17L-12-7H-19Z',teal)
   path('M-21-4L0-37L21-5Q14-1 8-5Q-3 4-9-3Q-15 0-21-4Z',milk)
   path('M-15 1Q0 8 15 1L26 16Q8 10 5 18Q-4 11-27 16Z','#b0eefc',null)
   dot(3,6,2.6,gold)
  })
 }
 function obstacle(j){
  rect(-47,-45,94,94,shade,14,ink)
  rect(-47,-49,94,91,j%2?waters:shade,14,ink)
  if(iceCap){
   path('M-44 21L-23-17L-12-16L7-42L40 12L30 27L-23 37Z',blue,ink,3)
   path('M-27 3L7-42L32 2L21-3L15 8L6-2L-5 6L-11-4Z',milk,ink,2.17)
   path('M-38 19L-18-11L-6 11L-16 8L-26 16Z',ice,null)
   pine(-24,8,.742)
   oval(19,32,22,7,milk,ink,1.98)
   spark(26,-24,.955,milk)
  }else if(dive){
   path('M-43 31L-35 1L-17-5L1-29L23-25L40 9L37 29Z','#6965a1')
   path('M-35 1L-18-5L1-29L23-25L11-18L8-3L-7 4L-11 17L-24 21Z','#9f83b8',null)
   for(let i=0;i<3;i++)dot(16+i*5,-6+8*i,3.65,'#423868')
   branch(-18,22,-.37,1.24,j%2?rose:coral)
   branch(13,32,.51,.918,gold)
   oval(-14,32,24,6,'#efa352',ink,1.874)
   spray(32,-27,j)
  }else{
   path('M-31 12C-50 9-44-18-27-15Q-25-32-11-29C9-48 28-28 25-16Q48-13 39 4Q34 14 18 11Z','#705995')
   path('M-35-9Q-34-16-25-14Q-27-32-10-27Q11-43 22-22Q8-28 4-19Q-8-22-16-11Z','#a48dcb',null)
   path('M-4 4L12 2L6 13L17 11L-4 37L-1 21L-14 23Z',gold)
   line('M-15-8l7 4M12-9l-7 4',ink,4)
   dot(-12,1,2.718,ink);dot(9,0,2.718,ink)
   line('M-30 16l-5 7M-22 24l-3 8M32 17l-6 11','#9cdcfb',3.37)
  }
 }
 function home(){
  oval(0,30,42,11,shade,null)
  if(dive){
   path('M-36 27Q-36-24 0-36Q33-29 35 24Z','#ffb778')
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3+.284
    ring(Math.cos(a)*17,Math.sin(a)*18-5,9,rose,wood,2)
   }
   oval(0,10,22,20,teal)
   oval(0,10,15,14,night,null)
   branch(-32,25,-.132,.825,coral);branch(30,27,.288,.969,mintColour)
   for(let j=-1;j<2;j++)oval(j*24,31,14,7,paper,ink,2)
  }else{
   rect(-31,-9,62,39,air?'#ffe296':red,3)
   if(air){
    line('M17-21V-43')
    path('M18-42L36-37L18-29Z',red)
   }else rect(16,-38,9,31,tan,1)
   path('M-40-8L-24-32H17L40-8Z',air?red:blue)
   if(iceCap)path('M-43-7L-27-36H17L43-7Q32-3 26-9Q17-1 11-9Q-2-4-6-9Q-21 2-26-8Q-33-2-43-7Z',milk)
   rect(-9,4,18,27,air?berry:wood,6)
   dot(4,19,2,gold)
   for(let j of sides){
    rect(j*21-6,2,13,16,done?gold:ice,2)
    line('M'+(j*21)+' 4v12',ink,1.5)
   }
   rect(-15,27,30,7,paper,2)
   if(air){
    rect(-15,-22,30,19,milk,3)
    line('M-13-20L0-10L13-20',berry,2.31)
   }else oval(-22,28,14,6,milk)
  }
 }
 const mintColour='#79f0ce'
 function hero(i,atHome,phase,time){
  const tone=colours[i]
  if(iceCap){
   for(const s of sides){
    rect(s*19-5,6,10,36,wood,5)
    ring(s*19,33,5.24,gold,ink,2.2)
   }
   rect(-30,5,60,30,tone,9)
   rect(-25,10,50,20,tan,6)
   put(0,-6,1.027,.079*Math.sin(phase),()=>portVisitor(k,i?7:6,{peek:true,grin:atHome,ear:Math.sin(phase),blink:Math.cos(time*1.684+3+i)>.994}))
   rect(-29,20,58,11,tone,5)
   streak(-25,22,13)
  }else if(dive){
   put(0,2,1.1,.059*Math.cos(phase),()=>tideBaby(k,2,atHome,phase))
   path('M-18 10Q-5 16 16 11L19 17Q5 23-15 17Z',tone,ink,2.39)
  }else{
   for(let j of sides)line('M'+j*21+' -10L'+j*15+' 21',ink,3)
   oval(0,-20,39,21,tone)
   oval(0,-20,25,21,paper)
   oval(0,-20,11,21,tone)
   line('M-31-28Q-22-37-10-37',milk,3)
   star(0,-16,.29,gold)
   put(0,14,.616,.095*Math.sin(phase),()=>portVisitor(k,i?13:0,{peek:true,grin:atHome}))
   path('M-26 23H26L22 38H-19Z',tan)
   line('M-24 23H24',tone,4.1)
  }
 }
 rect(0,0,500,500,grad(0,0,18,500,first,last),0,null)
 for(let i=0;i<25;i++){
  const [x,y]=coord(i)
  put(x,y,1,0,()=>{
   if(s.walls.includes(i))return obstacle(i)
   rect(-49,-49,98,98,'#fffce321',10,waters,2.37)
   if(iceCap){
    for(const j of sides)streak(j*28-8,j*31,19,milk)
    if(i%4===0)spark(-29,-28,1,milk)
   }else if(dive){
    const u=27*Math.sin(3.311*i)
    line('M-24 26Q-18 30-12 26T0 26T12 26T24 26','#aff4e0a4',2.51)
    spray(u,-16,i);spray(u-7,-5,i+2)
    if(i%3===0){
     path('M-38 42Q-41 26-35 18Q-24 21-34 42Z',mintColour,teal,2)
     path('M-34 38Q-32 25-21 22Q-17 35-34 43Z',green,fir,2)
    }
   }else{
    if(i%2)clouds(5*Math.sin(t*2+i)-4,16,.763)
    if(i%3===0)spark(-29,-30,.761,milk)
   }
  })
 }
 for(const [p,points] of trails.entries()){
  const col=colours[p]
  c.globalAlpha=.61
  for(let j=1;j<points.length;j++){
   const a=coord(points[j-1]),b=coord(points[j])
   const turn=Math.atan2(b[1]-a[1],b[0]-a[0])
   put(...a,1,turn,()=>{
    for(let r=0;r<3;r++)if(iceCap){
     rect(11+r*27,-11+6*p,17,5,col,2,null)
     rect(11+r*27,2+6*p,17,5,col,2,null)
    }else if(dive)ring(15+r*26,3*p,4.328,ice,col,2.71)
    else rect(16+r*24,5*p,13,7,col,4,null)
   })
  }
  c.globalAlpha=1
 }
 put(...coord(s.end),1,0,home)
 for(let j=0;j<2;j++){
  const taken=held[j]
  const [x,y]=coord(s.stars[j])
  put(x,y+(taken?0:3.841*Math.sin(t*2.537+j)),1,0,()=>{
   const col=duet?colours[j]:ink
   if(taken){
    ring(0,0,21,'#fff7d9ac',teal)
    line('M-11 1L-2 10L13-8',teal,6)
   }else{
    dot(0,0,38,'#fffbe499')
    put(0,0,1.021,.099*Math.cos(t*2+j),()=>{
     path('M0-38L11-14L39-10L18 7L24 34L0 21L-24 34L-18 7L-39-10L-11-14Z',gold,col,5.13)
     streak(-25,-8,11);spark(36,-33,1.126,milk)
    })
    if(duet){
     ring(0,1,16,col,ink,1.71)
     print(''+(j+1),0,1,21,milk)
    }else k.smile(0,3,1)
   }
  })
 }
 function person(i){
  const from=coord(moves[i].last),to=coord(here[i])
  const v=S.calm?1:counterPhase(t,moves[i].time,.177)
  const step=Math.sin(Math.PI*v),both=duet&&here[0]===here[1]
  const x=from[0]+(to[0]-from[0])*v,y=from[1]+(to[1]-from[1])*v
  const stand=here[i]===s.end
  const h=air?3.867:dive?2.125:1.284
  if(current===i&&!done)rect(to[0]-46,to[1]-46,92,92,both?null:'#fff4be46',14,colours[i],4.14)
  put(x+(both?(i?21:-21):0),y+(stand&&done?7:0),both?.622:stand?.763:.896,0,()=>{
   oval(0,35,34,9,'#2b2c6257',null)
   const off=-(air?16:7)*step+Math.sin(t*3.24+i*2.42)*h
   put(0,off,1,(to[0]-from[0])*.00109*step,()=>hero(i,stand&&done,t*4.213+i*.661,t))
   if(duet){
    ring(28,23,17,colours[i],milk,2.89)
    print(''+(i+1),28,23,21,milk)
    if(held[i])star(-27,25,.368,gold)
   }
   if(!done&&moves[i].time>0&&!S.calm)for(let j of sides)spark(29*j,27,step,milk)
  })
 }
 if(duet)person(1-current)
 person(current)
 if(done)for(let i=0;i<18;i++)spark(27+(i*142.47)%444,23+(77*i)%451,1.04+.46*Math.sin(i+t*4),i%2?milk:gold)
}
