// Rowan's first ride through the maple tunnel. The sleepers measure
// the two halves of a folding bridge. Wheel angle follows distance, even
// on the return trip, and the coupling rod stays on the eccentric pins.
const railBook=(()=>{
 const gold='#ffac23',cream='#ffefae',amber='#cf6c28',white='#fffdf2',red='#e83f27',dark='#713633',ink='#393051',wine='#9f293f',green='#228562',sky='#88dbfc',blue='#3260a6',mint='#84cb4e'
 const pair=[-1,1],tau=Math.PI*2,half=Math.PI*.5
 function leaf(k,maple){
  const {wire,part,at}=k
  wire(0,-.57,.025,0,.195,.026,.043,dark)
  if(maple){
   for(let j=-2;j<=2;j++){
    const a=j*.724,r=j===0?.357:.339-j*j*.023
    const x=r*Math.sin(a),y=r*Math.cos(a)-.095
    k.leaf(red,x,y,.04,.353,.794-j*j*.082,.147,0,0,-a)
    wire(0,-.078,.101,x*1.778,(y+.095)*1.676-.093,.106,.025,j?wine:gold)
    if(j%2===0)for(let s of pair){
     const b=a+.479*s
     part('p',red,x+.162*Math.sin(b),y+.162*Math.cos(b),.041,.178,.319,.094,0,0,-b)
    }
   }
  }else{
   for(let j=-4;j<=4;j++){
    const a=j*.263
    const x=.348*Math.sin(a),y=.363*Math.cos(a)-.169
    part('p',gold,x,y,0,.313,.753,.125,Math.PI,0,a)
    k.orb(gold,x*1.972,(y+.169)*1.879-.187,.012,.285,.277,.103)
    wire(0,-.239,.065,x*1.86,(y+.169)*1.575-.147,.086,.021,amber)
   }
  }
 }
 function engine(k,steam){
  const {box,orb,cir,wire,at,part}=k
  const c=steam?red:blue
  box(ink,0,.4,0,2.649,.295,1.163)
  for(let u of pair){
   box(gold,.081,.432,u*.583,2.421,.093,.084)
   box(red,u*1.343,.274,0,.176,.173,1.254)
   for(let s of pair)cir(ink,u*1.444,.312,s*.325,.217,.251,.226,0,0,half)
  }
  if(steam){
   box(green,-.776,1.121,0,1.008,1.311,1.115)
   box(red,-.776,1.801,0,1.335,.184,1.325)
   box(wine,-.776,1.911,0,1.18,.118,1.214)
   box(cream,-.781,1.291,.563,.686,.665,.066)
   box(ink,-.781,1.311,.599,.571,.549,.057)
   box(sky,-.775,1.292,.636,.511,.468,.043)
   wire(-.917,1.167,.659,-.664,1.423,.659,.057,white)
   box(sky,-.269,1.354,0,.043,.456,.694)
   cir(c,.434,.904,0,.929,1.508,.93,0,0,half)
   for(let j=0;j<4;j++)cir(gold,-.086+.399*j,.899,0,.997,.079,.986,0,0,half)
   cir(ink,.812,1.546,0,.306,.626,.297)
   part('t',ink,.819,1.851,0,.61,.298,.594,Math.PI)
   cir(gold,.815,1.723,0,.437,.091,.448)
   cir(gold,.815,1.989,0,.616,.079,.616)
   orb(gold,.158,1.386,0,.442,.383,.452)
   cir(ink,1.225,.93,0,.927,.186,.938,0,0,half)
   cir(gold,1.331,.93,0,.672,.089,.676,0,0,half)
   cir(white,1.386,.93,0,.478,.111,.457,0,0,half)
   at(-.756,.768,.602,()=>foldArt.star(k,0,0,0,.181))
  }else{
   orb(white,0,1.023,0,3.109,1.483,1.122)
   box(white,-.712,.936,0,1.134,.968,1.159)
   orb(c,-.382,1.45,0,2.071,.663,1.04)
   orb(ink,.56,1.38,0,1.41,.598,.979)
   for(let j=0;j<4;j++){
    box(blue,-1.107+j*.419,1.118,.563,.379,.511,.079)
    box(sky,-1.107+j*.419,1.118,.614,.303,.361,.062)
   }
   box(blue,-.073,.83,.579,2.379,.116,.081)
   for(let s of pair)orb(gold,1.291,.907,.251*s,.348,.192,.276)
   box(white,-.514,1.786,0,.81,.196,.584)
  }
 }
 function locomotive({add,joint},motion,steam){
  const train=joint(f=>{
   const q=motion(f)
   return q&&[q.x,q.y,q.z,0,q.turn??-.181,q.tilt||0,q.size]
  })
  add(k=>engine(k,steam),null,train)
  for(let j=-1;j<=1;j++)add(k=>{
   k.cir(ink,0,0,0,.634,.166,.631,half)
   k.cir(red,0,0,.112,.531,.076,.526,half)
   for(let v=0;v<3;v++)k.box(gold,0,0,.164,.091,.529,.085,0,0,v*Math.PI/3)
   k.cir(ink,0,0,.217,.186,.093,.196,half)
   k.cir(white,0,.167,.239,.11,.082,.111,half)
  },f=>[j*.913,.31,.51,0,0,-(motion(f)?.travel||0)/.317],train)
  add(k=>k.box(cream,0,0,0,1.921,.091,.093),f=>{
   const a=(motion(f)?.travel||0)/.317
   return [.166*Math.sin(a),.31+.166*Math.cos(a),.778]
  },train)
  if(steam)for(let j=0;j<3;j++)add(k=>k.orb(white,0,0,0,.813,.672,.673),f=>{
   const t=(f.t*.738+.333*j)%1
   return [.824-.777*t,2.179+t*.615,0,0,.07,0,.155+.598*t]
  },train)
 }
 function counting({add}){
  // Maple leaves have five points. Ginkgo leaves open like fans.
  for(const [j,pos] of [[-2.864,3.14,1],[-1.193,3.024,0],[.143,3.47,1],[1.511,2.857,1],[2.947,3.131,0]].entries()){
   const [x,y,maple]=pos
   add(k=>leaf(k,maple),f=>[x+.173*Math.sin(2.326*f.t+j),y+.157*Math.sin(2.528*f.t+j),-.592,-.42,0,.284*Math.sin(f.t*2.346+j),1.178])
  }
  for(const [p,u] of pair.entries()){
   const x=1.694*u
   add(k=>{
    k.box(dark,x,.373,.89,2.819,.623,1.561)
    for(let j=0;j<3;j++)k.box(amber,x,.152+.231*j,1.701,2.863,.159,.124)
    k.box(ink,x,.721,.896,2.689,.082,1.372)
    k.at(x,.397,1.839,()=>leaf(k,!p),-.411,0,0,.556)
   })
   for(let j=0;j<5;j++)add(k=>leaf(k,!p),f=>j<=(p?f.right:f.left)&&[x+(j-2)*.498,.984,.896,-.429,0,.102*Math.cos(2.136*f.t+j),.485])
  }
 }
 function track(k,n){
  const {box,orb}=k
  for(let i=0;i<n;i++){
   const x=(i+.5)*.654
   box(amber,x,0,0,.403,.116,1.43)
   for(let u of pair){
    box(ink,x,.103,.411*u,.658,.111,.136)
    box('#b8a8ab',x,.172,.411*u,.661,.063,.152)
    orb(gold,x,.084,.626*u,.111,.082,.117)
   }
  }
 }
 function crossing(e){
  const {add}=e
  // Six ties across. There is one tie per click on either side.
  const deck=1.143,d=.654
  for(const u of pair){
   add(k=>{
    const mid=u*3*d
    k.box(dark,3.027*u,.621,.413,2.114,1.162,1.962)
    k.box(green,3.027*u,1.076,.413,2.231,.192,1.937)
    k.at(mid,deck,.413,()=>track(k,3),0,u>0?0:Math.PI)
    for(let i=0;i<3;i++)k.box(amber,(2.371+i*.619)*u,.708,1.411,.321,.835,.121)
   })
   for(let j=0;j<5;j++)add(k=>track(k,1),f=>j<=(u<0?f.left:f.right)&&[u*(3-j)*d,deck+(u<0?0:.006),.413,0,u<0?0:Math.PI])
  }
  add(k=>{
   for(let j=0;j<6;j++){
    const x=(j-2.5)*d
    k.cir(ink,x,.088,1.984,.654,.089,.692)
    k.cir(white,x,.144,1.984,.599,.038,.654)
    k.orb(j<4?red:'#249ef9',x,.202,1.984,.494,.273,.57)
    k.orb(white,x,.304,1.931,.133,.088,.171)
   }
   k.cir(gold,d,.899,1.615,.138,1.743,.151)
   k.at(d,1.703,1.641,()=>{foldArt.star(k,0,0,-.026,.41,ink);foldArt.star(k,0,0,.017,.32)},-.39)
  })
  locomotive(e,()=>({x:-2.929,y:deck+.205,z:.361,size:.642,turn:0}),true)
 }

 function station(k,winter,dim=false){
  const {cir,orb,part}=k
  for(let j=0;j<9;j++){
   const x=(j-4)*1.161,h=(dim?1.046:1.945)+(dim?.25:.76)*Math.cos(3.713*j)
   const z=-2.552-.367*Math.sin(j*4.177)
   cir(dark,x,dim?.263:.631,z,.178,dim?.482:1.22,.188)
   for(let i=0;i<3;i++){
    const c=winter?i===2?white:i?sky:blue:dim?i===2?'#90dd7d':i?'#529869':'#306866':i===2?gold:i?amber:wine
    part('p',c,x,h*(.384+.186*i),z,1.49-.416*i,1.014-.134*i,1.521-.427*i)
   }
   orb(winter?white:dim?'#ace064':gold,x,.186,z,2.172,.674,1.367)
  }
 }
 function scene(e,d){
  const {add,cast}=e
  add(k=>{
   foldArt.pin(k,-4.827,.068,1.443,blue,1.038)
   if(d.page===0)foldArt.pin(k,4.418,.09,.422,gold,1.119)
   if(d.page===1){
    k.cir(blue,0,.046,.442,7.352,.063,3.569)
    for(let j=0;j<19;j++)k.orb(sky,1.283*Math.sin(j*3.12),.121,.427+1.139*Math.cos(j),.442,.023,.111)
   }
  })
  const autumn=d.page<2
  add(k=>station(k,false,d.page===0),f=>(autumn||!f.right)&&[])
  if(!autumn)add(k=>station(k,true),f=>!!f.right&&[])
  cast(4,[-4.827,.248,1.441,0,.239,0,.738],f=>({pitch:-.31,wave:f.end?.943:f.pop,cheer:f.end?.553:.08}))
  if(d.page===0){
   counting(e)
   locomotive(e,()=>({x:4.446,y:.26,z:.422,turn:-.67,size:.689}),true)
  }else if(d.page===1)crossing(e)
  else{
   add(k=>{
    k.at(-3.542,.102,.864,()=>track(k,13))
    for(let x of [-3.3,3.429]){
     k.box(dark,x,1.46,-.785,.315,2.867,.334)
     k.box(red,x,2.669,-.758,1.241,.862,.162)
     k.at(x,2.684,-.579,()=>leaf(k,true),-.219,0,0,.683)
    }
    k.box(dark,.075,3.286,-.79,7.236,.162,.204)
   })
   for(const choice of [0,1])locomotive(e,f=>{
    const x=.314+2.156*Math.sin(1.166*f.t)
    return f.left===choice&&{x,y:.315,z:.849,turn:0,size:1.09,travel:(x-.314)/1.09}
   },!choice)
   for(let j=0;j<18;j++){
    for(let l=0;l<2;l++)add(k=>l?k.orb(white,0,0,0,.184,.19,.174):leaf(k,j%3),f=>{
     const q=(f.t*.31+j*.271)%1
     return f.right===l&&[-2.722+(j*1.3743)%6.21+.347*Math.cos(q*7.147+j),3.912-q*3.6,-1.201,-.24,0,q*7.174,.616+.162*Math.sin(q*Math.PI)]
    })
   }
  }
 }
 function token(k,v){
  k.at(0,.144,.117,()=>engine(k,!!(v%2)),.022,-.241,0,.573)
  for(let j=-1;j<=1;j++){
   k.cir(ink,j*.501,.226,.414,.327,.108,.326,half)
   k.cir(gold,j*.501,.226,.484,.222,.088,.218,half)
  }
  k.at(-.674,1.049,.441,()=>v<3?leaf(k,true):foldArt.star(k,0,0,0,.43,sky),-.164,0,0,.766)
 }
 return {en:'Maple express',zh:'松松的紅葉列車',sky:['#5d3582','#e46052','#fff4a5'],scene,token,
  pages:[
   {line:['Look up! Count the red pointed leaves and the golden fan leaves above the baskets.','抬頭看看！數數籃子上方飄着幾片尖角紅葉、幾片扇形黃葉。'],
    sky:['#35577f','#b9dfef','#fff6ce'],
    hint:['Count only the big floating leaves. Red, gold, red, red, gold.','只數空中的大葉子。紅、黃、紅、紅、黃。'],
    left:['Maple','楓葉'],right:['Ginkgo','銀杏'],start:[0,0],target:[2,1],verb:['Collect','收集'],
    describe:()=>t('Across the sky, pointy, fan, pointy, pointy, fan.','從左到右是尖角、扇形、尖角、尖角、扇形。')},
   {line:['One tie for each dot. Extend both tracks until they meet over the star.','每點加一條枕木。從兩岸鋪路軌，在星星上方接起來。'],
    hint:['Count four red dots to the left and two blue dots to the right of the star.','星星左邊有四個紅點，右邊有兩個藍點。'],
    describe:()=>t('Four dots on the left side of the star. Two on the right.','星星左邊有四個點，右邊有兩個。'),
    explain:([a,b])=>a+b<4?t('There is a gap. Add a tie.','中間還有空位，加一條枕木。'):a+b>4?t('The rails overlap. Pull back.','路軌重疊了。收短一點。'):t('The seam is away from the star. Move one tie to the other side.','接縫偏離了星星，把一條枕木移到另一岸。'),
    left:['West','西岸'],right:['East','東岸'],start:[0,0],target:[3,1],verb:['Check track','檢查路軌']},
   {line:['All aboard! Which train will take us through the tunnel?','上車了！我們坐哪一班車穿過隧道？'],
    hint:['Pick a train, then dress the forest for a season.','先選火車，再替森林換季。'],
    left:['Train','列車'],right:['Trees','森林'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Steam','蒸汽'],['Rapid','快車']],[['Autumn','秋天'],['Snow','冬天']]]}
  ],
  endings:[
   ['A red leaf rode on my cap all the way to the next stop. A stowaway!','一片紅葉躲在我的帽子上，一直跟到下一站。偷偷搭便車！'],
   ['The express was so fast that the forest turned into a big orange scarf.','快車一開，窗外整片樹林都變成了一條橙色長頸巾。'],
   ['Steam and snow! I lost sight of my tail for a second.','水蒸氣加上雪花！剛才有一刻，我連自己的尾巴都找不到。'],
   ['We drew a train on the misty glass. Now we had two trains racing!','我們在起霧的車窗畫了一列火車，兩列車一起賽跑！']
  ]}
})()
