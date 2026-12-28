// The rehearsal starts with a lever and the black-and-white practice
// ball. Momo turns about the torso in flight and lands on the same deck.
const pandaBook=(()=>{
 const jade='#27834e',deep='#1f6a66',yellow='#d7ea42',lime='#8fc43c',mint='#87eac9',ink='#393347',cream='#fff4cf',white='#fffdf4',gold='#ffb930',red='#ee5940',bark='#9b5338',wood='#e2a652',sky='#59b7e2'
 const pair=[-1,1],tau=Math.PI*2,half=Math.PI*.5
 const ease=v=>v*v*(3-2*v),unit=v=>Math.min(1,Math.max(0,v))
 function move(t,roll,still){
  const cycle=(t%4.87)/4.87
  const u=still?.492:unit((cycle-.175)/.288)
  const back=still?0:unit((cycle-.644)/.318)
  const f=ease(back)
  const bend=still?0:cycle<.175?Math.sin(Math.PI*unit((cycle-.027)/.148))**2:Math.sin(Math.PI*unit((cycle-.463)/.123))**2
  const crouch=Math.sin(u*Math.PI)**2
  const spread=still?0:unit((cycle-.554)*20)*unit((.711-cycle)*14)
  const heading=still?roll?1.481:0:cycle>.637?-.667*Math.sin(Math.PI*back):.544*unit((.61-cycle)*12)*unit(cycle*16)
  return {x:-2.26+4.52*(u-f),z:.841-1.171*Math.sin(Math.PI*f),angle:roll?ease(u)*tau:0,
   y:1.934*4*u*(1-u),walk:Math.sin(back*Math.PI)**2,dip:bend,tuck:crouch,step:back*12*Math.PI,spread,heading}
 }
 function ball(k){
  k.orb(white,0,0,0,1,1,1)
  for(let s of pair){
   k.cir(ink,0,.468*s,0,.343,.081,.363)
   for(let j=0;j<5;j++){
    const p=tau*j/5+s*.176
    k.part('o',ink,.461*Math.cos(p),.207*s,.448*Math.sin(p),.324,.274,.14,0,-p+half)
   }
  }
 }
 function poles(k,x,y,z,h){
  const {cir,leaf}=k
  cir(jade,x,y+h*.5,z,.208,h,.201)
  for(let j=1;j<=4;j++){
   cir(yellow,x,y+h*j*.245,z,.285,.121,.279)
   const s=j%2?1:-1
   leaf(j%3?lime:jade,x+.25*s,y+h*j*.241,z,.944,.245,.247,0,0,.471*s)
  }
 }
 function garden(k){
  k.box(deep,0,.04,-.297,10.439,.094,3.861)
  for(let j=-8;j<=8;j++)k.box(j%2?jade:lime,j*.598,.111,-.296,.583,.09,3.684)
  k.box(ink,0,.122,1.533,10.334,.126,.189)
  k.box(gold,0,.151,1.426,10.412,.071,.107)
  for(let u of pair){
   for(let j=0;j<3;j++){
    const x=(3.589+j*.631)*u
    poles(k,x,0,-2.469,2.314+.737*Math.cos(j*3.604))
    k.orb(lime,x,.244,-2.293,1.312,.648,1.171)
    k.at((2.934+j*.689)*u,.112,2.237+.245*Math.sin(j),()=>foldArt.bloom(k,0,0,0,.258,j?white:red),-half)
   }
  }
 }
 const angle=(a,b)=>Math.atan((2*(a+1)-3*(b+1))*.047)
 function seesaw({add,joint}){
  add(k=>{
   k.cir(bark,0,1.012,.171,.453,1.677,.442)
   k.part('p',bark,0,.879,.268,1.437,1.718,1.312)
   k.cir(ink,0,1.496,.783,.634,.474,.628,half)
   k.cir(gold,0,1.496,1.086,.467,.181,.461,half)
   for(let j=-3;j<=3;j++)k.box(white,j*.614,1.623,-.049,.422,.095,.092)
   k.cir(ink,0,.481,1.004,.632,.128,.637,half)
  })
  const beam=joint(f=>[0,1.531,.461,0,0,angle(f.a,f.b)])
  add(k=>{
   k.box(bark,0,0,0,5.972,.25,1.109)
   k.box(wood,0,.164,0,5.994,.131,1.139)
   for(let s of pair)k.box(gold,2.802*s,0,0,.182,.319,1.209)
  },null,beam)
  for(const [p,s] of pair.entries()){
   const base=joint([1.826*s,.212,0],beam)
   add(k=>{
    k.box(ink,0,.055,0,1.786,.142,1.269)
    k.box(p?sky:red,0,.17,0,1.669,.162,1.239)
   },null,base)
   for(let j=0;j<4;j++)add(k=>{
    const c=p?sky:red
    k.box(c,0,0,0,1.323,.439,.764)
    for(let i=0;i<(p?3:2);i++)k.cir(white,(i-(p?1:.5))*.371,0,.409,.223,.088,.224,half)
    k.box(ink,0,-.194,.014,1.341,.048,.757)
   },f=>j<=(p?f.right:f.left)&&[0,.462+.466*j,0],base)
  }
  add(k=>foldArt.star(k,0,0,0,.264,yellow),f=>Math.abs(angle(f.a,f.b))<.003&&[0,.491,1.14,-.348])
 }
 const goal=j=>.103+j*1.119
 const arc=(v,j)=>[-1.927+(goal(j)+1.927)*v,.945+.436*(1-v)+4*v*(1-v)*(1.268+.31*j),.807]
 function bounce({add}){
  add(k=>{
   k.part('t',deep,-1.924,.529,.801,1.393,.754,1.219)
   k.cir(yellow,-1.919,.863,.812,1.227,.162,1.179)
   for(let j=0;j<4;j++){
    k.cir(j===2?gold:cream,goal(j),.172,.799,.882,.082,.896)
    k.cir(j===2?red:deep,goal(j),.214,.799,.701,.049,.717)
    if(j===2){
     k.cir(ink,goal(j),.914,.112,.097,1.561,.112)
     k.at(goal(j),1.987,.011,()=>foldArt.star(k,0,0,0,.454),-.485)
    }
   }
  })
  add(k=>{
   k.box(red,0,.061,0,1.056,.116,1.342)
   k.box(cream,0,.142,0,1.092,.106,1.386)
   k.box('#337cdd',0,.231,0,1.166,.156,1.433)
   k.at(0,.312,0,()=>foldArt.star(k,0,0,0,.42,white),-half)
  },f=>[goal(f.b),.197,.717])
  for(let i=0;i<=14;i++)add(k=>{
   k.orb(ink,0,0,0,.148,.147,.142)
   k.orb(white,-.029,.026,.067,.086,.093,.056)
  },f=>arc(i/14,f.a))
  add(ball,f=>{
   const v=f.calm?.384:Math.min(1,f.t%2.283/1.417)
   const p=arc(v,f.a)
   if(v===1){
    const z=(f.t%2.283-1.417)/.866
    p[1]+=.594*Math.abs(Math.sin(2*Math.PI*z))*(1-z)
   }
   return [...p,-.289,.166,-v*6.273,.878]
  })
 }

 function show(e){
  const {add,joint,cast}=e
  const get=f=>move(f.t,!f.left,f.calm)
  // The fulcrum is close to the chest. Landing flex comes from the
  // actual legs. No whole-body squash or stretching at the two contacts.
  const scale=.762,centre=1.588,deck=.139
  const flight=joint(f=>{
   const p=get(f)
   return [p.x,deck+centre*scale+p.y,p.z,0,p.heading*(f.left?.47:1.86),0,scale]
  })
  const axis=joint(f=>[0,0,0,get(f).angle],flight)
  cast(6,[0,-centre,0],f=>{
   const p=get(f)
   return {pitch:-.315+.61*p.tuck,walk:p.walk,stride:p.step,dip:1.127*p.dip,tuck:p.tuck,
    cheer:.86*p.spread+(f.left?.713*p.tuck:0),feel:{grin:p.spread,cradle:f.left?0:p.tuck},
    hands:j=>{
     for(const u of pair){
      const s=u>0?'R':'L'
      j['thigh'+s].rotation.x-=1.086*p.tuck
      j['knee'+s].rotation.x+=.931*p.tuck
      j['shoe'+s].rotation.x+=.788*p.tuck
      if(f.left){
       const h=p.tuck
       j['shoulder'+s].rotation.z+=u*.543*h
       j['elbow'+s].rotation.z-=u*.18*h
       j['thigh'+s].rotation.z+=u*.814*h
       j['thigh'+s].rotation.x*=1-h
       j['knee'+s].rotation.x*=1-h
       j['shoe'+s].rotation.x*=1-h
      }
     }
     j.chest.rotation.x+=f.left?0:.239*p.tuck
    }}
  },axis)
  add(k=>k.cir(deep,0,0,0,1.27,.016,.956),f=>{
   const u=get(f)
   return [u.x,.163,u.z,0,0,0,.99-u.y*.152]
  })
  for(let s of pair)add(k=>{
   k.cir(ink,0,.775,0,.134,1.516,.133)
   for(let j=0;j<4;j++)k.cir(gold,0,.364*j+.217,0,.184,.106,.19)
   k.orb(red,0,1.731,0,.875,.973,.839)
   foldArt.star(k,0,1.716,.427,.246)
  },[4.271*s,.172,.036])
  for(let i=0;i<13;i++){
   add(k=>foldArt.star(k,0,0,0,.146,cream),f=>f.right&&[3.657*Math.sin(i*1.886),2.76+.703*Math.sin(i+f.t*.884),-1.66,-.31,0,i+f.waft])
   add(k=>k.leaf(lime,0,0,0,.424,.184,.171),f=>!f.right&&[3.393*Math.sin(i*1.886+.22*f.waft),3.811-3*((f.t*.274+i*.292)%1),-1.434,-.477,0,i+1.272*f.t])
  }
  add(ball,f=>[-3.92,.593,1.112,0,0,.324*f.waft,.84])
 }
 function scene(e,d){
  const {add,cast}=e
  add(garden)
  if(d.page===2)return show(e)
  cast(6,[-4.234,.17,.528,0,.322,0,.827],f=>({pitch:-.284,turn:.22,wave:f.pop}))
  if(d.page===0){
   seesaw(e)
   add(ball,f=>[4.243,.736,.793,0,.293*f.waft,.306*f.waft,1.117])
  }else bounce(e)
 }
 function token(k,v){
  k.at(0,.659,.041,()=>ball(k),0,.168,v%2?.651:.254,1.312)
  for(const s of pair)k.at(s*.547,1.159,0,()=>v>2?foldArt.star(k,0,0,0,.347):k.leaf(lime,0,0,0,.779,.333,.156,0,0,.664*s))
 }
 return {en:'Momo takes off',zh:'毛毛學翻筋斗',sky:['#488bc5','#95e4e8','#fff2b6'],scene,token,move,
  pages:[
   {line:['Balance the see-saw. Count dots on the blocks. One side has pairs, the other has threes.','讓跳板平衡。數數積木上的點，左邊每塊兩點，右邊每塊三點。'],
    left:['Twos','兩點'],right:['Threes','三點'],start:[0,0],count:[4,4],target:[2,1],verb:['Balance','平衡'],
    hint:['Can you make six dots on each side?','試試兩邊各湊六點。'],
    describe:([a,b])=>t('Left '+(2*a+2)+' dots. Right '+(3*b+3)+' dots.','左邊'+(2*a+2)+'點，右邊'+(3*b+3)+'點。'),
    explain:([a,b])=>t((2*a+2)+' and '+(3*b+3)+'. Add to the lighter side.',(2*a+2)+' 點和 '+(3*b+3)+' 點。輕的一邊再加一些。')},
   {line:['Test with the ball. Aim the dotted path and the mat at the red spot under the star.','用皮球試試。讓虛線和軟墊對準星星下的紅點。'],
    left:['Spring','彈力'],right:['Mat','軟墊'],start:[3,0],count:[4,4],target:[2,2],verb:['Test jump','試跳'],
    hint:['The red spot is third in the row. Aim both at number three.','紅點排第三，兩邊都試試第三格。'],
    describe:([a,b])=>t('The star stands on the spot just before the last one.','星星在尾二那點上。'),
    drag:pt=>q=>pt.y>1.731?[(q.x-.103)/1.119,null]:[null,(q.x-.103)/1.119]},
   {line:['I can do this! Which trick should I try at the bamboo show?','我有信心了！竹林表演要試哪個動作呢？'],
    hint:['Change the jump or the lights.','選擇跳躍動作和燈光。'],night:['#1c234f','#525181','#d6999c'],
    left:['Trick','動作'],right:['Sky','天空'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Flip','筋斗'],['Star','大字跳']],[['Leaves','竹葉'],['Stars','星星']]]}
  ],
  endings:[
   ['For a moment, all the bamboo grew upside down. Then I landed on both paws!','有一瞬間，所有竹子都倒轉了。然後我兩腳一起站穩！'],
   ['I opened my paws as wide as I could. A leaf tickled my tummy.','我把爪子張得大大的。有片葉子撓了撓我的肚皮。'],
   ['I turned a somersault under the stars. The moon went all the way around me.','我在星空下翻了個筋斗，月亮繞着我轉了一圈。'],
   ['I was the fourteenth star in the show! The first thirteen were up in the sky.','我是今晚第十四顆星星！前十三顆都在天上。']
  ]}
})()
