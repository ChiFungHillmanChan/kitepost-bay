// Tea for island friends. The dishes are palm-sized in the game. A larger
// version of each is drawn on the invitation from the same little sculpture.
// Local coordinates put the saucer at y=0 and the viewer on the +Z side.
function teaDish(k,id){
 const {at,box,cir,part,orb,leaf,wire}=k
 const cloud='#fffee6',snow='#fffefd',cream='#ffe39b',bun='#edab4f',caramel='#b35a26',choco='#6b342d',coffee='#502635',dark='#35263a',jam='#df293c',peach='#ff996c',coral='#f65f4c',orange='#ff802a',yolk='#ffb900',lemon='#ffef54',milk='#ffefd3',pink='#ff92ae',berry='#cb3777',lime='#a6d948',green='#53aa41',mint='#64dbac',jade='#0f805e',aqua='#5ad2ee',ice='#b0f6ff',blue='#3880c7',grape='#8766ce',dusk='#533389',sky='#cdbafb'
 const tau=Math.PI*2,H=Math.PI*.5,s=Math.sin,c=Math.cos
 const both=fn=>{for(const u of [-1,1])fn(u)}
 const around=(n,fn,off=0)=>{for(let i=0;i<n;i++){const a=off+tau*i/n;fn(s(a),c(a),a,i)}}
 const size=(x,y,z,q,fn,rx=0,ry=0,rz=0)=>at(x,y,z,fn,rx,ry,rz,q)
 const ball=(v,x,y,z,r)=>orb(v,x,y,z,r,r,r)
 const cap=(...a)=>part('t',...a)
 const spike=(...a)=>part('p',...a)
 const iceGem=(...a)=>part('o',...a)
 const lit=(v,x,y,z,w,h=w,d=w,ang=0)=>part('su',v,x,y,z,w,h,d,0,0,ang)
 const coin=(v,x,y,z,w,h,d,ang=0)=>cir(v,x,y,z,w,d,h,H,ang)
 const thread=(v,pts,r)=>{
  for(let i=1;i<pts.length;i++)wire(...pts[i-1],...pts[i],r,v)
 }
 const loop=(n,fn)=>Array.from({length:n},(_,j)=>fn(j/(n-1),j))
 const face=(y,z,r=1,x=0)=>{
  both(u=>{
   orb(dark,x+u*.268*r,y,z,.148*r,.203*r,.127*r)
   lit(snow,x+(u*.268-.012)*r,y+.05*r,z+.05*r,.051*r)
   orb(pink,x+u*.393*r,y-.101*r,z-.04*r,.165*r,.103*r,.103*r)
   wire(x,y-.122*r,z+.033*r,x+.098*r*u,y-.066*r,z+.022*r,.045*r,dark)
  })
 }
 const star=(x,y,z,r,v=yolk)=>{
  around(5,(u,b,a)=>spike(v,x+u*.514*r,y+b*.514*r,z,r*.888,r*1.14,r*.461,0,0,-a))
  coin(v,x,y,z,r,r,r*.47)
 }
 const leafPair=(x,y,z,q=1,v=lime)=>{
  both(u=>{
   leaf(u<0?green:v,x+u*q*.232,y+.18*q,z+u*q*.034,.412*q,.688*q,.202*q,-.34,.132,-u*.918)
   wire(x,y,z+.094*q,x+u*.339*q,y+.264*q,z+.091*q,.046*q,cloud)
  })
 }
 const cherry=(x,y,z,q=1)=>size(x,y,z,q,()=>{
  ball(jam,0,.22,0,.55)
  lit(milk,-.123,.334,.22,.128,.066,.072,-.51)
  wire(0,.38,0,.124,.681,0,.071,choco)
  leaf(green,.282,.612,0,.388,.199,.112,0,0,.423)
 })
 const twirl=(v,x,y,z,q=1)=>size(x,y,z,q,()=>{
  for(let j=0;j<4;j++)orb(v,.06*s(j*2.542),j*.152+.082,0,.892-j*.141,.283,.892-j*.141,0,0,.092)
  spike(v,.033,.653,0,.341,.343,.365,0,0,-.441)
 })
 const bowl=(v,rim,fill,feet=choco)=>{
  cir(feet,0,.103,0,1.291,.204,1.291)
  cap(v,0,.573,0,2.152,.892,2.152,Math.PI)
  cir(rim,0,1.03,0,2.278,.181,2.278)
  cir(fill,0,1.132,0,1.995,.066,1.995)
  around(16,(u,b,a,i)=>orb(i%2?rim:milk,.842*u,.321,.842*b,.184,.188,.092,0,a))
 }
 const handle=(v,x,y,w=.49,h=.421)=>{
  const pts=loop(11,f=>[x+w*s(Math.PI*f),y-h*c(Math.PI*f),0])
  thread(v,pts,.192);for(const p of pts)ball(v,...p,.197)
 }
 const cup=(v,rim,fill)=>{
  cir(rim,0,.099,0,1.211,.197,1.211)
  handle(rim,.77,.936,.588,.48)
  cap(v,0,.936,0,1.97,1.438,1.97,Math.PI)
  cir(rim,0,1.644,0,2.019,.21,2.019)
  cir(cloud,0,1.705,0,1.937,.148,1.937)
  cir(fill,0,1.786,0,1.747,.026,1.747)
  cir(rim,0,.296,0,1.47,.184,1.47)
 }
 const toast=(v=bun,topping=cream)=>{
  box(v,0,.936,0,1.871,1.765,.651)
  both(u=>orb(v,u*.429,1.752,0,1.287,1.042,.743))
  box(topping,0,.974,.329,1.603,1.551,.095)
  both(u=>orb(topping,u*.407,1.708,.363,1.026,.856,.093))
 }
 const pair=fn=>both(u=>size(u*.642,0,-.051*u,.744,()=>fn(u),0,-.177*u,-.063*u))
 const basket=(v=bun)=>{
  cir(caramel,0,.202,0,2.615,.36,2.073)
  for(let j=0;j<3;j++)cir(j%2?v:cream,0,.086+j*.164,0,j===2?2.77:2.69,.136,j===2?2.213:2.124)
  around(12,(u,b,a)=>box(caramel,1.328*u,.241,1.07*b,.088,.343,.058,0,a))
 }
 const rice=(x,y,z,q=1,v=cloud)=>orb(v,x,y,z,.773*q,.348*q,.322*q,0,.422,.208)
 const smileBun=(v=milk)=>{
  orb(v,0,.736,0,1.924,1.497,1.824)
  face(.746,.888,1.208)
 }
 const cake=(v=bun,topping=cloud)=>{
  cir(caramel,0,.115,0,2.323,.185,2.323)
  for(let j=0;j<3;j++){
   cir(v,0,.353+j*.393,0,2.216,.303,2.216)
   cir(j===2?topping:milk,0,.554+j*.393,0,2.287,.123,2.287)
  }
  around(15,(u,b,a,j)=>orb(topping,1.054*u,1.287,1.054*b,.455,j%2?.42:.682,.272,0,a))
 }
 switch(id){
  // Firefly Forest
  case 0:
   cup(jade,lemon,'#a4b839');face(1,.846,1.13)
   leafPair(-.234,1.822,-.123,1.153)
   for(let j=0;j<4;j++)orb(cloud,.41*s(j),1.812,.551*c(j),.147,.037,.095)
   break
  case 1:
   orb(jam,.211,.943,-.11,2.174,1.87,1.93)
   for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const a=(i-1)*.572+.16,b=(j-1.5)*.494+.158
    at(.255,.912,-.134,()=>at(0,1.016,0,()=>{
     spike(bun,0,0,0,.482,.991,.627)
     spike(caramel,0,.313,0,.203,.443,.284)
    }),a,0,-b)
   }
   orb(cream,-.174,.783,.547,1.91,1.276,1.245)
   face(.811,1.126,1.1,-.225);ball(choco,-.23,.733,1.217,.205)
   both(u=>{orb(milk,u*.67-.133,.219,.64,.408,.336,.387);ball(jam,u*.607-.129,1.214,.732,.396)})
   break
  case 2:
   pair(u=>{
    coin(choco,0,1.03,0,2,2,1.431);coin('#898188',0,1.03,.71,1.808,1.808,.122)
    const curl=loop(33,f=>[s(f*tau*1.791)*f*.892,1.03+c(f*tau*1.791)*f*.892,.832])
    thread(milk,curl,.158)
    for(let j=0;j<3;j++)both(b=>rice((j-1)*.306,2.02-Math.abs(j-1)*.05,b*.293,.395,j%2?bun:cloud))
   })
   break
  case 3:
   basket()
   for(let j=0;j<3;j++)size([0,-.632,.627][j],.42,j?.363:-.431,j?.632:.907,()=>{
    cap(milk,0,.596,0,1.301,1.105,1.206)
    face(.591,.554,.866)
    orb([coral,orange,caramel][j],0,1.282,0,1.983,1.167,1.792)
    around(6,(u,b)=>orb(cloud,.687*u,1.658,.617*b,.353,.198,.322))
    ball(cloud,0,1.842,0,.203)
   })
   break
  case 4:
   cake(caramel,lime)
   around(7,(u,b,a,j)=>ball(j%2?jam:pink,.834*u,1.476,.835*b,.317))
   cir(choco,0,1.659,0,.284,.71,.284)
   for(let j=0;j<3;j++)spike(j%2?green:jade,0,1.957+j*.283,0,1.491-.312*j,.865,1.491-.312*j)
   star(0,2.846,.022,.283,lemon)
   break
  // Bluebell Icefield
  case 5:
   cup(blue,ice,jade)
   around(6,(u,b,a)=>{
    wire(0,.93,.879,.491*u,.93+.491*b,.879,.085,snow)
    both(v=>wire(.283*u,.93+.283*b,.891,.405*u+.121*b*v,.93+.405*b-.121*u*v,.891,.053,snow))
   })
   ball(snow,0,.93,.924,.166)
   both(u=>orb(milk,u*.25,1.856,u*.102,.628,.184,.52))
   star(-.37,2.203,-.149,.406,ice)
   break
  case 6:
   pair(u=>{
    const coat=u<0?'#254775':blue
    orb(coat,0,1.097,0,1.763,2.135,1.622)
    orb(milk,0,.903,.467,1.412,1.53,.875)
    both(h=>{
     orb(milk,.257*h,1.39,.606,.831,.842,.61)
     orb(coat,.852*h,.882,0,.423,.986,.557,.029,0,h*.561)
     orb(yolk,.443*h,.146,.461,.597,.25,.755)
    })
    face(1.397,.91,1.087);iceGem(orange,0,1.237,1,.499,.387,.566)
    ball(u>0?jam:lemon,-.082,2.179,0,.42)
   })
   break
  case 7:
   toast()
   orb(dusk,-.022,1.04,.389,1.486,1.346,.196)
   twirl(snow,.14,.437,.561,1.02)
   for(const [x,y] of [[-.544,1.347],[.032,1.647],[.504,1.243]]){
    ball(grape,x,y,.553,.581);star(x,y+.036,.816,.152,dusk)
    lit(ice,x-.136,y+.151,.782,.103)
   }
   break
  case 8:
   cup(jam,cream,choco);face(.934,.824,1.237)
   around(6,(u,b,a,j)=>box(j%2?cloud:pink,.511*u,1.898,.511*b,.408,.317,.342,.062,a,.23))
   twirl(milk,0,1.818,0,1.014)
   cir(caramel,.52,2.311,-.378,.212,1.25,.212,-.256,.148,-.415)
   break
  case 9:
   cap(blue,0,.337,0,2.333,.658,2.333)
   cap(aqua,0,.832,0,2.053,.491,2.053)
   cir(ice,0,1.077,0,1.463,.181,1.463)
   around(6,(u,b,a,j)=>{
    const h=j%2?1.213:1.82
    iceGem(j%2?sky:ice,.501*u,1.445,.5*b,.681,h,.664,.441*b,0,-.441*u)
    lit(snow,.622*u-.091,1.627,.721*b,.06,.41,.112,-.322*u)
   })
   iceGem(aqua,0,1.897,0,.762,1.813,.762)
   around(9,(u,b)=>ball(snow,1.043*u,.297,1.043*b,.217))
   break
  // Lantern Quay
  case 10:
   basket()
   for(let i=0;i<3;i++)size([0,-.556,.643][i],.367,i?.343:-.427,i?.731:.853,()=>{
    orb(cream,0,.557,0,1.646,1.12,1.265)
    orb(peach,0,.6,.181,1.286,.872,1.029)
    both(u=>orb(milk,.581*u,.719,-.019,.529,1.307,1.132,0,0,-u*.29))
    around(9,(u,b,a,j)=>orb(cloud,.594*u,1.089+.153*c(a*5),.237*b,.285,.563,.395,-.166,a,-.61*u))
    both(u=>orb(coral,u*.277,1.451,0,.572,.705,.237,0,0,-.623*u))
   },0,-.36+i*.277)
   break
  case 11:
   pair(()=>{
    both(u=>{
     leaf(lime,.559*u,.232,0,1.378,.453,.996,0,-u*.181,.212*u)
     orb(milk,u*.335,.792,0,1.404,1.421,1.513)
     orb('#ffc9ca',u*.229,1.302,0,1.124,.983,1.278)
     orb(pink,u*.145,1.638,0,.73,.721,.819)
    })
    spike(berry,.073,1.987,.069,.524,.628,.541,-.063,0,-.279)
    face(.834,.731,1.03)
   })
   break
  case 12:
   for(let j=0;j<3;j++)size([-.615,.599,0][j],[.599,.445,.237][j],j===2?.548:-.373,j===2?.8:.716,()=>{
    cap(caramel,0,.413,0,2.131,.764,2.131,Math.PI)
    around(16,(u,b,a)=>cap(bun,.898*u,.519,.898*b,.393,.794,.384,.303*b,a,-.243*u))
    cir(orange,0,.83,0,1.811,.173,1.811)
    orb(yolk,0,.901,0,1.813,.207,1.813)
    orb(cream,-.352,.993,.247,.637,.09,.282,0,.273)
   },[.721,.558,.297][j],.241,[.52,-.41,0][j])
   break
  case 13:
   basket()
   for(let j=0;j<3;j++)size([-.599,.621,0][j],.385,j===2?.539:-.352,j===2?.683:.748,()=>{
    cap(yolk,0,.678,0,1.484,1.35,1.484)
    around(10,(u,b,a,q)=>{
     orb(q%2?lemon:cream,.567*u,.753,.583*b,.429,1.317,.357,0,a,.145)
     orb(q%2?orange:peach,.37*u,1.616,.394*b,.189,.228,.192)
    })
    orb(milk,0,1.488,0,1.303,.554,1.29)
    leafPair(0,1.722,0,.576)
   })
   break
  case 14:
   cir(caramel,0,.294,0,2.223,.579,1.689);orb(jam,0,1.141,0,2.251,1.628,1.982)
   both(u=>{
    orb(coral,u*.99,1.742,.009,.611,.81,.727,0,0,-.481*u)
    for(let j=0;j<4;j++)ball(milk,u*(.17+.272*j),1.773-.086*j,.817-.082*j,.318)
    coin(milk,u*.571,1.109,.808,.911,.938,.318)
    coin(dark,u*.571,1.123,.97,.662,.651,.201)
    ball(ice,u*.571-.104,1.24,1.075,.146)
    ball(yolk,u*.891,.794,.73,.306)
   })
   orb(jam,0,.73,1.005,.642,.321,.433)
   for(let j=0;j<5;j++)orb(cloud,(j-2)*.251,.446+.039*Math.abs(j-2),.887,.341,.339,.329)
   star(0,1.976,.581,.47,yolk);ball(mint,0,1.976,.752,.314)
   break
  // Pearl Lagoon
  case 15:
   toast(caramel,cream)
   star(0,1.128,.678,1.01,peach)
   star(0,1.128,.736,.846,coral)
   around(5,(u,b)=>orb(cream,.587*u,1.128+.587*b,.801,.152,.153,.201))
   face(1.214,.921,.846)
   break
  case 16:
   orb(green,0,.885,-.134,2.137,1.739,1.859)
   for(let j=-1;j<=1;j++)both(u=>{
    const a=.51*j
    at(0,.878,-.128,()=>{
     const line=loop(13,f=>[.976*s((f-.5)*Math.PI),.895*c((f-.5)*Math.PI),.089*u])
     thread(lime,line,.089)
    },a,Math.PI*.218*u)
   })
   both(u=>{orb(lime,.952*u,.262,-.579,.977,.373,.516,0,.378*u);orb(lime,.938*u,.273,.519,1.023,.479,.534,0,-.641*u)})
   orb(mint,0,.594,.827,1.256,1.073,1.073);face(.702,1.318,.926)
   leafPair(0,1.694,0,.781)
   break
  case 17:
   bowl(aqua,ice,jade,blue)
   around(11,(u,b,a,j)=>leaf(j%2?green:lime,.722*u,1.27,.731*b,.658,1.162,.548,.765*b,a,-.369*u))
   for(let j=0;j<3;j++){
    const x=(j-1)*.536,y=j===1?2.533:2.178,z=j===1?-.41:.212
    const col=j===1?jam:peach
    wire(x,1.196,z,x,y,z,.179,col);ball(col,x,y,z,.198)
    both(u=>{
     const h=y-.325+.14*u
     thread(col,[[x,h-.271,z],[x+.209*u,h-.178,z],[x+.214*u,h+.092,z]],.166)
     ball(col,x+.214*u,h+.086,z,.176)
    })
   }
   around(5,(u,b)=>ball(yolk,.619*u,1.472,.751*b,.284))
   face(.642,.927,1)
   break
  case 18:
   for(let j=0;j<6;j++){
    const a=tau*(j-2.5)/9
    orb([sky,pink,ice][j%3],.697*s(a),.457,-.571*c(a)+.169,.872,.842,1.115,-.08,a,-.41*s(a))
    orb([grape,berry,blue][j%3],.697*s(a),.285,-.628*c(a)+.19,.91,.39,1.172,0,a)
   }
   both(u=>{leaf(pink,.45*u,1.366,-.486,1.28,1.983,.52,-.46,0,-.566*u);leaf(berry,.802*u,1.083,-.366,.764,1.638,.43,-.267,0,-.824*u)})
   ball(milk,0,1.22,.167,1.502);face(1.23,.863,1.083);lit(snow,-.314,1.645,.72,.352,.134,.092,.741)
   break
  case 19:
   orb(bun,0,.508,0,2.866,.962,1.413)
   orb(jam,0,.729,0,2.692,.521,1.553)
   for(let j=0;j<7;j++)orb(j%2?green:lime,(j-3)*.349,.871,.197,.677,.448,1.496,0,.04,j%2?.257:-.226)
   orb(bun,0,1.222,0,2.869,.993,1.651)
   for(let j=-1;j<=1;j++){
    coin(caramel,.713*j,1.222,.787-j*j*.086,.532,.529,.176)
    coin(aqua,.713*j,1.25,.869-j*j*.086,.379,.381,.084)
    ball(ice,.713*j-.083,1.316,.917-j*j*.086,.107)
   }
   cir(orange,.259,1.926,0,.291,.646,.291);cir(orange,.469,2.159,0,.299,.67,.299,0,0,H)
   coin(blue,.752,2.157,.041,.28,.317,.194,H);both(u=>iceGem(yolk,-1.174,1.22+.316*u,0,.521,.573,.556))
   break
  // Maple Junction
  case 20:
   for(let j=0;j<2;j++)size(j?-.067:.093,j?.926:1.202,j?.346:-.217,1,()=>{
    box(caramel,0,0,0,2.316,1.282,.433)
    box(bun,0,0,.215,2.236,1.189,.095)
    for(let b=-2;b<=2;b++)ball(caramel,.506,.212*b,.276,.087)
    both(u=>{wire(-.912,.428*u,.297,.267,.428*u,.297,.078,cream);box(cream,.816,.267*u,.301,.32,.166,.083)})
    star(-.316,0,.307,.346,caramel)
    both(u=>both(v=>ball(cream,1.034*u,.507*v,.277,.092)))
   },.294,-.074,j?-.143:.511)
   break
  case 21:
   around(10,(u,b,a,j)=>orb(j%2?orange:peach,.767*u,.804,.767*b,.911,1.44,.946,0,a))
   cir(caramel,0,1.445,0,1.761,.213,1.761)
   cir(yolk,0,1.549,0,1.688,.163,1.688)
   thread(cloud,loop(28,f=>[f*.722*s(tau*1.427*f),1.654,f*.68*c(tau*1.427*f)]),.086)
   size(-.372,1.993,-.476,.81,()=>{
    orb(orange,0,0,0,1.908,.592,1.829)
    cir(green,.131,.424,.023,.324,.522,.372,0,0,-.294)
    leaf(lime,.461,.454,0,.615,.282,.176,0,0,.374)
   },-.37,0,.421)
   face(.836,1.157,1.168)
   break
  case 22:
   for(let j=0;j<4;j++){
    const x=.062*c(j*4),z=.052*s(j*4)
    orb(caramel,x,.245+.396*j,z,2.279,.502,2.216)
    cir(bun,x,.223+.396*j,z,2.243,.178,2.222)
    cir(cream,x,.399+.396*j,z,1.864,.101,1.874)
   }
   orb(orange,0,1.646,.127,2.102,.18,1.979)
   for(const x of [-.615,-.232,.69])orb(orange,x,1.404,1.109-x*x*.426,.291,x>0?.728:.959,.178)
   box(lemon,-.063,1.808,.135,.713,.203,.793,0,.953)
   for(let i=-2;i<=2;i++)leaf(jam,.054+i*.199,2.103-.091*Math.abs(i),-.28,.395,.93,.145,.219,0,-i*.665)
   break
  case 23:
   pair(u=>{
    orb(caramel,0,.934,0,1.693,1.783,1.042)
    orb(bun,0,.932,.102,1.556,1.742,.951)
    orb(choco,0,1.601,0,1.827,.733,1.279)
    for(let i=-2;i<=2;i++)orb(caramel,i*.309,1.633,.617-i*i*.069,.161,.415,.097,0,0,.37)
    cir(choco,0,2.013,0,.187,.523,.187,0,0,.485*u)
    face(.916,.553,.939)
    leaf(lime,-.262*u,2.023,.043,.684,.295,.161,0,0,.475*u)
   })
   break
  case 24:
   box(choco,0,.601,0,2.561,.373,1.452)
   box(caramel,-.664,1.237,0,1.147,1.062,1.314)
   box(cream,-.661,1.358,0,.811,.632,1.352)
   orb(caramel,-.66,1.884,0,1.733,.674,1.795)
   orb(bun,-.66,1.997,0,1.59,.563,1.464)
   orb(choco,.479,.974,0,1.621,1.007,1.523)
   cap(bun,.82,1.616,0,.483,.758,.483,Math.PI)
   cir(choco,.82,2.001,0,.524,.157,.525)
   both(v=>{for(let j=-1;j<=1;j++){
    coin(choco,j*.944,.37,.633*v,.827,.829,.294)
    coin(cream,j*.944,.371,.797*v,.651,.646,.065)
    ball(jam,j*.944,.371,.856*v,.247)
   }})
   for(let j=0;j<3;j++)ball(milk,.795-.173*j,2.273+j*.241,0,.269+.104*j)
   break
  // Sugar Loaf
  case 25:
   for(let j=0;j<2;j++)size(j?.257:-.394,j?.935:1.232,j?.322:-.192,.917,()=>{
    for(let m=0;m<3;m++){
     const v=[bun,jam,cloud][m],a=m*.262,r=m===1?1.867:1.758
     box(v,0,0,a,r,r,.353,.034,0,.051)
     both(u=>orb(v,.335*u,.828,a,1.021,.396,.446))
    }
    both(u=>orb(jam,.195*u,.129,.714,.598,.745,.119,.06,0,-.73*u))
    spike(jam,0,-.249,.701,.774,.704,.136,Math.PI)
    lit(pink,-.161,.243,.776,.178,.105,.091,.346)
   },.236,0,j?-.212:.191)
   break
  case 26:
   for(let i=0;i<3;i++)size([-.641,.578,.189][i],[1.336,1.472,.71][i],i===2?.451:-.114,i===2?.69:.744,()=>{
    coin(caramel,0,0,0,2.128,2.128,.564)
    coin(bun,0,0,.289,2.07,2.07,.215)
    const col=[pink,mint,lemon][i]
    coin(col,0,0,.392,1.788,1.788,.165)
    around(16,(u,b,a)=>orb(cloud,.807*u,.807*b,.455,.17,.165,.146))
    both(u=>both(v=>coin(choco,u*.24,v*.239,.488,.267,.268,.078)))
   },i===2?.346:-.142,0,.183*i+.066)
   break
  case 27:
   cir(blue,0,.118,0,1.577,.222,1.581)
   cir(aqua,0,.498,0,.457,.669,.457)
   for(let j=0;j<5;j++){
    const r=1.013+j*.263
    cap([blue,aqua,mint,yolk,pink][j],0,.852+.181*j,0,r,.237,r,Math.PI)
   }
   cir(cloud,0,1.714,0,2.186,.187,2.186)
   around(6,(u,b,a,j)=>ball([aqua,lime,lemon,ice,peach,pink][j],.628*u,1.892,.646*b,.811))
   twirl(milk,0,2.002,0,.827);cherry(0,2.509,.021,.771)
   break
  case 28:
   cap(jade,0,.991,0,1.671,1.897,1.671,Math.PI)
   for(let j=0;j<5;j++)cir([aqua,mint,green,mint,lime][j],0,.331+j*.324,0,1.277+.086*j,.321,1.29+.086*j)
   around(8,(u,b,a,j)=>ball(ice,.711*u,.727+.199*(j%3),.709*b,.106))
   cir(cloud,0,1.894,0,1.753,.146,1.753)
   at(.552,1.948,-.096,()=>{for(let j=0;j<6;j++)cir(j%2?milk:jam,0,.178*j,0,.183,.18,.186)},.173,.03,-.4)
   ball(cream,-.187,2.136,0,1.119)
   cherry(-.507,2.561,0,.76)
   face(1.247,.746,1.026)
   break
  case 29:
   cir(pink,0,.496,0,2.37,.975,1.869)
   box(cloud,0,.878,0,1.55,1.396,1.384)
   cap(jam,0,1.792,0,1.749,.711,1.626)
   coin(berry,0,.658,.881,.69,.832,.264);box(berry,0,.357,.911,.689,.558,.26)
   both(u=>{
    cir(cream,.908*u,.83,.189,.833,1.601,.831)
    cir(pink,.908*u,1.297,.189,.885,.338,.905)
    spike(jam,.908*u,1.882,.189,.99,.836,1.006)
    coin(berry,.908*u,.803,.608,.27,.431,.166)
   })
   cherry(0,2.09,0,1.11);star(0,1.321,.729,.265)
   break
  // Bamboo Springs
  case 30:
   both(u=>size(.599*u,1.413,-.096*u,.951,()=>{
    const col=u<0?coral:jade
    box(caramel,0,0,0,1.274,1.274,.365,0,0,Math.PI/4)
    box(bun,0,0,.192,1.2,1.2,.082,0,0,Math.PI/4)
    box(col,0,0,.25,1.1,1.098,.09,0,0,Math.PI/4)
    both(p=>wire(0,-.778*p,.309,0,.748*p,.31,.068,milk))
    wire(-.772,0,.309,.745,0,.31,.071,milk)
    star(0,0,.354,.31)
    wire(0,-.699,0,-.13*u,-1.264,.067,.073,yolk)
    both(p=>iceGem(col,p*.178-.107*u,-1.136,.077,.473,.316,.198))
   },.163,-.325*u,-.227*u))
   break
  case 31:
   both(u=>size(u*.602,.921-.214*u,0,1,()=>{
    const v=u>0?green:jade
    const h=u>0?1.394:1.886
    cir(v,0,0,0,1.307,h,1.292)
    for(let j=0;j<3;j++)cir(lime,0,(j-1)*h*.464,0,1.399,.143,1.405)
    both(b=>box('#6ead42',b*.368,0,.522,.086,h*.817,.097))
    orb(cloud,0,h/2,0,1.266,.497,1.208)
    around(7,(x,z,a,j)=>rice(.418*x,h/2+.183,.32*z,.525,[cloud,yolk,coral,lime][j%4]))
    leafPair(0,h/2+.199,-.217,.811)
   },.217,0,-.17*u))
   break
  case 32:
   pair(u=>{
    both(v=>ball(dark,v*.639,1.363,0,.684))
    orb(cloud,0,.896,-.041,1.956,1.776,1.742)
    both(v=>{
     orb(dark,v*.344,.961,.701,.524,.647,.297,0,0,-.499*v)
     ball(cloud,v*.308-.057,1.071,.827,.102)
     orb(pink,v*.574,.657,.673,.284,.159,.189)
     orb(dark,v*.666,.203,.561,.534,.311,.511)
    })
    ball(choco,0,.729,.846,.217)
    leafPair(-.081*u,1.721,0,.673)
   })
   break
  case 33:
   around(8,(u,b,a)=>leaf(jade,.775*u,.214,.766*b,.905,.382,1.358,0,a))
   cap(mint,0,.651,0,2.136,.968,2.127);orb(lime,0,1.033,.019,1.941,1.035,1.864)
   both(u=>{
    ball(lime,.576*u,1.58,.24,.781)
    ball(cloud,.579*u,1.571,.471,.622)
    orb(dark,.576*u,1.582,.706,.356,.429,.208)
    lit(snow,.576*u-.059,1.676,.799,.122)
    ball(pink,.592*u,1.13,.743,.286)
   })
   thread(dark,[[-.407,1.169,.862],[0,1.017,.958],[.396,1.168,.869]],.066)
   break
  case 34:
   for(let j=0;j<3;j++)around(7,(u,b,a)=>{
    const r=.856-.178*j
    at(r*u,.741+.324*j,r*b,()=>{
     leaf([berry,pink,'#ffc6cc'][j],0,0,0,.852,1.58,.43,.738-j*.29)
     leaf(milk,0,-.027,.181,.603,1.003,.173,.774-j*.285)
    },0,a)
   },.417*j)
   orb(yolk,0,1.676,0,.671,.817,.667)
   around(5,(x,z)=>ball(cream,x*.287,1.896,z*.287,.146))
   break
  // Neon Marina
  case 35:
   for(let j=0;j<3;j++)size((j-1)*.776,1.037+.192*j,-.16*j,.858+.086*j,()=>{
    const v=[mint,pink,aqua][j]
    cir(choco,0,0,0,.906,2.019,.904)
    cir(caramel,0,.063,0,.935,1.764,.932)
    cir(dark,0,.032,0,.956,1.507,.953)
    for(let m=0;m<=j;m++)box(v,0,-.43+.379*m,.479,.563,.228,.077)
    cir(v,0,.859,0,.98,.28,.98)
    cir(cream,0,1.109,0,.471,.236,.476)
    both(u=>box(cloud,0,.59,.49,u<0?.299:.071,u<0?.071:.324,.088))
   },.137,0,(1-j)*.195)
   break
  case 36:
   coin(caramel,0,1.064,0,2.287,2.139,.633)
   coin(bun,0,1.079,.319,2.161,2.087,.123)
   for(let j=-2;j<=2;j++)both(u=>box(cream,u>0?0:.331*j,u>0?.331*j+1.083:1.083,.418,u>0?1.99-.117*j*j:.109,u>0?.109:1.99-.12*j*j,.123))
   both(u=>{
    orb(choco,1.013*u,1.417,.213,.764,1.513,.72,0,0,u*.369)
    orb(caramel,1.116*u,1.277,.509,.368,.954,.19,0,0,u*.372)
   })
   face(1.186,.539,1.53)
   orb(cloud,0,.809,.544,.748,.49,.285);orb(choco,0,.933,.707,.287,.208,.137)
   leaf(mint,.576,2.113,0,.812,.34,.28,0,0,.397)
   break
  case 37:case 40:{
   const neon=id===37
   const noodles=neon?[pink,aqua,lemon]:[cream,yolk,peach]
   bowl(neon?dusk:grape,neon?aqua:lemon,choco)
   for(let j=0;j<7;j++){
    const a=(j-3)*.258
    thread(noodles[j%3],loop(17,f=>[a+.098*c(6.281*f),1.23+.071*c(9*f+2*j),.664*s(tau*f)]),neon?.063:.116)
   }
   for(let j=0;j<5;j++){
    const r=.175*(j-2)
    thread(noodles[j%3],loop(16,f=>[-.117+r+.23*f+.081*s(tau*f+j*.31),1.182+1.135*f,-.084+.059*c(tau*f)]),neon?.087:.15)
   }
   both(u=>wire(-.447,2.256,-.197*u,1.454,2.682,-.415*u,.089,neon?grape:caramel))
   if(neon){
    thread(pink,[[-.672,.779,.693],[-.294,.82,.933],[-.143,.531,.932],[.021,.809,.988],[.216,.476,.907],[.412,.779,.914],[.782,.592,.552]],.089)
    coin(cloud,.593,1.459,.404,.701,.713,.176,-.32)
    ball(yolk,.579,1.448,.509,.407)
   }else{
    star(0,.713,1.001,.441)
    both(u=>leaf(berry,u*.272,2.267,.183,.574,.392,.276,0,0,.314*u))
    ball(pink,0,2.259,.23,.26)
   }
   break
  }
  case 38:
   for(let j=0;j<3;j++)size((j-1)*.764,1.523+(j%2)*.32,.165*(j%2),.939,()=>{
    const v=[pink,lemon,mint][j]
    box(bun,0,-.771,0,.25,1.423,.16)
    box(v,0,0,0,.794,1.402,.592)
    orb(v,0,.662,0,.818,.659,.603)
    for(let h=0;h<=j;h++)box(j===1?orange:cloud,0,-.488+h*.34,.312,.491,.172,.042)
    lit(snow,-.198,.521,.3,.135,.446,.127)
   },0,0,(1-j)*.351)
   break
  case 39:
   both(u=>size( .628*u,1.19+.138*u,-.091*u,1,()=>{
    box(choco,0,0,0,1.143,2.081,1.236)
    for(let j=-2;j<=2;j++)box(j%2?cream:caramel,0,.329*j,0,1.158,.161,.958)
    box(dark,0,0,.598,1.079,1.989,.171)
    for(let j=0;j<2;j++){
     const r=j?.921:.651,y=j?-.321:.55
     coin(j?mint:pink,0,y,.701,r,r,.17)
     coin(grape,0,y,.798,r*.712,r*.711,.068)
     ball(j?ice:milk,0,y,.834,r*.319)
    }
    both(b=>ball(yolk,.384*b,-.879,.681,.109))
    twirl(pink,0,1.065,0,.756)
   },.109,-.219*u,-.123*u))
   break
  // Mooncloud Isles
  case 41:
   pair(u=>{
    around(12,(x,z,a)=>cir(bun,x*.888,.592,z*.888,.476,1.164,.449))
    cir(caramel,0,.588,0,1.898,1.179,1.873)
    cir(bun,0,1.187,0,1.829,.197,1.845)
    around(12,(x,z,a)=>leaf(caramel,x*.779,1.29,z*.779,.187,.107,.279,0,a))
    const q=u*.211
    cir(cream,0,1.328,0,.959,.114,1.071)
    cir(bun,q,1.405,0,.749,.069,.861)
    star(-u*.412,1.563,.326,.24)
   })
   break
  case 42:
   orb(choco,0,.921,0,2.025,1.734,1.949)
   cir(bun,0,.182,0,1.819,.231,1.805)
   orb(caramel,0,.383,.367,1.609,.731,1.45)
   both(u=>{
    spike(choco,.692*u,1.881,0,.896,.941,.847,0,0,-.183*u)
    orb(caramel,1.017*u,.747,.052,.672,1.203,.942,-.41,.061,u*.439)
    coin(cream,.493*u,1.209,.724,1.063,1.087,.461)
    coin(choco,.493*u,1.167,.974,.639,.662,.184)
    ball(ice,.484*u-.137,1.339,1.042,.198)
    for(let j=0;j<3;j++)orb(orange,.513*u+(j-1)*.162,.18,.836,.216,.244,.476)
   })
   iceGem(orange,0,.913,1.013,.491,.639,.414)
   star(-.745,2.027,.227,.304)
   break
  case 43:
   cir(grape,0,.184,0,2.313,.342,2.313)
   cap(blue,0,.715,0,2.229,.873,2.229)
   cir(aqua,0,1.166,0,1.655,.193,1.651)
   around(8,(u,b,a,i)=>star(.948*u,.746+.03*b,.95*b,.194,i%2?lemon:ice))
   both(u=>{
    wire(.487*u,1.278,-.18,.799*u,1.913,-.281,.048,ice)
    star(.797*u,1.976,-.274,u>0?.464:.327,u>0?yolk:pink)
    orb(ice,.241*u,1.28,.42*u,.743,.077,.135,0,.224)
   })
   star(-.119,2.496,-.019,.398,ice)
   wire(-.119,1.24,-.018,-.119,2.314,-.034,.05,sky)
   break
  case 44:
   for(let j=0;j<3;j++)size([0,-.603,.662][j],j?.084:.741,j?.299:-.394,j?.674:.892,()=>{
    for(let i=-1;i<=1;i++){
     orb(bun,.591*i,.566,0,1.198,1.075,.989)
     orb(pink,.593*i,.823,0,1.193,.463,1.043)
     orb(cloud,.551*i,1.119-.156*i*i,0,1.157,1.143-.25*i*i,1.015)
    }
    face(1.095,.514,.899)
    star(.627,1.31,.438,.297)
   },0,j===1?.211:-.288)
   break
  // Ember Citadel
  case 45:
   around(6,(u,b,a,j)=>{
    size(.818*u,.158,.793*b,1,()=>{
     const v=[jam,lemon,grape,mint,orange,aqua][j]
     cap(v,0,.331,0,.997,.666,.997,Math.PI)
     cap(v,0,.858,0,.991,.467,.994)
     iceGem(cloud,-.186,.73,.442,.185,.355,.143)
    },.263*b,.173*j,-.31*u)
   })
   iceGem(pink,0,1.343,0,1.23,2.132,1.231)
   lit(cloud,-.113,1.637,.412,.101,.546,.139,.197)
   break
  case 46:
   toast(choco,caramel)
   both(u=>{
    leaf(jam,.37*u,1.096,.424,.804,1.275,.264,0,0,-.569*u)
    leaf(orange,.319*u,1.153,.561,.598,1.122,.221,0,0,-.414*u)
   })
   leaf(orange,0,1.236,.488,.771,1.718,.329,0,0,-.124);leaf(lemon,.016,1.093,.636,.619,1.281,.331,0,0,.089)
   face(.943,.793,.801)
   break
  case 47:
   orb(cream,0,.949,0,1.796,1.916,1.764)
   orb(orange,0,1.106,0,1.662,1.021,1.669)
   around(10,(u,b,a,j)=>{
    const h=j%2?.975:1.233
    spike(cloud,.763*u,h,.763*b,.678,.779,.362,.181*b,a,-.29*u)
    orb(peach,.677*u,.537,.677*b,.22,.231,.152)
   })
   orb(lime,0,1.836,0,1.344,1.21,1.303)
   both(u=>{
    spike(cream,u*.432,2.378,0,.387,.729,.404,-.363,0,-.273*u)
    leaf(jade,.582*u,2.164,0,.716,.318,.439,0,.071,u*.437)
    orb(green,.373*u,1.407,.769,.397,.356,.417)
   })
   face(1.977,.617,.873)
   break
  case 48:
   pair(u=>{
    orb(choco,0,.935,0,1.914,1.843,1.741)
    for(let j=-1;j<=1;j++){
     const x=.423*j
     const flame=loop(7,f=>[x+.117*s(f*6),.976+f*.77,.831*c(f*1.029)-j*j*.086])
     thread(orange,flame,.186);thread(lemon,flame.map(([a,b,d])=>[a,b,d+.068]),.072)
    }
    orb(jam,0,1.68,0,1.317,.433,1.191)
    orb(yolk,0,1.813,0,.96,.254,.83)
    both(q=>iceGem(orange,.312*q,2.14+.127*q*u,.102,.24,.507,.254,0,0,-.443*q))
    face(.682,.831,1)
   })
   break
  case 49:
   cake(jam,orange)
   around(10,(u,b,a,j)=>iceGem(j%2?lemon:coral,1.113*u,.619,1.111*b,.299,.59,.327,0,a))
   orb(jam,0,1.931,0,1.572,1.252,1.47)
   both(u=>{
    spike(yolk,.471*u,2.467,.041,.374,.706,.413,-.591,0,-.259*u)
    leaf(jam,.865*u,2.127,0,.924,.273,.579,0,-.223*u,.473*u)
    leaf(yolk,.935*u,2.127,.059,.656,.186,.482,0,-.223*u,.473*u)
    ball(coral,.584*u,1.574,.554,.423)
    orb(dark,.347*u,2.037,.625,.189,.243,.184);ball(snow,.349*u-.043,2.113,.684,.064)
   })
   orb(peach,0,1.764,.739,.843,.464,.484)
   both(u=>orb(choco,.185*u,1.824,.923,.091,.103,.083))
   star(0,2.314,.511,.251)
   break
  default:throw Error('Missing tea dish '+id)
 }
}
