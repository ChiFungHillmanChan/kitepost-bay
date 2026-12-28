// The deck rail marks the edge of the playable floor. These scenes live
// out on the water and deliberately have no door-like signs or walk tiles.
const workYard=(()=>{
 const sky='#78daee',sea='#1988b3',deep='#16477a',wave='#96f4e1',lime='#aadc4c',fern='#5eb53c',pine='#258558',jade='#119893',rust='#ad4730',rose='#d83755',pink='#ff91a0',orange='#fc833e',grape='#ab6bdd',wheat='#ffce5b',rope='#ef9f53',sides=[-1,1],tau=2*Math.PI,half=Math.PI/2
 const moving=(...x)=>workroomArt.motion(...x)
 function borders(k,room){
  const {box,cir,part,orb,leaf,at,wire,milk,wood,cedar,cream,red,gold}=k
  const rounded=(c,x,y,z,w,h,d,a=0,b=0,g=0)=>part('q',c,x,y,z,w,h,d,a,b,g)
  const puff=(c,x,y,z,d)=>orb(c,x,y,z,d,d,d)
  const stem=(x,y,z,col)=>{
   for(let j=0;j<5;j++)orb(col,x+.131*Math.sin(j*1.257),y,z+.133*Math.cos(j*1.257),.231,.174,.227)
   puff(gold,x,y+.067,z,.169)
  }
  function bed(sign,paint,long=false){
   const x=20+sign*8.578
   for(let j=0;j<4;j++){
    const w=[6.406,6,4.972,long?3.756:3.235][j],z=11.1+j*2.529
    cir(wave,x,-.931,z,w+.698,.114,w+1.681)
    cir('#e9b064',x,-.773,z,w,.493,w+.888)
    cir('#f6d387',x,-.559,z,w-.085,.195,w+.691)
    cir(lime,x,-.437,z,w-.222,.153,w+.548)
    cir('#8ecc48',x,-.386,z,w-.415,.099,w+.307)
    for(let a=0;a<4;a++){
     const u=x+sign*w*(.379-.047*a),v=z-.737+a*.502
     orb(a%2?fern:pine,u,-.023,v,.831,.701,.682)
     if((j+a)%2===0)stem(a?paint:milk,u,.331,v,j)
    }
   }
  }
  function piles(x,z,d){
   const n=Math.ceil(d/1.492)
   for(let s of sides)for(let j=0;j<n;j++){
    const u=x+1.131*s,v=z-d*.396+.792*d*j/(n-1)
    cir(wood,u,-.271,v,.421,1.453,.429)
    cir('#f2b567',u,.463,v,.403,.068,.411)
    cir(cedar,u,.509,v,.209,.046,.221)
    for(let a of [.13,.25])cir(cream,u,a,v,.45,.073,.45)
   }
   box(cedar,x,-.465,z,2.707,.427,d+.079)
   for(let j=0;j<2*n;j++){
    const w=d*.5/n
    box(j%2?'#da8240':'#f8ae69',x,-.186,z-d*.5+w*(j+.5),2.682,.177,w-.051)
   }
  }
  function parcel(x,z,t,n=0){
   at(x,-.067,z,()=>{
    const c=[red,deep,pine][n]
    rounded('#e5934d',0,.379,0,.977,.795,.778)
    box(c,0,.385,0,.126,.821,.81)
    box(c,0,.363,0,.999,.151,.786)
    box(cream,.301,.384,.4,.248,.195,.023)
    box(cream,0,.791,0,.982,.034,.132)
    for(let s of sides)orb(c,s*.112,.912,0,.267,.236,.157,0,0,.31*s)
   },0,t)
  }
  function post(s){
   const x=20+9.521*s,z=s<0?14.713:14.01,accent=s<0?red:sea,boat=20+12.302*s
   piles(x,z,6.711)
   const lineY=.643
   wire(x,1.721,z-1.728,x,2.744,z-1.728,.305,cedar)
   cir(wood,x,1.212,z-1.743,.312,2.744,.312)
   cir(cream,x,2.503,z-1.743,.34,.254,.344)
   puff(gold,x,2.807,z-1.743,.414)
   for(let v of [-.147,.162])wire(x,.16,z+v-1.726,x-.506*s,.811,z+v-1.73,.112,wood)
   for(let j=0;j<2;j++)parcel(x+s*(.251-j*.663),z+1.741-j*1.160,s*(j?.241:-.068),j+Number(s>0))
   for(let [j,c] of [milk,red].entries()){
    const h=.376+j*.364
    rounded(c,x,.126+h,z-1.739,.93,.329,.947)
   }
   for(let j=0;j<3;j++){
    const q=x+(.78+j*.064)*s
    cir(j%2===0?cream:accent,q,.039+j*.385,z-2.569,.488,.369,.488)
   }
   // Airmail launch. Bow and cabin lean together around the waterline.
   moving(k,boat,-.74,z,()=>{
    orb(deep,0,.064,0,2.442,.944,5.197)
    orb(accent,0,.228,0,2.476,1.034,5.227)
    orb(cream,0,.477,.02,2.327,.712,4.881)
    rounded(milk,0,.981,-.3,1.642,1.214,2.283)
    rounded(deep,0,1.366,-.308,1.66,.611,2.301)
    rounded(accent,0,1.798,-.317,1.928,.324,2.736)
    box(sky,0,1.357,.861,1.491,.417,.036)
    for(let s of sides){
     box(milk,s*.258,1.375,.897,.092,.577,.058)
     for(let j=0;j<3;j++)box(cream,s*.841,1.351,.271-j*.66,.043,.629,.117)
     for(let j=-1;j<=1;j++){
      const X=1.139*s
      cir(deep,X,.621,j*.979,.454,.103,.452,0,0,half)
      cir(cream,X+ .062*s,.621,j*.979,.324,.131,.324,0,0,half)
     }
     wire(s*.966,.708,.871,s*.523,1.142,1.93,.063,gold)
     wire(s*.523,1.142,1.93,0,1.173,2.164,.067,gold)
     cir(cedar,s*.519,.861,1.932,.078,.626,.074)
    }
    cir(deep,0,2.201,-1.141,.46,.721,.465)
    cir(cream,0,2.282,-1.141,.473,.213,.473)
    cir(cedar,0,2.532,-1.141,.554,.148,.557)
    // An envelope insignia on the roof and at the bow.
    for(const [y,h] of [[1.996,-.101],[.899,1.46]])at(0,y,h,()=>{
     box(milk,0,0,0,1.195,.063,.793)
     for(let a of sides)wire(0,.04,.03,.559*a,.04,-.361,.057,accent)
     puff(gold,0,.061,.025,.164)
    },0,.082)
    for(let j=-1;j<=1;j++){
     const u=j*.538
     orb(wave,u,-.188,2.66-.238*j*j,1.098,.064,.463)
     orb(milk,u,-.124,2.546-.238*j*j,.737,.057,.179)
    }
   },(g,t)=>{
    g.position.y=-.749+.121*Math.sin(1.776*t+s)
    g.rotation.x=.044*Math.sin(t*1.311+s)
    g.rotation.y=-s*.109
    g.rotation.z=.063*Math.cos(t*1.476+s)
   })
   for(let side of sides){
    const a=x+s*1.12
    wire(a,lineY-.236,z+side*1.375,a+s*.704,lineY-.331,z+side*1.112,.076,cedar)
   }
  }
  const orchard=(x,z,s,grow,fruit)=>{
   at(x,-.421,z,()=>{
    cir(cedar,0,.866,0,.421,1.83,.428)
    for(let s of sides)wire(0,.919,0,.767*s,2.034,.061,.181,wood)
    leaf('#408c48',0,1.981,0,2.482,2.037,2.178)
    for(let j=-1;j<=1;j++){
     const u=.66*j,h=2.551-j*j*.346
     orb(!fruit?[pink,'#ffbdad','#fa95b9'][j+1]:j===0?lime:fern,u,h,0,1.586,1.975,1.884)
     if(fruit){
      for(let a=0;a<=1;a++){
       const X=u+j*.196*(a-.5),Y=h+.374-a*.747,Z=.826-.056*a
       puff(grow?red:orange,X,Y,Z,.408)
       puff(grow?'#ffad81':pink,X-.065,Y+.103,Z+.148,.117)
       leaf(pine,X+.093,Y+.205,Z,.303,.141,.164,0,0,.416)
      }
     }else{
      for(let v of [-.371,.386])stem(u+v,h,.901,milk)
     }
    }
    for(let j=-1;j<=1;j++)orb(fruit?lime:'#ffd1de',j*.382,3.024-j*j*.231,.161,1.013,1.14,1.233)
   },0,.19*s,0,.93+.07*grow)
  }
  function bakery(s){
   bed(s,pink,true)
   const u=20+10.003*s
   orchard(u,14.754,s,1,1)
   if(s<0){
    // The blades, brass hub and spar ends share the same axle.
    part('t',cream,u,1.193,10.868,2.719,3.337,2.684)
    part('p',rose,u,3.477,10.868,2.748,1.584,2.741)
    cir(red,u,2.804,10.868,2.756,.191,2.771)
    cir(rose,u,.114,10.868,2.617,.203,2.609)
    for(let j of [1,2,3,4])at(u,1.232,10.866,()=>{
     rounded(rust,0,0,1.11,.424,.873,.266)
     box(sky,0,.051,1.239,.341,.589,.076)
    },0,1.279*j-.986)
    moving(k,u,2.211,12.341,()=>{
     for(let j=0;j<4;j++)at(0,0,0,()=>{
      box(cedar,0,.894,0,.109,1.788,.114)
      box(milk,-.218,1.156,0,.426,1.157,.081)
      box(orange,-.213,1.56,.051,.382,.107,.089)
      box(wood,-.395,1.169,.074,.065,1.169,.057)
      for(let j=0;j<3;j++)box(rope,-.216,.657+j*.375,.068,.397,.041,.05)
     },0,0,j*half)
     cir(cedar,0,0,.081,.568,.286,.556,half)
     puff(gold,0,0,.184,.352)
    },(g,t)=>{g.rotation.z=.524-.399*t})
   }else{
    orchard(u,11.379,s,0,1)
    // Mown flour plot with two little straw stacks.
    for(let j=0;j<2;j++){
     const x=20+(j?11.423:11.147)*s,z=12.922-j*1.936
     part('t',wheat,x,.118,z,1.171,1.221,1.17)
     part('p',gold,x,1.091,z,1.46,1.449,1.479)
     cir(wood,x,.105,z,1.011,.152,1.019)
     puff(rope,x,1.699,z,.185)
    }
   }
   for(let j=0;j<3;j++)for(let n=0;n<4;n++){
    const x=20+(9.076+j*.484)*s,z=16.632+n*.661
    for(let a of sides)at(x,.031,z,()=>{
     box(gold,0,.266,0,.063,1.001,.072)
     for(let j=0;j<3;j++)leaf(j%2?wheat:gold,(j%2?1:-1)*.062,.619+.158*j,0,.233,.369,.239,0,0,j%2?-.463:.463)
    },.112*(n%2),.104*j,a*.23)
   }
   for(let j=0;j<3;j++){
    const x=20+(8.681+j*.69)*s
    box(cream,x,.08,19.099,.233,.875,.251)
    part('p',red,x,.596,19.099,.308,.29,.321)
   }
   box(milk,20+9.322*s,.095,19.132,1.683,.261,.202)
  }
  function jobs(s){
   const x=20+10.226*s,z=s===1?11.564:13.968
   bed(s,s===1?grape:wheat,true)
   // The bell tower and the quay wheel are connected by bands around
   // the drive shaft. A rosette appears with each completed profession.
   if(s===1){
    rounded(wood,x,1.574,z,2.212,3.934,2.236)
    box(cream,x,2.046,z,2.319,2.656,2.322)
    for(let j of sides)for(let a of sides){
     box(cedar,x+j*1.106,1.833,z+a*1.106,.161,3.557,.153)
     box(sea,x+j*1.106,.35,z+a*1.106,.258,.83,.266)
    }
    for(let i=0;i<2;i++){
     box(wood,x,i?3.594:.83,z,2.411,.232,2.406)
     box(jade,x,i?3.756:.96,z,2.506,.116,2.547)
    }
    part('p',jade,x,4.459,z,3.403,1.57,3.389)
    part('p',pine,x,4.959,z,1.625,1.046,1.602)
    puff(gold,x,5.514,z,.459)
    for(let u of [0,-half])at(x,2.271,z,()=>{
     const face=(c,diam,b)=>cir(c,0,0,b,diam,.17,diam,half)
     face(wood,1.943,1.174)
     face(deep,1.831,1.248)
     for(let j=0;j<12;j++){
      const a=j*tau/12
      puff(j%3?milk:wheat,.696*Math.sin(a),.696*Math.cos(a),1.342,j%3?.101:.176)
     }
     for(let j of [.528,-.386])wire(0,0,1.341,j,Math.sign(j)*.28,1.354,.094,j>0?gold:cream)
     puff(red,0,0,1.41,.234)
    },0,u)
    for(let j=0;j<3;j++){
     const Z=14.044+1.981*j,u=x-.552*j,h=dutyBook.cases[j].filter(n=>S.jobs?.wins?.[n]).length
     const c=[deep,orange,rose][j]
     part('t',c,u,.047,Z,1.315,.677,1.235,Math.PI)
     rounded(cream,u,.385,Z,1.349,.189,1.172)
     orb(pine,u,.583,Z,1.156,.546,1.05)
     for(let n=-1;n<=1;n++){
      const a=u+.371*n,y=.921-.127*n*n,col=n<h-1?gold:lime
      wire(a,.677,Z,a,y,Z,.091,fern)
      if(col===gold)stem(a,y,Z,c)
      else leaf(col,a,y,Z,.53,.139,.259,0,0,.367*n)
     }
    }
   }else{
    for(let j=-1;j<=1;j++){
     const u=x+.631*j
     box(cedar,u,.962,z, .293,2.675,.292)
     cir(gold,u,2.365,z,.376,.148,.371)
    }
    const gears=[[.037,2.193,1.327,12],[1.157,.833,.553,5],[-1.73,1.046,.771,7],[-.561,3.793,.56,5]]
    for(let [j,[dx,Y,r,n]] of gears.entries()){
     moving(k,x+dx,Y,z+.433,()=>{
      const c=j?orange:gold
      for(let a=0;a<n;a++)at(0,0,0,()=>{
       box(c,0,r*.931,0,.239,.31,.239)
       if(!(a%2))box(wood,0,r*.443,-.096,.093,r*.821,.21)
      },0,0,tau*a/n)
      for(let [h,C] of [wood,c,deep,sea,c].entries()){
       const R=r*[1.836,1.756,1.297,1.113,.511][h]
       cir(C,0,0,.076*h,R,.194,R,half)
      }
      for(let a=0;a<3;a++)box(c,0,0,.312,.119,1.569*r,.121,0,0,tau*a/6)
      puff(cream,0,0,.486,.261)
     },(g,t)=>{g.rotation.z=(j?.319:-.319)*12*t/n+.191*j})
    }
    for(let a of sides){
     const u=x+a*.512
     box(wood,u,.358,17.477,.202,1.394,.226)
     part('p',gold,u,1.177,17.479,.31,.245,.343)
    }
    rounded(cedar,x,.531,17.575,1.608,1.263,.328)
    for(let [j,c] of [sea,orange,rose].entries()){
     const u=x+.487*(j-1),h=dutyBook.cases[j].filter(id=>S.jobs?.wins?.[id]).length
     box(deep,u,.547,17.742,.431,.821,.179)
     for(let n=0;n<3;n++)box(h>n?c:rope,u,.286+.251*n,17.833,.302,.144,.166)
    }
   }
  }
  function home(s){
   const x=20+9.987*s,z=11.231,c=lifeStyle().house?.color||jade
   bed(s,pink,true)
   if(s===1)orchard(x,z,s,1,0)
   else{
    // One pot per bed in the greenhouse. Ripened fruit is visible from
    // the cottage, including a reduced-motion visit.
    const plants=S.club?.beds||[]
    box(wood,x,.317,z,2.492,1.197,3.111)
    rounded(c,x,1.127,z,2.721,.321,3.332)
    for(let j of sides)for(let u of sides){
     box(cream,x+j*1.058,1.817,z+1.364*u,.17,2.787,.163)
     wire(x+j*1.08,3.224,z+1.357*u,x,4.121,z+u*1.357,.122,wood)
    }
    for(let j of sides){
     box('#6fdbd0',x+.616*j,3.754,z,1.689,.171,3.292,0,0,-j*.718)
     for(let u of [-1,0,1])box(milk,x+.637*j,3.806,z+1.554*u,1.772,.126,.123,0,0,-j*.718)
    }
    box(c,x,4.326,z,.163,.163,3.602)
    puff(gold,x,4.42,z+1.717,.277)
    for(let n=-1;n<=1;n++){
     const a=x+n*.691,h=cropStage(plants[n+1]||0),v=z+.912
     part('t',n?red:orange,a,1.56,v,.584,.506,.59,Math.PI)
     cir(cedar,a,1.823,v,.511,.051,.512)
     if(!h)continue
     const y=1.832+.287*h
     wire(a,1.836,v,a,y,v,.069,pine)
     for(let s of sides)leaf(fern,a+.131*s,y-.147,v,.417,.179,.212,0,0,.326*s)
     if(h===3)orb(produceColors[cropKind(plants[n+1])],a,y,v,.388,.459,.427)
     else stem(a,y,v,h===1?pink:milk)
    }
   }
   const v=14.622
   for(let j=0;j<3;j++){
    const X=x-.312*s*j,Z=v+j*1.707
    for(let n of [-1,0,1]){
     const a=X+n*.523,b=Z+n*n*.146
     leaf(j%2?fern:pine,a,.271,b,1.067,.942,1.08)
     for(let c of sides)stem(a+c*.183,.703,b-c*.069,[pink,milk,grape][(j+n+1)%3])
    }
   }
   // Window-box ribbon in the chosen house colour.
   for(let j=0;j<4;j++){
    const a=20+s*(9.041+.322*j),b=18.335-j*1.602
    box(cedar,a,.183,b,.248,1.323,.231)
    part('p',c,a,.94,b,.409,.371,.413)
    if(j)for(let y of [.108,.531])wire(a,y,b,a-s*.322,y,b+1.605,.148,cream)
   }
  }
  for(let s of sides){
   if(room==='post')post(s)
   else if(room==='bakery')bakery(s)
   else if(room==='jobs')jobs(s)
   else home(s)
  }
 }
 return {borders}
})()
