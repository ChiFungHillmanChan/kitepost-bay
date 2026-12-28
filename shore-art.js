// Open-front workshops. Worktops line the three walls. The central emblem
// and notched boards are flush with the floor, keeping a wide walking lane.
function buildShoreRoom(k){
 if(S.d===4||S.d===5)return flightRoomArt(k,flightSchool.now())
 const {at,box,cir,orb,leaf,part,wire,shield,pivotAt}=k
 const {pear,basket,sprocket,fan,pane,bell,chime,vane,scale}=shoreModels(k)
 const d=S.d,garden=d===1,beach=d===2,wind=d===3
 const signs=[-1,1],tau=2*Math.PI,white='#fff9e1',cream='#ffecb1',gold='#ffbb35',orange='#ed823d',red='#e95347',rose='#ffacb5',bark='#653731',wood='#ac622f',grain='#d18746',straw='#ffcb72',night='#303350',teal='#138a8c',light='#62d9c7',blue='#5bbff3',foam='#c3f5ee',sage='#489348',lime='#9bd045',plum='#784396',lilac='#c387ec'
 const main=[null,'#2e9366','#ec6953','#825496'][d]
 const trim=[null,'#1e634e','#255b82','#482f56'][d]
 const paper=[null,'#fadc91','#ffeecc','#cc965b'][d]
 const cloth=[null,'#aed956','#20b7c2','#9e67c9'][d]
 const alt=[null,'#85ba44','#408bc1','#ee8d4c'][d]
 const craft=S.craft||{}
 // Bay light and tiny islands continue beyond the cutaway wall.
 if(k.milk){
  box('#42bfd1',20,-1.548,16,176,.31,176)
  for(let i=0;i<154;i++){
   const x=20+Math.sin(2.459*i)*(10.11+i%22),z=16+Math.cos(2.459*i)*(10.11+i%22)
   box(i%3?'#51d7d6':'#d7ffed',x,-1.351,z,.969+i%5*.437,.043,.119)
   if(i%5===1)box(cream,x,-1.345,z,.115,.045,.528)
  }
 }
 function flower(x,y,z,r,c){
  for(let i=0;i<5;i++){
   const a=tau*i/5
   orb(c,x+Math.cos(a)*r*.56,y+r*.3+Math.sin(a)*r*.46,z,.721*r,.669*r,.474*r,0,0,a)
  }
  orb(gold,x,y+r*.3,z+.17*r,r*.71,r*.64,r*.55)
 }
 for(const s of signs){
  const x=20+s*8.4
  for(let i=0;i<7;i++){
   const z=10.293+i*1.868,r=3.82+(i%2?.37:-.12)-.123*i
   cir('#8aecda',x,-1.211,z,r+.816,.126,r+.95)
   cir('#df9555',x,-.921,z,r,.661,r+.22)
   cir(beach?'#ffe295':garden?'#8ccc48':'#93cb57',x,-.487,z,r-.117,.23,r+.176)
  }
  for(let i=0;i<4;i++){
   const u=x+s*(.437+i%2*.52),z=10.73+2.396*i
   if(beach){
    if(i%2)continue
    wire(u,-.56,z,u+s*.619,2.951,z,.346,wood)
    for(let j=0;j<7;j++){
     let a=j*tau/7
     orb(j%2?lime:sage,u+s*.619+Math.sin(a)*.712,3-.058*i,z+Math.cos(a)*.712,.582,.314,2.052,.21,a)
    }
    orb(gold,u+s*.619,2.771,z+.31,.446,.489,.443)
   }else if(garden){
    cir(wood,u,.563,z,.364,2.27,.363)
    for(let j=0;j<4;j++)leaf(j%2?sage:'#67b340',u+.452*Math.sin(j*2),1.511+j*.362,z+Math.cos(j*2)*.519,1.926,1.845,1.823)
    for(let j=0;j<3;j++)at(u+Math.sin(j*2.3)*.769,1.281+.311*j,z+.846,()=>pear(2),0,0,0,.589)
   }else{
    cir(wood,u,.546,z,.353,2.118,.369)
    for(let j=0;j<3;j++)part('p',j%2?'#398967':'#56a64c',u,1.171+j*.954-i*.179,z,2.341-.367*j,2.762-.198*j,2.25-.33*j)
   }
  }
  for(let i=0;i<7;i++){
   const u=x+s*(.334+(i%2)*.476),z=17.617+i*.633
   if(beach){
    orb(i%2?cream:'#de9754',u,-.237,z,.664,.437,.562)
    if(i===4)for(let j=0;j<5;j++)box(red,u+.27*Math.sin(j*tau/5),.13,z+.27*Math.cos(j*tau/5),.211,.179,.619,0,j*tau/5)
   }else{
    leaf(lime,u,.01,z,.992,.936,1.14)
    if(!(i%2))flower(u,.362,z+.2,.334,i%4?red:white)
   }
  }
 }
 // Inlaid flooring, skirting and short balustrades.
 box(bark,20,-.309,16,16.54,.613,12.512)
 for(let i=0;i<12;i++){
  const z=10.5+i
  if(!beach)box(i%3?(wind?'#e3a556':'#f6cf81'):paper,20,.008,z,16.08,.08,.977)
  else for(let j=0;j<16;j++)box((i+j)%2?'#ffebb8':'#fff5d2',12.5+j,.008,z,.987,.082,.988)
 }
 for(let s of signs){
  const x=20+s*8.119
  box(trim,x,.519,16,.287,.998,12.413)
  box(main,x,1.023,16,.36,.219,12.427)
  for(let i=0;i<10;i++)box(i%3?paper:cream,x,.313,10.77+1.192*i,.336,.652,1.064)
  for(let i=0;i<4;i++){
   const z=10.13+i*3.916
   box(trim,x,.682,z,.55,1.406,.588)
   box(gold,x,1.389,z,.612,.151,.495)
   orb(i===3?cream:main,x,1.566,z,.355,.397,.34)
  }
  box(main,20+s*4.93,-.074,22.173,6.653,.284,.178)
  for(let j=0;j<5;j++)orb(gold,20+s*(2.06+j*1.307),-.056,22.286,.198,.178,.092)
 }
 box(wood,20,-.12,22.11,3.243,.372,1.765)
 for(let i=0;i<4;i++)box(i%2?grain:straw,20,.067,21.577+i*.395,3.241,.12,.365)
 cir(trim,20,.071,17.436,6.947,.069,5.602)
 cir(cloth,20,.116,17.436,6.727,.056,5.435)
 for(let i=0;i<28;i++){
  const a=tau*i/28
  box(cream,20+2.983*Math.sin(a),.166,17.436+2.352*Math.cos(a),.435,.028,.115,0,a)
 }
 if(garden){
  orb(cream,20,.15,17.748,1.791,.068,1.506)
  orb(cream,20,.161,17.044,1.198,.068,1.203)
  orb(trim,20.437,.191,16.245,.815,.046,.326,0,.45)
  for(const s of signs)orb(trim,20+s*.307,.207,17.764,.102,.048,.153)
 }else if(beach){
  for(let i=-2;i<=2;i++)orb(i%2?white:cream,20+.377*i,.185,17.215+.097*i*i,.549,.061,1.683,0,-.288*i)
  box(cream,20,.193,18.147,1.285,.055,.322)
 }else{
  for(let i=0;i<4;i++)at(20,.189,17.436,()=>{
   for(let j=0;j<4;j++)box(i%2?cream:straw,.227-.053*j,0,.548+.297*j,.712-j*.107,.041,.31)
  },0,tau*i/4)
  cir(gold,20,.219,17.436,.493,.069,.513)
 }
 // The back wall is a different construction and skyline in each workshop.
 box(trim,20,2.721,9.596,16.53,5.742,.32)
 for(let i=0;i<16;i++)box(i%2?cream:paper,12.5+i,2.664,9.789,.966,5.221,.108)
 for(let j=0;j<3;j++){
  const x=14.782+j*5.218
  box(trim,x,3.404,9.955,4.433,3.566,.192)
  box(gold,x,3.406,10.063,4.238,3.284,.121)
  box(wind?'#6972b7':'#76d6f1',x,3.411,10.14,4.012,3.028,.107)
  if(!wind){
   orb(white,x-.952,4.069,10.205,1.31,.472,.131)
   orb(white,x-.822,4.293,10.204,.659,.594,.111)
   orb(gold,x+1.026,4.211,10.239,.815,.822,.1)
   if(garden){
    orb(sage,x-.768,2.43,10.186,2.382,1.365,.118)
    orb(lime,x+.774,2.554,10.211,2.354,1.289,.13)
   }else{
    box(blue,x,2.446,10.19,3.956,1.102,.075)
    for(let i=0;i<5;i++)box(white,x+(i-2)*.694,2.758-i%2*.239,10.255,.549,.089,.074)
   }
  }else{
   for(let i=0;i<11;i++)orb(cream,x+1.745*Math.cos(i*5.891),4.684-(i%5)*.471,10.223,.117,.123,.086)
   for(let i=0;i<3;i++)part('p',i%2?trim:plum,x-1.223+i*1.223,2.594,10.223,1.603,1.33+(i%2)*.524,.216)
  }
  for(let i=-1;i<=1;i++)box(white,x+1.895*i,3.454,10.294,.103,2.944,.112)
  box(white,x,3.742,10.291,3.955,.096,.126)
  box(main,x,1.731,10.231,4.541,.283,.71)
  if(wind&&j===1){
   for(let i of signs)box(wood,x+i*1.375,6.116,10.16,3.349,.382,.889,0,0,-.539*i)
   fan(x,6.372,10.655,.666,S.n>=11?-.623:0,true)
  }else for(let i=-3;i<=3;i++){
   const color=i%2?main:cream
   box(color,x+.694*i,5.559,10.164,.705,.246,.959,.31)
   orb(color,x+.694*i,5.313,10.6,.706,.573,.423)
  }
 }
 for(let i=0;i<4;i++){
  const x=12.055+i*5.299
  box(trim,x,2.851,10.076,.553,5.911,.579)
  for(let j=0;j<3;j++)box(gold,x,1.461+2.007*j,10.071,.619,.191,.611)
  orb(cream,x,5.959,10.062,.485,.411,.438)
  if(garden)for(let j=0;j<7;j++){
   leaf(j%2?lime:sage,x+(j%2?.186:-.186),5.661-j*.407,10.451,.609,.447,.329,0,0,j%2?-1.03:.626)
   if(j%4===1)flower(x,5.499-j*.401,10.771,.288,white)
  }
  if(beach)for(let j=0;j<10;j++){
   const a=j*tau/10
   orb(j%2?red:white,x+.533*Math.cos(a),3.913+.533*Math.sin(a),10.612,.473,.472,.282)
  }
  if(wind)sprocket(x,4.832,10.64,.631,S.n>=11?(i%2?.48:-.48):0)
 }
 function table(x,z,w,depth,front){
  const trimColor=front?alt:main
  for(let i of signs)for(let j of signs){
   const u=x+i*(w/2-.254),v=z+j*(depth/2-.251)
   box(bark,u,.652,v,.292,1.266,.316)
   box(gold,u,.258,v,.335,.148,.362)
  }
  box(trim,x,.698,z,w-.23,.789,depth-.236)
  box(trimColor,x,.729,z,w-.211,.587,depth-.162)
  for(const i of signs){
   const u=x+i*w*.22,v=z+depth*.5
   box(paper,u,.763,v-.066,w*.399,.49,.095)
   orb(wood,u,.782,v+.021,.231,.164,.169)
  }
  box(wood,x,1.12,z,w,.302,depth)
  box(straw,x,1.289,z,w+.027,.111,depth+.029)
  box(white,x,1.354,z,w*.803,.019,depth*.682)
 }
 function packet(x,y,z,r,color=red){
  at(x,y,z,()=>{
   box(color,0,.344,0,1.061,.689,.12)
   box(white,0,.344,.087,.941,.566,.074)
   for(const s of signs)wire(0,.321,.147,s*.439,.591,.147,.04,bark)
   cir(gold,0,.334,.142,.168,.059,.164,Math.PI/2)
  },-.194,0,0,r)
 }
 function book(x,y,z,r,c){
  at(x,y,z,()=>{
   box(c,0,.601,0,1.014,1.203,.262)
   box(cream,.052,.61,.138,.779,.999,.074)
   box(gold,-.459,.629,.143,.146,1.133,.131)
   box(c,0,.61,.205,.468,.466,.132,0,0,Math.PI/4)
   orb(gold,0,.612,.298,.22,.211,.071)
  },-.123,0,0,r)
 }
 // Five useful benches. Keep animation anchors in world space, even when
 // a long table and a curved ornament share a painted cutaway.
 for(let i=0;i<5;i++){
  const [x,z,w,depth]=shoreRooms.layout[i],y=1.379
  shield(x,z,w/2,4.231,()=>{
   table(x,z,w-.126,depth-.224,i>2)
   if(garden){
    if(i===0){
     cir(trim,x-.111,y+.141,z,1.867,.302,1.824)
     cir(main,x-.111,2.443,z,.757,1.973,.77)
     cir(gold,x-.111,3.264,z,.979,.28,.989)
     wire(x-.437,3.393,z,x-1.125,3.393,z,.302,trim)
     cir(trim,x-1.125,3.23,z,.327,.408,.311)
     const flow=S.n>=4
     cir(wood,x-1.098,1.709,z,.968,.667,.929)
     cir(gold,x-1.098,1.942,z,.995,.116,.956)
     cir(flow?blue:bark,x-1.098,2.054,z,.835,.089,.812)
     pivotAt(x-.173,3.651,z,()=>{
      box(trim,.434,0,0,2.278,.189,.298)
      box(red,1.259,0,0,.726,.26,.416)
      orb(gold,0,0,.169,.382,.374,.155)
     },(g,t,calm)=>g.rotation.z=flow&&!calm?-.093+Math.sin(t*2)*.188:-.143)
     if(flow)pivotAt(x-1.125,2.821,z,()=>{
      orb(blue,0,0,0,.198,.342,.182);orb(white,-.029,.063,.076,.075,.11,.036)
     },(g,t,calm)=>g.position.y=calm?2.541:2.972-((t*1.916)%1)**1.65*.931)
     sprocket(x+.811,1.966,z+.313,.579,flow?.74:0)
    }
    if(i===1){
     for(let j=0;j<3;j++)basket(x+(j-1)*1.278,1.411,z+.417,(j+(craft.wrap||0))%3,.911,S.n>=5||j===1)
     const band=[teal,rose,gold][craft.wrap||0]
     for(let j of signs)box(bark,x+j*1.48,2.471,z-.667,.199,2.222,.236)
     for(let j=0;j<9;j++)orb(j%2?band:cream,x+.39*(j-4),3.575,z-.637,.436,.351,1.118)
     box(wood,x,2.667,z-.677,3.446,.259,.926)
     for(let j=-2;j<=2;j++)at(x+j*.61,2.791,z-.614,()=>pear((j+2)%3),0,0,0,.832)
    }
    if(i===2){
     cir(wood,x,2.018,z,1.995,1.196,1.923)
     for(let j=0;j<9;j++){
      const a=tau*j/9
      box(j%2?red:orange,x+.945*Math.sin(a),1.994,z+.945*Math.cos(a),.714,1.071,.093,0,a)
     }
     for(let j=0;j<=1;j++)cir(gold,x,1.544+.957*j,z,2.087,.151,2.083)
     cir(cream,x,2.616,z,1.976,.14,1.962)
     for(let j of signs){
      wire(x+j*.341,2.678,z+.257,x+j*.908,2.959,z-.44,.071,bark)
      orb(red,x+j*.349,2.749,z+.247,.244,.248,.223)
     }
     for(let j=0;j<5;j++)orb(foam,x+(j-2)*.394,3.689+.24*Math.sin(j*.789),z-.58,.828,.724,.524)
     if(S.n>=6)for(let j=0;j<3;j++)orb(blue,x+(j-1)*.527,3.337-.152*(j%2),z-.369,.16,.26,.172)
    }
    if(i===3)for(let j=0;j<3;j++)at(x+.756*(j-1),1.397,z,()=>glassPlants(k,S.club?.beds[j]||0,true),0,0,0,.357)
    if(i===4){
     basket(x-.549,1.389,z,craft.wrap||0,.82)
     scale(x+.595,1.379,z-.275,.524,true)
     for(let j=0;j<4;j++)cir(gold,x+.674,1.446+j*.108,z+.41,.543,.114,.502)
    }
   }else if(beach){
    if(i===0){
     cir(wood,x,1.556,z,1.193,.37,1.174)
     cir(bark,x,2.725,z,.179,2.387,.176)
     for(let j=0;j<3;j++){
      const s=j===1?-1:1,y=2.013+j*.762
      box([teal,rose,lilac][j],x+s*.114,y,z,1.731,.537,.216)
      part('p',[teal,rose,lilac][j],x+s*1.137,y,z,.719,.56,.214,0,0,-s*Math.PI/2)
      box(white,x+s*.323,y,z+.135,.846,.128,.067)
      orb(gold,x-s*.523,y,z+.141,.247,.248,.106)
     }
     orb(gold,x,4.015,z,.537,.539,.487)
    }
    if(i===1){
     pane(x,2.839,z-.411,.743)
     for(let j=0;j<8;j++)box(shoreGlass[j],x+.399*(j-3.5),1.503,z+.696,.354,.198,.478)
    }
    if(i===2){
     for(let j of signs)box(wood,x+j*1.357,2.621,z-.311,.184,2.396,.189)
     box(gold,x,3.695,z-.297,3.134,.194,.208)
     for(let j=0;j<4;j++){
      const u=x+.739*(j-1.5),n=+(craft.beats||'0112')[j]
      wire(u,3.691,z-.285,u,2.417+n*.273,z-.285,.052,bark)
      chime(u,2.038+n*.276,z-.285,n,[rose,teal,plum][n],n===1?.623:.496)
      cir([rose,teal,plum][n],u,1.534,z+.516,.542,.317,.539)
      cir(white,u,1.719,z+.516,.333,.068,.332)
     }
    }
    if(i===3){
     for(let j=-1;j<=1;j++)packet(x+.621*j,1.482,z-.14+j*.334,1.166,[rose,blue,gold][j+1])
     box(wood,x,1.527,z+.709,2.117,.319,.195)
     const sign=townLife.signOnDisplay()
     if(sign)paintShopLetters(k,x,z,clubGames.spelling(sign))
    }
    if(i===4){
     box(main,x,1.933,z-.212,1.743,1.191,1.089)
     box(trim,x,2.486,z-.204,1.98,.241,1.261)
     box(night,x,2.104,z+.381,1.482,.183,.125)
     box(cream,x,1.938,z+.526,1.061,.297,.204)
     orb(gold,x,1.9,z+.662,.172,.159,.071)
     bell(x,2.667,z-.101,gold,.487)
    }
   }else{
    if(i===0){
     vane(x,2.686,z-.442,1.183)
     for(let j=0;j<3;j++)cir([plum,red,gold][j],x-.628+j*.64,1.562,z+.486,.593,.345,.565)
     fan(x-.849,2.293,z+.217,.597,S.n>=10?-1.03:0)
    }
    if(i===1)scale(x,y,z,1.177,S.n>=11)
    if(i===2){
     const design=S.festival
     box(wood,x,2.82,z-.302,.122,2.881,.16)
     box(gold,x,2.823,z-.195,2.221,2.22,.264,0,0,Math.PI/4)
     box(design?.color||red,x,2.822,z-.117,2.051,2.051,.212,0,0,Math.PI/4)
     if(design?.patch)for(let j=0;j<64;j++){
      const c=design.patch[j]
      if(c)box(c,x+.168*((j%8)-3.5),2.822-.168*((j>>3)-3.5),z+.032,.17,.17,.059)
     }
     else flower(x,2.626,z+.082,.751,cream)
     for(let j=0;j<4;j++){
      const u=x+.669*(j-1.5)
      cir(wood,u,1.621,z+.692,.479,.498,.467)
      cir([plum,teal,orange,rose][j],u,1.612,z+.692,.524,.319,.49)
     }
    }
    if(i===3){
     book(x,1.447,z-.212,1.361,plum)
     for(let j of signs){
      orb(lilac,x+j*.311,2.11,z+.461,.664,.927,.317,0,0,-.781*j)
      orb(plum,x+j*.269,1.668,z+.43,.444,.492,.344)
      orb(gold,x+j*.412,2.218,z+.617,.198,.201,.093)
     }
     orb(night,x,1.937,z+.648,.287,.625,.264)
    }
    if(i===4){
     box(bark,x,1.764,z,1.738,.878,1.013)
     box(wood,x,2.161,z,1.912,.169,1.153)
     packet(x,2.251,z,1.21)
     for(let j of signs)for(let a=0;a<3;a++)orb(white,x+(.664+a*.172)*j,2.521+.207*a,z,.773,.214,.347,0,0,.473*j)
    }
   }
  })
 }
}
// Real, raised type on the postcard stand. The same boxes are used by the
// pixel projector. This sits inside the existing counter and its cutaway.
function paintShopLetters(k,x,z,word){
 const type={
  A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],E:[31,16,16,30,16,16,31],
  H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],K:[17,18,20,24,20,18,17],
  L:[16,16,16,16,16,16,31],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],
  S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],Y:[17,17,10,4,4,4,4]
 }
 const {box,part}=k
 for(const side of [-1,1])box('#7b422d',x+1.052*side,2.063,z-.71,.126,1.785,.124)
 box('#773f36',x,2.619,z-.69,2.532,1.051,.164)
 box('#126270',x,2.604,z-.592,2.423,.842,.046)
 for(let i=-5;i<=5;i++)box(i%2?'#fff3b0':'#ed6449',x+i*.226,3.174,z-.59,.231,.15,.376)
 // Use integral pixel advances in the orthographic sprite baker.
 const pitch=k.milk?.077:1/14,rise=k.milk?.098:1/11
 for(let i=0;i<word.length;i++)for(let v=0;v<7;v++){
  const row=type[word[i]][v]
  for(let j=0;j<5;){
   if(!(row&(16>>j))){j++;continue}
   const start=j++
   while(j<5&&(row&(16>>j)))j++
   const u=(i-(word.length-1)/2)*6+(start+j-1)/2-2
   part('bu','#fff3b4',x+u*pitch,2.605+(3-v)*rise,z-.544,(j-start)*pitch,rise,.034)
  }
 }
}
