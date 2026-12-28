// Lyra maps a route home. The three reticle stops also draw the path
// taken by the plane or by the player's real festival kite.
const moonBook=(()=>{
 const plum='#653cab',ink='#262455',blue='#4673d9',sea='#51cbfc',aqua='#84ffff',gold='#ffae2d',lemon='#fff172',mint='#69d878',red='#f74c64',rose='#f391ba',white='#fffbed',lime='#cdf067'
 const tau=Math.PI*2,half=Math.PI*.5,pair=[-1,1]
 const stops=[[2,3],[0,0],[3,1]],x=j=>(j-1.5)*1.175,y=j=>(j-1.5)*.94
 const chant=[['Find the shooting star.','先找流星。'],['Now find the planet with a ring.','找一顆有光環的行星。'],['Last stop! Find our blue and green world.','最後一站！找藍綠色的家園。'],['A map all the way home!','回家的星圖畫好了！']]
 function orb(k,j){
  if(j===0){
   for(let n=0;n<3;n++)k.wire(-.13,n*.109-.143,0,-.646,.098+n*.127,0,.057,white)
   foldArt.star(k,.089,0,0,.422,lemon)
  }else if(j===1){
   k.orb(rose,0,0,0,.736,.743,.718)
   k.cir(gold,0,0,0,1.053,.089,.919,.117,0,.297)
  }else{
   k.orb(blue,0,0,0,.771,.766,.744)
   for(let s of pair)k.leaf(mint,.153*s,.131*s,.273,.373,.272,.194,0,0,.182*s)
   k.orb(white,-.118,.261,.224,.174,.094,.122)
  }
 }
 function lens(k){
  const {cir,wire,orb}=k
  for(let q=0;q<3;q++)wire(.603*Math.cos(q*tau/3),.116,.617*Math.sin(q*tau/3),0,1.263,0,.107,ink)
  orb(gold,0,1.243,0,.506,.469,.414)
  k.at(0,1.493,0,()=>{
   cir(blue,.145,0,0,.673,1.721,.681,0,0,half)
   for(let i=0;i<3;i++)cir(gold,.968-.736*i,0,0,.732,.137,.728,0,0,half)
   cir(ink,.913,0,0,.816,.169,.822,0,0,half)
   orb(sea,1.042,0,0,.298,.641,.659)
   cir(ink,-.931,0,0,.247,.749,.262,0,0,half)
   cir(aqua,-1.287,0,0,.391,.131,.396,0,0,half)
  },0,-.638,.629)
 }
 function chart({add,joint,bar}){
  const map=joint([0,2.237,-.236,-.506])
  add(k=>{
   const {box}=k
   box(plum,0,0,-.097,5.303,4.202,.38)
   box(gold,0,0,-.049,5.16,4.069,.353)
   box(ink,0,0,0,5.063,3.941,.291)
   for(let j=0;j<5;j++){
    box(blue,x(j-.5),0,.168,.014,3.76,.022)
    box(blue,0,y(j-.5),.168,4.713,.015,.022)
   }
   for(let b=0;b<4;b++)for(let a=0;a<4;a++){
    const code=stops.findIndex(([u,v])=>u===a&&v===b)
    if(code<0){
     const c=(a+3*b)%3
     if(c===0)k.part('o',gold,x(a),y(b),.18,.138,.357,.142)
     if(c===1)k.orb(sea,x(a),y(b),.191,.189,.194,.187)
     if(c===2)k.at(x(a),y(b),.189,()=>foldArt.bloom(k,0,0,0,.173,rose))
    }else k.at(x(a),y(b),.256,()=>orb(k,code),0,0,0,.862)
   }
  },null,map)
  for(let i=0;i<3;i++){
   const [a,b]=stops[i]
   add(k=>k.orb(white,0,0,0,.147,.141,.159),f=>f.beat>i&&[x(a)+.408,y(b)+.293,.302],map)
   if(!i)continue
   const [c,d]=stops[i-1]
   add(k=>k.box(sea,0,0,0,1,1,1),f=>f.beat>i&&bar([x(a),y(b),.224],[x(c),y(d),.224],.049,.063),map)
  }
  add(k=>{
   for(let s of pair)for(let u of pair){
    k.box(lemon,s*.407,u*.395,0,.284,.077,.082)
    k.box(lemon,s*.521,u*.306,0,.071,.228,.074)
   }
  },f=>[x(f.a),y(f.b),.403],map)
  add(k=>lens(k),f=>[3.989,.239,.589,0,Math.PI-.454,0,.966])
 }
 function focus({add}){
  for(const [j,s] of pair.entries()){
   const base=1.648*s
   const n=j?1:3
   const radius=v=>.691+.147*v
   add(k=>{
    // Sight marks and the optical centre lie in a plane parallel to
    // the lens. Their silhouettes coincide at just one magnification.
    k.at(base,2.211,-.296,()=>{
     k.cir(ink,0,0,-1.622,3.179,.13,3.18,half)
     k.cir(plum,0,0,-1.739,3.32,.096,3.32,half)
     const r=radius(n)
     for(let h=0;h<24;h++){
      const q=tau*h/24
      k.orb(white,r*Math.sin(q),r*Math.cos(q),-.094,.162,.162,.156)
     }
    },-.506)
    for(let u=0;u<5;u++){
     k.orb(u===n?gold:ink,base+(u-2)*.349,.296,1.164,.251,.162,.252)
    }
   })
   add(k=>{
    if(j===1){
     k.orb(lemon,0,0,0,1.842,1.847,.841)
     foldArt.eyes(k,0,.014,.429,1.203)
     for(let i=0;i<5;i++){
      const p=i*tau/5
      k.orb(gold,.677*Math.sin(p),.677*Math.cos(p),.302,.196,.157,.157)
     }
    }else k.at(0,0,0,()=>orb(k,2),0,0,0,2.417)
   },f=>[base,2.211,-.296,-.506,0,0,radius(j?f.b:f.a)])
  }
  add(k=>lens(k),[4.337,.197,.567,0,2.62,0,.827])
 }
 function kite(k,d){
  const patch=(p,x,y,z,r)=>{
   for(let i=0;i<64;i++)k.part('bu',p[i],x+((i%8)-3.5)*r/8,y+(3.5-(i>>3))*r/8,z,r/8+.003,r/8+.003,.04)
  }
  printRoom.kiteBody({...k,milk:white,cream:'#fff4b6',gold,patch},d||{color:'#fa614e'},gold)
 }

 function hut(k){
  const {box,part,cir}=k
  box(white,0,.553,0,1.387,1.17,1.041)
  box(red,0,1.143,0,1.801,.174,1.426)
  part('p',red,0,1.428,0,1.937,.887,1.633)
  box(ink,0,.413,.579,.493,.796,.131)
  for(let s of pair)box(blue,.491*s,.724,.59,.314,.387,.112)
  box(red,-.973,.576,.338,.327,.56,.345)
  cir(ink,-.973,.224,.338,.137,.381,.146)
  box(white,-.973,.614,.522,.212,.052,.093)
 }
 function plane(k){
  const {orb,cir,box}=k
  orb(white,.02,0,0,2.123,.843,.881)
  orb(blue,.039,.214,0,1.32,.717,.78)
  orb(red,.112,-.165,.018,.781,.148,2.193)
  box(red,-.803,.294,0,.296,.531,.096,0,0,.221)
  orb(red,-.793,.107,0,.52,.079,.844)
  cir(red,.947,0,0,.529,.196,.54,0,0,half)
  orb(gold,1.056,0,0,.252,.247,.259)
  for(let i=0;i<3;i++)orb('#c4f1ff',-.321+i*.294,.217,.343,.211,.254,.151)
  for(let s of pair)orb(ink,.078,-.441,.466*s,1.348,.187,.176)
 }
 function home({add,joint},d){
  for(let j=0;j<3;j++)add(k=>foldArt.cloud(k,white,false),f=>[(j-1)*2.073,.625+.142*Math.sin(1.778*f.t+j),1.054,-.438,0,0,.823])
  add(k=>{
   k.cir(ink,0,0,0,3.156,.277,2.476)
   k.cir(sea,0,.114,0,3.059,.184,2.439)
   k.cir(mint,0,.221,0,2.59,.154,2.157)
   k.at(0,.262,0,()=>hut(k))
  },f=>!f.left&&[2.933,.481,.042,0,-.27])
  add(k=>{
   k.orb(lemon,0,0,0,2.775,2.767,1.061)
   for(const u of pair){
    k.orb(gold,.789*u,.237*u,.409,.351,.367,.188)
    k.orb(gold,.504*u,-.932*u,.411,.253,.317,.171)
   }
   foldArt.eyes(k,0,.223,.543,1.738)
  },f=>f.left&&[2.956,1.998+.157*f.waft,.29,-.429,0,.074*f.waft])
  add(k=>kite(k,d.kite),f=>!f.right&&[-.216+.481*f.waft,2.843+.178*f.waft,-.176,-.441,0,.133*f.waft,.859])
  const cabin=joint(f=>f.right&&[.007+1.316*f.waft,2.842+.427*Math.sin(3.253*f.t),.073,.083,-.462,.146*Math.cos(3.253*f.t),1.293])
  add(plane,null,cabin)
  add(k=>k.orb(white,0,0,0,.093,1.241,.108),f=>[1.041,0,0,16.621*f.t],cabin)
 }
 function scene(e,d){
  e.add(k=>{
   for(let u of pair){
    foldArt.pin(k,4.391*u,.054,.621,plum,1.221)
    for(let j=0;j<3;j++){
     const x=(3.494+.588*j)*u,z=-1.842,h=1.546+.84*Math.sin(j*2.527)
     k.cir(plum,x,.538*h,z,.229,h,.236)
     k.orb(sea,x,h,z,.32,.273,.338)
     k.at(x,h+.496,z,()=>foldArt.star(k,0,0,0,.317),-.417)
     k.at((1.693+.783*j)*u,.166,1.929,()=>foldArt.star(k,0,0,0,.286,j===1?rose:aqua),-half)
    }
   }
  })
  e.cast(8,[-4.391,.249,.62,0,.364,0,.881],f=>({pitch:-.29,turn:.244,wave:f.end?.816:f.pop}))
  ;[chart,focus,home][d.page](e,d)
 }
 function token(k,v,design){
  if(v<3)k.at(0,.926,0,()=>kite(k,design),-.154,0,-.14,.466)
  else k.at(0,.78,0,()=>plane(k),.076,-.363,0,.691)
  if(v%2)k.at(-.587,.108,.346,()=>hut(k),0,-.234,0,.423)
  else foldArt.star(k,-.598,1.231,.522,.381)
 }
 return {en:'A dot called home',zh:'會發光的家',sky:['#22204c','#5544b1','#f3a9c1'],scene,token,
  pages:[
   {line:chant[0],hint:['Columns count from the left. Rows count up from the bottom.','從左到右數直行，從下到上數橫排。'],
    left:['Across','向右'],right:['Up','向上'],start:[0,0],verb:['Mark it','畫星圖'],rounds:3,count:[4,4],
    update:(v,j)=>t(...chant[j]),solve:([a,b],j)=>j===3||stops[j][0]===a&&stops[j][1]===b,
    clue:j=>j===3?t(...chant[j]):t('Count from the lower left. Across '+(1+stops[j][0])+', up '+(1+stops[j][1])+'.','從左下角數，第'+(1+stops[j][0])+'行，往上第'+(1+stops[j][1])+'排。'),
    explain:([a,b],j)=>t(...chant[j])+' '+(stops[j][0]===a?t('Right column! Check the height.','左右對了，再看高度。'):t('Move across first.','先調左右。')),
    describe:()=>t('Star in column three, top row. Rings in the bottom left. Home in the last column, second from the bottom.','流星在第三行最上面。光環在左下角。家在最右一行，從下數第二排。'),
    drag:()=>q=>[q.x/1.175+1.5,(q.at(-.236)-2.237)*paperBook.cos/.94+1.5]},
   {line:['Adjust the two lenses. Leave just the white beads showing around each world.','調校兩個鏡頭，每顆星球外面剛好露出一圈白珠。'],
    hint:['Look for the gold buttons below. Try 4 for home and 2 for the moon.','看看下面的金鈕。家園試第四格，月亮試第二格。'],
    left:['Home','家園'],right:['Moon','月亮'],start:[0,4],target:[3,1],verb:['Focus','對焦'],
    describe:()=>t('Gold gems mark one short of full size on the left, one past the smallest on the right.','左邊的金鈕在最大之前一格，右邊的在最小之後一格。')},
   {line:['There’s our post office! Where will we send the next letter?','看到郵局了！下一封信要送去哪裏呢？'],
    hint:['Try the kite you flew at the festival, or the free sun kite.','試試你在風箏節放過的風箏，還有免費的太陽風箏。'],
    left:['Send to','目的地'],right:['Carry by','信差'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Home','家園'],['Moon','月亮']],[['Kite','風箏'],['Plane','飛機']]]}
  ],
  endings:[
   ['Your kite found our post office. The red box looks like a little dot from up here.','你的風箏找到郵局了。從上面看，紅郵筒像小小的一點。'],
   ['The moon read our letter twice. Can you see the smile it sent back?','月亮把信讀了兩次。你看見它回送的笑臉嗎？'],
   ['Our letter came home on the seaplane. I drew its route on the back of the envelope.','信乘水上飛機回家了。我在信封背面畫了飛行路線。'],
   ['The pilot came back with a moonbeam tucked under one wing. A reply for us!','機師帶了一道月光回來，藏在機翼下面。是給我們的回信！']
  ]}
})()
