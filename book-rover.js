// Orbit's all-ages band. Big square and round pads play the supplied
// percussion at two pitches. The rover and the imp both follow the lights.
const roverBook=(()=>{
 const ink='#262348',plum='#593d90',peach='#fd897c',red='#fb386f',pink='#fc91cb',gold='#ffb120',lemon='#fff36b',white='#fffde9',aqua='#51eeec',jade='#24a5bc',blue='#2673da',green='#5ce971',grey='#aba6dc'
 const pair=[-1,1],half=Math.PI*.5,tau=Math.PI*2
 function mark(k,p,x,y,z,r,c){
  if(p)k.box(c,x,y,z,r,.097,r)
  else k.cir(c,x,y,z,r,.109,r)
 }
 function liveDisk(k,p,x,y,z,r,c){
  k.at(x,y,z,()=>mark(k,p,0,0,0,r,c),half)
 }
 function cabinet(k){
  k.box(plum,0,.098,0,1.653,.164,1.192)
  k.box(ink,0,1.162,0,1.413,2.133,.916)
  k.box(jade,0,2.226,0,1.581,.162,1.109)
  for(let i=0;i<2;i++){
   const y=.746+1.033*i,d=i?.81:1.115
   liveDisk(k,0,0,y,.463,d,grey)
   liveDisk(k,0,0,y,.526,d*.843,ink)
   liveDisk(k,0,0,y,.589,d*.651,i?red:plum)
   liveDisk(k,0,0,y,.653,d*.511,ink)
   liveDisk(k,0,0,y,.676,d*.233,white)
  }
 }
 function garden({add},d){
  add(k=>{
   k.box(ink,0,.049,-.068,10.387,.092,4.147)
   k.box(plum,0,.112,-.068,10.29,.064,4.017)
   for(let i=0;i<13;i++){
    const x=(i-6)*.776
    for(let j=-2;j<=2;j++)k.box((i+j)%2?ink:blue,x,.151,j*.751,.721,.038,.698)
    for(let s of pair)k.box(s>0?red:aqua,x,.179,s*1.858,.742,.076,.061)
   }
   for(let u of pair){
    k.at(4.486*u,.196,-1.597,()=>cabinet(k),0,-.398*u,0,.929)
    foldArt.pin(k,4.323*u,.179,.936,plum,1.172)
    for(let j=0;j<3;j++){
     const x=(3.879+.563*j)*u,h=2.876+.321*j
     k.box(ink,x,h*.5,-2.116,.193,h,.199)
     k.box(j%2?red:aqua,x,h-.439,-2.068,.216,.714,.197)
    }
   }
  })
  for(let i=0;i<17;i++)add(k=>{
   const c=[red,pink,lemon,aqua][i%4]
   k.box(c,0,.493,0,.229,.986,.209)
   k.box(white,0,.954,.028,.231,.107,.201)
  },f=>[(i-8)*.434,.147,-1.706,0,0,0,1,.67+.411*Math.sin(1.294*i+f.t*4.319)+.349*f.hit[+(i>8)]+(d.page===2?.414:.033),1])
 }
 function rover({joint,add},loc){
  const root=joint(loc)
  add(k=>{
   const {orb,at,box,cir}=k
   box(jade,0,.419,0,1.489,.555,.979)
   box(blue,0,.351,0,1.619,.231,1.039)
   for(let s of pair){
    orb(white,.438*s,.52,.456,.292,.273,.197)
    orb(lemon,.445*s,.52,.56,.178,.189,.109)
   }
   box(ink,0,.618,.489,.39,.204,.117)
   for(let j=-1;j<=1;j++)box(aqua,j*.12,.613,.551,.062,j?.072:.136,.046)
   cir(ink,0,.781,0,.421,.427,.384)
  },null,root)
  for(let s of pair)for(let i=0;i<2;i++)add(k=>{
   k.cir(ink,0,0,0,.491,.246,.483,0,0,half)
   k.cir(grey,.116*s,0,0,.352,.126,.343,0,0,half)
   k.box(blue,.169*s,0,0,.059,.213,.213)
  },f=>[.775*s,.237,(i-.5)*.664,.493*f.waft],root)
  const head=joint(f=>[0,1.233+.067*f.waft,0,-.285,.126*f.waft,.161*f.waft],root)
  add(k=>{
   k.box(aqua,0,0,0,1.344,.954,.938)
   for(let u of pair)k.orb(aqua,.524*u,0,0,.492,.967,.952)
   k.box(ink,0,0,.491,1.225,.753,.139)
   for(let s of pair){
    k.orb(gold,.285*s,.051,.583,.257,.438,.17)
    k.orb(white,.307*s,.169,.652,.092,.119,.064)
    k.box(pink,.446*s,-.178,.569,.182,.087,.123)
    k.wire(0,-.192,.571,.096*s,-.155,.569,.054,aqua)
    k.cir(ink,.753*s,.055,.012,.614,.182,.627,0,0,half)
    k.cir(red,.844*s,.055,.012,.507,.16,.537,0,0,half)
   }
   k.cir(ink,0,.637,.021,.083,.539,.085)
   k.orb(red,0,.924,.021,.293,.278,.268)
  },null,head)
 }
 function imp(k){
  k.orb(plum,0,.227,0,1.941,1.597,1.516)
  k.orb(ink,0,.172,.147,1.776,1.283,1.431)
  for(let s of pair){
   k.part('p',plum,s*.652,.912,0,.721,1.161,.683,0,0,-s*.344)
   k.part('p',pink,s*.748,1.103,.063,.425,.67,.454,0,0,-s*.344)
   k.orb(lemon,s*.362,.238,.791,.233,.38,.132)
   k.orb(white,s*.343,.354,.853,.093,.11,.077)
   k.orb(red,s*.552,.018,.696,.244,.099,.129)
   k.wire(0,-.024,.863,s*.125,.023,.861,.064,white)
   k.orb(gold,s*.939,.233,.112,.506,.829,.66)
   k.orb(red,s*1.118,.298,.107,.211,.582,.536)
   k.wire(s*.956,.481,.047,s*.626,1.109,.056,.144,gold)
  }
  k.box(gold,0,1.112,.023,1.293,.147,.151)
  k.orb('#db417e',0,-.739,0,1.347,.996,1.216)
  k.cir(ink,0,-1.033,0,1.274,.19,1.212)
  foldArt.star(k,0,-.706,.58,.332,lemon)
 }
 function dancer({add,joint},loc){
  const body=joint(loc)
  add(imp,f=>[0,1.587+.171*f.cheer,0,-.264,.243*f.waft,.123*f.waft],body)
  for(let s of pair){
   add(k=>{
    k.orb(ink,0,0,0,.435,.734,.504)
    k.orb(white,0,.176,.076,.367,.288,.397)
   },f=>[s*.827,.983+.224*s*f.waft,0,0,0,s*(1.224+.629*f.waft)],body)
   add(k=>k.orb(plum,0,0,0,.563,.458,.607),f=>[s*.396,.226+.377*Math.max(0,s*f.waft),0],body)
  }
 }

 const lane=j=>.713+j*.699
 function plugs({add}){
  for(let s of pair){
   const p=+(s>0),y=lane(p?3:1),c=p?aqua:red
   add(k=>{
    k.box(ink,2.438*s,2.103,.024,1.141,3.723,.449)
    for(let j=0;j<5;j++){
     const chosen=j===(p?3:1)
     const x=2.438*s
     k.box(chosen?white:plum,x,lane(j),.284,.964,.584,.133)
     liveDisk(k,chosen?p:1-p,x,lane(j),.401,.387,chosen?c:grey)
    }
    k.wire(1.126*s,1.913,.14,1.705*s,1.913,.14,.166,ink)
    k.wire(1.706*s,1.914,.14,1.706*s,y,.145,.166,ink)
    k.wire(1.706*s,y,.144,2.046*s,y,.19,.166,ink)
    k.box(c,1.706*s,y,.206,.221,.223,.182)
   })
   add(k=>{
    k.box(c,0,0,0,.943,.552,.447)
    k.box(ink,0,0,.193,.739,.436,.213)
    liveDisk(k,p,0,0,.322,.32,c)
    for(let u of pair)k.box(lemon,.517*s,u*.133,0,.347,.083,.178)
   },f=>[1.348*s,lane(p?f.b:f.a)+.322,.97])
   add(k=>foldArt.star(k,0,0,0,.313,lemon),f=>(p?f.right===3:f.left===1)&&[2.96*s,y,.644,-.456])
  }
  add(k=>{
   k.box(ink,0,1.873,.086,1.497,2.722,.927)
   k.box(white,0,1.873,.529,1.288,2.482,.216)
   k.box(gold,0,3.352,.048,.817,.386,.654)
   foldArt.eyes(k,0,1.081,.696,1.094)
  })
  for(let j=0;j<3;j++)add(k=>k.box(j===0?red:green,0,0,0,1.103,.386,.164),f=>j<=Number(f.left===1)+Number(f.right===3)&&[0,1.641+.479*j,.664])
 }
 function pads({add},d){
  for(const [j,n] of d.pages[1].beats.entries()){
   const x=(j-2.5)*.977
   add(k=>{
    k.box(ink,0,0,0,.934,.956,.241)
    if(n===2){
     liveDisk(k,0,-.222,.014,.19,.341,red)
     liveDisk(k,1,.219,.014,.19,.317,aqua)
    }else liveDisk(k,n,0,0,.181,.546,n?aqua:red)
   },f=>[x,2.751+(f.beat===j?.296:0),-1.592,-.477,0,0,f.beat===j?1.123:.884])
   add(k=>foldArt.star(k,0,0,0,.192),f=>j<f.beat&&[x,1.924,-1.593,-.417])
  }
  for(let p=0;p<2;p++){
   const x=p?1.414:-1.414
   add(k=>{
    k.cir(ink,0,.379,0,2.624,.457,2.65)
    k.cir(p?jade:'#d85182',0,.634,0,2.597,.253,2.579)
   },[x,.118,.942])
   add(k=>{
    k.cir(ink,0,.141,0,2.407,.281,2.43)
    for(let j=0;j<3;j++)k.cir(plum,0,.271+.015*j,0,2.237-j*.426,.014,2.239-j*.427)
    mark(k,p,0,.351,0,1.011,p?aqua:red)
    k.orb(white,0,.414,0,.226,.216,.234)
    for(let i=0;i<7;i++)k.orb(white,.934*Math.sin(6.283*i/7),.325,.934*Math.cos(6.283*i/7),.12,.067,.124)
   },f=>[x,.851-.153*f.hit[p],.873,.327,f.calm?0:p?.193*f.waft:f.t*1.23])
  }
 }
 function scene(e,d){
  garden(e,d)
  const {add,cast}=e
  cast(7,[-4.318,.361,.946,0,.379,0,.798],f=>({pitch:-.379,wave:f.hit[0],feel:{dance:f.end?.72:0,beat:f.waft,phase:f.t*6},cheer:f.pop*.212}))
  if(!d.page)plugs(e)
  if(d.page===1)pads(e,d)
  if(d.page<2)rover(e,f=>[4.323,.327+.198*f.hit[1],.921,0,-.317,.07*f.waft,1.064])
  else{
   rover(e,f=>f.left?[4.323,.339,.937,0,-.317,0,.869]:[.408+1.333*f.waft,.184,.323,0,.203*f.waft,0,1.463])
   dancer(e,f=>f.left?[.321,.192,.498,0,.12*f.waft,0,1.164]:[4.326,.317,.965,0,-.434,0,.677])
   for(let j=0;j<7;j++)add(k=>foldArt.star(k,0,0,0,.231,j%2?lemon:pink),f=>f.right&&[(j-3)*1.021,3.194+.421*Math.cos(f.t*3.74+j*1.267),-.721,-.422,0,f.waft])
   for(let s of pair)add(k=>{
    k.box(ink,0,0,0,.531,3.942,.396)
    for(let j=-3;j<=3;j++)liveDisk(k,0,0,.536*j,.216,.419,j%2?aqua:red)
   },f=>!f.right&&[3.008*s,2.111,-.913,0,0,.115*f.waft*s])
  }
 }
 function token(k,v){
  if(v%2){
   k.box(aqua,0,.687,.111,1.256,.948,.917)
   k.box(ink,0,.688,.591,1.093,.692,.174)
   foldArt.eyes(k,0,.691,.687,1.082,aqua)
   for(let u of pair)k.orb(red,u*.727,.682,.014,.257,.527,.414)
  }else k.at(0,.837,0,()=>imp(k),-.269,0,0,.612)
  if(v>2)foldArt.star(k,-.519,1.277,.377,.316)
  else k.box(pink,-.471,1.29,.386,.29,.308,.26)
 }
 return {en:'Orbit’s two decks',zh:'小軌的雙碟派對',sky:['#150e42','#5444bd','#fc96cc'],scene,token,
  pages:[
   {line:['Power up! Slide the round plug to the round socket. Match the squares too.','開電源！把圓形插頭推到圓形插座，另一邊的方形也要對齊。'],
    left:['Round','圓形'],right:['Square','方形'],start:[4,0],target:[1,3],verb:['Power on','通電'],
    hint:['Count up from the bottom. Left at two, right at four.','從下數，左邊第二格有圓形，右邊第四格有方形。'],
    describe:()=>t('Left sockets from the floor up, square, circle, three squares. Right, three circles, square, circle.','從下往上，左邊是方、圓、方、方、方。右邊是圓、圓、圓、方、圓。'),
    drag:pt=>q=>{
     const n=(q.at(1.111)-lane(0)-.322)/.699
     return pt.x<0?[n,null]:[null,n]
    }},
   {line:['The little imp wants to join. Tap the records from left to right.','小魔怪也想加入樂隊。跟着上方圖案從左到右按唱片。'],
    left:['Circle','圓形'],right:['Square','方形'],start:[0,0],verb:['Showtime','開騷'],
    hint:['Follow the raised sign. When you see two shapes, tap both records.','跟着升起的圖案。出現兩個記號，就兩邊都按。'],
    taps:[[39,62,20,31],[61,62,20,31]],effect:'block',glyph:['●','■','●■'],beats:[1,2,0,1,0,2],
    reply:['The imp put on headphones. Time to dance!','小魔怪戴上耳機了。來跳舞吧！']},
   {line:['Who gets the first solo? You control the stage lights.','誰先出場獨舞？舞台燈光也由你來控制。'],
    hint:['Give each friend a turn under the stars.','讓兩個朋友輪流在星星下表演。'],
    left:['Lead','主角'],right:['Lights','燈光'],start:[0,0],verb:['Keep this ending','夾上書籤'],
    choices:[[['Rover','小車'],['Imp','小魔怪']],[['Neon','霓虹'],['Stars','星星']]]}
  ],
  endings:[
   ['The rover spun in the neon lights until both wheels squeaked. Encore!','小車在霓虹燈下轉到兩個車輪都吱吱叫。再來一次！'],
   ['The imp showed us a dance with no scary bits. Just two very bouncy feet.','小魔怪跳了一支一點也不可怕的舞，兩隻腳彈呀彈。'],
   ['My rover rolled under the stars. We all joined in for the last turn.','小車在星空下轉圈。最後一圈，大家都加入了。'],
   ['The shy imp waved at the crowd. Everyone waved back with both hands.','害羞的小魔怪揮揮手，台下每個人都舉起雙手回禮。']
  ]}
})()
