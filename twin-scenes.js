// Each matching table has a separate environment. Six finished pairs
// tuck in six guests, reunite the tide pool or light six constellations.
const twinGames=(()=>{
 const traits={
  hospital:{
   name:n=>who(portVisitors[n]),
   prompt:['Match two faces to deliver a blanket.','翻開兩張卡。配對相同的臉，幫小病人蓋被。'],
   on:n=>n+t(' got a cosy blanket!','蓋好暖暖的被子了！'),
   win:['Six blankets delivered. Time for a nap.','被子都送到了。六位小病人，好好休息吧。'],
   hues:['#177f7e','#26a99a','#86ead3','#b8fff3','#194155']
  },
  aquarium:{
   name:n=>t(...poolAnimals[n]),
   prompt:['Match two cards to reunite the twins.','翻開兩張卡，幫海洋小動物找回雙胞胎。'],
   on:n=>n+t(' twins reunited!','雙胞胎又一起游泳了！'),
   win:['The tide is in. All six pairs are swimming together.','漲潮了。六對小動物都在一起游泳。'],
   hues:['#2861a4','#2498cf','#8aeeff','#aff9ff','#283059']
  },
  palace:{
   name:n=>t(...skyTwins[n]),
   prompt:['Match two cards to light the moonlit sky.','翻開兩張卡，配成一對，點亮月宮的夜空。'],
   on:n=>n+t(' lights up the sky.','把夜空照亮了。'),
   win:['Six constellations for a moonlit picnic.','六個星座亮起來，月光野餐可以開始了。'],
   hues:['#533989','#8063bd','#ffdc86','#fbefff','#422463']
  }
 }
 function card(k,id,key){
  const {c,put,line,path,oval,dot,rect,ring,milk,rose,gold,ink,streak,grad,star,spark}=k
  const [first,last,low,high,contrast]=traits[id].hues
  if(key==='back'){
   rect(0,0,96,96,grad(0,0,0,96,last,first),10,null)
   c.setLineDash([5,4]);rect(6,6,84,84,null,10,low,1.83);c.setLineDash([])
   for(const s of [-1,1])for(const j of [-1,1])put(48+s*30,48+30*j,.957,(s*j+1)*Math.PI*.5,()=>{
    if(id==='hospital'){
     path('M-7 2Q-7-9 6-6Q8 6-7 2Z',low,null)
     line('M-6 3L2-4',first,1.46)
     dot(4,6,3,milk);dot(-4,-9,2.25,rose)
    }else if(id==='aquarium'){
     ring(-1,0,5.73,null,low,1.85);dot(-2,-1,1.65,milk)
     dot(6,8,2.7,low)
    }else{
     spark(0,0,1.022,low);dot(8,-4,1.61,milk);dot(4,8,2.03,milk)
    }
   })
   for(let y of [13,83]){
    if(id==='hospital'){
     rect(40,y-2,16,4,milk,1,null);rect(46,y-7,4,14,milk,1,null)
    }else if(id==='aquarium')line('M35 '+y+'q3-5 8 0t9 0t9 0',low,2.53)
    else for(let j of [-1,0,1])star(48+12*j,y,j?.09:.148,low)
   }
   ring(48,48,27.23,high,contrast,2)
   ring(48,48,23.83,contrast,null)
   return
  }
  const i=+key[0],happy=key[1]==='y'
  put(48,49,id==='hospital'?1.024:.916,0,()=>{
   if(id==='hospital')portVisitor(k,i,{grin:happy,peek:true})
   else (id==='aquarium'?tideBaby:skyBaby)(k,i,happy)
  })
 }
 function ward(k,awake,last,time,age,from){
  const {c,put,rect,oval,ring,dot,line,path,star,spark,ink,milk,red,sky,gold,ice,teal,green,rose,tan,wood,blue,grad}=k
  const slumber=['#ee7894','#4bbcd3','#a6ce4e','#6aafaf','#efa94b','#967cdb']
  const dim='#915333',paper='#fff1d4',panel='#f0af67'
  rect(0,0,624,203,'#81c9ad',0,null)
  for(let i=0;i<26;i++)rect(i*24,0,23,119,i%2?'#a9e8c8':'#caefd3',0,null)
  for(let i=0;i<4;i++){
   const x=46+i*164
   rect(x,-21,92,73,wood,6)
   rect(x+5,-24,82,71,sky,3)
   oval(x+59,19,16,15,'#fdf8ae',null)
   for(let j=0;j<5;j++)oval(x+20+12*j,30+Math.sin(j)*7,12,11,milk,null)
   for(let j=0;j<6;j++)oval(x+13+j*13,42,8,7,green,null)
   rect(x+42,-3,8,51,tan,2)
   for(let j=0;j<3;j++)oval(x+14+j*32,4,17,12,j%2?rose:red,ink,2)
  }
  rect(-3,91,630,112,'#dda16c',0,dim)
  for(let j=0;j<4;j++)rect(-3,116+j*23,630,21,j%2?'#ffd299':'#f5bf81',1,null)
  for(let j=0;j<13;j++)rect(j*53,106+(j%3)*23,1.76,21,'#c5865b',0,null)
  for(const x of [218,381,546]){
   ring(x,24,14.5,paper,wood)
   rect(x-8,21,16,6,red,1,null);rect(x-3,16,6,16,red,1,null)
  }
  const progress=counterPhase(age,.02,.5),cx=from+(last<0?0:(99+last*88-from)*progress)
  for(let i=0;i<6;i++){
   const just=last===i,on=awake.includes(i)&&(!just||age>=.4)
   const x=98+88*i
   const pop=just?Math.sin(Math.PI*counterPhase(age,.313,.47)):0
   put(x,77,1,0,()=>{
    rect(-39,-17,78,65,wood,11)
    rect(-35,-12,70,55,paper,10)
    rect(-36,2,72,50,'#fffeee',6)
    const u=time*2.71+i
    put(0,4-10*pop,.962,.044*Math.sin(u),()=>portVisitor(k,i,{grin:on,blink:time&&Math.sin(.7*u)>.988,ear:.54*Math.sin(u)}))
    for(const side of [-1,1])rect(side*31-4,46,8,15,dim,3)
    rect(-38,20-8*pop,76,29+8*pop,on?slumber[i]:'#fde6bf',6)
    if(on){
     for(let j=-2;j<=2;j++)for(let y=0;y<2;y++)rect(j*14-5,25+11*y,10,8,(j+y)%2?'#ffffff6d':'#64303e25',2,null)
     for(const s of [-1,1])oval(s*17,19-8*pop,6,5,portVisitors[i].colors[0])
    }else{
     for(let j=-1;j<=1;j++)dot(11*j,33,2.86,'#bb8966')
    }
    rect(-39,46,78,8,panel,2)
    for(const side of [-1,1]){
     const u=side*36
     rect(u-4,20,8,35,panel,3)
     ring(u,20,5.2,gold)
    }
    if(pop)for(let j of [-1,1])spark(32*j,-28-9*pop,pop*1.499)
   })
  }
  put(cx-48,124+Math.sin(time*4.38),.823,-.019,()=>portVisitor(k,16,{whole:true,uniform:true,grin:last>=0,ear:.34*Math.sin(time*3),wave:.59+.21*Math.cos(3.5*time)}))
  cart(k,cx,151,age<.5?1-progress:0,slumber[last<0?2:last],time)
 }
 function cart(k,x,y,s,c,t){
  const {put,rect,dot,ring,line,path,teal,gold,ink,red,milk}=k
  put(x,y+.869*s*Math.cos(32*t),1,0,()=>{
   line('M-26 14H-36V-14H-43',ink,5.6)
   for(let j of [-1,1]){ring(19*j,25,8,'#704953');dot(19*j,25,3.571,gold)}
   for(let i=0;i<2;i++){
    rect(-20,-16-8*i,39+6*i,12,i?c:milk,5)
    ring(13-i*23,-10-8*i,3.4,milk,ink,1.4)
   }
   rect(-31,-8,62,27,teal,5)
   rect(-33,-8,66,6,gold,1)
   ring(0,7,12,milk)
   line('M-6 7H6M0 1V13',red,4.5)
  })
 }
 function pool(k,awake,last,time,age){
  const {c,put,path,line,ring,dot,rect,oval,ink,milk,blue,sky,ice,teal,green,coral,gold,rose,grad,spark}=k
  rect(0,0,624,200,grad(0,0,0,198,'#74eeef','#329cce','#2a638c'),0,null)
  for(let j=0;j<7;j++)put(j*110,0,1,0,()=>{
   path('M-20 0H44L-53 200H-63Z','#ffffec1e',null)
   oval(-10,-3,63,12,'#baf6f6',null)
   for(let i=0;i<5;i++){
    const r=2+i%3*2,v=(i*41+(tide(time)*16+j*37)%200)%200
    ring(1+6*Math.sin(i+time*1.36),194-v,r,'#93fbff33','#d4fff2',1.25)
   }
  })
  function tide(t){return t%12.5}
  path('M-5 171Q60 149 142 178T319 168T460 169T635 154V200H-5Z','#ddc286','#427b95')
  path('M-5 181Q60 158 125 177T310 179T444 183T632 167V200H-5Z','#ffdf92',null)
  for(let j=0;j<8;j++)put(-6+j*93,173+(j%3)*4,.6+.18*(j%3),.109*Math.sin(time+j),()=>{
   for(let a of [-1,1])put(a*9,0,a,-a*.24,()=>{
    path('M2 7Q9-11 4-28T8-54Q-11-46-9-25T-2 6Z',j%2?green:'#79d4ab',teal,2.31)
    line('M-1 6Q1-7-3-20',teal,1.92)
   },1)
   const twig='M13 10V-36M13-6Q22-4 25-22M12-14Q1-14 2-23'
   line(twig,ink,10);line(twig,j%2?rose:coral,5.9)
   oval(-1,7,13,7,teal)
   oval(12,10,11,5,ice)
  })
  for(let i=0;i<6;i++){
   const together=awake.includes(i)
   put(53+103*i,0,1,0,()=>{
    const phase=time*1.89+i*3.33
    if(!together){
     ring(0,117,24,'#1262a6a1','#89dfed')
     k.print('?',0,118,29,milk)
    }
    const pop=i===last?counterPhase(age,0,.357):1
    for(let j=0;j<2;j++){
     if(j&&!together)continue
     const u=Math.sin(phase+j*Math.PI)
     const v=8*Math.sin(phase*1.72+j)
     put((j?15:-10)+8*u,61+j*57+v+(1-pop)*(j?81:0),.881,(j?.08:-.08)*u,()=>{
      if(j)put(0,0,-1,0,()=>tideBaby(k,i,true,phase+j),1)
      else tideBaby(k,i,together,phase)
     })
    }
    if(together)spark(-28,137+6*Math.sin(phase),.91,gold)
   })
  }
 }
 function night(k,awake,last,time,age){
  const {c,put,path,line,ring,dot,rect,oval,ink,milk,blue,sky,ice,teal,green,coral,gold,rose,grad,spark,star}=k
  rect(0,0,624,200,grad(0,0,0,194,'#2f2359','#6658a7','#edb6e2'),0,null)
  for(let i=0;i<79;i++){
   const x=(11+i*53.651)%623,y=9+(i*179.561)%147
   const phase=time*2.44+i
   if(i%4===2)spark(x,y,.695+.247*Math.sin(phase),milk)
   else dot(x,y,i%2?1.47:2.09,i%5?ice:gold)
  }
  path('M-6 151Q29 130 58 159Q96 113 162 146Q211 114 272 149Q330 103 394 141Q451 107 506 155Q579 119 627 142V208H-6Z','#a78cce','#caa5e1')
  for(let i=0;i<=7;i++)put(i*94,189+Math.sin(i*1.714)*13,1,0,()=>{
   for(let n=0;n<4;n++)oval(24*n,5+(n%2?8:0),39,35,n%2?'#ffdfd6':'#fce3f2',null)
  })
  const pts=Array.from({length:6},(_,i)=>[54+103*i,67+(i%2)*41+4.6*Math.sin(1.49*time+i)])
  let lastX,lastY
  for(let i=0;i<6;i++){
   const [x,y]=pts[i]
   if(i>0){
    c.setLineDash([6,8])
    line('M'+lastX+' '+lastY+'L'+x+' '+y,'#eddcff',2.6)
    c.setLineDash([])
   }
   lastX=x;lastY=y
  }
  for(let i=0;i<6;i++){
   const [x,y]=pts[i],lit=awake.includes(i),w=i===last?counterPhase(age,0,.49):1
   if(lit){
    for(let j=0;j<3;j++)ring(x,y,47-j*4,'#fdf37331',null)
    for(let j=0;j<5;j++){
     const phase=j*1.257+.657*time
     spark(x+Math.cos(phase)*48,y+Math.sin(phase)*48,.614,gold)
    }
   }else ring(x,y,42,'#3f365a','#a4a6f5',2.24)
   put(x,y,lit?1+.235*Math.sin(Math.PI*w):.777,Math.sin(time*2.13+i)*.125,()=>{
    c.globalAlpha=lit?1:.722
    skyBaby(k,i,lit,time)
   })
   if(lit)star(x+35,y+24,.331,gold)
  }
 }
 return {traits,card,stages:{hospital:ward,aquarium:pool,palace:night}}
})()

