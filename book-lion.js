// The cat's first lion dance. The two drum skins use different emblems
// and distinct pitches of the original drum sound. The child sets every pause in the dance.
const lionBook=(()=>{
 const red='#ee3849',rose='#ac223f',lemon='#ffed6d',gold='#ffad21',honey='#da6a21',white='#fff6de',aqua='#36d7d0',leaf='#188069',blue='#266ab5',ink='#3d273b',plum='#772650'
 const pair=[-1,1],tau=Math.PI*2,half=Math.PI*.5
 function brow(k){
  const {box,cir,orb,at,part,wire}=k
  const disk=(c,x,y,z,a,d=.13)=>cir(c,x,y,z,a,d,a,half)
  orb(rose,0,.072,-.234,2.318,1.883,1.753)
  orb(red,0,.012,.046,2.291,1.861,1.391)
  part('p',gold,0,.909,-.231,.364,.819,.354,-.532)
  orb(lemon,0,1.21,-.416,.206,.194,.188)
  for(const s of pair){
   k.leaf(white,s*.991,.729,-.175,.672,.932,.411,0,0,-.811*s)
   k.leaf(red,s*.991,.727,-.083,.549,.812,.424,0,0,-.736*s)
   for(let j=0;j<9;j++){
    const q=(j-4)*.359
    orb(j%3?red:gold,s*(.742+.398*Math.cos(q)),.127+.813*Math.sin(q),.009,.443,.432,.448)
   }
   const x=.509*s
   disk(white,x,.241,.616,1.064,.233)
   disk(ink,x,.241,.781,.869,.146)
   disk(gold,x,.241,.852,.717)
   disk(ink,x,.241,.921,.599,.076)
   disk(aqua,x-.106*s,.207,.972,.343,.052)
   disk(ink,x-.142*s,.243,.992,.277,.053)
   disk(white,x-.078,.369,1.018,.194,.046)
   disk(white,x+.109,.198,1.012,.094,.043)
   for(let j=0;j<4;j++){
    const a=(.189+j*.213)*s
    orb(white,a,.697+.187*Math.sin(j*.893),.694,.372,.302,.36)
   }
   for(let j=0;j<3;j++)orb(j===1?lemon:white,x+s*j*.178,-.296,.716,.267,.316,.271)
   wire(s*.956,-.13,.304,s*1.075,-.776,.216,.056,gold)
   orb(aqua,s*1.075,-.747,.227,.173,.224,.176)
   for(let j=-1;j<=1;j++)box(lemon,s*1.081+j*.063,-.974,.235,.043,.321,.073,0,0,j*.073)
  }
  disk(gold,0,.859,.488,.448)
  disk(blue,0,.865,.576,.331,.092)
  disk(aqua,0,.874,.635,.221,.057)
  orb(gold,0,-.317,.752,1.241,.474,.492)
  for(let s of pair){
   orb(red,.233*s,-.249,.967,.501,.323,.267)
   orb(rose,.223*s,-.302,1.067,.199,.091,.049)
   orb(white,.217*s,-.211,1.086,.149,.054,.066)
   wire(.19*s,-.389,1.022,.72*s,-.487,.983,.046,ink)
   wire(.71*s,-.482,.984,.92*s,-.409,.931,.048,ink)
  }
  orb(ink,0,-.586,.461,1.6,.457,.861)
  for(let j=-3;j<=3;j++)box(white,j*.156,-.526,.896,.146,.181,.184)
  for(const u of pair)orb(red,.151*u,.934,.458,.259,.31,.226)
 }
 function jaw(k){
  const {box,orb}=k
  orb(gold,0,-.083,.431,1.578,.296,.826)
  orb(red,0,.002,.431,1.56,.237,.837)
  orb('#ff8998',0,.09,.551,.694,.051,.454)
  for(let j=-3;j<=3;j++)orb(white,.164*j,-.24,.669,.254,.332,.214)
  for(let j=-2;j<=2;j++)orb(gold,.207*j,-.195,.764,.106,.218,.081)
 }
 function dance({joint,add},final=false){
  const act=f=>final?!f.right:f.beat>=3
  const lift=f=>act(f)?f.calm?.636:f.cheer**2:0
  const bow=f=>!act(f)?(final?1:.306)*(f.calm?.811:.448+.374*Math.sin(3.157*f.t)):.062
  const stand=joint(f=>final?[.789,.18,0,0,-.371,0,1.211]:[4.171,.249,.313,0,-.317,0,.776])
  const coat=joint(f=>[0,1.044+.363*lift(f)-.199*bow(f),0,.181*bow(f),0,.07*f.waft],stand)
  add(k=>{
   k.orb(rose,0,.033,-.384,1.797,1.393,2.486)
   for(let j=0;j<4;j++)k.orb(j%2?gold:red,0,.361,-.189-.448*j,1.693-j*.126,1.071,.827)
   for(let s of pair)for(let i=0;i<9;i++){
    const z=.552-i*.256
    k.orb(i%2?gold:white,s*(.749-i*.033),-.043,z,.267,.343,.348)
   }
   k.cir(ink,0,.312,.357,1.606,.269,1.225)
   k.orb(gold,0,-.113,.816,.492,.532,.413)
   k.orb(ink,0,-.163,1.006,.134,.086,.049)
  },null,coat)
  for(const s of pair)for(const l of pair){
   const paw=joint(f=>{
    const beat=act(f)&&s===l&&!f.calm?Math.max(0,Math.sin(5.234*f.t+1.571*s)):.042
    return [.514*s,.193+.363*lift(f)+beat*.184,l*.727-.427,.04-.321*beat,0,s*.067]
   },stand)
   add(k=>{
    k.cir(red,0,.287,0,.437,.736,.438)
    for(let j=0;j<3;j++)k.cir(j===1?gold:white,0,.288+j*.103,0,.478,.125,.472)
    k.orb(gold,0,0,.059,.671,.467,.663)
    for(let j=-1;j<=1;j++)k.orb(white,j*.197,-.068,.273,.232,.262,.289)
   },null,paw)
  }
  const head=joint(f=>[0,1.116-.379*bow(f),.416+.337*bow(f),-.353+.556*bow(f)+.11*f.waft,-.145*f.waft,.113*f.waft],coat)
  add(brow,null,head)
  add(jaw,f=>[0,-.647,.075,f.calm?.162:.253+.183*Math.sin(f.t*7.412)+.136*f.pop],head)
  add(k=>{
   k.orb(red,0,.311,-.274,.663,.784,.912)
   for(let j=0;j<6;j++)k.leaf(j%2?white:gold,0,.392+j*.094,-.466,.537,.232,.483,0,0,.186*j)
  },f=>[0,.229,-1.381,-.117,.391*f.waft,.328*f.waft],coat)
 }
 function platform(k){
  const {box,cir,at,orb}=k
  box(plum,0,.054,-.356,10.074,.086,3.274)
  for(let i=-7;i<=7;i++)box(i%2?red:rose,i*.647,.109,-.356,.642,.041,3.228)
  box(gold,0,.126,1.229,10.101,.054,.119)
  for(let u of pair){
   foldArt.pin(k,4.171*u,.153,.313,red,1.316)
   for(let j=0;j<3;j++){
    const x=(3.181+j*.769)*u,z=-2.285
    const h=2.223+j*.228
    cir(rose,x,h*.5,z,.154,h,.156)
    for(let i=0;i<3;i++)cir(i===1?gold:plum,x,h-.245*i,z,.219,.114,.233)
    at(x,h+.541,z,()=>{
     k.orb(red,0,0,0,.726,.876,.672)
     for(let s of pair){
      cir(gold,0,.37*s,0,.486,.114,.466)
      cir(lemon,0,.287*s,0,.593,.066,.573)
     }
     foldArt.bloom(k,0,.026,.331,.18)
    })
    at((1.758+.947*j)*u,.062,2.034+.136*Math.cos(j),()=>foldArt.bloom(k,0,0,0,.32,j%2?gold:red),-half)
   }
  }
 }
 function fans({add,joint}){
  const fan=joint([0,.256,.778,-.394])
  const end=(s,v)=>s*(.145+.237*v)
  for(const s of pair){
   const p=s<0?2:3,a=end(s,p)
   add(k=>{
    const {box,orb,cir}=k
    for(let i=0;i<5;i++){
     const q=end(s,i)
     orb(rose,3.526*Math.sin(q),3.526*Math.cos(q),-.107,.223,.216,.087)
     orb(lemon,3.526*Math.sin(q),3.526*Math.cos(q),-.076,.149,.139,.113)
    }
    k.at(3.897*Math.sin(a),3.897*Math.cos(a),.116,()=>{
     k.cir(rose,0,0,0,.911,.163,.933,half)
     foldArt.star(k,0,0,.129,.412,lemon)
    })
   },null,fan)
   for(let j=0;j<11;j++)add(k=>{
    k.box(j%2?gold:'#ffe48b',0,2.184,0,.565,1.728,.078)
    k.box(rose,0,3.039,0,.552,.167,.08)
    k.box(j%2?honey:'#c17036',0,1.478,.058,.049,2.932,.068)
    k.orb(gold,0,3.059,.079,.139,.139,.092)
    if(j%2===0)foldArt.bloom(k,0,2.435,.101,.186,j===10?white:red)
   },f=>[0,0,.017*j,0,0,-end(s,s<0?f.a:f.b)*j/10],fan)
   add(k=>{
    k.box(plum,0,1.668,0,.157,3.352,.128)
    foldArt.star(k,0,3.361,.051,.367,lemon)
   },f=>[0,0,.347,0,0,-end(s,s<0?f.a:f.b)],fan)
  }
  add(k=>{
   k.cir(rose,0,0,0,.678,.224,.686,half)
   k.cir(gold,0,0,.112,.489,.189,.477,half)
   foldArt.star(k,0,0,.191,.187,white)
  },[0,0,.46],fan)
 }
 function drums({add,joint},draft){
  const score=draft.pages[1].beats
  function mark(k,code){
   if(code===2){
    k.at(-.203,0,0,()=>mark(k,0),0,0,0,.569)
    k.at(.208,0,0,()=>mark(k,1),0,0,0,.569)
   }else if(code)k.box(blue,0,0,.023,.446,.446,.109,0,0,.785)
   else foldArt.star(k,0,0,.023,.367,red)
  }
  for(const [j,c] of score.entries()){
   const x=(j-2.5)*.929
   add(k=>{
    k.cir(rose,0,0,0,.903,.159,.906,half);k.cir(white,0,0,.094,.821,.097,.828,half)
    k.at(0,0,.201,()=>mark(k,c))
   },f=>[x,3.027+(f.beat===j?.274:.017),-1.306,-.508,0,0,f.beat===j?1.141:.91])
   add(k=>k.orb(leaf,0,0,0,.314,.337,.243),f=>f.beat>j&&[x,2.327,-1.311])
  }
  for(const p of [0,1]){
   const s=p?1:-1,c=p?blue:red,x=s*1.509
   const drum=joint(f=>[x,.121,.758,.201,0,0,1,1-.055*f.hit[p],1])
   add(k=>{
    k.orb(c,0,.752,0,2.098,1.231,2.098)
    for(let s of pair){
     k.cir(ink,0,.723+.559*s,0,1.935,.174,1.961)
     k.cir(gold,0,.728+.588*s,0,1.963,.087,1.953)
     for(let j=0;j<18;j++)k.orb(lemon,.986*Math.sin(j*tau/18),.759+.423*s,.983*Math.cos(j*tau/18),.117,.142,.128)
    }
    k.cir('#ffe7b2',0,1.379,0,1.844,.144,1.834)
    k.at(0,1.464,0,()=>mark(k,p),-half,0,0,1.81)
   },null,drum)
   add(k=>{
    k.wire(0,0,0,-1.176*s,0,0,.144,honey)
    k.orb(c,-1.176*s,0,0,.347,.364,.356)
    k.cir(gold,0,0,0,.218,.217,.208,0,0,half)
   },f=>[2.535*s,1.725,1.04,.125,0,-s*(.673-.698*f.hit[p])])
  }
 }
 function scene(e,d){
  e.add(platform)
  e.cast(2,[-4.171,.334,.313,0,.38,0,.876],f=>({wave:f.pop,cheer:f.end?.686:.114,turn:.181,pitch:-.348}))
  dance(e,d.page===2)
  if(d.page===0)return fans(e)
  if(d.page===1)return drums(e,d)
  e.add(k=>{
   k.cir(rose,0,0,0,1.857,.097,1.856,half)
   k.cir(gold,0,0,.087,1.679,.092,1.679,half)
   foldArt.eyes(k,0,.031,.156,1.28)
   for(let i=0;i<9;i++){
    let q=tau*i/9
    k.part('o',gold,1.103*Math.sin(q),1.103*Math.cos(q),0,.251,.517,.17,0,0,-q)
   }
  },f=>!f.left&&[3.362,2.693,-.598,-.46,0,.125*f.waft])
  for(let i=0;i<11;i++)e.add(k=>foldArt.bloom(k,0,0,0,.22+i%3*.071,i%2?white:red),f=>{
   const t=(i*.413+.193*f.t)%1
   return f.left&&[i%2?-2.379+.59*Math.sin(3.61*i+t):3.594+.744*Math.sin(8.44*i+t*6.28),3.641-3*t,-.632,-.339,t,7*t,.4+Math.sin(Math.PI*t)]
  })
 }
 function token(k,v){
  k.at(0,.851,.102,()=>{brow(k);k.at(0,-.647,.169,()=>jaw(k),v>2?.5:.149)},-.238,0,v>2?-.185:.037,.724)
  if(v%2)foldArt.star(k,-.707,1.469,.37,.348,gold)
  else foldArt.bloom(k,-.707,1.469,.37,.324)
 }
 return {en:'Peony’s first bow',zh:'丹丹的第一場戲',sky:['#692547','#ed6564','#ffbc4c'],scene,token,
  pages:[
   {line:['Peony’s paws are shaking! Open each fan until its handle points at a star.','丹丹緊張得爪子也在抖！打開兩把摺扇，讓扇柄分別指着星星。'],
    hint:['Count the dots outwards. Three on the left and four on the right.','從中間向外數，左邊第三點，右邊第四點。'],
    left:['Left','左扇'],right:['Right','右扇'],start:[0,1],target:[2,3],verb:['Raise fans','舉起摺扇'],
    describe:([a,b])=>t('There are two dots before the left star, three before the right.','左邊的星星前有兩點，右邊有三點。'),
    drag:pt=>q=>{
     const j=(Math.atan2(Math.abs(q.x),(q.at(1.088)-.256)*paperBook.cos)-.145)/.237
     return pt.x<0?[j,null]:[null,j]
    }},
   {line:['Play from the left. Two signs together need both drums. Take your time.','從左邊開始打鼓。兩個記號一起出現，兩邊都敲一下。慢慢來。'],
    hint:['Star is the left drum. Diamond is the right one.','星星是左鼓，菱形是右鼓。'],
    left:['Star','星鼓'],right:['Diamond','菱鼓'],start:[0,0],verb:['Dance','舞獅'],
    taps:[[38,61,17,31],[62,61,17,31]],glyph:['★','◆','★◆'],beats:[0,1,1,2,0,2],reply:['The lion is awake. Peony is ready!','獅子醒了。丹丹也準備好了！']},
   {line:['Peony can hear you cheering! How should the lion finish the show?','丹丹聽見你在喝采了！醒獅怎樣謝幕好呢？'],
    hint:['Pick the scenery and a final step.','選個佈景，再挑最後一個舞步。'],
    left:['Sky','佈景'],right:['Move','舞步'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Sun','太陽'],['Flowers','花雨']],[['Leap','跳躍'],['Bow','鞠躬']]]}
  ],
  endings:[
   ['The lion leapt for the sun. I forgot to be afraid.','醒獅躍向太陽。我連害怕都忘記了。'],
   ['On the last leap I caught one tiny petal. I kept it in my fan.','最後一跳，我接住一片小花瓣，把它收在扇子裏。'],
   ['I bowed and the sun nodded back. Did you see it too?','我向觀眾鞠躬，太陽也點點頭。你也看到了嗎？'],
   ['We bowed in a shower of flowers. Someone asked us to dance again!','我們在花雨中鞠躬。台下有人喊，再跳一次！']
  ]}
})()
