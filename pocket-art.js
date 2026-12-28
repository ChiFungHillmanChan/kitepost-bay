// A hundred little teaching models. Units are metres in the common viewport.
// The same model is placed on the edge of the walk, in a flight and in the
// bilingual notebook. The floor is y=0 and +Z faces the child.
function wordModel(k,key){
 const {at,part,box,cir,orb,leaf,wire}=k
 const snow='#fffade',cream='#ffdd95',white='#fffefe',gold='#ffb521',red='#ef4944',coral='#f4716b',pink='#ff939f',mint='#5dd1ab',blue='#347ec7',sea='#41cce2',sky='#a1e9ff',navy='#33426f',green='#72be35',jade='#1e8165',forest='#215b49',wood='#c88147',nut='#743936',bark='#8d5141',ink='#3c263d',sand='#e9ad61',orange='#ff8434',lemon='#fff04e',lilac='#ad89e6',violet='#784f9d',slate='#52607e'
 const tau=Math.PI*2,half=Math.PI/2,s=Math.sin,c=Math.cos
 const dot=(col,x,y,z,w)=>orb(col,x,y,z,w,w,w)
 const lit=(col,x,y,z,w,h=w,d=w)=>part('su',col,x,y,z,w,h,d)
 const disk=(col,x,y,z,w,h=w,d=.075)=>cir(col,x,y,z,w,d,h,half)
 const gem=(...args)=>part('o',...args)
 const spike=(...args)=>part('p',...args)
 const tin=(...args)=>part('t',...args)
 const unit=(x,y,z,scale,fn,rx=0,ry=0,rz=0)=>at(x,y,z,fn,rx,ry,rz,scale)
 const both=f=>{for(const u of [-1,1])f(u)}
 const ring=(n,f)=>{for(let j=0;j<n;j++)f(tau*j/n,j)}
 const ray=(x,y,z,r,col=gold)=>{
  for(let j=0;j<2;j++)gem(col,x,y,z+.013*j,r*(j?2:.57),r*(j?.57:2),r*.48)
 }
 const star=(x,y,z,r,col=gold)=>{
  ring(5,a=>spike(col,x+s(a)*r*.51,y+c(a)*r*.51,z,r*.877,r*1.16,r*.451,0,0,-a))
  disk(col,x,y,z,r,r,r*.46)
 }
 const strand=(pts,col,r)=>{
  for(let j=0;j<pts.length;j++){
   dot(col,...pts[j],r)
   if(j)wire(...pts[j-1],...pts[j],r,col)
  }
 }
 const repeated=(n,fn)=>Array.from({length:n},(_,j)=>fn(j/(n-1),j))
 const face=(y,z,r=1,x=0)=>{
  both(u=>{
   orb(ink,x+.235*r*u,y,z,.116*r,.183*r,.116*r)
   lit(white,x+(.235*u-.014)*r,y+.055*r,z+.048*r,.043*r)
   orb(pink,x+.357*u*r,y-.093*r,z-.032*r,.158*r,.087*r,.068*r)
  })
  strand([[-.073,0],[0,-.027],[.072,.003]].map(([a,b])=>[x+a*r,y+(b-.072)*r,z+.035*r]),ink,r*.028)
 }
 const flower=(x,y,z,r,col=white)=>{
  ring(5,a=>orb(col,x+s(a)*.552*r,y+c(a)*.552*r,z,r*.741,r*.934,r*.442,0,0,-a))
  dot(gold,x,y,z+r*.233,r*.688)
 }
 const frond=(x,y,z,sz,angle,col=green)=>unit(x,y,z,sz,()=>{
  leaf(col,0,.788,0,1.136,1.66,.403)
  wire(0,-.187,.143,0,1.424,.139,.063,forest)
  for(let j=0;j<3;j++)both(u=>wire(0,.252+j*.306,.211,u*(.443-.088*j),.541+j*.263,.141,.046,cream))
 },0,0,-angle)
 const block=(x,y,z,h,col=mint)=>{
  const side=col
  box(wood,x,y+h*.292,z,h*.141,h*.626,h*.153)
  for(let j=0;j<3;j++)spike(j===1?green:side,x,y+h*(.451+.158*j),z,h*(.766-.154*j),h*.537,h*(.766-.154*j))
 }
 const hill=(x,y,z,w,d,b=green)=>orb(b,x,y,z,w,.412,d)
 const paper=(x,y,z,w,h,col=snow)=>{box(ink,x,y,z,w+.095,h+.084,.091);box(col,x,y,z+.04,w,h,.09)}
 const stripe=(x,y,z,h,col,turn=0)=>box(col,x,y,z,h,.071,.068,0,0,turn)
 const tube=(col,x,y,z,r,h)=>cir(col,x,y,z,r,h,r)
 const dairy=(x,y,z,scale)=>unit(x,y,z,scale,()=>{
  dot(white,0,.128,0,.629)
  orb(snow,-.013,.319,0,.588,.324,.609)
  spike(white,.051,.553,0,.441,.573,.458,0,0,-.268)
 })
 const bun=(x,y,z,scale)=>unit(x,y,z,scale,()=>{
  orb(snow,0,.462,0,1.24,.997,1.158)
  for(let j=-2;j<=2;j++)orb(cream,j*.123,.791,.353-.023*j*j,.062,.349,.112,-.589,0,.332*j)
  ring(6,a=>dot(snow,.116*s(a),.904,.12*c(a),.198))
  face(.433,.566)
 })
 const drip=(x,y,z,m,col=blue)=>unit(x,y,z,m,()=>{
  dot(col,0,.556,0,1.113)
  spike(col,0,1.041,0,1.04,1.22,1.061)
  lit(white,-.214,.733,.494,.182,.257,.13)
 })
 const book=(x,y,z,w,h,d,col)=>{
  box(snow,x,y,z,w,h,d)
  both(u=>box(col,x,y+h*.5*u,z,w+.082,.06,d+.106))
  box(col,x-w*.494,y,z,.136,h,d+.113)
  stripe(x+.04,y,z+d*.515,w*.76,cream)
 }
 const snowflake=(x,y,z,m,col=white)=>unit(x,y,z,m,()=>{
  for(let j=0;j<6;j++)at(0,0,0,()=>{
   wire(0,0,0,0,1,0,.104,col)
   both(u=>wire(0,.512,.007,u*.248,.801,.015,.101,col))
   gem(blue,0,1,.019,.187,.221,.114)
  },0,0,j*tau/6)
  disk(col,0,0,.029,.491);gem(sea,0,0,.096,.338,.387,.197)
 })
 const jewel=(x,y,z,scale,col)=>unit(x,y,z,scale,()=>{
  gem(col,0,.908,0,1.541,1.871,1.342)
  wire(-.616,.898,.272,-.088,1.621,.089,.07,sky)
  ray(.592,1.321,.377,.244,snow)
 })
 const fish=(x,y,z,sz,col)=>unit(x,y,z,sz,()=>{
  orb(col,-.173,.936,0,1.87,1.241,.871)
  orb(cream,-.186,.673,.219,1.498,.632,.468)
  both(u=>leaf(col,.911,.93+.219*u,0,.849,.538,.393,0,0,u*.466))
  leaf(col,.04,1.455,0,.814,.478,.219,0,0,.384)
  leaf(red,.231,.821,.411,.643,.399,.211,0,0,-.272)
  for(let j=0;j<3;j++)orb(snow,.034+j*.138,1.252-j*.011,.374-.027*j,.084,.297,.082,0,0,-.351)
  dot(ink,-.694,1.042,.379,.216);dot(white,-.722,1.088,.472,.076)
  orb(pink,-.697,.862,.395,.226,.102,.081)
 })
 const handle=(x,y,z,r,col)=>strand(repeated(13,t=>[x+c(t*Math.PI)*r,y+s(t*Math.PI)*r,z]),col,r*.282)
 switch(key){
 case 'LEAF':
  frond(-.631,.311,0,1.356,.62)
  drip(-.261,1.393,.269,.353,sea)
  break
 case 'NEST':
  both(u=>{
   leaf(green,.73*u,.577,0,1.233,.427,.67,0,0,u*.408)
   orb(sky,.383*u,.959,0,.764,1.13,.773,0,0,-.337*u)
  })
  for(let j=0;j<4;j++)tube(j%2?wood:nut,0,.234+.124*j,0,1.562+.186*j,.12)
  for(let j=-3;j<=3;j++)box(j%2?wood:sand,j*.298,.377,.862-.063*j*j,.61,.105,.12,0,.136*j,j%2?.378:-.31)
  break
 case 'POND':
  hill(0,.206,0,2.663,1.677,jade)
  orb(sea,0,.458,0,2.484,.297,1.572)
  for(const x of [-.642,.889]){
   wire(x,.491,-.331,x-.077,1.288,-.373,.056,jade)
   orb(wood,x-.079,1.396,-.377,.172,.556,.162)
  }
  cir(green,.288,.666,.138,.826,.041,.642)
  flower(.348,.816,.132,.347,pink)
  break
 case 'WING':
  for(let j=0;j<5;j++){
   orb(j%2?snow:sky,.31-j*.18,1.682-j*.272,0,2.131-j*.21,.571,.409,0,0,.498)
   lit(white,.531-j*.163,1.807-j*.302,.156,.779,.117,.125)
  }
  orb(blue,-.579,.86,.102,1.192,1.08,.594)
  star(-.616,.846,.428,.333)
  break
 case 'ACORN':
  orb(wood,0,.951,0,1.607,1.765,1.527)
  orb(nut,0,1.562,0,1.917,.831,1.923)
  tube(bark,0,1.461,0,1.882,.159)
  ring(13,a=>orb(sand,.868*s(a),1.702,.871*c(a),.146,.211,.107,0,0,.678))
  wire(0,1.813,0,.132,2.215,0,.162,nut)
  leaf(green,.493,2.138,.019,.857,.353,.284,0,0,.24)
  face(1.046,.762,1.3)
  break
 case 'GLOW':
  handle(0,1.716,0,.571,ink)
  orb(gold,0,1,0,1.354,1.811,1.321)
  lit(lemon,0,.96,.056,1.167,1.503,1.248)
  for(const h of [.224,1.718])tube(ink,0,h,0,1.097,.249)
  both(u=>{wire(u*.553,.23,0,u*.553,1.687,0,.109,nut);ray(1.02*u,1.197+.247*u,.047,.316,lemon)})
  lit(snow,-.188,1.201,.648,.215,.469,.097)
  break
 case 'RIVER':
  hill(0,.526,-.32,2.54,1.315)
  block(-.768,.54,-.251,1.76,jade);block(.801,.58,-.434,1.391,forest)
  for(let j=0;j<9;j++){
   const a=j*.633
   orb(blue,s(a)*.288,.821-j*.065,j*.152-.566,.894+.056*j,.171,.483,-.316)
   orb(white,s(a)*.288+.264,.912-j*.065,j*.152-.566,.287,.052,.182)
  }
  break

 case 'BEETLE':case 'FIREFLY':{
  const glow=key==='FIREFLY'
  both(u=>{
   for(let j=0;j<3;j++)strand([[u*.25,.592+j*.32,0],[u*.697,.827+j*.32,0],[u*.831,.605+j*.32,0]],ink,.102)
   if(glow)orb(sky,.766*u,1.144,-.201,.851,1.283,.417,0,0,-u*.59)
   wire(.176*u,1.775,0,.49*u,2.177,0,.063,ink)
   dot(glow?gold:ink,.49*u,2.181,0,.171)
  })
  orb(ink,0,.837,0,glow?1.06:1.407,1.483,1.074)
  if(glow)lit(lemon,0,.498,.088,1.074,.928,1.055)
  else both(u=>{
   orb(red,u*.337,.801,.17,.716,1.425,.839,0,0,.123*u)
   for(let j=0;j<3;j++)dot(ink,(.373+.113*s(3*j+2))*u,.439+.291*j,.533,.196)
  })
  orb(ink,0,1.573,.034,1.194,.952,1.119)
  both(u=>{
   dot(white,u*.222,1.597,.558,.234)
   dot(ink,u*.209,1.593,.646,.117)
   dot(pink,u*.386,1.435,.439,.14)
  })
  break
 }
 case 'FOREST':
  hill(0,.146,0,2.74,1.592)
  block(-.726,.111,.078,1.62,forest)
  block(.078,.123,-.192,2.314,jade)
  block(.808,.109,.159,1.418,jade)
  flower(.29,.438,.643,.185)
  break
 case 'ICE':
  jewel(0,0,0,1.242,sky)
  jewel(-.826,.001,.244,.692,sea)
  jewel(.804,.002,.196,.593,blue)
  break
 case 'SKI':
  both(u=>{
   at(.357*u,1.132,0,()=>{
    box(red,0,0,0,.35,2.03,.154)
    orb(red,0,1.009,.089,.353,.547,.278,-.433)
    for(let j=0;j<3;j++)box(j%2?blue:white,0,.622+.135*j,.101,.365,.121,.071)
    box(navy,0,-.186,.133,.321,.497,.219)
    box(cream,0,-.106,.259,.366,.167,.116)
   },.069,0,-u*.38)
   wire(u*.96,.317,.164,.426*u,1.948,.187,.063,navy)
   disk(gold,u*.936,.299,.182,.298,.14)
  })
  break
 case 'WOOL':
  dot(blue,0,.963,0,1.806)
  for(let j=-3;j<=3;j++)orb(j%2?sky:sea,.177*j,.961-j*.08,.051,.61,1.89-.063*j*j,1.825-.14*j*j,0,0,-.572)
  both(u=>wire(-.569,.129,.099,u*.58,2.118,.012,.088,wood))
  both(u=>dot(coral,u*.577,2.102,0,.211))
  strand([[0,.22,.594],[.733,.127,.629],[1.166,.146,.254],[1.326,.488,.224]],sea,.117)
  break
 case 'SNOW':
  dot(white,0,.678,0,1.394);dot(white,0,1.568,.024,1.082)
  tube(red,0,1.177,0,1.134,.19)
  tube(navy,0,2.036,0,1.283,.126);tube(navy,0,2.224,0,.869,.341)
  both(u=>{dot(ink,.199*u,1.626,.517,.119);wire(.387*u,.779,0,1.118*u,1.264,0,.089,nut);wire(.956*u,1.166,0,.986*u,1.41,0,.069,nut)})
  for(const y of [.58,.85])dot(ink,0,y,.697,.149)
  spike(orange,0,1.464,.662,.212,.582,.187,1.33)
  break
 case 'BELL':
  handle(0,1.826,0,.396,bark)
  orb(gold,0,1.241,0,1.592,1.581,1.552)
  tin(gold,0,.968,0,1.784,1.031,1.738)
  tube(nut,0,.446,0,2.138,.226)
  tube(gold,0,.494,0,2.106,.206)
  dot(ink,0,.24,0,.479)
  lit(cream,-.261,1.582,.746,.328,.435,.083)
  break
 case 'FROST':
  paper(0,1.238,0,2.313,1.96,sky)
  for(let j=0;j<7;j++)spike(white,j*.331-.99,1.959,.163,.372,.41+.593*c(j)**2,.119,Math.PI)
  snowflake(-.448,.975,.24,.527)
  snowflake(.563,1.199,.221,.653)
  break

 case 'HOTEL':
  box(sky,0,1.166,0,1.561,2.112,1.138)
  box(navy,0,2.26,0,1.786,.166,1.25)
  both(u=>{
   box(blue,.942*u,.871,0,.624,1.494,.92)
   box(navy,.942*u,1.644,0,.722,.136,1.03)
   for(let j=0;j<3;j++){
    box(gold,.467*u,1.045+j*.417,.579,.331,.288,.068)
    box(snow,.999*u,.548+j*.397,.475,.226,.196,.077)
   }
   box(bark,u*.141,.486,.601,.266,.81,.168)
  })
  box(red,0,.965,.741,.922,.146,.587)
  star(0,1.743,.646,.251)
  break
 case 'FLAKE':snowflake(0,1.24,0,1.118,sky);break
 case 'MITTEN':
  both(u=>{
   at(u*.551,1.116,0,()=>{
    orb(u<0?red:blue,0,0,0,.95,1.822,.648)
    orb(u<0?red:blue,u*.426,-.177,0,.485,.891,.489,0,0,-.531*u)
    snowflake(0,.129,.345,.344)
    box(cream,0,-.768,.087,.937,.437,.612)
    for(let j=-2;j<=2;j++)box(snow,j*.189,-.768,.397,.086,.426,.071)
   },0,0,.21*u)
  })
  break
 case 'PENGUIN':
  orb(navy,0,1.272,0,1.607,2.211,1.246)
  orb(snow,0,1.026,.253,1.397,1.76,.873)
  both(u=>{
   orb(snow,u*.236,1.661,.349,.677,.787,.638)
   dot(ink,u*.254,1.641,.681,.141)
   dot(white,u*.269,1.679,.739,.052)
   orb(navy,.822*u,1.12,0,.372,1.211,.532,0,0,-.557*u)
   orb(orange,u*.392,.211,.148,.671,.276,.71)
  })
  orb(gold,0,1.477,.731,.38,.206,.283)
  cir(coral,0,1.241,.01,1.54,.193,1.422)
  break
 case 'LAMP':
  tube(ink,0,.19,0,1.282,.254);tube(nut,0,.765,0,.173,1.211)
  lit(lemon,0,1.275,0,.737)
  spike(coral,0,1.771,0,2.058,1.263,1.986)
  tube(cream,0,1.172,0,2.002,.113)
  dot(gold,.671,.639,0,.206)
  wire(.672,1.133,0,.671,.673,0,.042,bark)
  break
 case 'BUN':
  tube(wood,0,.314,0,2.15,.56);tube(sand,0,.532,0,2.188,.169)
  bun(0,.58,0,1.471)
  break
 case 'WOK':
  orb(ink,-.173,.843,0,2.066,1.14,1.79)
  cir(slate,-.173,1.178,0,2.087,.086,1.864)
  wire(.728,1.159,0,1.414,1.659,0,.192,bark)
  for(let j=0;j<14;j++)dot([green,red,orange,gold][j%4],s(j*2.393)*.663-.188,1.281+.331*c(j*1.311)**2,c(j*2.393)*.426,.262)
  break
 case 'SHOW':
  paper(0,1.197,-.147,2.424,2.028,navy)
  both(u=>{
   for(let j=0;j<3;j++)orb(j===1?coral:red,u*(1.064-j*.143),1.354,.119,.361,2.007,.396,0,0,-.182*u)
   stripe(u*.88,1.083,.338,.52,gold)
   orb(gold,u*.459,2.073,.144,1.441,.376,.379,0,0,.196*u)
  })
  star(0,1.29,.171,.514)
  box(nut,0,.185,0,2.614,.223,.885)
  break
 case 'DRUM':
  tube(red,0,.975,0,1.94,1.424)
  for(let j=0;j<2;j++)tube(cream,0,.382+j*1.229,0,2.037,.209)
  ring(12,a=>{
   const x=s(a),z=c(a)
   dot(nut,x,1.356,z,.116)
   wire(x,.549,z,s(a+.27),1.321,c(a+.27),.061,snow)
  })
  both(u=>wire(u*.137,1.82,0,u*1.16,2.364,0,.141,bark))
  break
 case 'DANCE':
  handle(0,1.619,0,.473,gold)
  both(u=>{
   orb(coral,u*.217,1.672,0,.664,.894,.54,0,0,-u*.34)
   orb(red,u*.585,1.879,0,.436,.484,.443)
  })
  for(let j=0;j<11;j++){
   const x=(j-5)*.189
   leaf(j%2?pink:red,x,.824,0,.59,1.222,.653,0,0,x*.543)
   dot(cream,x*1.126,.358,.018,.25)
  }
  box(nut,0,1.291,.183,1.29,.299,.377)
  flower(0,1.298,.468,.337,snow)
  break
 case 'PAPER':
  for(let j=0;j<3;j++)box([gold,blue,snow][j],0,1.167,-.176+j*.104,1.556,1.971,.083,0,0,(j-2)*.239)
  for(let j=0;j<6;j++)stripe(-.108+.045*j,1.669-.175*j,.114,1.113-.068*j,blue)
  wire(.388,.25,.269,1.224,1.844,.269,.143,gold)
  break
 case 'PARADE':
  for(let j=0;j<3;j++){
   const x=.77*(j-1),h=j===1?.621:.148
   wire(x,.204,0,x,1.657+h,0,.076,nut)
   box([red,sky,green][j],x+.274,1.291+h,0,.625,.711,.12)
   star(x+.268,1.279+h,.1,.236)
  }
  for(let j=-2;j<=2;j++){
   dot(wood,.476*j,.656,.341,.378)
   orb([mint,red,cream][(j+2)%3],.476*j,.346,.34,.519,.494,.431)
   dot(gold,.476*j,.829,.343,.18)
  }
  break
 case 'STEAMER':
  for(let j=0;j<3;j++){
   tube(wood,0,.406+j*.533,0,2.037,.562)
   tube(sand,0,.421+j*.533,0,2.118,.372)
   box(nut,0,.414+j*.533,1.038,.319,.218,.123)
  }
  tube(cream,0,1.812,0,2.195,.197)
  for(let j=-3;j<=3;j++)box(wood,j*.308,1.931,0,.118,.076,1.924-.099*j*j)
  handle(0,1.924,0,.319,bark)
  break
 case 'LANTERN':
  handle(0,1.89,0,.356,nut)
  orb(coral,0,1.286,0,1.856,1.782,1.831)
  for(let j=-3;j<=3;j++)tube(j?red:gold,0,1.281+j*.234,0,1.904-.068*j*j,.073)
  for(const h of [.524,2.033])tube(ink,0,h,0,1.184,.147)
  flower(0,1.248,.989,.384,cream)
  for(let j=-2;j<=2;j++)box(gold,j*.108,.277,0,.079,.443,.077)
  break

 case 'FIN':
  hill(0,.202,0,2.716,1.2,blue)
  for(let j=0;j<8;j++){
   const h=2.107-.207*j
   box(j%2?slate:navy,.187*j-.688,h*.5+.222,0,.198,h,.354,0,0,.041)
  }
  for(let j=-3;j<=3;j++)dot(sky,j*.324,.372+.11*s(2*j),.351,.368)
  break
 case 'RAY':
  orb(blue,0,1.177,0,1.311,1.435,.634)
  both(u=>{
   for(let j=0;j<6;j++)orb(j%2?'#327cca':blue,(.526+j*.137)*u,1.247+.069*j,.033,.481,1.337-.122*j,.472-j*.039,0,0,-.231*u)
   for(let j=0;j<3;j++)dot(cream,(.583+j*.2)*u,1.431+j*.04,.249-j*.022,.093)
  })
  orb(sky,0,.986,.191,1.211,.964,.328)
  face(1.378,.338,1.146)
  strand([[0,.766,0],[.066,.352,0],[.551,.213,0],[.971,.339,0]],navy,.135)
  break
 case 'REEL':
  wire(-.968,.134,0,.872,2.257,0,.161,wood)
  both(u=>disk(navy,-.134,1.123,u*.307,1.516))
  disk(sea,-.129,1.119,.376,1.329);disk(cream,-.128,1.116,.439,.686)
  wire(-.132,1.102,.561,.484,.786,.558,.164,ink)
  dot(red,.497,.773,.578,.34)
  strand([[.886,2.158,0],[1.186,1.127,.076],[1.146,.369,.093],[.894,.182,.096],[.736,.334,.091]],slate,.05)
  break
 case 'FISH':
  fish(0,.111,0,1.057,orange)
  for(let j=0;j<3;j++)orb(sky,-.874+j*.159,1.803+.208*j,0,.178,.178,.185)
  break
 case 'SHELL':
  for(let j=-4;j<=4;j++){
   const r=j*.317
   orb(j%2?coral:pink,.898*s(r),.637+.548*c(r),0,.624,1.718,.742,0,0,-r)
   wire(.211*s(r),.543,.339,1.369*s(r),.617+1.117*c(r),.301,.056,cream)
  }
  orb(cream,0,.441,.04,1.223,.422,.671)
  dot(white,0,.916,.446,.563)
  break
 case 'CORAL':
  hill(0,.326,0,2.566,1.417,cream)
  for(let j=-2;j<=2;j++){
   const a=.537*j
   const x=s(a)*.73,y=.318+c(a)*1.12,b=j%2?red:coral
   strand([[.19*j,.346,0],[x,y,.012],[x,y+.573,.042]],b,.233)
   strand([[x,y,.03],[x+.262*Math.sign(j||1),y+.11,.019],[x+.262*Math.sign(j||1),y+.304,.018]],b,.179)
   dot(pink,x,y+.636,.035,.179)
  }
  star(-.682,.468,.326,.362)
  break
 case 'OCEAN':
  for(let j=0;j<3;j++)for(let h=0;h<15;h++){
   const x=.178*(h-7),y=.986+.198*s(x*4+j)+j*.323
   box([sea,blue,navy][j],x,.5*y,.262-.273*j,.183,y,.29)
   dot(j?sky:snow,x,y,.301-.269*j,.18)
  }
  disk(gold,.177,1.568,-.484,1.363)
  break
 case 'BUBBLE':
  for(const [x,y,z,r] of [[.364,.87,.079,.852],[-.685,1.513,0,.577],[.131,2.08,-.09,.284],[.939,1.952,.107,.201]]){
   dot(sea,x,y,z,2*r);dot(sky,x-.066*r,y+.067*r,z+.172*r,1.778*r)
   orb(white,x-.362*r,y+.355*r,z+.946*r,.596*r,.281*r,.22*r,0,0,.487)
   dot(white,x+.14*r,y+.562*r,z+.967*r,.186*r)
   dot(pink,x+.367*r,y-.474*r,z+.867*r,.266*r)
  }
  break
 case 'TURTLE':
  both(u=>both(v=>orb(jade,u*.886,1.181+v*.549,-.082,.642,.887,.342,0,0,-u*v*.766)))
  orb(jade,0,1.296,0,1.883,1.806,.72)
  orb(green,0,1.296,.137,1.717,1.668,.722)
  ring(6,a=>leaf(forest,.527*s(a),1.281+.521*c(a),.408,.493,.481,.171))
  leaf(jade,0,1.286,.449,.677,.689,.164)
  orb(mint,0,.46,.173,.992,.867,.812)
  face(.487,.566,.943)
  break
 case 'LAGOON':
  hill(0,.251,0,2.733,1.733,cream)
  hill(0,.416,.125,2.116,1.246,sea)
  for(let j=-2;j<=2;j++)orb(j%2?green:jade,.478*j,.674,-.362,.752,.701-.051*Math.abs(j),.646)
  both(u=>{
   const x=u*.832,y=1.473+u*.238
   wire(.695*u,.418,-.245,x,y,-.224,.102,nut)
   for(let j=-2;j<=2;j++)leaf(j%2?green:jade,x+j*.155,y+.111*c(j),-.193,.583,.183,.313,0,0,-.195*j)
  })
  break
 case 'LOG':
  for(const [x,y] of [[-.481,.597],[.471,.594],[.013,1.327]])unit(x,y,0,1,()=>{
   cir(bark,0,0,0,.947,1.721,.994,half)
   for(let j=0;j<5;j++)disk(j%2?sand:cream,0,0,.863+.016*j,.87-.158*j)
   orb(nut,.308,.276,.235,.192,.124,.363)
  },-.227,.369,0)
  break
 case 'RAIL':
  for(let j=-2;j<=2;j++)box(wood,0,1.222+j*.391,0,2.077,.226,.324)
  both(u=>{
   box(slate,u*.634,1.207,.077,.245,2.316,.359)
   box(sky,u*.669,1.208,.263,.095,2.334,.048)
   for(let j=-2;j<=2;j++)dot(cream,u*.505,1.222+j*.391,.26,.099)
  })
  break
 case 'TAIL':
  for(let j=0;j<12;j++){
   const q=j/11,r=.73+.291*s(q*3.1)
   dot(j>9?snow:j%4<2?nut:orange,.86*s(q*5.26-1.441),.416+q*1.442,-.313*q,r)
  }
  break
 case 'PATH':
  for(let j=0;j<6;j++){
   const x=s(j*1.43)*.607
   orb(j%2?sand:cream,x,.224+j*.224,.51-j*.294,.936,.363,.584)
  }
  wire(.482,.747,-.412,.482,2.157,-.412,.142,nut)
  box(bark,.444,1.885,-.367,1.416,.461,.162)
  stripe(.481,1.888,-.251,.772,snow)
  both(u=>stripe(.188,1.89+u*.09,-.211,.294,snow,u*.649))
  break
 case 'TRAIN':
  box(navy,0,.726,0,2.512,.486,1.036)
  box(jade,.571,1.353,0,1.083,1.377,1.012)
  box(red,.53,2.036,0,1.42,.211,1.24)
  box(cream,.544,1.599,.523,.638,.489,.128)
  cir(mint,-.531,1.084,0,.982,1.314,.982,0,0,half)
  tube(navy,-.909,1.653,0,.461,.562)
  tube(gold,-.909,1.938,0,.586,.134)
  for(let j=-1;j<=1;j++){
   disk(ink,j*.793,.519,.549,.768);disk(coral,j*.793,.522,.633,.591)
   disk(cream,j*.793,.522,.689,.238)
  }
  wire(-.826,.412,.786,.831,.418,.791,.093,sand)
  break
 case 'MAPLE':
  wire(0,.26,.206,0,1.992,.19,.125,nut)
  for(let j=-2;j<=2;j++){
   const a=j*.771,r=1.063-Math.abs(j)*.057
   leaf(j%2?orange:red,s(a)*r*.643,1.018+c(a)*r*.648,0,.759,1.351,.336,0,0,-a)
   wire(0,.981,.17,s(a)*r,1.018+c(a)*r,.171,.049,cream)
  }
  break
 case 'CABIN':
  for(let j=0;j<6;j++)cir(j%2?bark:wood,0,.257+j*.217,0,.309,2.012,.99,0,0,half)
  both(u=>box(jade,.563*u,1.748,0,1.572,.206,1.514,0,0,-.582*u))
  box(bark,-.681,1.921,0,.304,.708,.328)
  box(ink,.171,.702,.543,.636,1.158,.158)
  box(red,.171,.691,.64,.493,1.053,.08)
  box(cream,-.592,.853,.59,.532,.49,.147)
  dot(gold,.283,.605,.697,.084)
  break
 case 'TICKET':
  at(0,1.237,0,()=>{
   paper(0,0,0,2.438,1.379,cream)
   box(red,0,.42,.111,2.389,.232,.074)
   for(let j=-2;j<=2;j++)box(nut,.604,j*.231,.19,.034,.133,.031)
   star(-.477,-.111,.17,.426,red)
   for(let j=0;j<5;j++)box(nut,.716+.088*j,-.066,.163,j%2?.044:.062,.585,.084)
  },0,0,.213)
  break
 case 'TUNNEL':
  orb(jade,0,1.008,0,2.694,1.97,1.427)
  box(jade,0,.537,0,2.581,1.058,.717)
  disk(ink,0,.805,.687,1.719)
  box(ink,0,.421,.65,1.703,.818,.163)
  handle(0,.806,.826,.907,sand)
  both(u=>{
   box(cream,.936*u,.441,.829,.255,.768,.177)
   wire(.286*u,.461,.846,.512*u,.12,1.294,.111,slate)
  })
  break
 case 'RACCOON':
  both(u=>{dot(nut,.657*u,1.827,0,.846);dot(pink,.657*u,1.828,.175,.61)})
  orb(wood,0,1.138,0,2.216,1.936,1.597)
  both(u=>{
   orb(cream,.401*u,1.028,.44,1.283,1.062,.599)
   orb(ink,.467*u,1.238,.721,1.05,.452,.188,0,0,-u*.436)
   dot(snow,.387*u,1.284,.817,.229)
   dot(ink,.379*u,1.282,.856,.164)
  })
  orb(snow,0,.85,.868,.86,.517,.308);orb(ink,0,1.013,.984,.337,.213,.197)
  break
 case 'PIE':
  tin(wood,0,.649,0,2.332,.673,2.201,Math.PI)
  orb(coral,0,.875,0,2.207,.574,2.107)
  ring(18,a=>dot(sand,1.134*s(a),.944,1.074*c(a),.289))
  for(let j=-2;j<=2;j++){
   box(cream,j*.414,1.161,0,.16,.123,2.052-.176*j*j)
   box(sand,0,1.193,j*.414,2.052-.171*j*j,.144,.173)
  }
  dot(red,0,1.463,0,.427);leaf(jade,.225,1.673,.01,.681,.192,.242,0,0,.51)
  break
 case 'JAM':
  tube(coral,0,1.028,0,1.73,1.619)
  tube(snow,0,1.068,0,1.761,.798)
  tube(red,0,1.938,0,1.682,.356)
  ring(14,a=>box(cream,.771*s(a),1.904,.771*c(a),.209,.367,.191))
  dot(red,-.084,1.016,.882,.462)
  leaf(jade,.036,1.274,.894,.42,.142,.084,0,0,.245)
  break
 case 'CAKE':
  for(let j=0;j<5;j++)tube(j%2?pink:cream,0,.284+j*.284,0,2.118,.289)
  tube(snow,0,1.514,0,2.213,.198)
  ring(8,a=>dairy(.838*s(a),1.584,.791*c(a),.611))
  dot(red,0,1.881,0,.566)
  wire(0,1.986,0,.158,2.344,0,.053,jade)
  break
 case 'BUNNY':
  both(u=>{
   orb(white,u*.441,1.811,0,.612,1.233,.533,0,0,-u*.254)
   orb(pink,u*.459,1.836,.11,.392,.947,.427,0,0,-u*.254)
  })
  orb(white,0,.957,0,1.987,1.612,1.481)
  face(.957,.702,1.711)
  orb(coral,0,.851,.811,.181,.109,.078)
  flower(-.588,1.479,.412,.291)
  break
 case 'CANDY':
  at(0,1.177,0,()=>{
   both(u=>{
    spike(orange,.953*u,0,0,.844,.671,.626,0,0,1.571*u)
    orb(nut,.729*u,0,0,.209,.475,.429)
   })
   dot(red,0,0,0,1.711)
   cir(cream,0,0,0,1.73,.347,1.73,0,0,.595)
   dot(white,-.214,.371,.779,.247)
  },0,0,.469)
  break
 case 'SUGAR':
  for(let j=0;j<3;j++)at(.354+j*.289,.148,.281,()=>{
   box(sky,0,.541,0,.465,.475,.462)
   box(snow,.021,.577,.02,.447,.452,.448)
  },0,j*.311,0,j*.14)
  box(pink,-.294,1.067,-.169,1.253,1.821,.779)
  box(cream,-.294,1.851,-.169,1.361,.34,.876)
  box(nut,-.294,1.938,.314,1.211,.052,.081)
  disk(white,-.296,1.084,.25,.947)
  box(sky,-.296,1.084,.326,.466,.466,.166,0,0,.46)
  break
 case 'FLOUR':
  tin(cream,0,1.081,0,2.156,1.826,1.649)
  orb(snow,0,1.969,0,1.472,.529,1.127)
  cir(wood,0,1.816,0,1.741,.148,1.351)
  wire(0,.479,.714,0,1.491,.714,.074,nut)
  for(let j=0;j<3;j++)both(u=>orb(wood,.136*u,.784+j*.226,.719,.183,.383,.137,0,0,-.79*u))
  break
 case 'CREAM':
  disk(blue,0,.841,0,1.99,.702,.993)
  orb(blue,0,.681,0,1.897,1.136,1.439)
  cir(sky,0,1.046,0,2.071,.16,1.616)
  for(let j=0;j<24;j++){
   const m=j/24,r=.726*(1-m)
   dot(j%4?snow:white,r*s(j*.694),1.243+m*.909,r*c(j*.694),.732-.488*m)
  }
  break
 case 'CHERRY':
  both(u=>{wire(0,2.163,0,.621*u,.707,0,.106,nut);dot(red,.624*u,.756,0,1.183);dot(pink,.626*u-.145,.928,.556,.231);dot(white,.626*u-.19,1.016,.637,.096)})
  leaf(jade,.476,1.95,.017,1.168,.533,.419,0,0,-.361)
  break
 case 'COOKIE':
  disk(wood,0,1.184,0,2.067,2.122,.591)
  disk(sand,0,1.213,.136,2.076,2.003,.532)
  for(let j=0;j<16;j++){
   const r=.221+.041*j,x=r*s(j*2.391),y=r*c(j*2.391)
   leaf(j%3?nut:cream,x,1.162+y,.416,.246,.217,.131,0,0,j)
  }
  break
 case 'SUN':
  ring(12,(a,j)=>spike(j%2?gold:orange,1.018*s(a),1.264+1.018*c(a),0,.307,.478,.29,0,0,-a))
  dot(gold,0,1.266,0,1.641)
  face(1.273,.781,1.271)
  break
 case 'HAT':
  cir(bark,0,.743,0,2.609,.187,2.48)
  cir(sand,0,.826,0,2.573,.168,2.486)
  orb(cream,0,1.041,0,1.926,1.855,1.913)
  for(let j=0;j<4;j++)tube(j>1?sand:coral,0,1.029+j*.228,0,1.963-.053*j*j,.113)
  flower(.622,1.137,.787,.389,snow)
  break
 case 'RAIN':
  for(let j=-2;j<=2;j++){
   dot(j%2?white:sky,j*.42,1.741+.257*c(j),0,.961)
   drip(j*.434,j%2?.467:.133,.081,.557,blue)
  }
  break
 case 'KITE':
  at(0,1.389,0,()=>{
   for(let j=0;j<4;j++)at(0,0,0,()=>{
    box(j%2?gold:coral,0,.387,0,.681,.682,.149,0,0,.7854)
   },0,0,j*half)
   both(u=>wire(0,1.003,.073,u*1.077,0,.073,.054,nut))
   wire(-1.08,0,.114,1.08,0,.114,.066,nut);wire(0,1.109,.126,0,-1.131,.126,.077,nut)
   dot(sky,0,0,.206,.216)
  },0,0,-.261)
  strand([[-.271,.316,0],[-.659,.167,0],[-1.028,.373,0],[-1.219,.139,0]],red,.091)
  break
 case 'FROG':
  orb(jade,0,.643,0,1.67,.927,1.453)
  orb(green,0,1.214,0,2.113,1.383,1.576)
  orb(cream,0,.946,.351,1.917,.946,.934)
  both(u=>{
   dot(green,u*.511,1.758,.074,.899)
   dot(snow,u*.511,1.811,.246,.721)
   dot(ink,u*.511,1.828,.556,.333)
   dot(white,u*.511-.047,1.897,.688,.113)
   orb(jade,u*.962,.522,.037,.631,.67,.689)
   for(let j=-1;j<=1;j++)dot(green,u*.622+j*.188,.283,.428,.273)
  })
  strand([[-.343,1.226,.803],[0,1.093,.845],[.338,1.226,.803]],ink,.046)
  break
 case 'DROP':drip(0,.051,0,1.395,sea);face(.93,.763,1.312);break
 case 'PANDA':
  both(u=>dot(ink,u*.768,1.848,0,.85))
  orb(white,0,1.122,0,2.312,1.948,1.792)
  both(u=>{
   orb(ink,.468*u,1.296,.736,.518,.729,.342,0,0,.442*u)
   dot(white,.442*u,1.339,.893,.118)
   orb(pink,.721*u,.941,.712,.344,.154,.106)
  })
  orb(ink,0,.966,.862,.308,.214,.152)
  both(u=>wire(0,.841,.888,u*.147,.732,.873,.038,ink))
  break
 case 'LOTUS':
  orb(jade,0,.293,0,2.433,.424,1.843)
  ring(9,(a,j)=>leaf(j%2?coral:pink,s(a)*.66,1.113,c(a)*.633,.616,1.714,.456,.873*c(a),0,-.873*s(a)))
  ring(6,a=>leaf('#ffc4d5',s(a)*.423,1.159,c(a)*.434,.413,1.667,.371,.386*c(a),0,-.386*s(a)))
  dot(gold,0,1.759,0,.642)
  break
 case 'BAMBOO':
  for(let j=-1;j<=1;j++)at(.592*j,.101,0,()=>{
   for(let m=0;m<4-Math.abs(j);m++){
    tube(j?green:jade,0,m*.56+.268,0,.343,.538)
    tube(forest,0,m*.56,0,.399,.067)
    tube(cream,0,m*.56+.072,0,.35,.038)
   }
   leaf(green,.258,1.31,0,.784,.276,.161,0,0,.665)
   leaf(jade,-.217,1.433,0,.827,.177,.196,0,0,-.431)
  },0,0,-j*.129)
  break
 case 'SPRING':
  orb(sea,0,.694,0,2.274,.516,1.854)
  ring(11,(a,j)=>leaf(j%2?slate:navy,1.069*s(a),.554,.971*c(a),.661,.736,.651))
  for(let j=-1;j<=1;j++)strand(repeated(8,(t)=>[.235*s(t*tau)+j*.679,1.053+1.037*t,.094]),sky,.097)
  break
 case 'JET':
  at(0,1.026,0,()=>{
   orb(snow,0,.047,0,2.589,.598,.656)
   orb(blue,.652,.191,.172,.794,.362,.38)
   box(slate,0,-.013,.002,.625,.154,2.565,.516)
   both(u=>orb(blue,0,-.234+u*.361,.858*u,.859,.282,.251))
   box(red,-.994,.352,0,.37,.776,.149,0,0,.43)
   for(let j=0;j<4;j++)disk(navy,-.656+.224*j,.096,.317,.133)
  },0,-.232,.34)
  break
 case 'BOLT':
  at(0,1.172,0,()=>{
   tube(slate,0,0,0,.582,2.119)
   for(let j=0;j<7;j++)cir(sky,0,-.957+.198*j,0,.786,.095,.768,0,0,.108)
   part('t',navy,0,.707,0,1.359,.625,1.359)
   tube(blue,0,1.042,0,.952,.109)
   box(slate,0,1.122,0,.644,.068,.139)
  },.345,0,-.529)
  break
 case 'PORT':
  hill(0,.221,0,2.689,1.457,blue)
  box(wood,0,.544,.058,2.472,.129,.937)
  both(u=>tube(nut,u*.925,.591,.13,.205,.969))
  wire(-.523,.57,.013,-.523,2.291,.013,.072,navy)
  box(red,0,1.468,0,1.336,1.078,.902)
  both(u=>box(gold,.381*u,1.468,.454,.395,.326,.101))
  for(let j=-1;j<=1;j++)stripe(0,1.481+j*.341,.516,1.314,cream)
  wire(-1.244,2.029,0,1.102,2.029,0,.137,slate)
  wire(.946,1.976,0,.948,1.194,0,.051,ink)
  dot(gold,.939,1.184,0,.196)
  break
 case 'NEON':
  paper(0,1.178,0,2.467,1.718,navy)
  for(let j=0;j<5;j++){
   const a=j*tau/5,b=(j+2)*tau/5
   wire(s(a)*.832,1.118+c(a)*.847,.126,s(b)*.827,1.118+c(b)*.847,.126,.161,sea)
   wire(s(a)*.832,1.118+c(a)*.847,.168,s(b)*.827,1.118+c(b)*.847,.168,.068,pink)
   lit(white,s(a)*.832,1.118+c(a)*.847,.149,.12)
  }
  break
 case 'LIGHT':
  lit(gold,0,1.453,0,1.351,1.38,1.352)
  lit(lemon,0,1.473,.084,1.196,1.286,1.267)
  orb(cream,0,.891,0,.867,.637,.812)
  for(let j=0;j<3;j++)tube(j%2?navy:slate,0,.238+j*.161,0,.688,.192)
  strand([[-.161,.619,.39],[-.371,1.579,.642],[0,1.304,.711],[.38,1.586,.642],[.132,.619,.395]],ink,.041)
  for(let j=-2;j<=2;j++)wire(.899*s(j*.679),1.357+.845*c(j*.679),0,1.291*s(j*.679),1.357+1.097*c(j*.679),0,.088,gold)
  break
 case 'RADIO':
  box(navy,0,.931,0,2.342,1.526,.641)
  box(blue,0,.924,.115,2.216,1.398,.627)
  wire(-.857,1.613,0,.736,2.374,0,.077,slate)
  dot(pink,.736,2.374,0,.168)
  disk(navy,-.458,.886,.472,1.144)
  for(let j=0;j<4;j++)stripe(-.451,.621+j*.182,.541,.811,sky)
  box(snow,.62,1.224,.477,.742,.449,.081)
  box(red,.736,1.237,.558,.094,.386,.093)
  for(let j=0;j<2;j++)disk(j?gold:cream,.428+j*.401,.642,.466,.336,.336,.157)
  break
 case 'ROBOT':
  box(blue,0,.788,0,1.293,1.104,1.071)
  box(sky,0,1.659,0,1.815,.957,1.068)
  box(navy,0,1.684,.47,1.489,.663,.25)
  both(u=>{
   lit(mint,u*.331,1.681,.617,.218,.321,.107)
   orb(slate,u*.812,.793,0,.429,.958,.467,0,0,.463*u)
   dot(coral,u*.959,.434,.084,.382)
   box(slate,u*.374,.238,.068,.463,.293,.576)
  })
  wire(.131,2.077,0,.269,2.353,0,.072,ink)
  dot(red,.271,2.353,0,.229)
  star(0,.794,.586,.333)
  break
 case 'FALCON':
  leaf(navy,0,1.141,0,1.378,1.926,1.423)
  both(u=>{
   leaf(slate,u*.716,1.168,0,.586,1.628,.743,0,0,u*.71)
   for(let j=0;j<3;j++)orb(sky,u*(.95-.12*j),1.492-.187*j,.306,.364,.094,.117,0,0,u*.553)
   for(let j=0;j<2;j++)orb(orange,u*(j?.237:.453),.229,.132,.167,.263,.439)
  })
  orb(cream,0,1.724,0,1.471,1.243,1.36)
  both(u=>{
   dot(ink,.271*u,1.794,.636,.221)
   dot(white,.271*u,1.83,.721,.076)
   wire(u*.125,1.821,.693,u*.564,2.017,.467,.103,nut)
  })
  spike(gold,0,1.527,.722,.434,.654,.53,2.029)
  break
 case 'ROCKET':
  at(0,1.302,0,()=>{
   orb(white,0,.058,0,1.031,1.812,1.067)
   spike(red,0,.861,0,.908,.962,.865)
   disk(navy,0,.225,.522,.619)
   disk(sky,0,.229,.571,.467)
   both(u=>leaf(red,u*.481,-.476,0,.58,.941,.336,0,0,u*.488))
   tube(navy,0,-.664,0,.842,.267)
   spike(orange,0,-1.01,0,.486,.771,.416,Math.PI)
   spike(lemon,0,-1.017,.068,.272,.446,.372,Math.PI)
  },0,0,-.52)
  break
 case 'SIGNAL':
  for(let j=0;j<3;j++)handle(0,1.111,.004*j,.497+.317*j,j===1?mint:blue)
  dot(red,0,.998,0,.517)
  tube(navy,0,.561,0,.209,.831)
  tube(slate,0,.163,0,.875,.174)
  break
 case 'SKY':
  paper(0,1.259,0,2.385,1.827,sea)
  disk(lemon,.544,1.797,.089,.599)
  for(const [x,y] of [[-.571,1.618],[.547,.913]])for(let j=-1;j<=1;j++)dot(white,x+.278*j,y+.122*c(j*2),.181,.524)
  break
 case 'OWL':
  orb(bark,0,.926,0,1.912,1.64,1.539)
  both(u=>{
   spike(wood,u*.682,1.744,0,.883,1.183,.711,0,0,-.364*u)
   dot(cream,u*.401,1.438,.413,1.133)
   disk(gold,u*.411,1.458,.955,.662)
   dot(ink,u*.404,1.434,1.012,.469)
   dot(white,u*.366,1.566,1.194,.137)
   leaf(wood,u*.908,.873,.132,.643,1.194,.533,0,0,.442*u)
   dot(orange,u*.397,.244,.441,.386)
  })
  spike(gold,0,1.042,.977,.371,.381,.341,Math.PI)
  break
 case 'MIST':
  block(-.423,.336,0,1.973,navy)
  block(.443,.266,-.043,1.493,jade)
  for(let j=0;j<5;j++){
   const x=.255*s(j*2.31),y=.357+j*.288
   orb(j%2?sky:white,x,y,.703,2.242-.026*j,.153,.184)
   dot(sky,x-.922,y+.113,.677,.337)
  }
  break
 case 'SILK':
  for(let j=0;j<3;j++)at(j*.537-.566,1.183,0,()=>{
   for(let h=0;h<6;h++)box([lilac,pink,coral][j],.06*s(h),h*.291-.74,.077*c(h),.646,.379,.492)
   disk(cream,0,-.876,.099,.641,.641,.612)
   disk(wood,0,-.871,.426,.397)
   dot(ink,0,-.867,.439,.166)
   flower(0,.116,.335,.214,snow)
   box(cream,0,.811,.303,.636,.073,.058)
  },0,0,-.358)
  break
 case 'LAKE':
  box(sea,0,.477,.144,2.62,.098,1.971)
  for(let j=0;j<3;j++)spike(j===1?slate:blue,.739*(j-1),1.135-.211*(j%2===0),-.577,1.238,1.134+.746*(j%2),.788)
  for(let j=0;j<6;j++)box(j%2?white:sky,.639*s(j*3),.521,.011+.154*j,.861,.061,.056)
  disk(gold,.734,1.944,-.623,.522)
  break
 case 'MOTH':
  both(u=>{
   for(let j=0;j<2;j++){
    orb(j?lilac:pink,u*(.667-.135*j),1.467-.725*j,0,.847,1.414,.421,0,0,u*(j?.683:-.727))
    disk(j?gold:violet,u*(.791-.173*j),1.557-.939*j,.214,j?.396:.608)
    star(u*(.796-.173*j),1.565-.946*j,.26,j?.142:.192,j?white:cream)
   }
   wire(.072*u,1.667,0,.416*u,2.339,0,.062,ink)
   dot(gold,.42*u,2.321,0,.167)
  })
  orb(violet,0,1.042,.067,.376,1.421,.46)
  dot(cream,0,1.606,.153,.637)
  face(1.63,.461,.546)
  break
 case 'CLOUD':
  for(const [x,y,r] of [[-.683,.97,1.128],[.183,1.401,1.569],[.863,.897,.944],[0,.903,1.517]])dot(white,x,y,0,r)
  face(1.161,.769,1.31)
  break
 case 'COMET':
  for(let j=-1;j<=1;j++)strand(repeated(5,t=>[.973-1.41*t+.156*j,2.164-1.401*t-.156*j,0]),j?orange:gold,.213)
  dot(gold,-.459,.856,.048,1.352)
  dot(lemon,-.527,.862,.132,1.247)
  ray(-.022,.761,.668,.419,white)
  ray(-.74,1.917,0,.278,cream)
  break
 case 'PLANET':
  dot(lilac,0,1.241,0,1.808)
  for(let j=-2;j<3;j++)cir(j%2?pink:violet,0,1.241+.216*j,0,1.834-.052*j*j,.069,1.839-.051*j*j,0,0,-.091)
  ring(51,a=>dot(cream,1.31*s(a),1.258+.494*s(a)-.138*c(a),1.251*c(a),.18))
  star(-.927,1.863,.136,.221)
  break
 case 'AIRSHIP':
  orb(nut,0,.616,0,1.168,.714,.933)
  box(wood,0,.617,0,1.126,.556,.783)
  both(u=>{
   wire(.496*u,.637,0,.793*u,1.36,0,.103,navy)
   disk(sky,.256*u,.637,.457,.259)
  })
  leaf(blue,-.911,1.666,0,.583,1.419,.312)
  orb(coral,0,1.623,0,2.582,1.341,1.221)
  for(let j=-2;j<=2;j++)cir(j%2?gold:snow,j*.369,1.623,0,1.264-j*j*.055,.164,1.417-j*j*.058,0,0,half)
  break
 case 'ASH':
  hill(0,.274,0,2.599,1.432,slate)
  for(let j=0;j<9;j++)leaf([navy,slate,'#9197aa'][j%3],.968*s(j*4),.442+.642*(j%3)*.417,c(j*4)*.452,.637,.699,.628)
  for(let j=-1;j<=1;j++)strand(repeated(7,t=>[.11*s(t*tau)+.446*j,1.116+.853*t,.053]),'#9ea4b7',.138)
  break
 case 'GEM':
  jewel(0,.008,0,1.256,'#59dbba')
  both(u=>star(1.098*u,1.106+.522*u,.08,.188,lemon))
  break
 case 'FIRE':
 case 'TORCH':
 case 'FLAME':{
  const torch=key==='TORCH',fire=key==='FIRE'
  if(torch){
   tin(wood,0,.711,0,.189,1.244,.193,Math.PI)
   tin(navy,0,1.223,0,.539,.622,.538,Math.PI)
   tube(gold,0,1.415,0,.818,.128)
  }else if(fire){
   both(u=>cir(nut,0,.382,.138*u,.432,2.247,.413,0,.713*u,half))
   both(u=>disk(sand,.725*u,.384,.877,.415))
  }
  unit(0,torch?1.396:fire?.386:.127,0,torch?.516:fire?.943:1.064,()=>{
   orb(red,0,.776,0,1.737,1.456,1.117)
   spike(red,.146,1.337,0,1.033,1.53,.835,0,0,-.244)
   both(u=>spike(orange,.574*u,.958,.076,.715,1.273,.732,0,0,-.268*u))
   orb(orange,-.021,.688,.331,1.143,1.071,.769)
   spike(orange,-.18,1.129,.455,.741,1.161,.426,0,0,.286)
   lit(lemon,0,.576,.607,.676,.783,.435)
  })
  break
 }
 case 'MASK':
  orb(violet,0,1.165,0,2.043,1.837,1.556)
  both(u=>{
   spike(gold,.705*u,1.92,0,.382,1.083,.421,0,0,-u*.427)
   disk(navy,.437*u,1.217,.747,.911,.587)
   gem(mint,.444*u,1.214,.829,.681,.194,.163,0,0,.394*u)
   wire(u*.157,1.454,.853,u*.847,1.791,.607,.092,cream)
  })
  gem(gold,0,.879,.777,.278,.489,.229)
  break
 case 'SCALE':
  for(let j=0;j<3;j++)for(let x=-1;x<=1;x++){
   const u=x*.774,v=1.766-j*.554
   disk([green,jade,forest][j],u,v,-j*.132,.842,1.062)
   stripe(u,v+.19,-j*.132+.069,.526,cream)
   gem(cream,u,v-.116,-j*.132+.066,.211,.299,.044)
  }
  break
 case 'DRAGON':
  both(u=>{
   spike(gold,.658*u,1.849,0,.485,1.182,.452,0,0,-u*.441)
   leaf(jade,u*.951,1.458,-.089,.483,.931,.475,0,0,-.911*u)
  })
  orb(red,0,1.167,0,2.036,1.942,1.618)
  both(u=>{
   dot(ink,u*.391,1.339,.743,.214)
   dot(snow,u*.381,1.384,.833,.082)
  })
  orb(cream,0,.834,.775,1.49,.754,.645)
  both(u=>dot(nut,.263*u,.963,1.071,.123))
  gem(gold,0,1.857,.611,.458,.634,.263)
  break
 case 'BEACON':
  tin(navy,0,.821,0,1.141,1.457,1.121)
  tube(ink,0,1.539,0,1.647,.227)
  tube(red,0,1.624,0,1.768,.131)
  tube(slate,0,.364,0,1.231,.083)
  lit(gold,0,1.962,0,.687)
  for(let j=-2;j<=2;j++)wire(.691*s(j),1.847+.367*c(j),0,1.446*s(j),1.847+.61*c(j),0,.084,lemon)
  break
 case 'VOLCANO':
  tin(nut,0,1.022,0,2.711,1.861,2.414)
  tube(red,0,1.962,0,1.858,.218)
  for(let j=-2;j<=2;j++){
   const h=.722-.217*c(j*2.277),x=j*.366
   wire(x,1.976,.954-.039*j*j,x*1.312,1.858-h,.98-.032*j*j,.184,orange)
   lit(lemon,x,2.264+.067*j,.338,.136)
  }
  break
 }
}
