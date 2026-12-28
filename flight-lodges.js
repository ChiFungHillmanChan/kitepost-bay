// Furnishings for the two flight schools. Furniture hews to the five
// measured footprints in shoreRooms. The central patterns are floor inlays.
function pilotLodge(k,r,paint){
 const {i,d}=r,tea=d===4,prep=i===1,nest=i===0,bells=i===2
 const v=flightSchool.get(d),go=flightSchool.lit(v,d),a=flightSchool.aims(d)
 const {box,cir,orb,at,leaf,part,wire,pivotAt}=k
 const {deep,accent,inner,wall,light,paper,milk,wood,bark,wine,gold,blue,night,jade,sky,aqua,pink,rose,coral,butter,white,ginger,amber,lime,lilac,diamond,pad,disk,bud}=paint
 const tau=2*Math.PI,sin=Math.sin,cos=Math.cos,sides=[-1,1],detail=S.detail
 const plum='#60364c',forest='#136253',mint='#63d8ac',fruit='#ff645d',bronze='#a55334'
 // Compress painted layers into a single shallow rug. Only the pattern,
 // not the courier's feet, should stack up as motifs are added.
 const height=y=>.038+y*.427
 function stitch(x,z,w,h,c=paper){
  for(let m=0;m<2;m++){
   for(let s of sides){
    const j=m?z+h/2*s:z
    const t=m?x:x+w/2*s
    const span=m?w:h,n=Math.round(span/.49),f=span/n
    for(let l=0;l<n;l++)box(c,t+(m?(l+.5-n/2)*f:0),.111,j+(!m?(l+.5-n/2)*f:0),m?f*.62:.073,.013,m?.073:f*.62)
   }
  }
 }
 function hexagon(x,z,s,c){
  for(let j=0;j<6;j++){
   const point=m=>[x+s*cos(m*tau/6),.089,z+s*sin(m*tau/6)]
   wire(...point(j),...point(j+1),.041,c)
  }
 }
 function mat(){
  const box=(c,x,y,z,w,h,b,...q)=>k.box(c,x,height(y),z,w,h*.427,b,...q)
  const orb=(c,x,y,z,w,h,b,...q)=>k.orb(c,x,height(y),z,w,h*.427,b,...q)
  const pad=(c,x,y,z,w,b)=>k.cir(c,x,height(y),z,w,.009,b)
  const at=(x,y,z,draw,...rot)=>k.at(x,height(y)-.038,z,draw,...rot)
  const wire=(x,y,z,u,h,b,w,c)=>k.wire(x,height(y),z,u,height(h),b,w*.606,c)
  const z=17.361
  if(prep&&tea){
   // A woven picnic cloth and a teacup inset into the tile.
   for(const [i,c] of [deep,accent,paper,mint].entries())box(c,20,.083+i*.01,z,7.522-i*.177,.017,4.783-i*.158)
   for(let j=0;j<13;j++)box(j%2?'#a5efb0':'#95e7b5',17.035+.494*j,.127,z,.473,.009,3.857)
   for(let m of sides){
    box(jade,20+m*3.19,.124,z,.287,.018,4.196)
    box(jade,20,.124,z+m*2.03,6.844,.017,.201)
    if(detail)for(let j=0;j<11;j++)box(j%2?milk:deep,20+3.875*m,.093,15.265+j*.417,.409,.044,.171)
   }
   stitch(20,z,7.211,4.535)
   pad(deep,20,.141,z,3.14,2.946)
   pad(paper,20,.147,z,2.946,2.756)
   pad(deep,21.13,.164,z,.968,1.071)
   pad(paper,21.13,.168,z,.747,.808)
   pad(mint,21.13,.177,z,.436,.512)
   pad('#e88b33',20,.175,z,2.307,2.204)
   pad(bark,20,.179,z,2.011,1.934)
   pad('#db742f',20,.195,z,1.795,1.711)
   for(const s of sides)orb(mint,20+s*.286,.224,z+s*.279,.716,.018,.372,0,s*.676)
   for(let side of sides){
    const n=side<0?a[0]:a[1]
    for(let j=0;j<n;j++){
     const x=20+side*2.469,b=z+.797*(j-(n-1)/2)
     pad(deep,x,.147,b,.57,.623);pad(paper,x,.161,b,.496,.547)
     pad((side<0?v.a:v.b)>j?side<0?blue:amber:mint,x,.18,b,.328,.382)
    }
   }
  }else if(bells){
   // Four landing stripes show the order of the bells. The ongoing
   // route takes precedence over the last one they completed.
   const steps=v.trail||(v.mask?flightSchool.loops[v.last]:'')
   for(let [m,c] of [deep,light,paper,tea?'#ec813b':'#665490'].entries()){
    box(c,20,.065+.019*m,z,8.412-.182*m,.027,4.936-.158*m)
   }
   for(let s of sides){
    for(let j=0;j<12;j++){
     const x=16.267+.323+.621*j
     box((s===1?j:j+1)%2?deep:paper,x,.132,z+s*1.827,.611,.023,.456)
    }
    if(!tea)for(let j=0;j<6;j++)box(j%3===0?gold:aqua,20+4.459*s,.094,15.576+.731*j,.337,.054,.251)
   }
   if(detail&&tea)for(let m=-3;m<=3;m++)for(const s of sides)hexagon(20+m*1.061,z+s*1.127,.572,m%2?'#ffba52':'#ffb149')
   for(let m=0;m<4;m++){
    const x=20+1.796*(m-1.5),b=steps[m],sign=b==='L'?-1:1
    const disc=(h,r,col)=>pad(col,x,h,z,r,r)
    disc(.154,1.609,deep);disc(.169,1.447,paper)
    disc(.179,1.283,b?b==='L'?blue:rose:accent)
    if(b){
     box(white,x,.215,z,.772,.057,.177)
     for(let s of sides)wire(x+.398*sign,.214,z,x+.043*sign,.214,z+.377*s,.157,white)
    }else{
     for(let j=0;j<=m;j++)pad(white,x+.205*(j-m/2),.215,z,.148,.142)
    }
   }
  }else if(nest&&tea){
   // A quilt of petals. Its middle changes colour with the little pilot.
   for(let m=0;m<12;m++){
    const u=20+3.031*sin(m*tau/12),b=z+2.06*cos(m*tau/12)
    pad(deep,u,.089,b,2.05,1.715)
    pad(m%2?rose:pink,u,.109,b,1.934,1.616)
    pad(paper,20+3.523*sin(m*tau/12),.126,z+2.53*cos(m*tau/12),.227,.204)
   }
   for(let [j,c] of [wine,paper,'#f8a86e',inner].entries())pad(c,20,.127+.014*j,z,6.471-.201*j,4.625-.2*j)
   const color=flightSchool.tones[0][v.color]
   for(let j=0;j<6;j++)at(20,.201,z,()=>{
    orb(j%2?pink:white,0,.004,.866,.79,.02,1.377)
   },0,j*tau/6)
   pad(wine,20,.232,z,1.089,1.043)
   pad(color,20,.241,z,.973,.957)
   for(let s of sides)for(let y of [-1,1])orb(mint,20+s*1.73,.199,z+y*.494,.738,.018,.412,0,s*y*.657)
  }else{
   // Two halves of a moon path, or the planetarium's brass orbit scale.
   for(let [m,c] of [deep,light,deep,gold,night].entries())pad(c,20,.061+m*.018,z,8.377-.193*m,5.962-.149*m)
   for(let j=0;j<36;j++){
    const a=j*tau/36
    box(j%3?paper:light,20+3.432*sin(a),.173,z+2.353*cos(a),j%3?.072:.128,.043,j%3?.194:.346,0,a)
   }
   if(prep){
    const x=18.678
    for(let j=0;j<12;j++)box(j%2?(v.a===a[0]?butter:wall):gold,x+1.02*sin(j*tau/12),.168,z+1.02*cos(j*tau/12),.107,.027,.342,0,j*tau/12)
    pad(v.a===a[0]?butter:wall,x,.181,z,1.6,1.571)
    pad(inner,x,.213,z,1.04,1.033)
    pad(v.b===a[1]?white:lilac,21.411,.174,z,2.061,2.016)
    pad(night,21.736,.192,z-.307,1.756,1.716)
    for(const s of sides)for(let j=0;j<3;j++)pad(paper,20+s*(j+.08),.208,z+1.391*(j%2?1:-1),.141,.137)
   }else{
    const color=flightSchool.tones[1][v.color]
    for(let s of sides){
     for(let j=0;j<32;j++){
      const a=j*tau/32,u=2.484*sin(a),b=1.087*cos(a),c=cos(.46),h=sin(s*.46)
      box(s<0?aqua:gold,20+u*c-b*h,.178,z+u*h+b*c,.613,.029,.062,0,Math.atan2(sin(a)*1.087,cos(a)*2.484)-s*.46)
     }
     pad(s<0?gold:rose,20+2.079*s,.213,z+.551,.491,.486)
    }
    pad(accent,20,.187,z,1.854,1.839)
    pad(color,20,.218,z,1.648,1.646)
    pad(paper,19.731,.243,z-.337,.341,.356)
   }
  }
 }


 // Porcelain, linen, carved timber, observatory metal and enamel all have
 // different silhouettes, even from the other side of the room.
 function counter(x,z,w,h){
  const mid=Math.abs(x-20)<1
  if(nest){
   for(let s of sides)for(let u of sides)cir(deep,x+s*w*.294,.502,z+u*h*.268,.261,.923,.238)
   if(tea){
    for(let j=0;j<4;j++)cir([bark,ginger,wood,wine][j],x,.489+j*.166,z,w-.345+j*.094,.162,h-.272+j*.078)
    for(let j=0;j<18;j++){
     const angle=j*tau/18
     orb(j%2?milk:rose,x+(w*.5-.206)*sin(angle),1.048,z+(h*.5-.195)*cos(angle),.632,.466,.541,0,angle)
    }
    cir(pink,x,1.191,z,w-.161,.192,h-.111)
    cir(paper,x,1.272,z,w-.239,.068,h-.246)
    for(let j=-3;j<=3;j++)orb(gold,x+j*.293,.792,z+(h*.5-.032)*cos(j*.171),.113,.162,.086)
   }else{
    cir(deep,x,.231,z,w-.29,.42,h-.219)
    cir(gold,x,.454,z,w-.171,.109,h-.122)
    part('t',accent,x,.809,z,w-.37,.611,h-.372,Math.PI)
    cir(deep,x,1.002,z,w,.419,h)
    cir(light,x,1.134,z,w+.037,.097,h+.046)
    cir(inner,x,1.228,z,w-.046,.139,h-.06)
    for(let s of sides)for(let j=0;j<5;j++){
     const az=s*j*.342
     const u=x+sin(az)*(w-.32)*.468,b=z+cos(az)*(h-.221)*.515
     box(gold,u,.679,b,.101,.374,.123,0,az)
     if(j%2===1)diamond(u,.711,b+.061,.24,white)
    }
   }
   return
  }
  if(prep&&!tea){
   box(deep,x,.627,z,w-.452,1.148,h-.615)
   box(accent,x,.721,z,w-.362,.604,h-.519)
   for(let j of sides){
    for(let s of sides){
     const u=x+j*(w*.5-.297),b=z+s*(h*.5-.322)
     cir(deep,u,.688,b,.341,1.356,.35)
     for(let m of [.274,1.05])cir(gold,u,m,b,.382,.086,.388)
    }
   }
   box(gold,x,1.105,z,w-.217,.223,h-.276)
   box(inner,x,1.232,z,w,.146,h)
   for(let j=0;j<9;j++){
    const u=x+(j-4)*w*.085,low=.428+.209*sin(.982*j)**2
    box(deep,u,.691,z+h*.5-.176,.135,.491,.107)
    box(j%3===0?gold:light,u,low+.056,z+h*.5-.11,.101,.109,.08)
   }
   return
  }
  if(bells){
   // An open truss with a flight panel. The six earned pins use its centre.
   const c=tea?bark:night
   for(const s of sides){
    for(const a of sides)box(c,x+(w*.5-.298)*s,.602,z+(h*.5-.311)*a,.361,1.153,.33)
    box(gold,x+(w*.5-.298)*s,.263,z+.011,.391,.139,h-.066)
    if(!mid){
     wire(x+s*.661,.327,z+.73,x+s*1.278,1.21,z+.73,.141,accent)
     disk(deep,x+s*.866,.644,z+.839,.651)
     disk(tea?milk:lilac,x+s*.866,.641,z+.907,.494)
     disk(c,x+s*.866,.641,z+.974,.266)
    }
   }
   box(deep,x,.983,z,w,.233,h)
   box(gold,x,1.119,z,w+.085,.101,h+.087)
   box(wall,x,1.237,z,w,.124,h)
   for(let m=0;m<9;m++)box(m%2?accent:inner,x+w/9*(m-4),1.044,z+.506*h,w*.107,.181,.054)
   box(c,x,.238,z+.779,w-.353,.206,.295)
   if(mid)box(accent,x,.591,z+.982,w-.41,.77,.607)
   return
  }
  const top=tea?'#ffcf85':wall
  box(bark,x,.545,z,w-.441,1.03,h-.49)
  for(let j=0;j<7;j++)box(j%2?ginger:wood,x+(j-3)*(w-.505)/7,.553,z+h*.5-.232,(w-.691)/7,.799,.13)
  box(deep,x,.203,z,w-.248,.216,h-.347)
  box(deep,x,1.067,z,w-.145,.211,h-.186)
  box(top,x,1.207,z,w,.192,h)
  for(let s of sides){
   const u=x+w*.186*s
   box(bark,u,.643,z+h*.5-.129,w*.335,.573,.122)
   box(accent,u,.647,z+h*.5-.051,w*.303,.436,.071)
   box(gold,u,.643,z+h*.5+.015,.461,.134,.096)
  }
  for(let j=0;j<12;j++){
   const u=x+(j-5.5)*(w-.064)/12
   box(j%2?paper:mint,u,1.164,z+h*.5-.018,w*.083,.186,.067)
   orb(j%2?paper:mint,u,1.094,z+h*.5+.009,w*.081,.244,.073)
  }
 }
 function porcelain(x,z,j){
  const c=j?ginger:sky
  // A small handled tasting cup, a teaspoon and two tea leaves.
  const f=j?-1:1,u=x+f*1.107,b=z+.689
  cir(wood,u,1.344,b,.852,.106,.787)
  cir(white,u,1.405,b,.779,.097,.712)
  part('t',j?coral:jade,u,1.638,b,.636,.437,.622,Math.PI)
  cir(paper,u,1.858,b,.654,.093,.659)
  cir((j?v.b:v.a)?c:inner,u,1.904,b,.539,.027,.536)
  for(let m=0;m<12;m++){
   const P=n=>[u+f*(.304+.148*cos(n*tau/12)),1.675+.132*sin(n*tau/12),b]
   wire(...P(m),...P(m+1),.05,white)
  }
  if(detail){
   wire(u-.256,1.349,b+.373,u+.391,1.349,b+.468,.068,gold)
   orb(amber,u+.408,1.349,b+.459,.264,.094,.148)
   for(let h of sides)orb(h<0?jade:lime,u+h*.077,1.957,b,.259,.052,.116,0,-h*.561)
   const o=x-f*.879
   orb(lime,o,1.711,z-.787,.522,.798,.393,0,.17,-f*.389)
   bud(o,2.037,z-.574,.881,0)
  }
  if(go&&detail)pivotAt(u,1.965,b,()=>{
   for(let n=0;n<4;n++)orb(paper,.077*sin(2*n),n*.124,0,.112+n*.019,.157,.109)
  },(g,t,calm)=>{
   const a=calm?.39:((t+.711*j)*.616)%1
   g.position.y=1.965+.526*a
   g.position.x=u+.078*sin(t*2.27+j)*(!calm)
   g.scale.setScalar(.071+.853*sin(a*Math.PI))
   g.rotation.z=calm?.029:.233*sin(t*2.774)
  })
 }
 function pinwheel(x,z,j){
  const s=j?1:-1,b=x+1.437*s
  cir(deep,b,2.301,z,.092,1.974,.098)
  cir(gold,b,1.568,z,.189,.68,.182)
  if(tea){
   pivotAt(b,3.172,z,()=>{
    for(let m=0;m<4;m++)at(0,0,0,()=>{
     part('p',m%2?accent:jade,.064,.269,0,.259,.481,.145,0,0,.603)
     orb(paper,-.066,.367,.037,.091,.142,.093)
    },0,0,m*tau/4)
    disk(gold,0,0,.091,.218)
   },(g,t,calm)=>{
    const p=flightSchool.pulse(t,calm)
    const force=p&&(p.key==='launch'||p.key===(j?'r':'l'))?1-(1-p.u)**4:0
    g.rotation.z=s*(calm?.414:t*.977+force*tau)
   })
  }else{
   const tally=Array.from(v.trail).filter(c=>c===(j?'R':'L')).length
   for(let m=0;m<3;m++){
    const y=2.561+.419*m,on=m<tally||m===2&&v.mask>0
    cir(deep,b,y,z,.417,.412,.417)
    cir(on?gold:lilac,b,y+.004,z,.452,.317,.454)
    if(on)part('bu',white,b,y,z+.224,.148,.141,.048)
   }
   orb(deep,b,3.639,z,.447,.176,.445)
  }
 }


 function canopy(){
  if(prep&&tea){
   // Striped canvas valance, bundled herbs and the teashop's cup sign.
   for(let j=0;j<24;j++){
    const x=11.938+(j+.5)*.672,c=j%2?mint:paper
    box(c,x,5.688,10.357,.681,.126,1.279,.419)
    orb(c,x,5.423,10.936,.706,.507,.171)
    orb(j%2?forest:bronze,x,5.371,11.027,.102,.116,.082)
   }
   for(let h of sides)for(let j=0;j<2;j++){
    const x=20+h*(j?6.821:3.751),b=10.939
    wire(x,5.469,b,x,4.769,b,.041,bark)
    for(let s of sides)orb(s<0?jade:lime,x+s*.147,4.54,b,.273,.738,.271,0,0,s*.564)
    bud(x,4.377,b+.126,.766,j?2:0)
   }
  }else if(nest&&tea){
   for(let h of sides){
    const x=20+h*7.941
    for(let j=0;j<3;j++)orb(j%2?wood:bark,x+h*(j-1)*.184,2.878,10.157+j*.163,.531,6.411,.553,0,0,-.03*h)
    wire(x,3.95,10.277,x-h*1.481,5.586,10.312,.591,bark)
    wire(x-h*1.481,5.586,10.312,x-h*4.817,5.946,10.434,.425,wood)
    for(let j=0;j<6;j++){
     const u=x-h*j*1.369,y=5.773+.231*sin(j*2.3)
     orb(j%2?rose:pink,u,y,10.391,1.995,1.16,1.361)
     orb(j%2?pink:'#ffd8d8',u-h*.298,y+.098,10.643,1.319,1.002,1.461)
     if(detail){
      for(let s of sides)orb(s<0?jade:lime,u+.391*s,y-.418,10.838,.691,.294,.438,0,.11,s*.543)
      bud(u,y-.265,11.172,.958,j%2)
     }
    }
   }
   for(let j=0;j<7;j++){
    const x=20+(j-3)*1.769,z=10.989,y=4.752-.128*(j%3)
    if(j===3)continue
    wire(x,y,z,x,5.563,z,.043,gold)
    pivotAt(x,y,z,()=>bud(0,0,0,1.027,j%3),(g,t,calm)=>{
     g.rotation.y=calm?.196:.598*sin(t*.94+j)
     g.rotation.z=calm?.161:.142*cos(t*1.29+j)
    })
   }
  }else if(bells){
   for(let j=0;j<21;j++){
    const x=12.18+.782*j
    box(j%2?tea?deep:accent:inner,x,5.751,10.337,.766,.412,.229)
   }
   for(const s of sides)for(const m of [2.671,7.952]){
    const x=20+m*s,z=10.388
    for(let j=0;j<6;j++){
     const y=.808+j*.809
     for(let h of sides)wire(x-.29*h,y,z,x+.268*h,y+.714,z,.082,tea?gold:lilac)
     if(!tea)orb(j%2?gold:light,x,y+.351,z+.122,.217,.202,.134)
    }
    for(let h of sides)box(deep,x+h*.282,3.273,z,.114,5.329,.318)
   }
   for(let m=0;m<6;m++){
    const x=20+(m-2.5)*.716,hit=v.mask&(1<<m)
    disk(deep,x,5.711,10.536,.656,.639)
    disk(hit?gold:accent,x,5.711,10.599,.513,.49)
    if(hit)diamond(x,5.711,10.694,.391,paper)
   }
  }else if(prep){
   // Light fabric drawn back over each of three peaked tents.
   for(let m=0;m<3;m++){
    const x=20+(m-1)*5.293
    for(let s of sides){
     wire(x,6.043,10.398,x+2.688*s,4.722,10.483,.325,deep)
     wire(x,5.984,10.461,x+2.685*s,4.632,10.591,.122,gold)
     const u=x+2.166*s
     orb(blue,u,3.317,10.716,.904,3.516,.541,0,0,-s*.247)
     orb(s<0?accent:aqua,u-.244*s,3.986,10.779,.698,2.471,.617,0,0,s*.254)
     cir(gold,u,3.049,10.694,.906,.212,.799)
     orb(light,u-.238*s,2.862,11.038,.245,.473,.233)
    }
    disk(deep,x,5.608,10.56,.923);bud(x,5.626,10.779,1.051,m)
   }
  }else{
   // A curved observatory port, with altitude markings and a brass scale.
   const z=10.634
   for(let m=0;m<35;m++){
    const a=(m-17)*Math.PI/38,x=20+7.662*sin(a),y=1.754+4.037*cos(a)
    const angle=-Math.atan2(4.037*sin(a),7.662*cos(a))
    box(deep,x,y,z,.696,.273,.221,0,0,angle)
    box(gold,x,y,z+.128,.649,.083,.061,0,0,angle)
    if(m%3===2)diamond(x,y,z+.163,.339,m%2?light:gold)
   }
  }
 }
 function wallView(backdrop){
  // The runway is open to the horizon. The observatory peers through
  // a single star chart, not three repetitions of the same scenery.
  if(prep||nest&&tea)return false
  const z=10.131,b=10.292
  box(deep,20,3.338,z,15.061,4.528,.189)
  box(gold,20,3.337,z+.071,14.842,4.39,.172)
  box(backdrop,20,3.339,b,14.653,4.21,.161)
  if(tea){
   for(let j=0;j<12;j++){
    const x=13.343+1.218*j,y=2.636+.454*sin(j*2.15)
    orb(j%2?mint:jade,x,y,b+.184,2.083,2.629,.167)
    orb(j%2?lime:forest,x,1.768,b+.289,2.351,2.313,.173)
   }
   for(let j=0;j<5;j++)for(let n=0;n<4;n++){
    const x=13.362+2.999*j+.369*n,y=4.719-.737*(j%2)+.202*sin(1.93*n+j)
    orb(white,x,y,b+.234,.817,.541,.133)
   }
   for(let u of [14.421,18.562,24.042])for(let h of sides)wire(u,4.394,b+.341,u+h*.187,4.539,b+.341,.069,bark)
   if(detail)for(let j=0;j<6;j++){
    const x=13.426+j*2.467,y=2.317+.145*sin(j)
    bud(x,y,b+.471,1.31,j%2)
   }
  }else{
   for(let j=0;j<65;j++){
    const x=13.159+j*3.223%13.718,y=1.613+j*1.343%3.637
    if(j%5===0)diamond(x,y,b+.166,.331,j%2?light:gold)
    else part('bu',paper,x,y,b+.138,.074,.074,.038)
   }
   if(nest){
    const path=[[-6.74,2.87],[-5.718,3.159],[-4.81,4.285],[-3.769,3.766],[-3.128,3.22],[-1.938,4.449],[.25,4.989],[1.24,4.818],[2.31,3.49],[3.63,2.752],[4.06,3.721],[5.29,3.176],[6.81,4.304]]
    for(let j=0;j<path.length;j++){
     const [x,y]=path[j]
     if(j){
      const [xx,yy]=path[j-1]
      wire(20+xx,yy,b+.171,20+x,y,b+.171,.044,aqua)
     }
     diamond(20+x,y,b+.214,j%2?.434:.274,j%2?gold:paper)
    }
    for(let j=0;j<4;j++){
     const x=20+[-5.931,-2.168,1.916,5.672][j],y=[2.066,3.364,2.564,4.378][j]
     orb([coral,lilac,blue,ginger][j],x,y,b+.344,.913,.914,.758)
     cir(gold,x,y,b+.344,1.439,.092,1.235,.242,.113,j%2?.392:-.427)
    }
   }else{
    for(let j=0;j<23;j++){
     const x=13.196+.621*j,h=1.001+.139*(j*7%9)
     box(j%2?deep:night,x,1.269+.5*h,b+.154,.772,h,.175)
     for(let m=0;m<5;m++)if(m*.302<h-.383){
      for(let s of sides)box((j+m+s)%4?light:gold,x+.121*s,1.563+.301*m,b+.277,.151,.094,.079)
     }
     if(j%4===0){
      box(blue,x,1.402+h,b+.182,.085,.684,.085)
      orb(coral,x,1.752+h,b+.182,.152,.166,.164)
     }
    }
    orb(lilac,24.467,4.514,b+.289,1.401,1.427,.695)
    cir(gold,24.467,4.514,b+.373,2.18,.107,1.841,.353,.114,.379)
    for(let j=0;j<3;j++){
     const x=14.213+4.223*j,y=4.03+.217*j
     wire(x,y,b+.278,x+1.471,y+.739,b+.278,.063,j%2?aqua:gold)
     diamond(x,y,b+.32,.342,paper)
    }
   }
  }
  for(let j=0;j<3;j++){
   const u=20+(j-1)*5.246
   box(deep,u,1.529,10.544,4.832,.272,.875)
   box(tea?milk:gold,u,1.67,10.544,4.77,.111,.821)
  }
  return true
 }
 return {mat,counter,porcelain,pinwheel,canopy,wallView}
}

