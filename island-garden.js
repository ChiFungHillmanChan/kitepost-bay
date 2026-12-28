// Local planting. Each stand uses the surveyed tree root in tourTrees.
// Distant silhouettes live over the water, outside all walking routes.
function islandGarden(k,w){
 const {part,box,orb,leaf,cir,wire,shield,at}=k
 const {d,deep,roof,bright}=w
 const detail=S.detail,lit=k.dusk===2
 const tau=2*Math.PI,L=[-1,1],cos=Math.cos,sin=Math.sin
 const jade='#147664',bay='#1d8b6b',shoot='#b2de4c',mint='#44c598',lawn='#75c947',
  milk='#fffeed',cream='#ffe3ab',tea='#9d5631',cedar='#703838',chestnut='#b26535',wood='#de9150',
  gold='#ffc632',melon='#ffb263',leafRed='#d9403f',peach='#ff8387',persimmon='#fd7733',honey='#fba62c',
  ink='#402a52',plum='#73234b',sea='#1f7fab',river='#35bcd1',ice='#99efff',dusk='#5d52a9',navy='#2c2f6b',
  lilac='#bfa1ec',fog='#a6c0ff',petal='#ffb4ce',cherry='#f56597',clay='#b44239',coal='#442b47'
 const taper=(c,...v)=>part('t',c,...v)
 const point=(c,...v)=>part('o',c,...v)
 const cone=(c,...v)=>part('p',c,...v)
 const glow=(c,x,y,z,w,h=w,l=w)=>part(lit?'su':'s',c,x,y,z,w,h,l)
 const glitter=(x,y,z,r,c)=>{
  for(let i=0;i<2;i++)part('ou',i?milk:c,x,y,z,.322*r,r,.173*r,0,0,Math.PI/2*i)
 }
 const tip=(x,y,z,r,c,turn=0)=>{
  leaf(c,x,y,z,.529*r,.177*r,.31*r,-.247,.113,turn)
  if(detail)wire(x-.186*r*cos(turn),y-.186*r*sin(turn)+.06,z+.079,x+.2*r*cos(turn),y+.2*r*sin(turn)+.06,z+.079,.02*r,c===shoot?cream:shoot)
 }
 const tuft=(x,z,shade,colour)=>{
  for(let j=-1;j<2;j++){
   const h=j?.214:.342
   leaf(shade,x+.132*j,h*.61,z,.178,h,.136,.23,-.23,-.509*j)
  }
  if(colour)orb(colour,x+.055,.146,z+.137,.118,.168,.131)
 }
 const bloom=(x,y,z,R,c,n=5)=>{
  for(let j=0;j<n;j++)point(c,x+R*sin(j*tau/n),y+R*cos(j*tau/n),z,R*1.832,R*2.274,R,0,0,-j*tau/n)
  orb(gold,x,y,z+R*.23,R*1.814,R*1.741,R*1.326)
 }
 function roots(h,i,woodland=true){
  const hand=i%2===1?-1:1
  taper(chestnut,0,h*.24,0,.604,h*.503,.621)
  if(!detail)return
  for(let s of L){
   taper(tea,s*.283,.241,.069,.34,.597,.342,.061,0,s*.556)
   wire(s*.121,h*.239,.021,s*.556,h*.531,-.027,.206,s===hand?wood:cedar)
   tuft(s*.551,.409,s===1?lawn:jade,s===hand?gold:0)
  }
  for(let j=-1;j<=1;j++)point(j===hand?wood:tea,j*.132,h*(.237+.041*j),.265,.084,h*.315,.045,0,.032,-j*.049)
  if(woodland){
   orb(tea,-.032,h*.231,.276,.261,.288,.084)
   orb(cedar,-.013,h*.221,.299,.166,.196,.068)
  }
 }
 function pine(h,i,snow,perch){
  const f=i%2?1:-1
  const swatches=snow?[sea,'#338fd4','#73c3ec']:['#115946',bay,'#46b564']
  for(let m=perch?1:0;m<3;m++){
   const u=m*f*.066,v=h*(.432+.222*m),r=(1-m*.17)*Math.min(h*.427,1.583)
   cone(swatches[m],u,v,0,r*2,h*.491,r*1.867)
   cone(snow?m===2?'#fffefa':'#d0efff':[jade,'#43a55b',lawn][m],u,v+.137,0,r*1.904,h*.491,r*1.79)
   if(!detail)continue
   for(let j=-2;j<=2;j++){
    const a=j*.601+.072*i,x=u+.834*r*sin(a),z=.782*r*cos(a)
    const y=v-h*.182+(j%2?.044:-.031)
    if(snow){
     orb(milk,x,y+.041,z,.73*r,.322*r,.682*r,.027,a,.127)
     if((m+j+i)%3===1)cone(ice,x,y-.136,z,.184,.47,.166,Math.PI)
    }else{
     point(m===2?shoot:j%2?bay:lawn,x,y,z,.478*r,.596*r,.461*r,-.482,a,-a*.27)
     if((m+j+i)%4===1)orb(gold,x,y-.071,z+.105,.212,.223,.177)
    }
   }
  }
  if(!detail)return
  if(snow){
   const u=f*.132,v=h*1.079
   point(ice,u,v,0,.352,.724,.392)
   glitter(u,v,.201,.326,milk)
   for(let a of L){
    orb(milk,.377*a,.198,.28,.897,.412,.762)
    orb('#addafb',.711*a,.189,.334,.336,.261,.443)
   }
  }else for(let j=0;j<3;j++){
   const u=-.481+j*.421
   orb(cream,u,.243,.416,.165,.343,.132)
   orb(j===1?gold:leafRed,u,.404,.427,.478,.314,.377)
   orb(milk,u-.117,.519,.499,.079,.078,.093)
  }
 }
 function grove(h,i){
  const forest=d===6,autumn=d===10,town=d===8
  const f=i%2?-1:1
  const palettes=forest?[[jade,'#40ae57',lawn,shoot],['#276f3d','#80bb30',shoot,'#d4f471'],[jade,bay,'#45ca75','#9fef73']]:
   autumn?[[plum,clay,leafRed,'#fa6b44'],['#b74a32','#dd6930',persimmon,honey],[clay,persimmon,honey,'#ffde62']]:
   town?[[plum,leafRed,peach,petal],['#7a9232','#b78031',honey,'#ffe654']]:
    [['#ba3975',cherry,petal,'#ffdcdf'],[jade,mint,'#8ee7c8','#c2ffe6'],['#954bb9','#b07cdd',lilac,'#f8d5ff']]
  const colors=palettes[i%palettes.length]
  const R=Math.min(1.657,h*(autumn?.377:.413))
  if(!forest&&!autumn&&!town){
   taper('#d5823f',0,h*.27,0,.676,h*.521,.69)
   for(let j=0;j<4;j++)cir(j===1?leafRed:cream,0,.174+.252*j,0,.663-.031*j,.106,.682-.033*j,.028,0,.247)
  }
  const buds=[[-.51,.618,-.041,.832],[.54,.572,-.043,.809],[-.04,.571,.413,.839],[.161,.746,.032,1],[-.206,.861,.021,.725]]
  for(const [j,[px,py,pz,span]] of buds.entries()){
   const x=(px+.074*sin(i*1.661+j))*R*f,y=(py+.022*cos(i+j))*h,z=pz*R
   const b=span*R,c=colors[j===4?3:j===1||j===3?2:1]
   const head=forest||autumn?leaf:orb
   head(colors[j===4?1:0],x,y-.11*b,z,1.403*b,1.153*b,1.349*b,0,i*.613)
   head(c,x,y+.065*b,z,1.408*b,1.152*b,1.386*b,0,i*.613)
   if(!detail)continue
   if(j!==2)head(colors[3],x-.271*b,y+.371*b,z+.241*b,.831*b,.561*b,.803*b,-.14,.581)
   const u=x-.173*b,v=y+.056*b,t=z+.648*b
   if(forest){
    for(let s of L)tip(u+.144*s,v+.102*s,t,.693,s===1?shoot:lawn,s*.5)
    if(j===2||j===1&&f<0){
     wire(u,v,t,u-.055,v-.321,t+.077,.048,wood)
     orb(wood,u-.055,v-.314,t+.092,.279,.362,.239)
     taper(chestnut,u-.055,v-.21,t+.092,.323,.171,.271)
     orb(milk,u-.092,v-.363,t+.205,.07,.076,.059)
    }
   }else if(autumn){
    for(let m=-2;m<=2;m++){
     const a=m*.793
     point(m===0?gold:j%2?leafRed:persimmon,u+.144*sin(a),v+.144*cos(a),t+.066,.221,.426,.187,0,-.147,-a)
    }
    wire(u,v,t+.183,u+.069,v-.212,t+.171,.057,wood)
   }else if(town){
    bloom(u,v,t,.124,j%2?milk:cream)
    if(j<3)tip(u+.202,v+.111,t,.824,lawn,.589)
   }else{
    for(let m=0;m<3;m++){
     const a=m*2.09
     orb([gold,leafRed,milk][m],u+.229*sin(a),v+.233*cos(a),t+.088,.119,.273,.084,0,0,.473+m*1.701)
    }
   }
  }
  if(!detail)return
  if(town||forest&&i%4===0){
   const x=R*.727*f,y=.52*h,z=.77*R
   wire(x,y+.082,z,x,y-.438,z,.045,wood)
   glow(town?leafRed:gold,x,y-.402,z,.355,.482,.342)
   for(let m of [-1,1])cir(gold,x,y-.402+.189*m,z,.283,.066,.251)
   point(leafRed,x,y-.762,z,.143,.311,.149)
  }
  if(d===11){
   const y=.895*h+.263*R
   orb(leafRed,.014,y,.139,.67,.719,.67)
   wire(0,y+.26,.143,.204*f,y+.613,.121,.091,cedar)
   tip(.248*f,y+.516,.148,1.121,lawn,-f*.336)
   orb(milk,-.154,y+.12,.421,.117,.112,.103)
  }
 }
 function coral(h,i){
  const salt=i%2===1,kind=i%3
  for(let j=-2;j<=2;j++){
   const r=.972-.126*Math.abs(j),x=Math.sin(j*.823)*1.101,z=Math.sin(j*3.217+i)*.293
   const y=r*h*(.698+.224*sin(i*2.536+j))
   const c=[cherry,leafRed,persimmon][(kind+j+3)%3]
   const a=[x*.615,y*.408,z*.56]
   wire(.113*j,.174,0,...a,.243,c)
   wire(...a,x,y*.667,z,.233,c)
   wire(x,y*.646,z,x+.047,y,z,.213,c)
   orb(c,x,y*.664,z,.29,.358,.309)
   for(let s of L){
    const u=x+s*.276,v=y+.14,shell=salt?petal:cream
    wire(x,y*.841,z,u,v-.25,z-.137,.157,c)
    wire(u,v-.25,z-.137,u,v+.061,z-.166,.138,c)
    glow(shell,u,v,z-.171,.225,.292,.235)
   }
   orb(salt?petal:gold,x+.047,y+.027,z,.263,.289,.257)
   if(detail&&j%2){
    glow(milk,x+.245,y+.429,z,.212)
    glow(ice,x+.121,y+.684,z+.054,.107)
   }
  }
  for(const j of [-1,0,1]){
   orb(sea,j*.391,.236,.146,.811,.539,.762)
   if(!detail)continue
   for(let m=0;m<3;m++)leaf(m%2?mint:bay,.482*j+(m-1)*.136,.669,.251,.198,.814,.226,-.309,-.117,-.521*(m-1))
   orb(milk,j*.472,.33,.511,.286,.297,.268)
  }
 }
 function canes(h,i){
  for(let j=-1;j<=1;j++){
   const H=h*(j?.81+.081*sin(i*1.977+j*3):1.032),tip=j===0?1:-1
   at(j*.452,0,(j%2)*.128,()=>{
    const thin=.349+.031*(i%3)
    for(let l=0;l<5;l++){
     const y=H*(l+.5)/5
     cir(tip===1?'#8cc72d':'#5dac4c',0,y,0,thin,H*.2,thin)
     cir(l%2?jade:'#497e2f',0,H*l*.2,0,thin+.049,.119,thin+.049)
     if(detail)box(shoot,-.07,y,.177,.095,H*.171,.053)
    }
    for(let s of L){
     const y=H*(j===s?.82:.66),u=s*.652
     wire(0,y-.103,0,u,y+.41,.083,.083,jade)
     for(let l=0;l<(detail?4:2);l++){
      const a=(l-1.7)*.641
      const x=u*(.731+.472*cos(a))
      leaf(l%2?shoot:bay,x,y+.376+.326*sin(a),.132*l,.263,.849,.211,0,.332,-s*(1.531-a))
     }
    }
    leaf(lawn,.068,H-.01,.017,.391,.579,.391)
   },0,.104,-j*.11)
  }
  for(let j of L)tuft(.534*j,.58,jade,milk)
  if(!detail)return
  for(let j=0;j<2;j++){
   const u=(i%2?.374:-.374)+.23*j,z=.505*j
   cone(wood,u,.461,z,.42,.822,.431)
   for(let l=0;l<2;l++)cone(l?lawn:honey,u,.245+.15*l,z,.499-l*.123,.328,.433-l*.102)
  }
 }
 function lanternTree(h,i){
  const scale=h*(i%2?.91:.843)
  const dark='#32286b',sun='#ff66b2'
  for(let m=0;m<3;m++){
   const span=(2.17-m*.599)*Math.min(1,h/4)+.261
   cir(m===1?bright:dark,0,.137+m*.182,0,span,.193,span*.91)
  }
  cir(dark,0,.182+scale*.29,0,.703,scale*.58,.702)
  for(let j=-1;j<=1;j++){
   const y=(j===0?.821:.469)*scale+.176,x=j*.788
   const c=j===0?sun:(j+i)%2===0?gold:river
   const r=j?.716:.996
   wire(0,.388,0,x,y,0,.19,navy)
   point(dark,x,y,0,r*1.136,r*1.891,r)
   part('ou',c,x,y,.114,r,r*1.709,r)
   point(dark,x,y,.301,r*.731,r*1.13,r*.719)
   glitter(x,y,.68*r,r*.85,ice)
   if(!detail)continue
   for(let j of L)part('bu',ice,x+.23*r*j,y+.261*r,.332*r,.046,.438*r,.039,0,0,j*.569)
   glow(j?ice:cream,x,y+r*.985,.07,.133)
  }
 }
 function cloud(h,i){
  const width=Math.min(1.27,h*.331)
  const tint=i%2?lilac:fog
  for(let j=0;j<5;j++){
   const u=.214*sin(i+j*1.461)
   taper(j%2?tint:deep,u,h*(.09+.128*j),-.091,.448,.198*h,.482)
  }
  for(let j=-1;j<2;j++){
   const x=j*width*.72
   const y=h*(.684-.074*Math.abs(j))
   const r=width*(j?1.08:1.367)
   orb(tint,x,y-.148,.152,r,r*.852,r)
   orb(milk,x-.096,y+.052,.133,r,r*.837,r)
   if(detail)orb('#fff4eb',x+.197,y-.068,.146+r*.279,r*.802,r*.731,r*.795)
   if(!detail)continue
   wire(x,y,.421,x,y-.977-.165*j,.444,.046,gold)
   const c=j===0?gold:j<0?cherry:ice
   point(c,x,y-1.076-.165*j,.446,.368,.627,.333)
   glitter(x,y-1.061-.165*j,.612,.35,cream)
  }
  const x=(i%2===0?1:-1)*.116,y=.682*h+width*.68
  point(honey,x,y,.249,width*.619,width*1.06,.521)
  point(gold,x,y+.056,.32,width*.611,width*1.047,.541)
  glitter(x-.066,y+.069,.621,.336,milk)
  for(const j of [-1,0,1])orb(j?fog:milk,j*.472,.229,.127,.973,.567,.734)
 }
 function ember(h,i){
  const s=i%2?.915:1.035
  for(let j=-1;j<=1;j++){
   const y=h*(j?.292:.376)*s,x=.529*j
   point(coal,x,y,0,1.373,2.124*y,1.316,0,.345,-j*.231)
   point(roof,x,y,.142,1.183,1.864*y,1.253,0,.127,-j*.231)
   point(ink,x,y,.251,.826,1.771*y,1.239,0,.135,-j*.231)
   part('ou',j?persimmon:gold,x,y,.372,.427,1.415*y,1.142,0,.091,-j*.231)
   if(detail)part('ou',cream,x-.047,y+.081,.462,.113,.977*y,.981,0,.091,-j*.231)
  }
  for(let j=-2;j<=2;j++)leaf(j%2?coal:deep,.372*j,.247,.47,.742,.553,.587,0,.17*j)
  if(detail){
   for(const m of L)glow(honey,m*.511,.384,.773,.196)
   const y=.836*h*s
   for(let j=-1;j<2;j++){
    part('ou',j?leafRed:honey,j*.201,y+.076,0,.471,j?.716:1.157,.457,0,0,-.324*j+.219)
    if(j!==0)glitter(j*.442,y+.421,.217,.206,gold)
   }
   part('ou',cream,0,y,.196,.321,.643,.358,0,0,-.216)
  }
 }
 function tree(x,z,h,i,perch=false){
  // Prune the lower whorl when this root has a visiting friend. Leave
  // the same surveyed trunk and a clear line of sight to the face.
  const s=perch?(x<20?1:-1):0
  shield(x,z,1.7,h+.47,()=>at(x-s*.193,0,z-(perch?.213:0),()=>{
   h*=.965+.083*sin(i*2.614+d*.713)
   const face=i%2?-1:1
   if(d===7||d===6||d===8||d===10||d===11){
    roots(h,i,d===6||d===10)
    if(d===7||d===6&&i%3===1)pine(h,i,d===7,perch)
    else grove(h,i)
   }else if(d===9)coral(h,i)
   else if(d===12)canes(h,i)
   else if(d===13)lanternTree(h,i)
   else if(d===14)cloud(h,i)
   else ember(h,i)
   const stone=d===7||d===14
   if(stone){
    orb(milk,0,.088,0,2.141,.358,1.726)
    for(let j of L)orb(d===7?'#a9ddef':fog,.413*j,.194,.541,.406,.224,.345)
   }
   if(!detail||d===9||d===15||d===13||stone)return
   for(let j of [0,1])tuft(face*(.572+j*.206),.542-.156*j,d===10?honey:lawn,j?milk:0)
  },perch?-.237:0,0,s*.092,perch?.877:1))
 }

 // Rock pools, railway arches, neon buildings and floating gardens give
 // the north shore its own profile. Their foundations are beyond z=0.
 function horizon(){
  const found=fieldCount(fieldPaths[d-6])
  const awake=found===3
  const city=d===8||d===13
  const foundation=(x,z,r,b,t)=>{
   cir('#91e2dd',x,-.597,z,r*1.126,.181,r*.716)
   taper(b,x,-.251,z,r*1.073,.781,r*.66,0,.035)
   cir(t,x,.079,z,r*.838,.214,r*.544)
  }
  if(city){
   const neon=d===13
   for(let i=-1;i<=15;i++){
    const x=-2.17+i*3.184,z=-3.674+.574*sin(i*1.257)
    const w=2.262+.544*sin(i*1.713),h=3.638+3.619*cos(i*1.33)**2
    const c=(neon?[navy,dusk,'#54459e','#894f94']:['#de7451','#af4854','#c7563c','#f9984a'])[(i+5)%4]
    const q=(neon?[ice,'#ff88a1',mint,gold]:['#ffbb60',cream,'#ffe9bd',gold])[(i+4)%4]
    box(deep,x,-.479,z,w+.661,.52,3.111)
    box(c,x,h*.442-.096,z,w,h*.96,2.96)
    box(deep,x,h*.934,z,w+.119,.241,3.093)
    box(roof,x,h*.983,z,w*.721,.397,1.963)
    for(let j=0;j<h-1.053;j+=.855)for(let k=0;k<(neon?1:2);k++){
     const on=neon||sin(j*2.951+i*1.21+k)>.16
     const u=x+(neon?0:(k-.5)*w*.493)
     part(lit&&on?'bu':'b',on?q:deep,u,j+.647,z+1.519,w*(neon?.72:.338),neon?.214:.511,.096)
     if(!neon)box(cream,u,j+.384,z+1.556,w*.383,.103,.119)
    }
    if(i%3===0){
     wire(x,h,z,x,h+1.437,z,.091,ink)
     glow(leafRed,x,h+1.489,z,.211)
     if(neon)for(let j=0;j<3;j++)part('bu',j%2?mint:cherry,x-w*.53,h*.582-j*.319,z+1.077,.46,.103,.963)
    }else if(neon){
     part('bu',q,x-.454*w,h*.453,z+1.499,.099,h*.836,.111)
     part('bu',q,x,h*.872,z+1.469,w*.96,.113,.134)
    }else if(i%2===0){
     for(let j of L){
      wire(x,h,z+1.696,x+j*w*.631,h-.121,z+1.696,.233,jade)
      orb(gold,x+j*w*.603,h-.118,z+1.698,.214,.221,.216)
     }
    }
   }
   return
  }
  if(d===7||d===15){
   const winter=d===7
   for(let i=0;i<13;i++){
    const x=-2.176+i*3.693,z=-4.477+.613*cos(i*1.428)
    const high=2.801+3.496*cos(i*.917+.167)**2,H=high+1.47
    const v=i%2===1?(winter?sea:coal):deep
    if(i===1||i===7||i===11)continue
    foundation(x,z,6.223,v,winter?ice:plum)
    if(winter){
     cone(i%2?'#2499ce':'#557dd2',x,high*.417,z,6.249,H,5.542,0,.237)
     for(let j=-1;j<=1;j++){
      const y=high*(.684+.081*cos(i+j*2)),t=1.842-.337*Math.abs(j)
      point(j===0?ice:'#78c4ee',x+j*1.189,high*.369,z+1.073,t,high*.847,t,.371,0,j*.164)
      cone(milk,x+j*.47,y+.567,z,2.592,high*.334+.529,3.023,.172,.22,-j*.334)
     }
     for(let q=0;q<4;q++)leaf(q%2?ice:milk,x-1.683+1.087*q,.356,z+1.132,.944,.941+.661*cos(q*2.31),1.012)
    }else{
     for(let j=-1;j<=1;j++){
      const y=high*(.768-.193*j*j+.064*j)
      taper(j<0?coal:v,x+1.225*j,y*.49,z,3.092,y,2.933,.022,.138,-.071*j)
      cir(leafRed,x+1.225*j,y-.074,z,2.138,.282,2.042)
      part('cu',j?persimmon:gold,x+1.225*j,y+.091,z,1.881,.084,1.991)
      for(let m=0;m<2;m++)part('bu',m?gold:leafRed,x+1.225*j+.176*m,y*(.68-.142*m),z+1.172+.072*m,m?.133:.367,y*.498,.119,.094,.154,.16)
     }
     for(let m=0;m<2;m++)glitter(x+.327*cos(i+m),high*.791+.467*m,z,.297,m?gold:honey)
    }
   }
   return
  }
  if(d===9){
   for(let i=0;i<9;i++){
    const x=-2+i*5.647,z=-3.928+sin(i*1.82)
    foundation(x,z,6.099,sea,'#ffdf92')
    for(let j=-1;j<=1;j++){
     const h=1.768+.611*cos(i+.213+j*3.211),u=x+j*1.21
     const c=[river,peach,i%2?mint:cherry][j+1]
     for(let m of L){
      wire(u,.27,z,u+.482*m,h*.844,z,.274,c)
      orb(c,u+.474*m,h*.826,z,.468,.763,.592)
      orb(cream,u+.505*m,h+.059,z+.08,.291,.317,.337)
     }
     orb(mint,u,.437,z+.777,1.041,.692,1.086)
    }
    if(i%3===0)for(let s of L)glow(ice,x+s*.932,2.162+.78*s,z,.409)
   }
   return
  }
  if(d===14){
   for(let i=0;i<9;i++){
    const x=-2.614+i*5.72,z=-3.71+.716*sin(i*2.31),y=1.616+1.631*sin(i*1.837)
    const swatch=i%2?lilac:fog
    for(let n=-1;n<=1;n++){
     const h=y+(n?.391:1.044)
     orb(swatch,x+1.546*n,h,z,3.018,2.177,2.412)
     orb(milk,x+1.512*n,h+.395,z+.126,3.051,2.084,2.433)
     if(n===0&&i%2===1){
      point(bright,x,h+1.863,z,.893,2.18,.83)
      glitter(x,h+1.929,z+.398,.742,cream)
     }
    }
    wire(x,y-.221,z,x,y-1.518,z,.072,gold)
    point(gold,x,y-1.552,z,.431,.781,.459)
   }
   return
  }
  if(d===10)return mapleViaduct(k,w)
  const sweet=d===11,reeds=d===12
  for(let i=0;i<14;i++){
   const x=-2.338+3.427*i,z=-3.31+.41*cos(i*1.51)
   const h=2.813+2.252*cos(i*1.171)**2
   if(i===3||i===10)continue
   foundation(x,z,5.661,sweet?chestnut:jade,sweet?cream:lawn)
   if(reeds){
    for(let l of [-1,0,1]){
     const u=x+l*.833,y=h*(.598+.291*sin(i+l))
     cir(l===0?jade:lawn,u,y*.567,z,.509,y*1.153,.496)
     for(let v=0;v<4;v++)cir(l?shoot:mint,u,.362+v*y*.236,z,.591,.118,.597)
     for(let j of L)tip(u+j*.389,y+.16,z+.144,2.841,j===1?shoot:bay,-j*.47)
    }
   }else if(sweet){
    const c=i%2?petal:mint
    cir(wood,x,.923,z,.641,1.717,.62)
    const y=1.25+h*.328
    orb(c,x,y,z,3.007,h*.932,2.306)
    orb(milk,x-.136,y+.376,z+.058,2.894,h*.723,2.342)
    for(let j=-2;j<=2;j++){
     const a=j*.613
     orb(j%2?bright:leafRed,x+1.193*sin(a),y+.492+.319*j,z+.945*cos(a),.31,.197,.401)
    }
   }else{
    taper(tea,x,h*.304,z,.75,h*.619,.772)
    for(let j of [-1,1,0]){
     const u=x+1.236*j,v=h*(j?.585:.851)
     leaf(j?jade:bay,u,v,z,3.073,2.554,2.827)
     leaf(j===0?shoot:i%2?lawn:'#43ad56',u-.147,v+.391,z+.123,3.007,2.366,2.757)
     if(j)glow(gold,u,v-.537,z+1.171,.251)
    }
   }
  }
 }
 return {tree,horizon}
}

