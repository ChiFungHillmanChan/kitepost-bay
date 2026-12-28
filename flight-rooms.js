// Three linked rooms on each island. Shared geometry for the room and
// orthographic pixel renderer. Keep all five stations within their own
// footprints. Silhouettes in the middle are flat inlays, never obstacles.
function flightRoomArt(k,r){
 const {at,orb,box,cir,part,wire,leaf,pivotAt,shield}=k
 const {i,d}=r,v=flightSchool.get(d),up=flightSchool.lit(v,d)
 const tea=d===4,prep=i===1,nest=i===0,bells=i===2
 const sides=[-1,1],tau=2*Math.PI,sin=Math.sin,cos=Math.cos
 const white='#fffdf5',paper='#fff3c5',wine='#713949',gold='#ffb728',butter='#ffe341',bark='#763829',wood='#bf693a',
  ginger='#f7a743',amber='#d46122',brown='#9a4e2b',milk='#ffe4ba',coral='#f35448',rose='#f66886',pink='#ffb8c0',
  jade='#267866',lime='#97cc4a',aqua='#78eeed',blue='#407ccf',sky='#65c8ef',purple='#6b55b9',lilac='#c198f3',night='#392e65'
 const deep=tea?[wine,jade,bark][i]:['#362874','#304681','#553062'][i]
 const accent=tea?[rose,'#16ad85','#fa882b'][i]:[purple,'#21a7cb','#b54aa7'][i]
 const wall=tea?['#ffd494','#ffefb4','#ffbd46'][i]:['#aaa4e8','#82b9ef','#d89ace'][i]
 const inner=tea?['#e7b785','#ffda9a','#ffe68e'][i]:['#ecddf4','#d1f4ff','#fde9df'][i]
 const light=tea?gold:aqua
 const disk=(c,x,y,z,w,h=w,t=.117)=>cir(c,x,y,z,w,t,h,Math.PI/2)
 const pad=(c,x,y,z,w,h)=>cir(c,x,y,z,w,.041,h)
 const diamond=(x,y,z,rad,c=gold)=>{
  part('o',c,x,y,z,rad*.41,rad,rad*.3)
  part('o',c,x,y,z,rad*.97,rad*.35,rad*.32)
  orb(white,x,y,z+rad*.119,rad*.199,rad*.243,rad*.116)
 }
 function bud(x,y,z,size,n=0){
  at(x,y,z,()=>tinyPilots.brooch(k,d,n,light),-.271,0,.15*sin(x*3.51),size)
 }
 function arrow(x,y,z,a,size,c=white){
  at(x,y,z,()=>{
   box(c,0,-.119,0,.168,.63,.105)
   for(const s of sides)wire(0,.443,0,.338*s,.092,0,.164,c)
  },0,0,a,size)
 }
 // Keep Nova's sky visible through the windows. The work lamps stay lit.
 if(k.milk){
  const color=tea?'#43cacf':shorePlots.sky()===2?'#3a4488':shorePlots.sky()===1?'#9b6fab':'#5bd3de'
  box(color,20,-1.498,16,174,.182,174)
  if(S.detail)for(let m=0;m<175;m++){
   const x=20+sin(m*2.391)*(11.21+.154*m),z=16+cos(m*2.391)*(11.21+.154*m)
   box(m%4?'#76e7dd':white,x,-1.338,z,.553+.496*(m%5),.032,.078)
  }
 }
 for(const h of sides){
  const x=20+8.562*h
  for(let m=0;m<6;m++){
   const z=10.309+m*2.106,a=3.674+.131*sin(m*3.67)
   cir(tea?aqua:lilac,x,-1.229,z,a+1,.096,a+1)
   cir(tea?ginger:blue,x,-.773,z,a,.821,a+.158)
   cir(tea?lime:purple,x,-.389,z,a+.046,.166,a+.049)
   if(m%2===1||!S.detail)continue
   const u=x+h*.444
   if(tea){
    cir(bark,u,.252,z,.337,1.312,.331)
    for(let j=0;j<6;j++){
     const R=1.845-(j%3)*.136
     orb(j%2?pink:rose,u+sin(j*tau/6)*.683,1.466+.257*j,z+.343*cos(j*tau/6),R,R,R)
     if(j%2===1)bud(u+sin(j*tau/6)*.68,1.62+.235*j,z+.921,.712)
    }
   }else{
    for(let j of [-1,0,1]){
     const a=2.407-Math.abs(j)*1.062
     part('t',j===0?sky:lilac,u+j*.518,a*.366,z,.731,a,.731,0,0,-j*.266)
     part('p',j?paper:white,u+j*.722,a*.85+.216,z,.578,.637,.578,0,0,-j*.266)
    }
   }
  }
  for(const z of [10.99,15.88,20.765]){
   box(deep,20+h*8.107,.692,z,.482,1.36,.525)
   box(gold,20+h*8.107,1.356,z,.527,.123,.556)
   orb(light,20+h*8.107,1.576,z,.432,.427,.45)
  }
  box(deep,20+h*8.117,.337,16,.242,.679,12.39)
  box(accent,20+h*8.117,.742,16,.361,.245,12.39)
  for(let m=0;m<14;m++)box(m%2?inner:wall,20+h*8.117,.391,10.455+m*.85,.326,.51,.748)
 }
 box(deep,20,-.357,16,16.52,.719,12.51)
 for(let j=0;j<12;j++){
  const z=10.5+j
  box(j%3===1?milk:inner,20,.014,z,16.032,.081,.982)
  for(let m=0;m<4;m++)box(tea?'#edb37b':'#c4b6d9',12.95+m*3.686+j%3*.928,.057,z,.039,.012,.984)
 }
 const lodge=pilotLodge(k,r,{deep,accent,inner,wall,light,paper,milk,wood,bark,wine,gold,blue,night,jade,sky,aqua,pink,rose,coral,butter,white,ginger,amber,lime,lilac,diamond,pad,disk,bud})
 lodge.mat()
 for(let m=0;m<4;m++)box(m%2?ginger:brown,20,.068,21.634+m*.367,3.16,.115,.345)
 box(gold,20,.162,22.74,3.24,.098,.066)
 for(const h of sides){
  box(deep,20+h*4.956,-.079,22.169,6.613,.296,.174)
  for(let j=0;j<6;j++)orb(j%2?light:paper,20+h*(2.13+j*1.069),-.076,22.278,.182,.172,.122)
 }
 // Arched skylights behind the counter.
 box(deep,20,2.939,9.782,16.55,5.938,.352)
 box(wall,20,3.232,9.993,16.019,5.159,.183)
 box(accent,20,5.953,9.972,16.886,.401,.582)
 box(deep,20,6.177,9.972,16.996,.135,.494)
 const backdrop=tea?'#88e0e4':shorePlots.sky()===2?'#232255':shorePlots.sky()===1?'#cd749e':'#517acc'
 if(!lodge.wallView(backdrop))for(let j=0;j<3;j++){
  const x=20+(j-1)*5.213,W=nest&&!j?3.34:3.545,H=3.751
  for(const [l,c] of [deep,accent,paper,backdrop].entries()){
   const a=W-l*.177,b=10.109+l*.064
   disk(c,x,H,b,a,a*.899,.132);box(c,x,(H+1.165)*.5,b,a,H-1.166,.133)
  }
  if(tea){
   for(let m=0;m<5;m++)orb(m%2?white:paper,x+.369*(m-2),4.292+.202*sin(1.52*m+j),10.451,.739,.485,.196)
   for(let m=-1;m<=1;m++){
    orb(m?jade:lime,x+.886*m,2.131-.193*m+.317*j,10.49,1.55,1.682,.251)
    orb(m?lime:jade,x+.804*m,1.72-.196*m+.223*j,10.56,1.417,1.516,.183)
   }
  }else{
   for(let m=0;m<12;m++){
    const u=x+1.192*sin(m*2.421),y=2.122+2.18*(.5+.5*cos(m*4.31))
    diamond(u,y,10.441,.142+(m%4===0?.237:.069),m%3?paper:gold)
   }
   orb(j%2?coral:lilac,x-.337,4.113,10.543,.957,.917,.459)
   cir(j%2?paper:gold,x-.326,4.113,10.539,1.72,.094,1.63,.063,.176,j%2?.571:-.368)
  }
  box(deep,x,3.757,10.683,W-.41,.114,.17)
  for(let s of sides)box(deep,x+s*.623,3.307,10.691,.111,2.995,.168)
  box(deep,x,1.589,10.242,W+.318,.197,.921)
  box(milk,x,1.696,10.242,W+.262,.09,.823)
 }
 for(let j=0;j<4;j++){
  const x=12.026+j*5.319
  box(deep,x,3.079,10.079,.614,6.22,.643)
  box(accent,x,3.312,10.383,.369,5.331,.229)
  for(const y of [1.749,4.863,5.822])box(gold,x,y,10.159,.687,.119,.799)
  if(S.detail&&!bells)for(let m=0;m<4;m++)bud(x+.137*sin(m*3),5.37-.873*m,10.595,.524,(i+m)%3)
 }
 lodge.canopy()
 function table(x,z,w,h,color){
  box(deep,x,.571,z,w-.43,1.102,h-.47)
  box(color,x,.608,z,w-.347,.765,h-.351)
  box(gold,x,1.045,z,w-.141,.25,h-.138)
  box(inner,x,1.214,z,w,.175,h)
  for(let m of sides){
   box(deep,x+w*.217*m,.654,z+h*.5-.129,w*.387,.577,.117)
   box(wall,x+w*.217*m,.652,z+h*.5-.066,w*.347,.418,.084)
   orb(gold,x+w*.217*m,.659,z+h*.5+.012,.206,.186,.137)
  }
 }
 function dispenser(x,z,j){
  lodge.porcelain(x,z,j)
  const h=j?1:-1,c=j?gold:sky,value=j?v.b:v.a,goal=flightSchool.aims(d)[j]
  const ok=value===goal
  cir(deep,x,1.418,z,1.531,.246,1.51)
  cir(c,x,2.495,z,1.325,1.988,1.322)
  // The lower glass shows a rising column against three brass bands.
  cir('#ecfafa',x,2.552,z,1.344,1.891,1.351)
  for(let l=0;l<3;l++){
   const y=1.849+l*.631
   if(value>l)cir(c,x,y,z,1.399,.635,1.399)
   else cir('#a8d7d2',x,y+.083,z,1.371,.023,1.373)
   cir(bark,x,y+.309,z,1.433,.059,1.434)
   const w=x+h*.969
   orb(deep,w,y,z+.222,.428,.441,.421)
   orb(l<goal?c:paper,w,y,z+.288,.372,.405,.36)
   if(l<goal)orb(white,w-.033,y+.078,z+.425,.098,.139,.072)
  }
  box(paper,x-.38,2.373,z+.581,.063,1.275,.047)
  cir(gold,x,3.526,z,1.457,.203,1.46)
  part('t',jade,x,3.738,z,1.282,.338,1.293)
  orb(ok?butter:inner,x,3.996,z,.432,.45,.423)
  wire(x,1.635,z,x,1.635,z+1.116,.174,bark)
  orb(gold,x,1.649,z+1.113,.262,.26,.262)
  box(j?amber:blue,x,1.847,z+.918,.722,.146,.126)
  for(let q=0;q<2;q++)pivotAt(x,1.537,z+1.115,()=>{
   orb(c,0,0,0,.19,.261,.199)
  },(g,t,calm)=>{
   const p=flightSchool.pulse(t,calm)
   const u=p&&(j?p.key==='r':p.key==='l')?(p.u-.223*q)*1.401:-1
   if(u<=0||u>=1){g.scale.setScalar(.00001);return}
   g.position.y=1.538-.71*u*u
   g.position.z=z+1.11+.352*u
   g.scale.setScalar(sin(u*Math.PI))
  })
 }
 function mirror(x,z,j){
  const value=j?v.b:v.a,goal=flightSchool.aims(d)[j],c=j?lilac:butter
  cir(accent,x,1.461,z,1.912,.386,1.796)
  cir(gold,x,1.707,z,1.614,.147,1.489)
  for(let f of sides){
   cir(deep,x+f*1.054,2.237,z,.246,1.914,.24)
   orb(gold,x+f*1.064,2.791,z,.364,.353,.38)
  }
  disk(night,x,2.817,z,2.185,2.17,.456)
  disk(gold,x,2.819,z+.213,1.937,1.936,.236)
  disk(value===goal?'#277977':blue,x,2.821,z+.336,1.741,1.735,.144)
  for(let a=0;a<4;a++){
   const angle=tau*a/4,u=x+sin(angle)*.696,y=2.82+cos(angle)*.694
   if(a===goal)diamond(x+sin(angle)*1.061,2.82+cos(angle)*1.061,z+.501,.409,c)
   orb(a===goal?c:sky,u,y,z+.461,.154,.172,.133)
  }
  pivotAt(x,2.82,z+.495,()=>arrow(0,0,0,0,1.235,white),(g,t,calm)=>{
   const p=flightSchool.pulse(t,calm),on=p&&p.key===(j?'r':'l')
   const m=on?Math.min(1,p.u*1.79):1
   g.rotation.z=-(value-(1-m)**3)*Math.PI/2
  })
  if(value===goal){
   for(let m=0;m<8;m++){
    const f=(m+1)/9
    diamond(x+(20-x)*f,3.831+.621*sin(f*Math.PI),z+.461,.194+.112*sin(Math.PI*f),c)
   }
  }
 }
 function dye(x,z){
  cir(deep,x,1.422,z,2.231,.197,2.235)
  for(let m=0;m<4;m++){
   const a=m*tau/4+.437,c=flightSchool.tones[d-4][m]
   const u=x+.921*cos(a),w=z+.917*sin(a),high=m===v.color?2.074:1.539
   part('t',paper,u,high,w,.839,.628,.814)
   cir(deep,u,high+.29,w,.754,.148,.75)
   cir(c,u,high+.446,w,.711,.199,.714)
   cir(paper,u,high+.617,w,.369,.131,.384)
   if(m===v.color){
    wire(u,1.354,w,u,1.892,w,.223,gold)
    diamond(u,high+.999,w,.537,paper)
   }
  }
  cir(gold,x,2.491,z,.212,2.146,.211)
  const color=flightSchool.tones[d-4][v.color]
  orb(deep,x,3.355,z,1.378,1.397,1.384)
  orb(color,x,3.401,z+.073,1.31,1.35,1.31)
  orb(white,x-.23,3.766,z+.573,.237,.139,.116)
 }
 function locket(x,z){
  for(let j=0;j<3;j++){
   const c=j===v.shape,u=x+.969*(j-1),y=c?3.439:2.324
   cir(deep,u,1.955,z,.146,1.354,.154)
   cir(gold,u,1.413,z,.704,.204,.762)
   wire(u,2.394,z,u,y+.174,z,.137,accent)
   disk(c?gold:deep,u,y,z+.04,c?1.521:.968)
   disk(c?deep:wall,u,y,z+.121,c?1.344:.869)
   bud(u,y,z+.225,c?1.672:.936,j)
  }
 }
 function ringing(x,z,j){
  lodge.pinwheel(x,z,j)
  const c=j?rose:sky
  box(deep,x,1.443,z,2.73,.244,1.893)
  for(const s of sides){
   box(accent,x+s*1.128,2.541,z,.226,2.723,.267)
   box(gold,x+s*1.128,2.266,z,.294,.204,.311)
   orb(gold,x+s*1.128,3.911,z,.351,.359,.362)
  }
  box(deep,x,3.789,z,2.946,.226,.301)
  pivotAt(x,3.723,z,()=>{
   wire(0,0,0,0,-.446,0,.125,gold)
   orb(deep,0,-.644,0,.897,.805,.913)
   part('t',c,0,-.968,0,1.284,1.054,1.279)
   cir(gold,0,-1.406,0,1.437,.248,1.438)
   orb(amber,0,-1.584,0,.432,.451,.433)
   arrow(0,-.957,.622,(j?-1:1)*Math.PI/2,.774,paper)
  },(g,t,calm)=>{
   const p=flightSchool.pulse(t,calm)
   const launch=p?.key==='launch'&&flightSchool.loops[v.last].at(-1)===(j?'R':'L')
   const hit=p&&(p.key===(j?'r':'l')||launch)
   g.rotation.z=hit?.352*(1-p.u)*sin(p.u*22):!calm&&v.ready?.056*sin(t*1.317+j):0
  })
  const marks=Array.from(v.trail).filter(n=>n===(j?'R':'L')).length
  for(let m=0;m<2;m++){
   const u=x+(m-.5)*.573
   orb(deep,u,1.636,z+.816,.443,.366,.353)
   orb(m<marks?butter:paper,u,1.684,z+.878,.34,.293,.327)
  }
 }
 function cradle(x,z){
  for(let j=0;j<3;j++)cir([deep,accent,milk][j],x,1.337+.22*j,z,3.219-j*.298,.317,2.474-j*.195)
  if(prep){
   for(let m=0;m<14;m++){
    const a=m*tau/14,u=x+1.28*sin(a),b=z+.90*cos(a)
    orb(m%2?accent:inner,u,1.804,b,.746,.397,.478,0,a,0)
   }
  }
  if(nest){
   for(let m=0;m<18;m++){
    const a=m*tau/18
    orb(m%2?light:accent,x+1.507*sin(a),1.475,z+1.181*cos(a),.473,.432,.332,0,a,0)
   }
  }
  if(bells){
   const steps=v.trail||(v.mask?flightSchool.loops[v.last]:'')
   for(let m=0;m<4;m++){
    const u=x+(m-1.5)*.858
    box(deep,u,1.647,z+1.273,.852,.74,.167)
    const on=m<steps.length,way=steps[m]
    box(on?(way==='L'?sky:rose):inner,u,1.659,z+1.374,.733,.631,.079)
    if(on)arrow(u,1.676,z+1.457,way==='L'?Math.PI/2:-Math.PI/2,.56,white)
    else orb(accent,u,1.639,z+1.464,.172,.171,.144)
   }
   for(let m=0;m<6;m++){
    const u=x+(m-2.5)*.552
    orb(deep,u,.624,z+1.347,.531,.637,.24)
    const hit=v.mask&(1<<m)
    if(hit)diamond(u,.64,z+1.47,.47,v.last===m?paper:gold)
    else orb(wall,u,.639,z+1.471,.223,.233,.087)
   }
  }
  tinyPilots.mount(k,d,v,false,(t,c)=>tinyPilots.pose(d,v,t,c,false,i))
 }

 function passage(x,z,west){
  const entrance=west?i!==1:i!==2
  if(entrance){
   const c=west?jade:purple
   for(const s of sides){
    const u=x+s*1.042
    box(deep,u,1.351,z,.377,2.633,.513)
    box(c,u,1.47,z+.211,.273,2.181,.187)
    for(const y of [.298,2.274])box(gold,u,y,z,.426,.207,.591)
    orb(light,u,2.933,z,.355,.371,.332)
   }
   box(deep,x,2.644,z,2.73,.372,.689)
   box(accent,x,2.761,z,2.728,.179,.717)
   box(deep,x,1.219,z-.148,1.867,2.483,.215)
   const face=west?(tea?'#3e8257':'#206d88'):(tea?'#ab6249':'#74418b')
   box(face,x,1.359,z,1.656,2.271,.069)
   for(const s of sides){
    for(let j=0;j<3;j++)orb(c,x+s*(.563-j*.157),2.238+.128*j,z+.124,.532,.755-.146*j,.344,0,0,s*.41)
    orb(gold,x+s*.663,1.448,z+.131,.226,.224,.147)
   }
   for(let j=0;j<3;j++)box(j%2?paper:gold,x,.183-.049*j,z+.217+.412*j,2.146+j*.169,.241,.419)
   arrow(x,1.298,.186+z,west?Math.PI/2:-Math.PI/2,1.183,paper)
   bud(x,2.701,z+.383,.994,west?0:1)
  }else{
   table(x,z,2.374,2.166,accent)
   const board=shorePlots.memory(d,i),n=tea&&i===2?4:3
   box(deep,x,2.32,z,2.12,2.11,.297)
   box(wall,x,2.342,z+.161,1.934,1.938,.073)
   const linked=board!=null&&!tea?shorePlots.adjacent(board):[]
   for(let j=0;j<n*n;j++){
    const u=x+1.77*((j%n+.5)/n-.5),y=2.34+1.77*(.5-(Math.floor(j/n)+.5)/n)
    if(tea){
     const t=board==null?(j%n+Math.floor(j/n))%n:+board[j]
     disk(shorePlots.bloom[t],u,y,z+.26,1.321/n)
     disk(gold,u,y,z+.344,.418/n)
    }else diamond(u,y,z+.232,.444,j===board?gold:linked.includes(j)?paper:blue)
   }
  }
 }
 for(let j=0;j<5;j++){
  const [x,z,w,h]=shoreRooms.layout[j]
  shield(x,z,w*.5+.211,j<3?5.238:4.212,()=>{
   if(j>=3)return passage(x,z,j===3)
   lodge.counter(x,z,w,h)
   if(j===1)return cradle(x,z)
   const side=j===2?1:0
   if(prep)return tea?dispenser(x,z,side):mirror(x,z,side)
   if(nest)return side?locket(x,z):dye(x,z)
   ringing(x,z,side)
  })
 }
}

