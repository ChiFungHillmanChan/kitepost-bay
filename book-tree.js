// Clover's sister reads a page at a time. A raindrop and a ray must
// both land on the acorn. The reach and height of the branch are independent.
const treeBook=(()=>{
 const gold='#fda331',butter='#ffe55e',milk='#fff8df',mint='#b8df46',emerald='#267454',aqua='#57c9ff',jade='#51b365',lime='#8dd545',ink='#492836',cherry='#f25965',bark='#9d5034',wood='#c87e43'
 const pair=[-1,1],half=Math.PI/2,tau=Math.PI*2
 const x=j=>(j-2)*1.26
 const y=j=>.763+.461*j
 const reach=j=>-1.26+.85+.83*j
 function acorn(k,r){
  const {orb,part,wire,at}=k
  at(0,0,0,()=>{
   orb(wood,0,.426,0,.693,.91,.663)
   part('t',bark,0,.658,0,.839,.326,.812)
   orb(bark,0,.779,0,.74,.269,.702)
   wire(-.036,.701,.026,.078,1.088,.031,.128,ink)
   foldArt.eyes(k,0,.367,.346,.678)
   for(let q=-2;q<=2;q++)orb(gold,.398*Math.sin(q*.597),.654,.381*Math.cos(q*.597),.081,.089,.072)
   k.leaf(lime,.236,.976,.071,.412,.191,.177,0,0,.432)
  },-.216,0,.108,r)
 }
 function flowerbed(k,page){
  const {orb,at,cir,wire,leaf}=k
  for(const u of pair){
   for(let j=0;j<4;j++){
    const x=(3.624+j*.36)*u,z=-1.733-j*.094
    const h=1.099+.364*Math.cos(j*2.03)
    cir(emerald,x,.499,z,.055,h,.068)
    leaf(j%2?jade:lime,x+.043*u,.352,z,.462,.411,.275,0,0,u*.615)
    at(x,h,z,()=>foldArt.bloom(k,0,0,0,.274,j%2?milk:cherry),-.378)
   }
   for(let j=0;j<5;j++){
    if(page<2&&u>0&&j<3)continue
    const v=u*(1.016+j*.757),z=page<2?2.223+.26*Math.sin(5.163*j):1.793+.578*Math.sin(5.163*j)
    at(v,.045,z,()=>{
     for(const s of pair)leaf(j%2?mint:jade,s*.128,.114,0,.432,.19,.178,0,0,.564*s)
     if(j%2)foldArt.bloom(k,0,.212,.064,.145,milk)
    },-.28,j*.78)
   }
   foldArt.pin(k,u*4.209,.029,.655,jade,1.277)
  }
  // Card hills, distant little pines and a stitched brook behind the road.
  for(let j=0;j<7;j++){
   const x=(j-3)*1.149,z=-2.527+.429*Math.sin(j)
   orb(j%2?emerald:jade,x,.339,z,2.577,.752+.514*Math.cos(j*3.64),.823)
   if(j!==3){
    cir(bark,x,.729,z-.382,.177,1.449,.171)
    for(let i=0;i<3;i++)k.part('p',i===2?mint:i===1?lime:jade,x,.97+.298*i,z-.37,1.194-.25*i,.759,1.051-.201*i)
   }
   const sx=x-.374,sz=-1.862
   if(j>0)wire(sx-1.151,.016,sz+.351*Math.sin(j-1),sx,.016,sz+.351*Math.sin(j),.296,aqua)
   orb(milk,sx,.19,sz+.351*Math.sin(j),.394,.063,.102)
  }
 }
 function chick(k,nest=false,asleep=false){
  const {orb,wire,part,leaf}=k
  for(let u of pair){
   orb(gold,.169*u,.05,.065,.287,.163,.299)
   leaf(cherry,.083*u,1.069,-.039,.173,.367,.131,0,0,-.497*u)
  }
  orb(gold,0,.378,-.123,.733,.676,.701)
  orb('#fff0a7',0,.356,.076,.647,.567,.551)
  orb(butter,0,.768,.015,1.079,.852,.973)
  for(const s of pair){
   orb('#ff9282',s*.366,.676,.372,.19,.099,.098)
   if(asleep){
    for(const a of pair)wire(.219*s,.794,.47,.219*s+.103*a,.827,.451,.046,ink)
   }else{
    orb(ink,.226*s,.799,.431,.135,.194,.157)
    orb(milk,.226*s-.019,.851,.491,.074,.074,.061)
   }
   if(nest)orb('#ffbb2d',.384*s,.432,.038,.235,.371,.365,0,0,-.41*s)
  }
  part('o','#f07d24',0,.665,.523,.238,.134,.302)
 }
 function bird({joint,add},pose,rest,parent){
  const b=joint(pose,parent)
  add(k=>chick(k,false,rest),null,b)
  for(const s of pair)add(k=>{
   k.orb(gold,.116*s,-.132,0,.241,.447,.306,0,0,.538*s)
   for(let i=0;i<2;i++)k.leaf('#ffbc31',(.19+.072*i)*s,-.253,-.043+.105*i,.196,.271,.172,0,0,.614*s)
  },f=>[.263*s,.558,.036,0,0,s*(rest?.114:f.calm?.227:.543+.734*Math.sin(7.46*f.t))],b)
  return b
 }
 function morning({add,joint,bar}){
  add(k=>{
   for(let i=0;i<5;i++){
    k.cir(emerald,x(i),.059,.44,1.128,.109,1.457)
    k.cir(i===1?butter:mint,x(i),.141,.44,1.021,.108,1.308)
    k.orb(bark,x(i),.211,.44,.841,.281,.843)
    if(i===1)k.at(x(1),.354,.599,()=>acorn(k,1.179))
    else for(let j=0;j<3;j++)k.orb(wood,x(i)-.183+.167*j,.344,.42+Math.cos(j*4.66)*.129,.148,.092,.121)
    for(let j=0;j<=i;j++)k.orb(emerald,x(i)+(j-i*.5)*.193,.062,1.387,.128,.053,.151)
   }
  })
  const sun=[3.548,3.364,-.957]
  const light=joint(f=>[...sun,-.436,0,.047*f.waft,.944])
  add(k=>{
   k.orb(gold,.014,0,-.021,1.429,1.406,.541)
   k.orb(butter,0,.037,.047,1.242,1.215,.553)
   foldArt.eyes(k,0,.046,.308,1.228)
  },null,light)
  add(k=>{
   for(let i=0;i<12;i++){
    const q=i*tau/12
    k.part('o',i%2?gold:butter,.881*Math.sin(q),.881*Math.cos(q),0,.26,.549,.21,0,0,-q)
   }
  },f=>[0,0,-.068,0,0,.23*f.t],light)
  const end=b=>[x(b),.387,.391]
  add(k=>{
   k.box('#ffaf37',0,0,0,1,1,1)
   k.box('#ffed78',0,.009,.541,.561,.937,.097)
  },f=>bar(end(f.b),sun,.189,.097))
  for(let j=0;j<3;j++)add(k=>foldArt.star(k,0,0,0,.132,butter),f=>{
   const v=(j+1-(f.t*.813)%1)/3
   return [...end(f.b).map((u,h)=>u*(1-v)+sun[h]*v),-.299,0,v*2]
  })
  add(k=>{
   for(let j=0;j<8;j++){
    const q=j*tau/8
    k.part('o',gold,.56*Math.sin(q),0,.532*Math.cos(q),.172,.142,.383,0,q)
   }
  },f=>[x(f.b),.327,.44,0,.27*f.t])
  add(k=>foldArt.cloud(k,'#e9faff'),f=>[x(f.a),3.748+.059*f.waft,.503,-.484,0,.047*f.waft,1.427])
  for(let j=0;j<7;j++)add(k=>{
   k.orb('#409aec',0,0,0,.165,.277,.168)
   k.part('p',aqua,0,.089,0,.155,.199,.153)
   k.orb(milk,-.037,.009,.076,.05,.121,.051)
  },f=>{
   const u=(.143*j+.22+f.t*.831)%1
   return [x(f.a)+.387*Math.sin(j*4.411+.082*f.t),3.32-2.754*u,.597+.105*Math.cos(j*3),-.22,0,.154*Math.cos(j),.63+.518*Math.sin(u*Math.PI)]
  })
 }
 function trunk(k){
  const {wire,leaf,part,orb,cir}=k
  cir(emerald,0,.078,.0,1.719,.126,1.648)
  cir(lime,0,.159,0,1.594,.106,1.567)
  part('t',bark,0,1.62,0,.628,2.861,.743)
  part('t',wood,.006,1.659,.146,.431,2.798,.499)
  for(let j=0;j<7;j++){
   const q=j*tau/7
   wire(0,.512,0,.61*Math.sin(q),.18,.607*Math.cos(q),.179,j%2?bark:wood)
  }
  foldArt.eyes(k,-.036,.896,.39,.827)
  for(let u of pair)wire(0,2.282,0,u*.987,3.242,-.19,.267,bark)
  for(let j=0;j<8;j++){
   const q=j*tau/8
   const x=1.169*Math.sin(q),y=3.377+.531*Math.cos(q),z=-.227+.148*Math.sin(5*q)
   orb(j%2?jade:emerald,x,y,z,1.592,1.232,1.316)
   orb(j%2?lime:jade,x,y+.18,z+.171,1.541,1.073,1.242)
   leaf(j%2?mint:lime,x+.142,y+.214,z+.713,.662,.347,.294,0,0,-q)
   if(j%2)foldArt.bloom(k,x-.18,y+.27,z+.77,.204,j<3?milk:cherry)
  }
  orb(jade,0,3.451,.158,1.96,1.841,1.253)
  for(let j=-1;j<=1;j++)k.at(j*.342,3.619-j*j*.146,.769,()=>acorn(k,.387),-.365,0,-.259*j)
 }
 function bridge(e,draft){
  const {add,joint,bar}=e
  const tree=joint(f=>[-1.26,.043,.431,-.781*(1-f.lift),0,.021*f.waft,.871+.129*f.lift,f.lift,1])
  add(trunk,null,tree)
  if(draft.page===1){
   const tip=f=>[reach(f.a),y(f.b),1.359]
   add(k=>{
    for(let j=0;j<4;j++){
     const x=2.514+Math.sin(j*3.106)*.279
     k.leaf(j%2?'#a48275':'#805868',x,.239+.374*j,.322,1.657,.876,1.697)
    }
    k.cir(emerald,2.452,y(2)-.191,.332,1.576,.231,1.611)
    k.cir(mint,2.452,y(2)-.069,.332,1.602,.098,1.615)
    k.orb(cherry,reach(3),y(2),.478,.658,.133,.607)
    for(let j=0;j<5;j++){
     const c=gold
     k.orb(ink,reach(3)+.558,y(j),1.375,.192,.178,.129)
     k.orb(c,reach(3)+.558,y(j)+.016,1.441,.114,.114,.095)
     k.orb(ink,reach(j),.079,1.926,.171,.081,.181)
    }
    k.at(reach(3),y(2),1.385,()=>{foldArt.star(k,0,0,-.026,.367,ink);foldArt.star(k,0,0,.016,.314,gold)},-.373)
   })
   add(k=>{
    k.orb(bark,0,0,0,1,1.109,1)
    k.orb(wood,0,0,.171,.948,1.058,.879)
   },f=>bar([-1.26,1.463,.466],tip(f),.398,.443))
   add(k=>{
    k.orb(emerald,0,0,0,.442,.366,.397)
    foldArt.star(k,0,0,.234,.22,butter)
   },f=>[...tip(f),-.447])
   for(let s of pair)add(k=>{
    k.leaf(s>0?lime:jade,-.076,.16*s,0,.594,.374,.32,0,0,.615*s)
   },f=>[.764*reach(f.a)-.318,1.463+(y(f.b)-1.463)*.764,1.188,-.297,0,.078*f.waft])
   bird(e,f=>[2.242,y(2)+.057+f.cheer*.127,.486,-.286,-.249,.093*f.waft,1.13],false)
  }else{
   add(k=>{
    k.wire(-1.256,2.196,.314,1.167,3.273,.363,.319,bark)
    k.wire(1.069,3.237,.364,3.014,3.447,.368,.234,wood)
    for(let j=0;j<6;j++){
     const c=j%2?mint:jade
     k.leaf(c,2.448+.192*j,3.587+.134*Math.sin(j),.314,.654,.412,.386,0,0,j%2?.76:-.636)
     if(j%3===0)foldArt.bloom(k,2.627+.182*j,3.764,.518,.238,j?cherry:milk)
    }
   })
   const nest=joint(f=>f.left===0&&[1.994,1.423,.468,0,0,.026*f.waft])
   add(k=>{
    k.wire(-3.21,-.252,-.101,.277,-.263,0,.204,bark)
    k.wire(-.788,-.227,0,1.318,-.021,0,.178,bark)
    k.leaf(lime,.923,-.352,.021,.618,.387,.251,0,0,-.647)
    k.orb(wood,0,-.139,0,1.965,.526,1.421)
    for(let j=0;j<14;j++){
     const p=j*tau/14
     k.leaf(j%2?gold:'#f5c77e',.847*Math.sin(p),.057,.48*Math.cos(p),.701,.219,.285,0,p,.446)
    }
    for(let s of pair)foldArt.bloom(k,.638*s,.146,.445,.174,s<0?milk:cherry)
   },null,nest)
   const swing=joint(f=>f.left===1&&[2.031,3.331,.358,-.376*f.waft,0,.046*f.waft])
   add(k=>{
    for(let s of pair){
     k.cir(gold,.864*s,-1.077,0,.064,2.199,.069)
     for(let i=0;i<4;i++)k.orb(cherry,.864*s,-.238-i*.472,0,.113,.143,.128)
     k.orb(gold,.864*s,-2.164,0,.184,.227,.169)
     foldArt.bloom(k,.857*s,-1.935,.079,.178)
    }
    k.box(bark,0,-2.29,0,2.264,.16,.766)
    k.box(cherry,0,-2.189,0,2.279,.086,.783)
    for(let j=0;j<7;j++)k.box(milk,(j-3)*.267,-2.288,.393,.139,.079,.031)
   },null,swing)
   for(let j=0;j<2;j++){
    for(let h=0;h<2;h++){
     const home=h?swing:nest
     const here=joint(f=>f.right===j&&[0,h?-2.099:.093,0],home)
     bird(e,f=>[0,j?.044:f.cheer*.123,0,-.314,j?.177:-.118,j?-.282:.127*f.waft,1.287],!!j,here)
     add(k=>{
      if(j){
       for(const l of [0,2])k.wire(-.127,l*.12,.089,.13,l*.12,.09,.058,ink)
       k.wire(-.119,0,.09,.133,.239,.094,.06,ink)
      }else for(const u of pair){
       k.orb(cherry,.106*u,0,.068,.269,.274,.13)
       k.part('p',cherry,.049*u,-.079,.068,.308,.341,.113,3.132,0,-.317*u)
      }
     },f=>[-.749,1.72+.104*f.waft,.224,-.42,0,.176*f.waft,1.14],here)
    }
   }
  }
 }
 function scene(e,draft){
  const {add,cast}=e
  add(k=>flowerbed(k,draft.page))
  if(draft.page===0)morning(e)
  else bridge(e,draft)
  for(const s of pair){
   const sis=s>0
   const a=cast(0,[4.209*s,.219,.655,0,-s*.37,0,sis?.873:.739],f=>({
    pitch:-.428,phase:sis?2.68:0,turn:-s*(.193+.067*f.waft),
    wave:f.end&&!f.right?.62:f.pop*.72,cheer:f.end?.48:0,
    feel:{grin:f.end&&!f.right?(sis?.84:.2):0,voice:sis?.38+.296*f.waft:.083}
   }),undefined,sis?['#eeb877','#702c35','#ffe6bc','#d84864','#fca039']:null)
   if(!sis)continue
   add(k=>{
    for(const u of pair){
     k.orb(cherry,.164*u,.052,.06,.392,.287,.178,0,0,.274*u)
     k.box(cherry,.117*u,-.152,.037,.152,.354,.09,0,0,u*.386)
    }
    k.orb(butter,0,0,.15,.196,.197,.098)
   },[-.69,.49,.594,.012,0,.248],a.joints.head)
  }
 }
 function token(k,ending){
  const swing=!(ending%2)
  k.at(0,.216,0,()=>chick(k,true,ending>2),-.204)
  for(let u of pair){
   k.leaf(swing?mint:gold,u*.391,.163,.009,.726,.296,.335,0,0,u*.379)
   if(swing)k.cir(cherry,u*.617,.381,0,.07,.692,.074)
  }
  k.box(swing?cherry:wood,0,.072,0,1.52,.164,.557)
 }
 return {en:'A branch for Pipit',zh:'小樹接小鳥',sky:['#17517a','#86dabb','#ffe897'],scene,token,
  pages:[
   {line:['“Wake up, little tree!” Give the acorn both rain and sunshine.','「小樹，起床啊！」讓雨水和陽光一起落在橡果上。'],
    hint:['Count from the left. The acorn is in the second patch.','從左數，橡果就在第二塊泥土上。'],
    drag:(pt,v)=>{
     const p=pt.x>3||pt.y<1.88?1:0
     return q=>p?[null,2+q.x/1.26]:[2+q.x/1.26,null]
    },
    describe:([a,b])=>t('Rain on plot '+(a+1)+', sunlight on plot '+(b+1)+'. The acorn grows one step right of the left edge.','雨水落在第'+(a+1)+'格，陽光照在第'+(b+1)+'格。橡果在最左邊一格的右面。'),
    left:['Rain','雨雲'],right:['Light','陽光'],start:[3,4],target:[1,1],verb:['Grow','發芽']},
   {line:['“Peep!” Stretch the branch. Lift its star to Pipit’s feet.','「吱吱！」伸長樹枝，把星星升到小鳥腳邊。'],
    hint:['Meet the gold star at the fourth dot across and the third dot up.','對準金星，從左數第四點，從下數第三點。'],
    depth:1.359,drag:()=>q=>[(q.x-reach(0))/.83,(q.y-y(0))/.461],
    describe:([a,b])=>t('The perch is one step nearer than full reach, halfway up.','小鳥停在最遠一格的左面，高度在正中間。'),
    left:['Reach','長度'],right:['Height','高度'],start:[0,0],target:[3,2],verb:['Hop on','跳過來']},
   {line:['Together we made a perch. Where will Pipit spend the evening?','我們一起做了小鳥的座位。今晚，小鳥想在哪裏做甚麼呢？'],
    night:['#323268','#795ca6','#fbac89'],
    hint:['Try both handles. Every ending is yours to choose.','試試兩邊的把手。每個結局都由你來決定。'],
    left:['Seat','座位'],right:['Pipit','小鳥'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Nest','鳥巢'],['Swing','鞦韆']],[['Sing','唱歌'],['Nap','小睡']]]}
  ],
  endings:[
   ['Pipit sang from the nest. My sister turned the last page very slowly.','小鳥在巢裏唱歌。姐姐慢慢地翻過最後一頁。'],
   ['We pushed the swing. Pipit sang a little higher with every push!','我們推鞦韆，小鳥越盪越高，歌聲也越唱越高！'],
   ['Pipit tucked a beak under one wing. We kept the page open for a little longer.','小鳥把嘴巴藏在翅膀下。我們捨不得合上書。'],
   ['The swing rocked us both to sleep. My sister slipped in our bookmark.','鞦韆搖呀搖，我和小鳥都睡着了。姐姐替我們夾好書籤。']
  ]}
})()