// On a repaired railway, three linked electric cars shuttle along the
// viaduct together. Distance also drives the wheel markings. A pause at
// each end and a cosine departure give the cars time to reverse.
function mapleJourney(t,fixed,repaired){
 const p=(t%24+24)%24,u=p%12
 const k=fixed||!repaired?0:Math.min(1,Math.max(0,(u-1)/10))
 const run=fixed||!repaired?0:p>=12?1-k:k
 const x=5.741+28.518*(.5-.5*Math.cos(Math.PI*run))
 return {x,angle:-(x-5.741)/.219}
}
function mapleViaduct(k,w){
 const {part,box,cir,at,orb,wire}=k
 const repaired=worldClear(w.rooms[1]),dark=k.dusk===2
 const black='#332839',iron='#6b4e52',teal='#12736c',milk='#fff8d4',red='#df4342',amber='#ffac32',bright='#ffec7e',clay='#c57141',lilac='#acf0fc'
 const z=-.972,y=1.192
 for(let i=-1;i<12;i++){
  const x=i*4.08
  box(iron,x,-.028,z,.734,1.482,1.379)
  box(clay,x,.341,z,.543,1.164,1.44)
  box(iron,x,.787,z,4.089,.418,1.614)
  for(const s of [-1,1]){
   wire(x,.014,z+.315,x+s*.971,.731,z+.315,.317,'#e48a4d')
   box(black,x,1.122,z+.441*s,4.102,.133,.137)
   box(amber,x+s*.547,.77,z+.843,.076,.17,.058)
  }
  box(red,x,.911,z+.737,4.132,.126,.267)
 }
 // The contact shoe meets this wire throughout the journey.
 const railhead=y+.311+2.149+.049
 box(black,20,railhead+.016,z,46.257,.041,.048)
 for(let i=0;i<=5;i++){
  const x=i*8.16
  box(iron,x,2.325,z-.616,.147,2.783,.146)
  box(black,x,railhead+.135,z-.289,.162,.217,.909)
  wire(x,railhead-.486,z-.616,x,railhead+.107,z-.07,.071,iron)
 }
 const lamp=repaired?'#58ffd8':'#ff494c'
 for(const u of [.488,39.512]){
  box(black,u,1.94,z,.149,1.821,.186)
  box(iron,u,2.613,z,.652,1.081,.298)
  for(const s of [1,-1])part('su',(s<0)===!!repaired?lamp:black,u,2.614+.239*s,z+.181,.361,.364,.197)
 }
 const hero=mapleJourney(0,true,repaired)
 const drive=(offset,h,depth,paint,rotate=false)=>{
  const home=hero.x+offset
  if(!k.pivotAt)return at(home,h,depth,paint)
  k.pivotAt(home,h,depth,paint,(g,t,calm)=>{
   const p=mapleJourney(t,calm,repaired)
   g.position.x=p.x+offset
   if(rotate)g.rotation.z=p.angle
  })
 }
 const ticket=fieldPaths[4].notes.map(observed)
 for(let j=-1;j<=1;j++){
  const x=j*2.951
  for(let s of [-1,1]){
   drive(x+s*.881,y+.219,z+.558,()=>{
    cir(black,0,0,0,.442,.24,.441,Math.PI/2)
    cir(amber,0,0,.138,.218,.078,.222,Math.PI/2)
    box(milk,0,.098,.161,.069,.181,.058)
   },true)
  }
  drive(x,y+.311,z,()=>{
   if(j<1)box(iron,1.512,.111,0,.846,.171,.34)
   box(black,0,.054,0,2.794,.232,1.22)
   box(j===0?teal:red,0,.716,0,2.724,1.273,1.264)
   box(milk,0,.422,.621,2.692,.127,.071)
   box(iron,0,1.441,0,2.858,.249,1.427)
   box(milk,0,1.57,0,2.632,.121,1.211)
   for(let s of [-1,1])box(j===0?teal:red,s*1.083,1.631,0,.142,.071,1.225)
   if(j)for(let i=0;i<3;i++)box(iron,-.281+i*.281,1.666,-.013,.136,.08,.492)
   if(!j){
    for(let i of [-1,1]){
     wire(0,1.621,0,i*.323,1.905,0,.087,black)
     wire(i*.323,1.905,0,0,2.138,0,.089,black)
    }
    box(black,0,2.149,0,1.277,.099,.122)
   }else{
    part('su',repaired?bright:lilac,1.143*j,.346,.68,.238,.237,.086)
    box(black,1.33*j,.947,0,.137,.617,1.088)
   }
   for(let u=-1;u<=1;u++){
    const v=u*.814
    box(black,v,.929,.644,.792,.711,.067)
    part(dark&&repaired?'bu':'b',dark&&repaired?bright:lilac,v,.918,.674,.681,.613,.043)
    if(u===0&&ticket[j+1]){
     // Fawn spots, a chipmunk stripe and the owl's pale spectacles.
     const fur=['#b35f2a','#ee9136','#814357'][j+1]
     orb(fur,v,.903,.737,.568,.54,.215)
     for(const q of [-1,1]){
      if(j<0){
       orb(fur,v+q*.235,1.087,.745,.218,.122,.174,0,0,q*.618)
       box(amber,v+q*.127,1.183,.747,.059,.249,.085,0,0,-q*.336)
      }else if(j===0){
       orb(fur,v+q*.22,1.103,.762,.202,.193,.174)
       orb(milk,v+q*.221,1.108,.831,.118,.104,.075)
      }else{
       part('p',fur,v+q*.181,1.126,.759,.18,.219,.14,0,0,-q*.341)
       orb(milk,v+q*.112,.946,.827,.237,.26,.093)
      }
      orb(black,v+.12*q,.935,.882,j>0?.133:.077,.123,.062)
     }
     if(j<0)for(let i=-1;i<=1;i++)orb(milk,v+i*.108,1.068+(i?0:.06),.837,.074,.092,.055)
     else if(!j)box(iron,v,1.064,.836,.078,.233,.06)
     if(j===1)part('o',amber,v,.844,.916,.151,.162,.161)
     else{
      orb(milk,v,.782,.846,.311,.14,.071)
      orb(black,v,.816,.881,.093,.071,.064)
     }
    }else box(milk,v-.126,1.061,.701,.162,.293,.049,0,0,-.469)
   }
  })
 }
}
