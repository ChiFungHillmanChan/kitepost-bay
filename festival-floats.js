// A parade model uses its own deck coordinates. The platform is 8 m by
// 4.2 m. Pins and hinges can move separately from a travelling float.
// At rest or in the guide the same parts are drawn straight into the scene.
function festivalFloat(k,p,code,hinge){
 const {box,cir,part,orb,wire,at,leaf}=k
 const {turf,deep,bright,roof,floor}=beyond(p.d)
 const [A,B,C,D,E]=Array.from(code,Number)
 const cream='#fff4c9',milk='#fffefa',ink='#302141',coffee='#7c422c',wood='#bf6734',toast='#ef994b',gold='#ffb723'
 const red='#e73835',coral='#fe735e',pink='#ff94b3',plum='#9e3d77',orange='#ff8438',teal='#0d978b',sea='#50e9e2'
 const blue='#2885d3',iris='#57469c',lime='#94d247',fir='#157250',nut='#542738',light='#fff288',sky='#b6f8ff'
 const north=Math.PI/2
 const dot=(c,x,y,z,w)=>orb(c,x,y,z,w,w,w)
 const line=(c,x,y,z,u,v,a,r=.083)=>wire(x,y,z,u,v,a,r,c)
 const disc=(c,x,y,z,w,h=w,d=.106)=>cir(c,x,y,z,w,d,h,north)
 const plate=(c,x,y,z,w,h=.128,d=w)=>cir(c,x,y,z,w,h,d)
 const prism=(c,x,y,z,w,h=w,d=w)=>part('o',c,x,y,z,w,h,d)
 const pair=f=>{for(const s of [-1,1])f(s)}
 const moving=(x,y,z,draw,motion)=>hinge?hinge(x,y,z,draw,motion):at(x,y,z,draw)
 const star=(c,x,y,z,r)=>at(x,y,z,()=>{
  for(let j=0;j<5;j++)at(0,0,0,()=>part('p',c,0,r*.197,0,r*.482,r*.654,r*.417),0,0,j*1.257)
  dot(cream,-r*.05,r*.111,r*.142,r*.13)
 })
 function face(y,z,gap,r,blush=true){
  pair(s=>{
   orb(ink,s*gap,y,z,r,1.356*r,.533*r)
   dot(milk,s*gap-.153*r,y+.245*r,z+.235*r,.389*r)
   if(blush)orb(pink,s*(gap+r*.86),y-.894*r,z-r*.42,r*1.292,r*.628,r*.412)
  })
 }
 function bow(x,y,z,r,c){
  at(x,y,z,()=>{
   pair(s=>{
    orb(c,s*.408,.039,0,.799,.721,.389,0,0,s*.196)
    orb(c,s*.272,-.438,-.164,.344,.817,.154,0,0,s*.445)
    orb(milk,s*.488,.228,.166,.111,.068,.056)
   })
   dot(gold,0,0,.038,.416)
  },0,0,0,r)
 }
 function flower(x,y,z,r,c,center=gold){
  for(let j=0;j<6;j++){
   const a=j*1.047
   orb(c,x+Math.sin(a)*r*.303,y+Math.cos(a)*r*.303,z,.386*r,.52*r,.243*r,0,0,-a)
  }
  dot(center,x,y,z+.097*r,.415*r)
 }
 function lamp(x,y,z,c,swing=.1){
  moving(x,y,z,()=>{
   line(coffee,0,0,0,0,-.324,0)
   orb(c,0,-.812,0,.869,1.223,.839)
   for(const w of [0,.173])for(let s of [-1,1])plate(w?gold:coffee,0,-.811+s*(.542-w*.23),0,w?.609:.488,.104)
   star(cream,0,-.768,.378,.353)
   line(gold,0,-1.39,0,0,-1.674,0,.149)
  },t=>[0,0,swing*Math.sin(t*2.3+x)])
 }
 function wheel(x,y,z,r,c,spokes=8){
  moving(x,y,z,()=>{
   disc(ink,0,0,0,r,r,.31)
   disc(c,0,0,.074,r*.849,r*.858,.303)
   for(let j=0;j<spokes;j++){
    const a=j*2*Math.PI/spokes
    line(cream,Math.sin(a)*r*.129,Math.cos(a)*r*.129,.242,Math.sin(a)*r*.367,Math.cos(a)*r*.367,.242,.083)
   }
   disc(gold,0,0,.244,r*.377)
   dot(cream,0,0,.316,r*.161)
  },(t,speed)=>[0,0,-speed*t*1.84])
 }
 function cloth(x,y,z,w,h,c,seal){
  box(c,x,y,z,w,h,.154)
  pair(s=>box(gold,x,y+s*(h*.5-.105),z+.106,w,.089,.107))
  if(seal)seal(x,y,z+.153)
 }
 function pages(y,z,w,c,right){
  pair(s=>{
   box(coffee,s*w*.252,y,z,w*.525,1.592,.266,0,-.172*s,.093*s)
   box(c,s*w*.247,y,z+.122,w*.497,1.535,.108,0,-.172*s,.093*s)
   box(cream,s*w*.248,y,z+.179,w*.467,1.398,.129,0,-.172*s,.093*s)
   if(s<0){
    for(let j=0;j<4;j++)box(j?coffee:red,-w*.261,y+.373-.229*j,z+.274,w*(j===3?.173:.283),.068,.056,0,.172,-.093)
   }else right(w*.247,y,z+.268)
  })
  box(red,.056,y-.569,z+.182,.152,.745,.042)
 }
 const low='#58364a',smooth=['#238158','#4781bb','#bb302e','#198986','#9a4332','#dc6487','#177f71','#35376c','#8669bf','#8c3143'][p.index]
 // A brass-edged wood platform with eight rivets and retractable steps.
 box(low,0,.587,0,6.862,.368,3.721)
 if(p.index!==1)for(const s of [-1,1]){
  if(A&&[0,7].includes(p.index))wheel(s*2.795,.701,1.913,1.369,p.index?A===1?coral:sea:A===1?toast:coffee,A===1?6:8)
  else wheel(s*2.795,.608,1.873,1.079,smooth,6)
  disc(low,2.858*s,.572,-1.735,1.004,1.004,.266)
 }
 box(smooth,0,1.101,0,8.113,.821,4.105)
 box(gold,0,.766,0,8.217,.113,4.177)
 box(gold,0,1.464,0,8.254,.171,4.23)
 box(cream,0,1.584,0,8.044,.114,4.086)
 for(let j=-4;j<=4;j++){
  box(j%2?wood:toast,j*.873,1.642,0,.87,.06,4.031)
  if(j)dot(cream,j*.877,1.124,2.067,.164)
 }
 for(const s of [-1,1]){
  for(const u of [-1,1]){
   const x=s*3.913,z=u*1.927
   cir(coffee,x,1.613,z,.151,1.926,.15)
   for(const y of [1.588,2.474])plate(gold,x,y,z,.251,.117)
   dot(gold,x,2.612,z,.29)
   dot(cream,x-.029,2.686,z+.107,.071)
  }
  for(const y of [1.972,2.37])line(smooth,s*3.921,y,-1.97,s*3.921,y,1.931,.131)
 }
 // Each completed part earns the matching light in the builder's strip.
 for(let j=0;j<5;j++){
  const x=(j-2)*.568
  disc(ink,x,1.114,2.102,.439)
  disc(code[j]==='0'?low:code[j]==='1'?light:sea,x,1.114,2.149,.339)
  if(code[j]!=='0')dot(milk,x-.054,1.168,2.191,.079)
 }
 switch(p.index){
 case 0:{
  // Mobile reading room. Scalloped leaves frame an open pop-up story.
  const wall=C?C===1?red:blue:wood
  box(coffee,0,2.814,-.641,5.249,2.431,2.08)
  for(let j=0;j<6;j++)box(wall,0,1.96+j*.351,-.622,5.337,.327,2.167)
  pair(s=>{
   box(coffee,s*1.712,3.085,.51,1.037,1.437,.128)
   box(C?light:cream,s*1.712,3.085,.553,.855,1.303,.138)
   box(coffee,s*1.712,3.085,.618,.094,1.344,.119)
   box(coffee,s*1.712,3.247,.619,.91,.094,.119)
   box(coffee,s*1.712,2.394,.636,1.132,.133,.369)
   for(let j=-1;j<=1;j++)leaf(j?lime:fir,s*1.712+.288*j,2.55,.761,.314,.562,.291,0,0,-.582*j)
  })
  box(fir,0,4.143,-.594,5.942,.388,2.68)
  for(let j=-4;j<=4;j++){
   const rise=.489-.028*j*j
   orb(j%2?lime:'#47b847',j*.641,4.466+rise,-.498,1.485,1.487,2.794)
   if(j%3)dot(j%2?orange:red,j*.639,4.603+rise,.81,.277)
  }
  line(coffee,0,4.395,0,0,5.873,0,.364)
  pair(s=>leaf(s===1?lime:fir,s*.348,5.832,.054,.514,1.189,.454,0,0,-s*.991))
  if(B)pair(s=>{
   const x=s*3.067
   box(B===1?red:teal,x,2.311,.604,1.179,1.047,.883)
   box(cream,x,2.307,1.072,.636,.186,.073)
   box(cream,x,2.303,1.073,.184,.655,.073)
   box(nut,x,2.897,.627,.558,.144,.134)
   for(let j of [-1,1])box(nut,x+j*.242,2.837,.61,.092,.231,.131)
  })
  if(D)pages(2.858,1.147,3.57,red,(x,y,z)=>{
   if(D===1)flower(x,y,z,.886,red)
   else{box(teal,x,y,z,.648,.648,.089,0,0,.7854);line(red,x,y-.39,z,x-.084,y-.674,z,.054)}
  })
  if(E)pair(s=>{
   line(coffee,s*2.43,4.198,-.393,s*3.612,4.198,-.393,.145)
   lamp(s*3.263,4.275,-.381,E===1?light:sea,.21)
  })
  break
 }
 case 1:{
  // A chick in an insulated seat. The curved runners have metal toe guards.
  pair(s=>{
   const x=2.714*s
   box(iris,x,.391,0,1.062,.31,5.416)
   orb(A?A===1?red:blue:sky,x,.51,.345,1.127,.494,5.722)
   orb(A?A===1?coral:teal:milk,x,.764,2.651,1.071,1.492,.536,.641)
   orb(gold,x,1.309,2.958,1.112,.289,.387)
   part('p',sky,s*3.433,2.409,-.893,1.274,2.001,1.299)
   part('p',milk,s*3.433,2.881,-.893,.866,1.261,.933)
  })
  pair(s=>line(iris,2.694*s,1.682,.08,2.712*s,3.383,.253,.138))
  if(B){
   box(B===1?plum:blue,0,2.011,-.115,4.673,.774,2.919)
   pair(s=>{
    orb(B===1?pink:sky,s*2.368,2.39,-.159,.712,1.639,2.886)
    prism(gold,s*2.404,2.706,1.174,.352,.514)
   })
  }
  orb('#253c68',0,3.27,0,3.533,3.412,2.451)
  orb(milk,0,3.091,.441,3.073,2.986,1.827)
  orb('#253c68',0,4.526,.768,.773,1.143,.437,0,0,.273)
  face(3.792,1.203,.562,.343)
  orb(orange,0,3.428,1.366,.638,.398,.391)
  for(const s of [-1,1]){
   orb(orange,s*.729,1.843,1.029,1.214,.456,.872)
   orb('#27477a',s*1.567,3.012,.18,.704,1.69,.774,0,0,s*.568)
   if(C)at(s*2.749,3.312,.281,()=>{
    part('t',C===1?gold:sky,0,0,0,.963,.968,.947)
    plate(C===1?orange:blue,0,-.364,0,1.132,.163)
    dot(coffee,0,-.473,0,.262)
    box(iris,0,.612,0,.178,.407,.174)
    bow(0,.569,.091,.588,red)
   })
  }
  if(D){
   const c=D===1?orange:pink
   orb(c,0,2.929,.532,3.48,.486,1.994)
   box(c,.745,2.514,1.519,.617,1.068,.164,0,0,.216)
   for(let j=0;j<3;j++)box(milk,.814+j*.156,1.998,1.532,.076,.254,.158,0,0,.216)
  }
  if(E){
   const c=E===1?light:sea
   line(iris,-2.918,1.679,-1.456,-2.918,5.169,-1.456,.114)
   star(c,-2.918,5.202,-1.454,1.656)
   for(let j=-2;j<=2;j++)prism(c,.932*j,5.11+.49*Math.cos(j*1.322),-1.169,.284,.592)
  }
  break
 }
 case 2:{
  // Lion dance cart with turned bamboo trays, pair of studded drums,
  // a printed silk drop and two lanterns suspended from the crossbar.
  pair(s=>{
   const x=3.279*s
   line(nut,x,1.567,-1.271,x,5.197,-1.271,.186)
   for(const y of [2.602,5.002])plate(gold,x,y,-1.265,.356,.138)
   if(A)for(let i=0;i<2;i++){
    plate(wood,s*3.116,2.02+.379*i,.614,1.431,.424)
    plate(toast,s*3.116,2.126+.379*i,.614,1.467,.171)
    for(let j=-1;j<2;j++)orb(A===1?pink:lime,s*3.121+j*.356,2.589,.714-.162*j*j,.54,.562,.569)
   }
   if(C)at(1.874*s,2.26,1.071,()=>{
    plate(C===1?red:fir,0,0,0,1.369,.955)
    for(const a of [-1,1])plate(nut,0,a*.394,0,1.398,.161)
    for(let j=0;j<8;j++)dot(gold,.636*Math.sin(j*.785),.157,.638*Math.cos(j*.785),.094)
    plate(cream,0,.496,0,1.303,.084)
    pair(sign=>line(coffee,-.434*sign,.698,-.313,.414*sign,.541,.294))
   })
   if(E)lamp(x,5.164,-.761,E===1?coral:teal,.159)
  })
  line(nut,-3.842,5.15,-1.275,3.842,5.15,-1.275,.179)
  const lion=D===1?red:D===2?orange:toast
  orb(lion,0,3.845,-.132,4.517,3.719,2.817)
  if(D)pair(s=>{
   orb(lion,s*1.792,5.149,-.771,.862,1.647,.602,0,0,-.691*s)
   orb(pink,s*1.792,5.179,-.473,.562,1.14,.223,0,0,-.691*s)
   for(let j=0;j<10;j++){
    const a=.628*j
    dot(cream,s*.954+.803*Math.cos(a),4.334+.781*Math.sin(a),1.063,.44)
   }
   const x=.954*s
   for(const [col,z,r] of [[nut,1.089,1.532],[gold,1.193,1.334],[milk,1.297,1.084],[ink,1.397,.804]])disc(col,x,4.309,z,r)
   dot(milk,x-.152,4.452,1.46,.25)
   orb(cream,s*.732,3.106,1.163,1.763,.886,.702)
  })
  orb(red,0,3.572,1.427,1.001,.579,.433)
  for(let j=-2;j<=2;j++)dot(milk,j*.487,2.969,.862,.536)
  flower(0,5.429,.464,.947,lion)
  if(B)cloth(0,1.879,1.798,1.78,1.396,red,(x,y,z)=>{
   disc(gold,x,y,z,.789)
   if(B===2)disc(red,x+.13,y+.114,z+.073,.701)
   else for(let i=0;i<8;i++)dot(light,x+Math.sin(i*.785)*.516,y+Math.cos(i*.785)*.5,z,.086)
  })
  break
 }
 case 3:{
  // Diving bell, a hinged shell, bubble horns and paper fins.
  const hull=E?E===1?orange:teal:'#c38250'
  if(E)box(hull,0,1.912,.293,7.296,.504,2.669)
  orb(hull,0,2.867,.112,6.538,2.696,3.262)
  for(let j=-1;j<2;j++){
   const z=j===0?1.753:1.471
   disc(nut,j*1.631,2.807,z-.165,1.339,1.35,.364)
   if(B){
    disc(gold,j*1.631,2.813,z,1.269)
    disc(B===1?sea:iris,j*1.631,2.817,z+.062,1.044)
    orb(sky,j*1.631-.186,3.03,z+.122,.414,.139,.074,0,0,.771)
    dot(milk,j*1.631+.113,3.166,z+.114,.096)
    for(let n=0;n<8;n++)dot(coffee,j*1.631+.583*Math.cos(n*.785),2.815+.58*Math.sin(n*.785),z+.069,.066)
   }
  }
  pair(s=>{
   if(A)for(let j=0;j<3;j++){
    const c=A===1?coral:lime
    leaf(c,s*(3.188+.183*j),2.886+.403*j,.104,.698,1.489,.413,0,0,s*(1.898+.408*j))
    dot(cream,s*(3.31+.183*j),3.019+.407*j,.276,.135)
   }
   if(D)at(2.239*s,4.16,-.353,()=>{
    plate(gold,0,-.188,0,.386,1.34)
    part('t',D===1?gold:pink,0,.461,0,1.195,1.083,1.189,0,0,Math.PI)
    plate(D===1?gold:pink,0,.927,0,1.291,.118)
    plate(nut,0,.987,0,1.108,.102)
    dot(sky,.212,1.401,0,.361);dot(milk,-.153,1.788,0,.258)
   },.524,0,-s*.345)
  })
  if(C){
   for(let j=-3;j<=3;j++)orb(j%2?pink:coral,j*.414,4.307+.354*Math.cos(.6*j),-.64,.785,2.437,.607,0,0,-.357*j)
   orb(plum,0,4.001,0,3.393,.618,1.841)
   dot(C===1?'#ffe0df':milk,0,4.67,.376,1.695)
   face(4.719,1.181,.321,.187)
   orb(pink,0,4.547,1.226,.184,.12,.071)
  }
  break
 }
 case 4:{
  // A mountain engine with a working compass dial and a luggage rack.
  box(fir,0,2.047,-.263,5.329,.892,2.846)
  box(smooth,0,3.28,-.849,3.962,2.291,1.781)
  box(fir,0,4.577,-.819,4.435,.373,2.353)
  box(gold,0,4.378,-.812,4.479,.137,2.427)
  pair(s=>{
   box(ink,s*1.131,3.763,.045,1.36,1.033,.174)
   box(sky,s*1.131,3.776,.149,1.173,.858,.122)
   line(milk,s*.858,3.517,.222,s*1.431,4.008,.222,.067)
   box(smooth,s*1.121,3.773,.225,.111,.862,.093)
   if(A)at(3.037*s,2.238,.37,()=>{
    const c=A===1?coffee:teal
    box(c,0,0,0,1.407,.933,1.017)
    box(wood,0,.219,0,1.443,.141,1.068)
    box(nut,0,.512,0,.633,.213,.128)
    for(let j of [-1,1]){
     box(gold,j*.478,0,.528,.126,.917,.081)
     box(cream,j*.478,-.018,.576,.192,.147,.101)
    }
   },0,-.207*s)
   if(B){
    const x=s*3.379
    box(nut,x,2.75,-1.163,.173,2.471,.197)
    const sign=(c,z,r)=>B===1?disc(c,x,3.911,z,r):box(c,x,3.911,z,.72*r,.72*r,.124,0,0,.7854)
    sign(milk,-1.147,1.164);sign(red,-1.033,.939)
    box(cream,x,3.91,-.973,.707,.22,.084)
   }
   if(E){
    const x=s*1.631
    box(gold,x,5.266,-.613,.117,1.476,.144)
    dot(cream,x,6.052,-.612,.252)
    moving(x,5.514,-.61,()=>{
     box(E===1?gold:blue,s*.71,.007,0,1.321,.762,.128)
     prism(cream,s*1.367,.006,0,.698,.767,.178)
     disc(red,s*.497,.014,.073,.373)
    },t=>[0,.27*Math.sin(3*t),.077*s*Math.cos(3*t)])
   }
  })
  if(D){
   const c=D===1?blue:red
   disc(c,0,2.776,.813,2.664,2.647,1.973)
   disc(nut,0,2.763,1.832,2.516)
   disc(c,0,2.757,1.904,2.268)
   for(let j=0;j<12;j++)dot(gold,1.193*Math.cos(.5236*j),2.761+1.188*Math.sin(.5236*j),1.937,.134)
   plate(ink,0,4.779,.137,.647,1.657)
   part('t',ink,0,5.466,.144,1.162,.788,1.148,0,0,Math.PI)
   plate(gold,0,5.814,.144,1.229,.139)
  }
  if(C&&!D)box(coffee,0,2.545,1.488,.285,2.013,1.303)
  if(C){
   disc(gold,0,2.817,2.009,1.961)
   disc(C===1?fir:red,0,2.817,2.096,1.789)
   disc(cream,0,2.817,2.166,1.599)
   for(let j=0;j<12;j++)dot(coffee,.649*Math.sin(.5236*j),2.817+.649*Math.cos(.5236*j),2.242,j%3?.079:.134)
   moving(0,2.821,2.292,()=>{
    part('p',red,0,.298,0,.313,.659,.136)
    part('p',blue,0,-.296,0,.321,.654,.133,0,0,Math.PI)
    dot(gold,0,0,.089,.194)
   },t=>[0,0,-.64+.31*Math.cos(t*1.61)])
  }
  break
 }
 case 5:{
  // Both faces of the picnic castle have a checker cloth. Its lollipops
  // turn in opposite directions. Each turret is a separate wafer cone.
  if(D)for(let j=0;j<3;j++)for(let i=-6;i<=6;i++){
   box((i+j)%2?milk:D===1?red:blue,i*.534,1.993-.434*j,2.151,.541,.45,.07)
  }
  if(!A)for(let j=-1;j<=1;j++){
   const x=j*1.669
   if(E)box('#a16243',x,3.267,-.153,.174,2.559,.226)
   for(let n=0;n<3;n++)box(j%2?toast:cream,x,1.959+.39*n,.228,1.48,.328,1.121)
  }
  if(!A&&E)box(toast,0,4.49,-.143,3.812,.214,.892)
  const c=A?A===1?'#bd5c33':'#ffbd65':toast
  plate(cream,0,1.913,.018,4.918,.433,2.507)
  if(A){
   box(c,0,2.985,-.183,4.971,2.043,2.073)
   for(let i=-2;i<=2;i++){
    box(c,i*.973,4.135,-.182,.655,.599,2.082)
    orb(milk,i*.971,4.406,-.176,.821,.26,2.178)
    dot(red,i*.972,4.247,.973,.203)
    for(let j=0;j<3;j++)disc(nut,i*.937,2.298+j*.529,.868,.177)
   }
   box(plum,0,2.663,.921,1.397,1.243,.17)
   disc(plum,0,3.317,.927,1.396,1.241,.169)
   box(gold,0,2.874,1.049,.081,1.648,.093)
   pair(s=>dot(cream,s*.205,2.644,1.117,.169))
  }
  pair(s=>{
   if(B){
    const x=s*2.424,flavour=B===1?pink:lime
    plate(toast,x,2.898,-.313,1.51,2.426)
    for(let j=0;j<7;j++)plate(c,x,1.933+.34*j,-.312,1.589,.133)
    dot(flavour,x,4.568,-.312,2.046)
    for(let j=-2;j<=2;j++)dot(flavour,x+.357*j,4.023,.192+.299*Math.cos(j),.459)
    dot(red,x,5.562,-.312,.384)
    leaf(fir,x+.142,5.805,-.31,.237,.562,.228,0,0,-.526)
   }
   if(C){
    const x=s*3.397
    line(cream,x,1.699,1.441,x,3.24,1.441,.113)
    moving(x,3.22,1.444,()=>{
     disc(C===1?plum:orange,0,0,0,1.257,1.262,.367)
     for(let i=0;i<6;i++){
      const a=i*1.047
      orb(milk,.345*Math.sin(a),.345*Math.cos(a),.188,.214,.59,.065,0,0,-a+.365)
     }
     dot(C===1?pink:light,0,0,.243,.324)
    },t=>[0,0,s*t*.984])
   }
  })
  if(E){
   if(E===1){
    dot(red,0,5.163,-.184,1.701)
    dot(milk,-.335,5.471,.492,.317)
    line(fir,0,5.804,-.163,.459,6.621,-.225,.128)
    leaf(lime,.515,6.354,-.191,1.137,.32,.609,0,0,.328)
   }else pair(s=>{
    orb(nut,s*.336,5.221,-.126,.991,1.776,.973,0,0,-s*.673)
    dot(cream,s*.514,5.592,.31,.213)
   })
   bow(0,4.639,.652,.881,pink)
  }
  break
 }
 case 6:{
  // The layered lotus sits in a dark green bamboo barge.
  for(let j=0;j<6;j++)cir(j%2?lime:fir,0,1.819,-1.464+j*.586,.568,7.349,.584,0,0,north)
  if(D)pair(s=>plate(cream,3.122*s,1.93,1.317,.653,.225))
  if(E)pair(s=>{
   for(let j=0;j<4;j++){
    const x=s*(3.472-.375*j),h=2.234+.387*j
    plate(E===1?'#88c743':toast,x,1.638+h*.5,-1.583,.374,h)
    for(const y of [2,h+.94,h+1.593])plate(E===1?fir:coffee,x,y,-1.58,.411,.113)
    disc(nut,x,h+1.144,-1.391,.139)
   }
  })
  if(!B)plate('#edb467',0,2.162,-.376,2.229,.534)
  if(B){
   dot(milk,0,3.156,-.311,2.63)
   pair(s=>dot(ink,1.387*s,5.351,-.514,1.173))
   orb(milk,0,4.411,-.14,3.686,3.058,2.897)
   for(const s of [-1,1]){
    orb(ink,.798*s,4.476,1.163,.923,1.01,.352,0,0,s*.468)
    dot(milk,.72*s,4.606,1.333,.203)
    orb(pink,1.106*s,3.986,1.067,.43,.169,.142)
    orb(ink,1.296*s,3.072,.406,.88,1.428,.886,0,0,-s*.639)
   }
   orb(ink,0,4.145,1.295,.464,.237,.198)
   pair(s=>line(ink,0,4.041,1.351,.153*s,3.932,1.357,.069))
   bow(1.282,5.544,.245,.817,B===1?teal:pink)
  }
  if(C){
   for(let j=0;j<10;j++){
    const a=j*.62832
    at(0,1.957,-.006,()=>{
     leaf(C===1?pink:milk,0,.628,j%2?1.856:1.526,1.948,2.044,.659,.977)
     orb(C===1?coral:'#fbd0b7',0,.415,1.352,.981,.681,.686)
    },0,a)
   }
   flower(0,2.352,2.397,1.214,C===1?milk:pink)
  }
  pair(s=>{
   if(A){
    const x=3.363*s
    line(cream,x,2.4,-1.107,x,5.77,-1.082)
    moving(x,5.498,-1.084,()=>{
     box(red,0,0,0,1.482,1.481,.123,0,0,.7854)
     box(cream,0,0,.071,.931,.931,.116,0,0,.7854)
     line(coffee,-.989,0,.139,.988,0,.139,.048)
     line(coffee,0,-.998,.139,0,.989,.139,.047)
     const ribbon=A===1?teal:red
     bow(0,-1.135,.093,.437,ribbon)
     line(ribbon,0,-1.115,.094,-.265,-1.787,.114,.123)
    },t=>[0,.13*Math.cos(t),.116*s*Math.sin(t*1.873)])
   }
   if(D)moving(3.122*s,2.679,1.317,()=>{
    part('p',D===1?coral:teal,0,-.239,0,1.11,1.141,1.11,0,0,Math.PI)
    plate(gold,0,.181,0,.991,.146)
    plate(nut,0,.511,0,.172,.535)
    dot(pink,.297,.306,.07,.201)
   },t=>[0,4.462*t,s*.131*Math.cos(t*4)])
  })
  break
 }
 case 7:{
  // Sound van. Oscillating cones and five sliders on the front console.
  box(ink,0,2.877,-.219,4.033,2.564,2.156)
  box(iris,0,4.092,-.238,4.251,.333,2.354)
  pair(s=>{
   const x=s*2.976
   if(C){
    const x=1.317*s
    line(iris,x,3.695,-.467,x*1.624,5.919,-.478,.147)
    if(C===1)star(gold,x*1.61,5.984,-.429,1.198)
    else{
     disc(light,x*1.611,5.974,-.405,1.081)
     disc(iris,x*1.581+.16,6.047,-.218,.854)
    }
   }
   if(E){
    box(iris,x,2.988,.123,1.624,2.712,1.481)
    box(E===1?sea:pink,x,2.939,.848,1.643,2.603,.194)
    box(ink,x,2.937,.952,1.396,2.467,.177)
    for(let j=0;j<2;j++)moving(x,2.43+j*1.152,1.131,()=>{
     disc(E===1?sea:orange,0,0,0,j?.897:1.152)
     disc(iris,0,0,.066,j?.785:1.061)
     disc(nut,0,0,.131,j?.647:.879)
     dot(E===1?sea:pink,0,0,.18,j?.382:.529)
    },t=>[0,0,0,1+.085*Math.sin(t*9+j)])
   }
  })
  if(D){
   const c=D===1?blue:red
   box(c,0,4.403,.026,3.39,2.399,2.417)
   box(ink,0,4.469,1.237,3.183,1.697,.27)
   pair(s=>{
    box(c,1.934*s,4.422,.117,.819,2.319,1.788,0,0,.323*s)
    box(gold,2.073*s,4.094,1.014,.593,.215,.138,0,0,.323*s)
    box(sea,.794*s,4.624,1.394,.31,.612,.09)
    box(milk,.794*s-.052,4.762,1.439,.133,.172,.055)
    box(coral,s*1.139,4.097,1.387,.39,.132,.137)
    line(cream,0,4.126,1.464,.259*s,3.973,1.449,.078)
   })
   box(pink,0,4.293,1.414,.451,.279,.105)
   box(gold,0,5.678,.221,1.428,.237,1.148)
  }
  box(nut,0,2.156,1.103,3.488,.89,1.226)
  for(let i=-2;i<=2;i++){
   box(ink,.557*i,2.189,1.768,.122,.647,.088)
   box(i%2?sea:pink,.557*i,2.189+.176*Math.cos(i*2),1.829,.351,.138,.104)
  }
  if(B)moving(0,3.138,1.339,()=>{
   box(B===1?gold:plum,0,0,0,.816,.816,.209,0,0,.785)
   prism(B===1?light:pink,0,0,.196,.605,.826)
  },t=>[0,.133*Math.sin(2.16*t),0,1+.051*Math.sin(6.9*t)])
  break
 }
 case 8:{
  // Crescent carriage with a real cloth sail and a slow star mobile.
  for(let j=-3;j<=3;j++)orb(j%2?milk:'#d3e3ff',j*.89,1.953-.04*j*j,.281,2.347,1.299+Math.abs(j)*.24,2.689)
  if(A){
   const c=A===1?blue:iris
   for(let j=0;j<9;j++){
    const y=2.624+.383*j,h=2.176-j*.17
    box(j%2?c:floor,1.782+h*.514,y,-1.126,h,.423,.196)
    orb(milk,1.768+h,y,-1.104,.208,.427,.252)
   }
  }
  box(coffee,1.789,4.008,-1.105,.181,4.654,.182)
  star(gold,1.781,6.492,-1.085,.762)
  if(B){
   const c=B===1?gold:'#d1faff'
   for(let j=-8;j<=8;j++){
    const a=j*.214
    dot(c,.337-1.631*Math.cos(a),4.042+1.631*Math.sin(a),-.197,1.493-.122*Math.abs(j))
   }
   star(light,.23,4.088,.036,1.212)
   dot(ink,-1.227,4.242,.546,.223)
   dot(pink,-1.415,4.008,.526,.182)
  }
  if(C)at(1.824,2.923,.924,()=>{
   line(coffee,0,-1.046,-.189,0,.132,0,.185)
   line(coffee,0,-.254,0,.341,-.894,.288,.112)
   line(coffee,0,-.254,0,-.341,-.894,.288,.112)
   disc(iris,0,0,0,1.417,1.417,1.269)
   disc(gold,0,0,.683,1.522,1.514,.211)
   disc(C===1?teal:plum,0,0,.798,1.309)
   disc(C===1?sea:pink,0,0,.89,.965)
   dot(milk,-.171,.283,.948,.238)
  },-.201,.162)
  if(D)for(let i=-3;i<=3;i++){
   const y=2.36+.611*Math.abs(i)/3
   star(D===1?gold:blue,i*.986,y,1.684,.612)
   if(i<3)line(iris,i*.986,y,1.653,(i+1)*.986,2.36+.611*Math.abs(i+1)/3,1.653,.062)
  }
  if(E)pair(s=>{
   line(nut,3.24*s,1.849,.335,3.24*s,4.038,.335,.145)
   moving(s*3.24,4.001,.437,()=>{
    for(let j=0;j<4;j++)at(0,0,0,()=>{
     part('p',j%2?milk:E===1?pink:sea,.18,.51,0,.68,1.006,.25,0,0,.412+Math.PI)
    },0,0,j*north)
    dot(gold,0,0,.125,.453)
   },t=>[0,0,t*1.651*s])
  })
  break
 }
 case 9:{
  // The wings are mounted on separate shoulders so the pair beats together.
  orb('#9f3439',0,2.879,-.548,3.371,2.434,2.129)
  pair(s=>{
   if(A)at(s*.984,5.52,-.523,()=>{
    const c=A===1?gold:sky
    part('p',c,0,0,0,.783,1.712,.812)
    plate(orange,0,-.407,0,.631,.145)
    part('p',c,.243*s,-.058,0,.292,1.001,.343,0,0,-.752*s)
   },-.124,0,-.383*s)
   if(B)moving(1.016*s,3.092,-1.266,()=>{
    const c=B===1?coral:iris
    for(let j=0;j<4;j++){
     leaf(c,s*(1.54-.17*j),1.46-.473*j,0,1.216,4.184-.457*j,.494,0,0,-s*(.887+.338*j))
     line(gold,0,0,.33,(2.912-.322*j)*s,2.673-.746*j,.296,.091)
    }
    dot(gold,3.161*s,2.585,.041,.296)
   },t=>[.245*Math.sin(t*2.62),.228*s*Math.sin(t*2.62),s*.098*Math.cos(t*2.62)])
   if(E){
    line(fir,s*3.031,1.696,1.259,s*3.231,3.04,1.318,.132)
    flower(s*3.231,3.041,1.352,1.231,E===1?orange:sea,E===1?light:milk)
    leaf(lime,s*3.394,2.393,1.267,.34,.887,.324,0,0,-s*.687)
   }
  })
  if(!D&&A)pair(s=>line(coffee,s*.463,2.068,-.501,s*.901,5.277,-.52,.155))
  if(D){
   const c=D===1?teal:red
   orb(c,0,4.302,-.177,3.858,3.021,2.879)
   for(let j=-1;j<=1;j++)prism(gold,j*.461,5.277,.803,.37,.624)
   face(4.536,1.16,.884,.436)
   orb(D===1?'#6fc690':orange,0,3.987,1.414,2.264,.954,.812)
   for(let s of [-1,1]){
    orb(ink,.491*s,4.107,1.791,.113,.236,.062)
    part('p',milk,.791*s,3.544,1.592,.242,.395,.254,0,0,Math.PI)
   }
  }
  if(C){
   pages(2.56,1.442,4.043,iris,(x,y,z)=>{
    if(C===1)star(orange,x,y,z,1.129)
    else{
     disc(gold,x,y,z,.981)
     disc(cream,x+.112,y+.143,z+.044,.887)
    }
   })
   pair(s=>orb(orange,s*1.747,2.368,1.564,.714,.594,.662))
  }
  break
 }
 }
}