function portPairs(a){
 const id=a.r.id,theme=twinGames.traits[id],stage=counterStage()
 const deck=shuffled([0,1,2,3,4,5,0,1,2,3,4,5]),awake=[]
 const opened=i=>awake.includes(deck[i])
 let first=-1,miss=-1,last=-1,from=83
 const field=()=>stage.window(624,200,venueLabel(a.r)+' · '+awake.length+'/6 · '+awake.map(theme.name).join(', '),'friendsView')
 const decorate=host=>stage.decorate(host,
  (pen,i,w,h,time,age)=>twinGames.stages[id](pen,awake,last,time,age,from),
  (pen,key)=>twinGames.card(pen,id,key))
 return {
  choose(key){
   const i=+key
   if(opened(i))return
   if(miss>=0)first=miss=-1
   if(i===first)return
   if(first<0)first=i
   else if(deck[first]===deck[i]){
    from=last<0?83:99+88*last
    last=deck[i];awake.push(last);stage.change()
    first=-1;sfx('got')
    if(awake.length===6)a.finish()
   }else{
    miss=i
    a.say('Different! Try again.','圖案不同，再試一次。')
   }
  },
  decorate,
  souvenir(host){
   host.innerHTML=field()+'<p class="twinDone">'+t(...theme.win)+'</p>'
   decorate(host)
  },
  view(){
   const hint=first<0?-1:deck.findIndex((v,i)=>v===deck[first]&&i!==first)
   const cards=deck.map((n,i)=>{
    const on=opened(i),shown=i===first||i===miss||on
    const face=shown?stage.icon(String(n)+(on?'y':'n')):stage.icon('back')+'<span>'+(i+1)+'</span>'
    const state=on?'matched':shown?'up':'down'
    const text=shown?theme.name(n)+(on?t(' · paired',' · 已配對'):''):t('Turn over','翻開')
    return a.btn(i,face+(on?'<b aria-hidden="true">✓</b>':''),(i+1)+' · '+text,state+(a.help&&i===hint?' suggest':'')+(miss!==-1&&!on&&shown?' unpaired':''))
   }).join('')
   const line=miss!==-1?'':first>=0?t('Find another ','再找一張')+theme.name(deck[first])+(S.lang==='zh'?'。':'.'):last>=0?theme.on(theme.name(last)):''
   return {prompt:t(...theme.prompt),status:awake.length+'/6',
    reply:line||t('Choose a card.','先選一張卡。'),board:field()+'<div class="portPairs">'+cards+'</div>',
    hint:hint<0?t('Turn one over. Its twin will have a dotted edge.','翻開一張，另一張會有點點邊框。'):t('Its twin is number ','另一張是第 ')+(hint+1)+t('.',' 張。')}
  }
 }
}
