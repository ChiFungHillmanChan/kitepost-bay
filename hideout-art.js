// Twin saloon leaves turn away from the walking lane. Each pair of brass
// pulls sits below a painted face from this room, and the three tassels
// show which furnishings have been picked out for that friend.
function hideoutDoor(k,a,x,z){
 const {box,orb,cir,wire,at,part}=k,[fur,dark,mark,coat,trim]=a.colors
 const brass='#ffbd3c',gold='#fff28f',white='#fffce7',nut='#753f34',lit=friendship(a)
 const ink='#362039',pink='#ff8b91',n=a.index,choices=roomChoices(a),sides=[-1,1]
 const round=(c,u,y,b,w,h=w,d=.121,...r)=>orb(c,u,y,b,w,h,d,...r)
 const disc=(c,u,y,b,w,h=w,d=.098)=>cir(c,u,y,b,w,d,h,Math.PI/2)
 const ball=(c,u,y,b,w)=>orb(c,u,y,b,w,w,w)
 // The small lit alcove is visible between the leaves as you approach.
 box(dark,x,1.341,z-.043,1.911,2.566,.572)
 box(nut,x,1.341,z+.2,1.677,2.323,.196)
 box(coat,x,1.386,z+.297,1.504,2.197,.064)
 box('#ffd277',x,1.125,z+.343,1.356,1.737,.054)
 box('#fff0b7',x,1.186,z+.376,1.102,1.649,.047)
 part('o',lit?'#fc4164':brass,x,1.386,z+.414,.734,.731,.061)
 for(let s of sides){
  box(dark,x+s*.907,1.427,z,.234,2.867,.798)
  box(trim,x+s*.89,.362,z,.326,.217,.859)
  ball(brass,x+s*.853,2.776,z,.35)
  const wing=()=>{
   box(nut,s*.399,1.226,.51,.782,1.854,.151)
   box(coat,s*.396,1.241,.588,.706,1.776,.106)
   for(let i of [.38,.774,1.789])box(trim,s*.396,i,.633,.714,.099,.08)
   box(dark,s*.396,1.374,.65,.539,.629,.073)
   box('#8aaefa',s*.396,1.395,.706,.446,.476,.071)
   box(white,s*.397,1.417,.746,.087,.433,.032,0,0,-.592)
   ball(brass,.17*s,.914,.737,.235)
   ball(gold,.141*s,.977,.809,.083)
  }
  if(k.hinge)k.hinge(x,z,-s*.781,wing,-s)
  else at(x,0,z,wing)
 }
 for(let i=0;i<2;i++)box(i?white:trim,x,.213-i*.146,z+.611+i*.238,1.978,.239,.593)
 box(dark,x,2.386,z,2.09,.516,.847)
 box(brass,x,2.325,z+.375,1.995,.184,.251)
 at(x,2.661,z+.611,()=>{
  disc(nut,0,0,0,1.738,1.516,.213)
  disc(lit?'#ff8395':trim,0,0,.144,1.618,1.384,.135)
  disc(white,0,0,.215,1.489,1.263,.12)
  if(n===0)for(let j=0;j<9;j++){
   const q=j*.583-.751
   part('o',dark,.534*Math.sin(q),.399*Math.cos(q),.329,.388,.544,.227,0,0,-q)
  }
  if(n===7){
   wire(.061,.221,.443,.136,.587,.443,.092,coat)
   ball(trim,.149,.611,.443,.201)
   box(dark,0,.013,.381,1.029,.728,.273)
  }else round(fur,0,-.02,.342,1.067,.863,.321)
  if([0,4,5,9].includes(n))round(n===9?mark:n===5?'#ffb3bc':white,0,-.17,.458,.792,.426,.183)
  if(n===1||n===4){
   round(coat,0,.326,.414,.886,.398,.33)
   round(n===4?dark:coat,0,.284,.574,.889,.148,.174)
   ball(n===1?fur:trim,0,.55,.466,.193)
  }
  for(let s of sides){
   if(n===3)for(let i=-1;i<2;i++)round(mark,s*.569,.22*i,.353,.453,.198,.169,0,0,s*i*.39)
   if(n===2||n===4||n===8||n===9)part('p',n===4?fur:n===9?trim:s>0?dark:mark,.367*s,.366,.356,.429,.469,.309,0,0,-s*.375)
   if(n===1)for(let j of [-1,1])wire(s*.278,-.156,.521,s*.569,-.169+j*.071,.517,.024,dark)
   if(n===6||n===5||n===0){
    ball(n===0?fur:dark,s*.436,.296,.342,.359)
    if(n!==0)round(dark,.21*s,.023,.453,.355,.422,.104)
    if(n===5)part('p',trim,s*.246,.381,.433,.198,.387,.21)
   }
   if(n===7)box(fur,s*.532,0,.385,.158,.469,.27)
   if(n===8){
    disc(white,.217*s,.014,.495,.463)
    disc(dark,.217*s,.016,.554,.313)
   }
   const pad=n===6||n===5||n===8
   disc(n===7?fur:pad?white:ink,s*.216,.032,.609,.147,.195)
   if(!pad)ball(white,s*.216-.023,.062,.669,.057)
   if(n!==7&&n!==8)round(pink,s*.348,-.138,.563,.171,.091,.062)
   round(n===7?mark:fur,s*.46,-.334,.419,.322,.249,.233)
  }
  if(n===8)part('o',trim,0,-.148,.603,.231,.281,.172)
  else if(n===5)for(let s of sides)round(nut,s*.078,-.182,.551,.065,.092,.061)
  else if(n!==7)round(n===1?dark:ink,0,-.143,.594,.149,.111,.076)
  else box(trim,0,-.134,.58,.199,.054,.067)
 })
 for(let j=-1;j<=1;j++){
  const ok=lit||choices[j+1]===a.props[j+1].wish
  const u=x+.469*j
  wire(u,2.168,z+.78,u,1.97,z+.784,.062,nut)
  disc(nut,u,1.957,z+.792,.402)
  disc(ok?'#fc4c69':white,u,1.951,z+.837,.32)
  if(ok)part('o',white,u,1.95,z+.889,.113,.184,.068)
 }
}
function buildHideout(k,g,w,a,swatch){
 const {at,box,orb,cir,wire,part,leaf,shield}=k
 const {flower,lamp,face,stackLogs,clock,fanShell,mushroom,penguin,imp,cub,cupcake,flag}=g
 const {id,index:n,colors:[fur,shadow,mark,coat,trim]}=a
 const {floor,turf,deep,roof,bright,d}=w
 const wood='#b26839',tan='#df9856',nut='#814634',brass='#cc7531',cream='#ffe9bc',milk='#fffef1',ink='#33263b',dark='#3b3765',gold='#ffb529',lemon='#ffe961',coral='#fd6970',red='#d53443',pink='#ff98b7',sky='#91e2f4',blue='#2778cb',mint='#63c7a3',aqua='#45d4dd',green='#37905e',leafy='#97cd49'
 const sides=[-1,1],pi=Math.PI,half=pi/2,tau=2*pi
 const dot=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
 const disk=(c,x,y,z,w,h=w,t=.115)=>cir(c,x,y,z,w,t,h,half)
 const gem=(...p)=>part('o',...p),cone=(...p)=>part('p',...p)
 const spots=hideoutProps(a),values=roomChoices(a)
 const matches=i=>values[i]===a.props[i].wish
 // The book and the room share one ending. Keep the swatches faithful to
 // the base furnishing so changing a colour never overwrites a story.
 const story=swatch?0:S.foldouts?.[n]||0
 const second=story>0&&!(story%2),night=story>2
 const yard=[3,5,6,8,9].includes(n)
 const accent=[mint,'#739edc',red,aqua,'#c3333c',pink,'#84bd39',aqua,'#9f79da',gold][n]
 const slate=[green,deep,nut,deep,shadow,red,green,'#342154','#624994','#61334f'][n]
 const ground=['#f8daaa','#eed0a3','#da8657','#ffdf9e','#c78848','#94cf4c','#e6b968','#5d599c','#7364b7','#c77049'][n]
 const back=['#ffeed5','#bc663e','#892646','#0b6bb0','#8e412f','#7bca63','#94c982','#2d2157','#3a3e91','#8e4857'][n]
 const activity=['hospital','hotel','stage','aquarium','train','cafe','nursery','robot','palace','keep'][n]
 if(!swatch){
  roomTerrace(k,g,w,venues[a.parent]).outside()
  box(yard&&n>=8?slate:n===7?'#4a4594':n===1?'#bee4f8':sky,20,-1.53,16,166,.246,125)
 }
 function emblem(id,x,y,z,d){
  portMark(id,(i,j,b,c)=>part('bu',c,x+(i+b/2-4.5)*d/9,y+(4-j)*d/9,z,d*b/9+.003,d/9+.002,.081))
 }
 function star(c,x,y,z,r,flat=false){
  for(let i=0;i<5;i++){
   const b=i*tau/5
   if(flat)box(c,x+Math.sin(b)*r*.39,y,z-Math.cos(b)*r*.39,r*.55,.01,r*.924,0,-b)
   else cone(c,x+Math.sin(b)*r*.472,y+Math.cos(b)*r*.472,z,r*.952,r*1.075,r*.413,0,0,-b)
  }
 }
 function heart(x,y,z,r,c){
  for(let s of sides)orb(c,x+.137*s*r,y+.118*r,z,.411*r,.393*r,.143*r)
  gem(c,x,y-.036*r,z+.04,.688*r,.637*r,.145*r)
 }
 function guardRail(x,y,z,X,Y,Z,color=cream){
  for(let i=0;i<2;i++)wire(x,y-.413*i,z,X,Y-.413*i,Z,.138,color)
 }
 function stool(x,z,width,height,depth,c){
  for(let i of sides)for(let j of sides)box(nut,x+i*(width/2-.294),height*.49,z+j*(depth/2-.281),.192,height,.194)
  box(nut,x,height-.105,z,width,.225,depth)
  box(c,x,height+.036,z,width+.031,.127,depth+.021)
  for(let j of sides)box(gold,x+j*(width/2-.443),height-.098,z+depth/2,.152,.13,.079)
 }
 function pillows(x,y,z,c){
  for(let i of sides){
   orb(milk,x+.497*i,y,z,1.139,.419,.821)
   box(c,x+.77*i,y+.039,z,.109,.387,.68)
  }
 }
 function lantern(x,y,z,c,size=1){
  at(x,y,z,()=>{
   orb(c,0,0,0,.949,1.07,.947)
   for(let s of sides){
    cir(brass,0,s*.437,0,.698,.134,.686)
    cir(gold,0,s*.332,0,.827,.071,.843)
    wire(0,.417,0,s*.198,.724,0,.056,nut)
   }
   cir(gold,0,-.634,0,.084,.383,.093)
   gem(lemon,0,-.827,0,.219,.326,.219)
   disk(cream,0,.034,.439,.378)
   gem(c,0,.039,.493,.232,.247,.08)
  },0,0,0,size)
 }
 function fish(x,y,z,c,flip){
  at(x,y,z,()=>{
   orb(c,0,0,0,.89,.471,.29)
   gem(c,-.438,0,.018,.428,.561,.172)
   for(let u of sides)box(milk,-.062+.119*u,0,.123,.064,.389,.064,0,0,-.181)
   dot(ink,.242,.036,.127,.115);dot(milk,.257,.05,.171,.043)
   part('o',c,-.051,.18,0,.253,.341,.112)
  },0,flip?pi:0)
 }
 // Round badges sit flat in the floor and show which wishes are complete.
 function decking(){
  box(slate,20,-.507,16,16.964,.822,12.93)
  box(trim,20,-.195,16,16.818,.238,12.707)
  box(ground,20,-.058,16,16.382,.114,12.32)
  if(![3,5].includes(n)){
   for(let i=0;i<16;i++){
    const z=10.381+.751*i
    const c=[milk,cream,ground,tan,'#ce914a',leafy,'#ffd577','#6f69ac','#a491d2','#df9265'][n]
    box(i%2?ground:c,20,.004,z,16.018,.006,.723)
    if(n!==8&&n!==7)for(let j=0;j<2;j++)box(slate,14.52+j*6.951+(i%3)*1.269,.009,z,.04,.004,.722)
   }
  }
  if(n===5){
   for(let i=0;i<10;i++)for(let j=0;j<9;j++)box(i%2?j%2?red:pink:j%2?pink:milk,16.922+i*.684,.021,13.984+j*.682,.687,.011,.685)
   for(let j=-4;j<=4;j++)for(let s of sides)box(cream,20+j*.613,.021,16.714+s*3.244,.348,.011,.358)
  }else if(n===7){
   for(let i=0;i<4;i++)box([ink,aqua,slate,dark][i],20,.018+i*.006,16.233,5.873-i*.27,.006,5.873-i*.27,0,pi/4)
   for(let i=0;i<14;i++){
    let x=20+(i-6.5)*.336,h=.391+Math.abs(1.136*Math.sin(i))
    box(i%2?trim:aqua,x,.044,16.233,.197,.007,h)
   }
  }else if(n===3){
   for(let j=0;j<4;j++)cir([deep,milk,sky,aqua][j],20,.015+.006*j,16.683,7.316-j*.47,.006,6.166-j*.47)
   for(let i=0;i<2;i++)for(let j=-6;j<=6;j++)box(milk,20+j*.371,.043,16.451+i*.636+Math.sin(j*1.163)*.211,.465,.009,.122,0,-Math.cos(j*1.163)*.513)
   for(let i=0;i<29;i++){
    let x=12.8+(2.11*i)%14,z=11.46+(6.561*i)%9.59
    if(Math.hypot(x-20,z-16.68)>4)orb(cream,x,.009,z,.261,.031,.14)
   }
  }else if(n===4){
   for(let i=0;i<3;i++)box([slate,gold,accent][i],20,.015+.006*i,16,5.062-i*.286,.008,11.98-i*.298)
   for(let s of sides)for(let i=0;i<14;i++)box(cream,20+s*1.93,.033,10.626+i*.823,.231,.009,.297,0,.785)
  }else{
   const last=n===8?dark:n===6?'#bcd759':n===1?'#97d6ff':n===9?'#bf4a50':n===0?mint:accent
   for(let i=0;i<4;i++)cir([slate,gold,cream,last][i],20,.017+.007*i,16.577,7.043-i*.269,.006,6.651-i*.269)
   for(let j=0;j<16;j++){
    const q=j*tau/16
    box(j%2?cream:trim,20+2.657*Math.sin(q),.041,16.577-2.417*Math.cos(q),.25,.006,.25,0,.779-q)
   }
   if(n===8||n===1||n===9)star(cream,20,.049,16.56,1.612,true)
   else for(let i=0;i<6;i++)cir(cream,20+.846*Math.sin(i*tau/6),.046,16.561+.839*Math.cos(i*tau/6),.877,.01,.877)
  }
  for(let j=-1;j<=1;j++){
   const x=20+j*1.062
   cir(slate,x,.06,19.427,.868,.013,.757)
   cir(matches(j+1)||friendship(a)?lemon:milk,x,.071,19.427,.695,.012,.596)
   if(matches(j+1)||friendship(a))star(accent,x,.082,19.431,.287,true)
  }
  for(let j=0;j<4;j++)box(j%2?cream:slate,20,-.169-j*.163,22.224+j*.473,4.636-.266*j,.285,.476)
  for(let s of sides){
   const x=20+8.127*s,c=n===6?green:slate
   box(c,x,.212,16,.296,.468,12.316)
   for(let i=0;i<=6;i++){
    const z=10.238+1.923*i,h=yard?1.38-.099*i:4.2-.538*i
    box(c,x,h/2,z,.206,h,.207)
    lamp(i%2?trim:accent,x,h+.067,z,.327)
    if(i)guardRail(x,h-.099,z,x,(yard?.099:.538)+h-.099,z-1.923,n===6?tan:cream)
   }
   if(S.detail)for(let i=0;i<5;i++){
    const z=11.072+i*2.61
    if(i===4&&s===(n%2?-1:1))continue
    if(n===3)fanShell(x+s*.716,.162,z,.39)
    else if(n===6||n===5||n===0)flower(x+s*.612,.433,z,i%2?coral:cream,.93)
    else gem(i%2?gold:trim,x+s*.427,.487,z,.361,.74,.361)
   }
  }
 }
 function windowScene(x,z,width=4.213){
  const rail=n===4,forest=n===0,h=rail?2.537:3.097,y=3.397
  at(x,y,z,()=>{
   box(nut,0,0,0,width+.34,h+.312,.199)
   box(cream,0,0,.113,width+.197,h+.177,.111)
   box(forest?'#8cdbef':rail?'#fdb88b':'#5278bf',0,0,.196,width,h,.096)
   disk(rail?gold:cream,1.076,.706,.266,.617)
   for(let i=-1;i<=1;i++){
    const color=forest?'#78c369':rail?'#d85d31':milk
    const u=i*1.125,v=-h*.5+.31
    if(forest||rail){
     box(nut,u,v,.313,.159,1.481,.109)
     for(let j=0;j<3;j++)orb(j%2?forest?leafy:gold:color,u+(j-1)*.389,v+.517+(j===1?.419:0),.31,.965,1.16,.148)
    }else{
     const h=i===1?1.32:2.238
     cone('#9ecdf6',u,v+h*.46-.301,.329,1.976,h,.152)
     cone(color,u,v+h*.752-.285,.361,.924,h*.487,.117)
    }
   }
   if(!rail&&!forest)for(let i=0;i<15;i++)dot(milk,(i%5-2)*.859+.213*Math.cos(i),1.16-Math.sin(i*2.3)*.48,.446,.088)
   box(forest?green:rail?'#bb4a29':milk,0,-h*.5+.184,.418,width,.384,.084)
   for(let i of sides){
    box(milk,i*width/6,0,.503,.118,h,.127)
    if(!rail)for(let j=0;j<3;j++){
     const u=i*(width*.5-.121-.263*j)
     orb(j%2?accent:forest?green:deep,u,.769,.44,.661,2.127,.386,0,0,.42*i)
     orb(accent,i*(width*.5-.125-.127*j),-.971,.447,.532,1.534,.429,0,0,-.327*i)
     box(gold,i*(width*.5-.124-.103*j),-.321,.495,.587,.143,.552)
    }
   }
   box(cream,0,.418,.492,width,.132,.156)
   box(tan,0,-h*.5-.159,.282,width+.457,.211,.866)
  })
 }
 function canopy(){
  // Separate silhouettes for the ward, carriage, stage and outdoor sets.
  if(!yard){
   box(back,20,2.811,9.736,16.633,5.812,.416)
   for(let j=-10;j<=10;j++)box(j%2?slate:coat,20+j*.771,.679,9.963,.739,1.399,.157)
   for(let y of [.142,1.424,5.571,5.939])box(y>5?slate:tan,20,y,10.032,16.989,.243,.491)
   if(n===0||n===1||n===4){
    for(let i=-1;i<2;i++)windowScene(20+i*5.346,9.957)
    if(n===4){
     for(let i=-1;i<2;i++){
      const u=20+5.34*i
      for(let j of sides)box(gold,u+2.126*j,5.011,10.585,.116,.866,.126)
      box(nut,u,4.887,10.529,4.348,.111,.828)
      for(let l=0;l<3;l++){
       const x=u-1.484+l*1.363
       box([blue,tan,green][(l+i+1)%3],x,5.29,10.444,1.232,.511,.769)
       box(nut,x,5.534,10.446,.622,.165,.293)
       for(let s of sides)box(gold,x+.366*s,5.281,10.863,.124,.512,.091)
      }
      box(nut,u,5.881,10.167,3.724,.183,.44)
     }
     for(let s of sides){
      box(ink,20+9.76*s,-.558,15.746,.297,.281,15.331)
      for(let j=0;j<10;j++)box(tan,20+9.68*s,-.705,9.341+j*1.512,3.031,.168,.602)
      for(let z of [11.46,20.63]){
       const x=20+8.513*s
       cir(ink,x,-.248,z,1.707,.515,1.71,0,0,half)
       cir(brass,x+.26*s,-.248,z,1.446,.088,1.446,0,0,half)
      }
     }
    }else{
     for(let s of sides){
      const u=20+2.699*s
      box(nut,u,3.676,10.132,.527,4.504,.473)
      lantern(u,3.788,10.679,n===0?pink:red,.677)
      for(let i=0;i<4;i++){
       const x=20+s*(.826+i*2.061)
       box(n===0?cream:tan,x,5.53,10.223,1.952,.364,.599)
       lamp(i%2?gold:milk,x,5.291,10.738,.31)
      }
     }
     clock(20,5.238,10.619,.679)
    }
   }else if(n===2){
    box('#53284f',20,3.038,10.193,15.903,4.888,.211)
    for(let s of sides){
     for(let j=0;j<7;j++){
      const x=20+s*(7.38-j*.483),c=j%2?red:'#ae2040'
      orb(c,x,4.128,10.323,1.381,4.643,.775,0,0,.894*s)
      orb(c,20+s*(7.654-j*.283),1.122,10.401,1.352,3.238,.849,0,0,-.446*s)
      box(gold,20+s*(7.611-j*.147),2.376,10.753,.972,.391,.337)
     }
     for(let i=0;i<4;i++)star(i%2?lemon:milk,20+s*(2.153+.73*i),2.463+i%2*1.375,10.446,.329)
    }
    for(let i=-3;i<=3;i++){
     const x=20+2.06*i
     orb(gold,x,5.381,10.524,2.8,1.851,.69)
     orb(i%2?red:'#d22c42',x,5.623,10.666,2.84,1.877,.68)
     lamp(cream,x,5.753,11.087,.253)
    }
    disk(gold,20,3.343,10.33,3.424);disk(cream,20,3.341,10.41,3.268)
    emblem('stage',20,3.33,10.549,2.99)
   }else if(n===7){
    for(let j=-1;j<=1;j++){
     const x=20+j*5.278
     box(ink,x,3.46,9.999,5.131,3.679,.513)
     box(j?trim:aqua,x,3.46,10.241,4.905,3.422,.223)
     box(dark,x,3.458,10.367,4.698,3.213,.178)
     if(!j)emblem('robot',x,3.566,10.496,3.066)
     else for(let l=0;l<13;l++){
      const h=.245+1.611*Math.abs(Math.sin(l+.137*j))
      box([aqua,trim,lemon][l%3],x+(l-6)*.319,2.393+.5*h,10.527,.157,h,.096)
      box(milk,x+(l-6)*.319,2.579+h,10.53,.152,.107,.093)
     }
     for(let i=-3;i<=3;i++)box(matches((i+3)%3)?lemon:bright,x+i*.547,5.611,10.394,.312,.143,.124)
    }
   }
  }else if(n===3){
   for(let j=0;j<7;j++)box(['#1057a1','#136ab4','#2187bc','#2697cc','#39aacd','#64d5e6','#a2f4f5'][j],20,.473+j*.957,9.568,17.451,.999,.282)
   for(let i=-3;i<=3;i++){
    const x=20+i*2.46
    box(deep,x,3.253,9.878,.176,6.692,.272)
    box(gold,x,6.539,9.998,.397,.41,.338)
    for(let j=0;j<3;j++){
     const u=x+.691-.367*j
     disk(cream,u,4.166+j*.568+.584*Math.sin(i),10.191,.315-.084*j)
     disk(aqua,u,4.166+j*.568+.584*Math.sin(i),10.261,.261-.084*j)
    }
    for(let j=0;j<2;j++)fish(x-.537+1.079*j,2.847+1.17*j+.791*Math.cos(i*6.87),10.153,j?gold:coral,i%3===0)
    for(let j=0;j<4;j++){
     let h=.79+1.146*Math.abs(Math.cos(i+j))
     orb(j%2?green:mint,x+(j-2)*.321,h*.5,9.991,.45,h,.325,0,0,.624*Math.sin(i+j))
    }
   }
   for(let y of [.22,6.399])box(deep,20,y,9.923,17.67,.362,.471)
   for(let i=0;i<23;i++)orb(milk,11.721+i*.755,6.632,10.032,1.001,.362,.549)
  }else if(n===8||n===9){
   for(let i=-8;i<=8;i++){
    const x=20+i
    const h=n===9?2.248+.201*i*i/4:1.54
    box(slate,x,h*.5,9.817,.991,h,.631)
    box(n===9?ground:mark,x,h,9.822,1,.217,.711)
    if(i%2===0)box(slate,x,h+.362,9.852,.914,.777,.634)
    if(n===9&&i%2)lantern(x,h-.348,10.176,i%3?red:gold,.817)
   }
   for(let s of sides){
    const x=20+6.57*s
    cir(slate,x,2.774,9.28,1.489,5.551,1.501)
    cir(trim,x,5.471,9.29,1.848,.366,1.852)
    cone(n===8?'#5565cc':red,x,6.592,9.288,2.454,2.546,2.434)
    star(lemon,x,7.887,9.299,.436)
    if(n===9)flag(x,7.461,9.418,red)
    if(n===8)for(let j=0;j<5;j++){
     const u=20+s*(.91+j*1.122),y=3.713+Math.sin(j*1.6)*1.092
     star(j%2?lemon:milk,u,y,9.662,.326)
     if(j)wire(u,y,9.57,u-1.122*s,3.713+Math.sin((j-1)*1.6)*1.092,9.57,.041,sky)
    }
   }
   if(n===9){
    for(let j=-2;j<=2;j++)box(j%2?accent:cream,20+j*.624,3.814,9.842,.631,3.069,.456)
    disk(ink,20,3.976,10.092,2.903);emblem('keep',20,3.942,10.21,2.746)
   }
  }else{
   const panda=n===6
   for(let j=-7;j<=7;j++){
    const x=20+j*1.116
    box(panda?green:milk,x,1,9.848,.374,2.013,.503)
    dot(panda?gold:pink,x,1.98,9.839,.527)
    if(j%2)flower(x,.497,10.051,j%3?coral:milk,.866)
   }
   guardRail(11.756,1.57,9.96,28.23,1.57,9.96,panda?tan:milk)
   for(let i=-1;i<=1;i++){
    const u=20+i*5.534
    for(let s of sides){
     const x=u+s*2.518
     cir(panda?green:milk,x,2.651,9.564,.323,5.465,.321)
     for(let j=0;j<=3;j++)cir(panda?leafy:pink,x,1.051+j*1.106,9.564,.403,.232,.39)
     wire(x,3.866,9.564,u,5.451,9.564,.172,nut)
    }
    box(panda?green:wood,u,5.142,9.55,5.792,.314,.429)
    for(let j=-5;j<=5;j++){
     let x=u+j*.496
     if(panda){
      box(tan,x,5.578,9.694,.469,.341,2.092,.371)
      leaf(j%2?green:leafy,x,5.661,10.349,1.074,.384,.664,0,0,.321*j)
      if(j%3===0)lantern(x,4.088,9.597,j%2?red:gold,.722)
     }else{
      const c=j%2?milk:i?red:pink
      box(c,x,5.445,9.878,.514,.175,2.525,.371)
      orb(c,x,4.741,11.072,.531,.612,.189)
      if(j%2)flower(x,4.986,10.996,j%3?lemon:pink,.756)
     }
    }
   }
  }
 }
 // The small moving pieces are hinged to the actual props, in room
 // coordinates. Thumbnails use their resting pose. A moving record never
 // carries its tonearm and a rocking chair never takes its frame with it.
 let fixture,awake=false
 function pivot(x,y,z,draw,pose){
  if(swatch||!k.pivotAt||S.calm||!awake)return draw()
  const p=fixture
  // Ease into a larger response as either player walks up to the prop.
  // Recompute from the rest anchor on every tick to prevent drift.
  const close=o=>Math.hypot(o.x-p.x,o.z-p.z)
  const y0=y+.043,z0=p.z+z
  k.pivotAt(p.x+x,y0,z0,()=>at(-x,-y,-z,draw),(g,t,still)=>{
   const u=Math.max(0,Math.min(1,(5.6-Math.min(close(S),crew.on?close(crew):100))*.411))
   const f=still?0:u*u*(3-2*u)
   pose(g,still?0:t,f,y0,z0)
  })
 }
 function quilt(v,c){
  const rail=n===4,ward=n===0
  const frame=rail?nut:ward?mint:slate
  const top=rail?1.307:.996
  for(let i of sides)for(let j of sides){
   const x=i*1.247,z=j*1.706
   cir(frame,x,top*.661,z,.164,top*1.461,.165)
   lamp(gold,x,top*1.428,z,.29)
   if(ward)disk(ink,x,.172,z+.02,.293,.28)
  }
  for(let i of sides)box(frame,0,top*.828,i*1.723,2.549,top*.859,.151)
  box(nut,0,top-.305,0,2.641,.286,3.629)
  box(milk,0,top-.101,0,2.462,.246,3.447)
  pillows(0,top+.217,-1.133,accent)
  box(c,0,top+.116,.581,2.509,.237,2.226)
  box(cream,0,top+.281,-.417,2.582,.194,.26)
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
   const x=i*.742,z=.125+.611*j,h=top+.242
   if(ward&&v===2)for(let s of sides)orb(s===1?green:leafy,x+.112*s,h,z,.36,.074,.183,0,s*.532)
   else if(ward&&v===3)at(x,h,z,()=>heart(0,0,0,.56,cream),-half)
   else if(ward||v===3)star(cream,x,h,z,.25,true)
   else if(i===0){
    box(cream,0,h,z,2.468,.032,.103)
    if(v===1)box(cream,(j-1)*.676,h+.008,.669,.106,.036,2.005)
   }
  }
  if(awake){
   // A sleeping toy duckling, snow bun or little chestnut. The tucked
   // feet stay still while the head rises from the pillow.
   const c=ward?gold:rail?tan:milk
   const y=top+.371
   if(ward&&story){
    if(second){
     box(coral,0,y-.161,-.97,1.718,.169,.872)
     for(const s of sides){
      wire(.713*s,y-.118,-.986,.713*s,y+.936,-.986,.065,nut)
      dot(red,.713*s,y+.946,-.986,.199)
     }
     box(wood,0,y+.942,-.974,1.596,.116,.123)
    }else for(let j=0;j<11;j++){
     const q=j*tau/11
     leaf(j%2?tan:nut,.58*Math.sin(q),y-.021,-.962+.412*Math.cos(q),.614,.271,.223,.172,q,.128)
    }
   }
   orb(c,0,y,-.924,.964,.561,.749)
   for(let j of sides)orb(ward?lemon:trim,.434*j,y+.188,-.669,.269,.216,.25)
   pivot(0,y+.11,-.981,()=>{
    const h=y+.476
    orb(c,0,h,-.909,1.069,.92,.957)
    if(rail){
     orb(nut,0,h+.281,-.911,1.129,.515,.969)
     for(let i of sides)leaf(green,i*.153,h+.536,-.836,.516,.182,.223,0,0,.432*i)
    }else if(!ward)for(let i of sides){
     orb(c,i*.252,h+.413,-.916,.261,.723,.213,0,0,-i*.201)
     orb(pink,i*.252,h+.45,-.837,.138,.449,.103,0,0,-i*.201)
    }
    const sing=ward&&story&&!night
    if(ward){
     if(story){
      if(night){
       orb(blue,.125,h+.31,-1.017,.971,.46,.997,0,0,-.316)
       dot(cream,.593,h+.331,-1.036,.221)
       star(cream,.178,h+.437,-.589,.142)
      }else{
       for(let s of sides)leaf(s>0?green:leafy,s*.158,h+.497,-.899,.524,.179,.212,0,0,s*.38)
      }
     }
     orb('#fa733d',0,h+.012,-.405,.376,.119,.284)
     if(sing)orb(red,0,h-.104,-.439,.312,.124,.242)
    }
    else dot(rail?ink:pink,0,h+.047,-.432,.156)
    for(let j of sides){
     orb(ink,.232*j,h+.168,-.497,.176,sing?.214:.063,.079,0,0,j*.071)
     if(sing)dot(milk,.232*j-.034,h+.223,-.462,.069)
     orb(pink,.354*j,h+.034,-.577,.167,.086,.111)
    }
   },(g,t,f,y)=>{g.position.y=y+.044*Math.sin(t*2.181)+.088*f;g.rotation.z=.094*Math.sin(t*1.038)+.209*f})
  }
  if(story&&rail){
   // The bunk becomes a little engine for either season.
   for(let s of sides){
    if(night)star(sky,.933*s,top+.551,-.411,.297)
    else leaf(red,.933*s,top+.482,-.471,.592,.413,.14,0,0,.371*s)
   }
   for(let j=-1;j<=1;j++){
    const x=.576*j
    disk(second?sky:nut,x,top-.057,1.821,.463)
    disk(gold,x,top-.057,1.909,.297)
   }
   wire(-.58,top-.048,1.953,.58,top-.048,1.953,.072,cream)
  }
  if(rail)for(let i of sides)guardRail(1.438*i,top+.661,-.279,1.438*i,top+.661,1.69,brass)
 }
 function vase(v,c){
  stool(0,0,2.718,.83,1.945,tan)
  orb(sky,0,1.509,0,1.196,1.121,1.09)
  cir(blue,0,1.869,0,.748,.588,.692)
  cir(milk,0,2.141,0,.901,.179,.908)
  heart(0,1.511,.572,.933,cream)
  pivot(0,2.127,0,()=>{
  for(let j=-2;j<=2;j++){
   const u=.587*j,h=3.571-.299*Math.abs(j),z=.245*Math.sin(j*3.73)
   wire(0,2.161,0,u,h,z,.101,green)
   orb(leafy,u*.678,2.546,z,.703,.279,.218,0,0,j>0?.636:-.636)
   if(v===1)at(u,h,z,()=>flower(0,0,0,c,1.212),half)
   else if(v===2){
    part('t',c,u,h,z,.627,.623,.642)
    dot(lemon,u,h-.316,z,.291)
   }else for(let s=-1;s<=1;s++)orb(s===0?pink:c,u+s*.153,h,z+.124*(s===0),.316,.666,.378,0,0,-s*.523)
  }
  },(g,t,f)=>g.rotation.z=(.051+.093*f)*Math.sin(t*2.167))
 }
 function book(v,c){
  stool(0,0,2.956,.936,2.211,tan)
  for(let j=0;j<3;j++)at(-.27,1.126+j*.206,-.382,()=>{
   box(j%2?green:red,0,0,0,1.913,.199,1.321)
   box(cream,.058,.01,.057,1.894,.117,1.278)
  },0,.152*j)
  at(.216,2.155,.424,()=>{
   for(let s of sides){
    const x=s*.571
    box(c,x,0,0,1.167,1.627,.193,0,s*.163)
    box(milk,x,0,.115,1.04,1.417,.121,0,s*.151)
    if(s<0)for(let i=0;i<5;i++)box(nut,x-.023,.43-i*.229,.231,i===4?.43:.713,.063,.065)
    else if(v===1){
     box(nut,x,-.222,.279,.107,.578,.109)
     cone(green,x,.187,.289,.881,.881,.177)
    }else if(v===2){
     box(blue,x,-.269,.277,.697,.234,.091)
     box(nut,x,.166,.265,.062,.724,.089)
     cone(red,x+.124,.164,.293,.325,.501,.069)
    }else{
     disk(gold,x,.039,.243,.56)
     for(let i=0;i<8;i++)box(gold,x+.396*Math.cos(i*pi/4),.038+.396*Math.sin(i*pi/4),.257,.172,.063,.091,0,0,i*pi/4)
    }
   }
   box(red,-.163,-.664,.301,.111,.614,.09)
  },-.292)
  if(awake)pivot(.069,1.485,.984,()=>{
   wire(.069,1.487,.982,.071,.772,1.697,.065,red)
   part('o',gold,.071,.614,1.701,.311,.41,.155)
   dot(milk,.076,.653,1.767,.094)
   for(let i of sides)wire(.07,.479,1.702,.077+.066*i,.31,1.694,.058,red)
  },(g,t,f)=>g.rotation.z=(.205+.238*f)*Math.sin(t*3.231))
 }
 function hearth(v,c){
  const logs=[3,1,2][v-1]
  box(ink,0,1.573,-.776,3.519,3.093,.452)
  box(slate,0,.261,0,3.634,.468,2.454)
  for(let j=0;j<6;j++){
   const count=j>=4?5:2
   for(let i=0;i<count;i++)box((j+i)%2?'#ac493e':'#cf6444',count===5?(i-2)*.672:i?1.366:-1.366,.743+j*.481,-.462,.649,.459,1.132)
  }
  for(let i=0;i<logs;i++){
   const x=(i-(logs-1)/2)*.559
   cir(nut,x,.747,.467,.494,1.312,.491,half)
   disk(tan,x,.751,1.127,.357)
   disk(nut,x,.743,1.179,.229)
   pivot(x,.974,.082,()=>{
    cone(c,x,1.461,.108,.817,.988+logs*.236,.633,.067,0,(i-1)*.213)
    gem(lemon,x,1.335,.422,.411,.846,.384)
   },(g,t,f)=>{
    g.rotation.z=.129*Math.sin(t*3.691+i)
    g.scale.setScalar(.931+.072*Math.sin(t*5.427+i*2)+f*.116)
   })
  }
  for(let j of sides)lamp(brass,j*1.142,.853,1.048,.221)
  box(wood,0,3.487,-.437,3.768,.262,1.535)
  for(let s of sides){cone(green,s*1.191,4.075,-.573,.846,1.108,.757);lamp(gold,s*1.191,4.623,-.571,.218)}
  clock(0,4.143,-.578,.593)
 }
 function drinks(v,c,soda){
  stool(0,0,3.198,.893,2.212,soda?pink:accent)
  for(let s of sides){
   const u=s*.759,h=soda?1.41:.877
   cir(milk,u,1.039,0,1.309,.131,1.304)
   cir(soda?sky:milk,u,1.123+h*.5,0,.906,h,.894)
   cir(c,u,1.127+h*.5,0,.932,h*.694,.91)
   cir(c,u,1.144+h,0,.764,.094,.773)
   if(soda){
    for(let i=0;i<6;i++){
     const dx=.191*Math.cos(i*tau/6)
     dot(milk,u+dx,1.219+.173*i,.411,.106)
    }
    wire(u+.093*s,2.17,0,u-.271*s,3.071,.05,.089,red)
    wire(u-.271*s,3.071,.05,u-.466*s,3.22,.05,.083,milk)
    disk(milk,u+.35*s,2.65,.088,.544);disk(c,u+.35*s,2.653,.16,.439)
   }else{
    disk(milk,u+.446*s,1.528,0,.683,.714)
    disk(nut,u+.491*s,1.522,.076,.347)
    if(v===2)for(let i=0;i<3;i++)box(milk,u+.206*Math.sin(i*2.1),2.187+.052*i,.211*Math.cos(i*2.1),.24,.211,.241,0,.4*i)
    if(v===1)for(let i of sides)orb(leafy,u+.292*i,2.073,.109,.532,.163,.174,0,0,.539*i)
    if(v===3)dot(red,u-.25,2.167,.197,.281)
    if(n===1&&story){
     if(second)for(let j=0;j<3;j++){
      const r=j*pi/3
      wire(u+.272*Math.cos(r),1.547+.272*Math.sin(r),.479,u-.272*Math.cos(r),1.547-.272*Math.sin(r),.479,.048,milk)
     }
     else star(gold,u,1.56,.498,.313)
     if(!night){
      // Pipkin's milk biscuit, nestled against the cup.
      const bx=u+s*.339
      orb(ink,bx,1.274,.809,.49,.462,.259)
      orb(cream,bx,1.274,.893,.338,.367,.144)
      dot(ink,bx,1.48,.823,.488)
      for(let side of sides){
       dot(milk,bx+.096*side,1.533,1.027,.166)
       dot(ink,bx+.096*side,1.557,1.084,.078)
      }
      gem(gold,bx,1.477,1.096,.145,.141,.171)
     }
    }else heart(u,1.567,.459,.573,cream)
   }
   if(awake){
    const y=soda?2.753:2.365
    pivot(u,y,.024,()=>{
     if(soda){
      for(let i=0;i<3;i++)orb(cream,u+s*(i%2?.098:-.096),y+.29*i,.172,.19,.197,.169)
     }else for(let i=0;i<5;i++){
      const x=u+.09*s*Math.sin(i*1.603)
      const a=u+.09*s*Math.sin((i+1)*1.603)
      wire(x,y+.153*i,.057,a,y+.153*(i+1),.057,.076,milk)
     }
    },(o,t,f,h)=>{
     o.position.y=h+.097*Math.sin(t*2.608+s)
     o.rotation.z=.159*Math.sin(2.32*t+1.88*s)
     o.scale.setScalar(.878+f*.194+.115*Math.cos(2.803*t+s))
    })
   }
  }
 }
 function drums(v,c){
  for(let i=0;i<v;i++){
   const x=(i-(v-1)/2)*(v===2?2.422:1.743),h=i===1?1.449:1.317,r=v===3?.805:1
   at(x,.124,0,()=>{
    for(let s of sides)wire(.899*s,0,0,-.881*s,1.538,0,.216,nut)
    at(0,h+.373,0,()=>{
     cir(c,0,0,0,2.084,1.983,2.096,half)
     for(let s of sides)disk(gold,0,0,s*.774,2.193,2.183,.198)
     disk(nut,0,0,1.011,2.153)
     disk(cream,0,0,1.104,2)
     for(let j=0;j<16;j++)dot(brass,.894*Math.cos(j*tau/16),.894*Math.sin(j*tau/16),1.17,.13)
     disk(red,0,0,1.177,.64)
    },-.377)
    for(let s of sides)wire(0,2.447,-.926,.683*s,3.381,-.923,.137,tan)
   },0,0,0,r)
   if(awake){
    const side=i%2?1:-1
    const y=.124+(h+.792)*r,z=1.282*r
    const a=x+.816*side*r,b=.813*r,d=1.398*r
    box(brass,a,b*.5,d,.129,b,.123)
    dot(gold,a,b,d,.295)
    pivot(a,b,d,()=>{
     wire(a,b,d,x,y,z,.106,tan)
     dot(red,x,y,z,.321*r);dot(milk,x-.048,y+.078,z+.12,.119*r)
    },(g,t,f)=>g.rotation.x=(.196+.119*f)*(1-Math.cos(t*5.201+i*pi)))
   }
  }
 }
 function fan(v,c){
  stool(0,0,2.863,.625,1.479,tan)
  pivot(0,.921,0,()=>{
  for(let j=-5;j<=5;j++){
   const q=j*.243
   const u=Math.sin(q),y=Math.cos(q)
   box(j%2?c:cream,1.287*u,.927+1.287*y,0,.421,1.053,.191,0,0,-q)
   wire(0,.927,.139,1.633*u,.927+1.633*y,.139,.059,nut)
   dot(gold,1.781*u,.931+1.781*y,.102,.145)
  }
  disk(red,0,.932,.219,.278)
  },(g,t,f)=>g.rotation.z=(.118+.106*f)*Math.sin(t*2.747))
 }
 function lion(v,c){
  stool(0,0,2.964,.639,1.236,slate)
  pivot(0,.928,0,()=>{
  orb(c,0,1.908,0,2.56,2.354,1.882)
  for(let j=0;j<12;j++)dot(j%2?gold:milk,1.196*Math.cos(j*tau/12),1.976+1.053*Math.sin(j*tau/12),.41,.556)
  for(let s of sides){
   const x=.571*s
   disk(dark,x,2.308,.93,1.01)
   disk(milk,x,2.302,1.01,.828)
   disk(ink,x,2.343,1.101,.51)
   dot(milk,x-.068,2.437,1.171,.136)
   orb(milk,x,2.787,1.041,.942,.217,.209,0,0,s*(night?-.27:.248))
   if(night){
    orb(pink,x,1.938,1.03,.532,.173,.22)
    for(const h of sides)wire(x,2.336,1.203,x+h*.211,2.46,1.203,.128,cream)
   }
   orb(c,x,1.571,.957,.924,.627,.333)
   box(milk,x*.42,1.355,1.169,.329,.293,.145)
  }
  if(story&&second)foldArt.bloom(k,0,3.014,.974,.441,pink)
  else lamp(gold,0,2.964,1.032,story?.64:.436)
  if(story)for(let s of sides)wire(.293*s,1.223,.513,.578*s,1.163,.986,.111,second?pink:gold)
  orb(ink,0,1.805,1.041,.614,.365,.341)
  },(g,t,f,y)=>{
   g.rotation.x=-.093+.111*Math.sin(3.684*t);g.rotation.y=(.152+.17*f)*Math.sin(2.504*t)
   if(story){
    const bounce=Math.max(0,Math.sin(t*3.684))
    if(night)g.rotation.x+=.394*bounce*(.461+f*.539)
    else g.position.y=y+.356*bounce*(.553+f*.447)
   }
  })
 }
 function turtlePool(v,c){
  cir(deep,0,.218,0,3.906,.433,3.825)
  cir(cream,0,.45,0,3.789,.197,3.707)
  cir(night?'#395594':aqua,0,.566,0,3.557,.074,3.621)
  if(story)for(let j=0;j<7;j++){
   const q=tau*j/7
   if(night)star(cream,1.441*Math.sin(q),.621,1.476*Math.cos(q),.195,true)
   else disk(gold,1.617*Math.sin(q),.582,1.587*Math.cos(q),.198)
  }
  const line=story&&!second
  const total=[2,1,3][v-1]
  pivot(0,.6,0,()=>{
  for(let i=0;i<total;i++)at(line?(i-(total-1)/2)*1.011:total===1?0:Math.sin(i*tau/total+.446)*.836,.709,line||total===1?0:Math.cos(i*tau/total+.446)*.836,()=>{
   for(let s of sides)for(let j of sides)orb(leafy,s*.463,0,j*.316,.473,.181,.278,0,-s*j*.318)
   orb(leafy,0,.133,0,.967,.399,1.153)
   orb(green,0,.223,-.109,.919,.584,1.058)
   cir(c,0,.521,-.118,.417,.078,.408)
   orb(leafy,0,.229,.51,.657,.598,.632)
   face(0,.27,.801,.595)
  },0,line?0:(i-1)*.611,0,total===1?1.311:line?.706:.777)
  },(g,t,f)=>{g.rotation.y=line?.221*Math.sin(t*1.694):total===1?Math.sin(t*1.375)*.749:-t*.633;g.position.y=.659+.025*Math.sin(t*2)+.044*f})
 }
 function coralGarden(v,c){
  for(let i=-2;i<=2;i++){
   const x=i*.669,h=1.808+.321*(2-Math.abs(i))
   leaf(i%2?tan:cream,x,.398,0,1.076,.921,1.187)
   pivot(x,.432,0,()=>{
   cir(c,x,h*.5+.392,0,.279,h,.293)
   if(v===3){
    cir(c,x,h+.44,0,.431,.27,.436)
    cir(wood,x,h+.608,0,.216,.073,.216)
   }else for(let s of sides){
    const dx=s*(v===2?.451:.236)
    wire(x,h*.64,0,x+dx,h+.242,.026,.157,c)
    dot(cream,x+dx,h+.272,.02,.179)
    if(v===2)wire(x+.614*dx,h*.912,.022,x+.3*dx,h+.33,.139,.126,pink)
   }
   },(g,t,f)=>g.rotation.z=(.073+f*.049)*Math.sin(t*2.063+.338*i))
  }
  star(coral,0,.693,.717,.455)
 }
 function beacon(v,c){
  for(let i=0;i<4;i++)cir(i%2?cream:deep,0,.393+i*.606,0,1.576-i*.186,.598,1.576-i*.186)
  cir(nut,0,2.57,0,1.664,.174,1.672)
  dot(c,0,2.974,0,.957)
  if(awake)pivot(0,2.974,0,()=>{
   for(let j of sides){
    disk(c,0,3.019,.715*j,.602,.417)
    disk(cream,0,3.019,.768*j,.423,.252)
   }
  },(g,t)=>g.rotation.y=t*1.486)
  for(let i=0;i<6;i++)cir(gold,.641*Math.sin(i*tau/6),3.016,.641*Math.cos(i*tau/6),.083,.887,.087)
  cone(red,0,3.698,0,1.687,.666,1.683)
  lamp(c,0,4.088,0,.253)
 }
 function flagStand(v,c){
  cir(nut,0,.233,0,1.664,.449,1.677)
  cir(gold,0,.524,0,1.242,.183,1.256)
  for(let s of sides){
   wire(-.583*s,.603,0,-.877,1.963,0,.149,brass)
  }
  cir(nut,-.876,1.981,0,.182,3.673,.182)
  lamp(gold,-.874,3.827,0,.346)
  pivot(-.876,2.796,0,()=>{
  for(let i=0;i<8;i++){
   const u=-.687+i*.309,h=2.796+.077*Math.sin(i)
   box(c,u,h,0,.316,1.454,.142)
   if(v===1){if(i%2===0)for(let j=-1;j<=1;j++)disk(milk,u,h+j*.454,.106,.219)}
   else if(v===2){for(let j=0;j<4;j++)if((i+j)%2)box(milk,u,h-.546+.361*j,.075,.319,.362,.083)}
   else for(let j of sides)box(milk,u,h+.299*j,.064,.311,.234,.096)
  }
  },(g,t,f)=>g.rotation.y=(.124+f*.103)*Math.sin(t*2.851))
 }
 function chest(c,open=false){
  box(nut,0,.913,0,2.899,1.568,1.883)
  box(c,0,.917,.063,2.729,1.394,1.928)
  for(let s of sides){
   box(nut,1.029*s,.969,.043,.224,1.651,2.068)
   box(gold,1.021*s,1.061,1.079,.277,.36,.167)
   for(let j of sides)box(gold,1.373*s,.972+j*.636,1.019,.234,.231,.187)
  }
  box(gold,0,1.363,1.081,2.744,.176,.186)
  box(brass,0,1.136,1.158,.548,.617,.167)
  disk(ink,0,1.233,1.281,.157)
  box(ink,0,1.092,1.287,.081,.211,.083)
  if(open){
   pivot(0,1.591,-.763,()=>{
   box(nut,0,2.453,-.952,2.94,1.89,.34,-.247)
   box(red,0,2.484,-.842,2.663,1.704,.314,-.247)
   },(g,t,f)=>g.rotation.x=-.051*(1+Math.sin(t*2.611))-.31*f)
   for(let i=0;i<9;i++){
    const x=(i%3-1)*.784,z=-.551+(i/3|0)*.578
    for(let j=0;j<(i*7)%3+2;j++)cir(gold,x,1.718+.111*j,z,.513,.106,.498)
   }
   for(let i=0;i<5;i++){
    const x=(i-2)*.532,h=i%2?2.418:2.192
    gem(c,x,h,.106,.791,.91,.727,0,.71*i,-.179*i)
    star(milk,x+.066,h+.318,.371,.109)
   }
  }else{
   box(nut,0,1.911,.093,1.053,.424,.237)
   box(gold,0,1.804,.129,.756,.184,.289)
   pivot(.499,1.341,1.17,()=>{
    box(cream,.598,1.016,1.139,.386,.542,.115,0,0,-.344)
    gem(blue,.598,1.066,1.241,.187,.236,.123)
    wire(.514,1.371,1.171,.623,1.344,1.286,.051,nut)
   },(g,t,f)=>g.rotation.z=.156+(f*.339+.343)*Math.sin(t*3.644))
   for(let i of sides)for(let j of sides)disk(ink,i*1.189,.21,j*.791,.412)
  }
 }
 function iceCart(v,c){
  const count=[1,3,2][v-1]
  box(milk,0,.893,0,3.151,1.142,1.655)
  box(accent,0,1.473,0,3.288,.156,1.769)
  for(let i=-4;i<=4;i++)box(i%2?c:cream,i*.327,.937,.861,.326,.988,.095)
  for(let s of sides){
   disk(nut,s*1.161,.533,.991,1.046)
   disk(cream,s*1.161,.533,1.079,.834)
   disk(accent,s*1.161,.533,1.166,.351)
  }
  for(let i=-1;i<=1;i++){
   const u=i*1.058
   cone(tan,u,1.974,0,.832,.875,.854,pi)
   for(let j=0;j<count;j++){
    const y=2.509+.491*j
    orb([c,cream,mint][j],u,y,0,.864,.763,.898)
    for(let k=-1;k<=1;k++)box([red,trim,green][k+1],u+.199*k,y+.115,.397,.061,.166,.055,0,0,.611*k)
   }
   lamp(red,u,2.473+count*.491,0,.237)
   if(awake){
    const y=2.543+count*.491
    pivot(u,y,0,()=>{
     wire(u,y,0,u+.124,y+.31,0,.047,nut)
     leaf(green,u+.232,y+.303,0,.369,.191,.212,0,0,-.432)
    },(g,t,f)=>g.rotation.z=(.467+f*.351)*Math.sin(t*2.613+i))
   }
  }
 }
 function umbrella(v,c){
  cir(slate,0,.186,0,1.424,.36,1.427)
  cir(nut,0,1.81,0,.147,3.547,.151)
  cir(cream,0,1.079,0,2.196,.152,2.202)
  cupcake(0,1.172,0,.541)
  pivot(0,3.067,0,()=>{
  for(let i=0;i<12;i++){
   const q=i*tau/12,u=Math.sin(q),z=Math.cos(q)
   // Rotate each rib around the pole before tipping the canopy down.
   at(u*.88,3.036,z*.88,()=>orb(i%2?c:milk,0,0,0,1.034,.417,2.131,.345),0,q)
   orb(i%2?c:cream,u*1.549,2.674,z*1.549,.877,.447,.814)
   if(night&&i%2)star(lemon,u*1.361,3.08,z*1.36,.289,true)
  }
  if(story){
   if(second)for(let s of sides){
    wire(s*1.062,2.734,1.147,s*1.062,1.448,1.147,.064,nut)
    box(wood,1.062*s,1.325,1.147,.814,.646,.145)
    heart(1.062*s,1.373,1.249,.472,cream)
   }
   else {
    cir(wood,.767,.421,1.228,.391,.871,.403)
    cir(cream,.767,.842,1.228,1.048,.161,1.061)
    at(.767,.925,1.228,()=>toyPanda(false),-.193,-.336,0,.854)
   }
  }
  dot(brass,0,3.623,0,.431)
  },(g,t)=>g.rotation.y=t*.445)
 }
 function toyPanda(jump){
  orb(milk,0,.354,0,.786,.668,.721)
  orb(ink,0,.476,.026,.869,.274,.721)
  for(const s of sides){
   orb(ink,s*.23,.156,.312,.361,.287,.396)
   orb(ink,s*.403,.498,jump?.118:.281,.262,.568,.237,0,0,(jump?-1:.803)*s)
  }
  orb(milk,0,.889,0,1.077,.927,.952)
  for(const s of sides){
   dot(ink,.411*s,1.236,-.058,.39)
   orb(ink,.221*s,.944,.421,.283,.331,.122,0,0,.172*s)
   dot(milk,.219*s-.018,1.013,.493,.096)
   dot(pink,.312*s,.791,.367,.121)
  }
  dot(ink,0,.798,.441,.122)
  box(leafy,0,.588,.297,.467,.138,.213)
 }
 function swing(v,c){
  for(let s of sides){
   for(let j of sides){
    wire(s*2.202,.148,1.256*j,s*2.168,3.953,0,.312,nut)
    lamp(gold,s*2.169,3.886,0,.474)
   }
   for(let j=0;j<3;j++)leaf(j%2?green:leafy,s*(1.947+.27*j),4.111-.133*j,.047,.729,.313,.39,0,0,-j*.473*s)
  }
  box(tan,0,3.841,0,5.184,.273,.334)
  if(story)for(let i=-2;i<=2;i++){
   const x=.79*i
   if(night)star(gold,x,3.823,.246,.259)
   else leaf(leafy,x,3.843,.225,.594,.252,.149,0,0,.433)
  }
  const count=v===1?2:1
  for(let j=0;j<count;j++){
   const u=count===2?(j?1.062:-1.062):0
   pivot(u,3.935,0,()=>{
   for(let s of sides)wire(u+s*.641,.841,.257,u+s*.641,3.993,0,.079,brass)
   if(v===3){
    disk(ink,0,1.221,.212,1.554,1.661,.432)
    disk(c,0,1.214,.383,1.312,1.384,.222)
    disk(tan,0,1.189,.517,.722,.781,.087)
   }else{
    box(c,u,.857,.299,1.534,.224,1.017)
    box(c,u,1.168,-.128,1.428,.472,.144)
    star(cream,u,1.162,.021,.211)
   }
   if(story&&(!j||second)){
    const h=v===3?1.965:1.006
    at(u,h,.418,()=>toyPanda(second),-.218,j?.083:-.086,0,v===3?.716:.834)
   }
   },(g,t,f)=>{
    const arc=(.185+.177*f)*Math.sin(2.51*t-.613*j)
    g.rotation.x=story&&second?-.747*arc:arc
    if(story&&!second)g.rotation.z=.058*Math.sin(2.51*t+j)
   })
  }
 }
 function snack(v,c){
  part('t',tan,0,.641,0,2.71,1.069,2.503,pi)
  for(let j=0;j<5;j++)cir(j%2?nut:wood,0,.266+j*.219,0,2.004+.189*j,.133,1.916+.18*j)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const x=.693*i,z=j*.54,h=1.213+.163*Math.cos(i*2+j)
   if(!i)pivot(x,1.116,z,paint,(g,t,f)=>g.rotation.z=(.084+.067*f)*Math.sin(2.196*t+j))
   else paint()
   function paint(){
   if(v===3){
    const l=1.476+.428*Math.cos(i+j*3)
    cir(c,x,1.054+l/2,z,.381,l,.362,0,0,-.166*i)
    for(let k=0;k<3;k++)cir(green,x+i*.107*k,1.233+k*l*.341,z,.413,.102,.401,0,0,-.167*i)
    leaf(leafy,x+i*.297,l+.941,z,.808,.292,.396,0,0,.548*i)
   }else{
    lamp(c,x,h,z,.782)
    leaf(green,x+.118,h+.417,z,.398,.166,.191,0,0,.553)
   }
   }
  }
 }
 function ball(v,c){
  pivot(0,1.232,0,()=>{
  dot(milk,0,1.204,0,2.16)
  for(let i=-1;i<=1;i++)for(let j=0;j<6;j++){
   const t=i*.849,q=(j+(i?.48:0))*tau/6
   orb(c,.912*Math.cos(t)*Math.sin(q),1.205+.912*Math.sin(t),.912*Math.cos(t)*Math.cos(q),.641,.633,.623)
  }
  for(let s of sides)dot(c,0,1.205+s*.928,0,.579)
  },(g,t,f,y,z)=>{
   const shift=(.432+f*.211)*Math.sin(1.73*t)
   g.position.z=z+shift;g.rotation.x=shift/1.217
  })
 }
 function rover(v,c){
  const count=[1,3,2][v-1]
  for(let i of sides)for(let j of sides){
   const x=i*1.186,z=j*.832
   cir(ink,x,.553,z,1.119,.416,1.101,0,0,half)
   cir(c,x+.2*i,.572,z,.816,.111,.82,0,0,half)
   cir(gold,x+.267*i,.573,z,.392,.121,.397,0,0,half)
  }
  box(ink,0,.958,0,2.667,1.106,2.244)
  box(c,0,1.289,0,2.818,.476,2.28)
  pivot(0,1.53,0,()=>{
  box(dark,0,2.081,0,2.179,1.257,1.596)
  box(c,0,2.694,0,2.066,.166,1.489)
  for(let j=0;j<count;j++){
   const x=(j-(count-1)/2)*.663
   disk(c,x,2.144,.836,.467,.573)
   dot(milk,x-.067,2.218,.932,.125)
  }
  if(story)for(let s of sides){
   disk(night?lemon:aqua,s*.833,1.713,.872,.263)
   if(second){
    cone(pink,s*.632,2.992,.176,.426,.563,.362,0,0,-s*.338)
    dot(lemon,s*.699,3.214,.177,.161)
   }else{
    wire(1.117*s,2.284,.072,1.336*s,2.284,.072,.251,nut)
    orb(red,1.324*s,2.114,.032,.351,.781,.603)
   }
  }
  wire(.518,2.683,0,.729,3.362,.069,.152,ink)
  lamp(trim,.723,3.432,.069,.339)
  },(g,t,f)=>{g.rotation.y=(.153+.303*f)*Math.sin(t*2.063);g.rotation.z=.04*Math.sin(t*3.98)})
  for(let j=-2;j<=2;j++)box(j%2?trim:aqua,j*.397,.773,1.156,.253,.156,.137)
 }
 function battery(v,c){
  const cells=4-v
  box(ink,0,.513,0,3.157,.967,1.938)
  box(aqua,0,.874,0,3.28,.18,2.086)
  for(let i=0;i<3;i++){
   const x=(i-1)*1.013
   cir(slate,x,1.049,0,.973,.212,.922)
   if(i>=cells)continue
   cir(c,x,1.835,0,.788,1.486,.799)
   for(let j of sides)cir(milk,x,1.798+.652*j,0,.811,.156,.863)
   cir(brass,x,2.681,0,.476,.233,.518)
   for(let t of [0,half])box(ink,x,1.876,.397,.104,.442,.078,0,0,t)
  }
  for(let j=-1;j<=1;j++){
   const x=j*.664
   if(j+1<cells)pivot(x,.451,1.014,()=>lamp(c,x,.451,1.014,.289),(g,t,f)=>g.scale.setScalar(.87+.231*Math.sin(t*3.548-j*1.708)+.17*f))
   else lamp(slate,x,.451,.994,.26)
  }
 }
 function deck(v,c){
  box(slate,0,.622,0,3.359,1.17,2.651)
  box(ink,0,1.177,0,3.47,.264,2.797)
  for(let s of sides){
   disk(ink,1.073*s,.616,1.381,.831)
   disk(trim,1.073*s,.616,1.483,.575)
   disk(dark,1.073*s,.616,1.54,.323)
  }
  const x=-.203,z=-.037
  cir('#7667bb',x,1.338,z,2.523,.126,2.523)
  cir(ink,x,1.434,z,2.397,.086,2.397)
  for(let i=0;i<6;i++)cir(i%2?'#423a63':'#252041',x,1.486+i*.007,z,2.276-i*.149,.016,2.276-i*.149)
  cir(c,x,1.541,z,1.253,.043,1.253)
  cir(milk,x,1.589,z,.176,.113,.176)
  pivot(x,1.54,z,()=>{
   for(let s of sides){
    for(let j=0;j<3;j++)box(s>0?milk:trim,x+s*.367,1.57,z+j*.091-.089,.258-.062*j,.035,.054)
    for(let j=0;j<2;j++)box('#9086b2',x+.349*s,1.533,z+s*(.797+.187*j),.347,.027,.059,0,.359)
   }
  },(g,t)=>g.rotation.y=-(t*1.846)%tau)
  cir(brass,1.268,1.564,-.91,.419,.54,.419)
  wire(1.261,1.84,-.91,1.125,1.789,.278,.11,milk)
  wire(1.125,1.789,.278,.446,1.645,.572,.11,milk)
  box(gold,.474,1.623,.571,.287,.209,.283)
  for(let i=-1;i<=1;i++)box(i?aqua:c,i*.265,.623,1.37,.18,.161,.088)
 }
 function moon(v,c){
  cir(slate,0,.317,0,3.281,.55,2.227)
  cir(brass,0,.589,0,3.122,.18,2.223)
  disk(gold,0,2.329,0,3.372,3.382,.424)
  disk(dark,0,2.331,.169,3.232,3.231,.274)
  if(v===3){
   for(let j=0;j<15;j++){
    let dy=(j-7)*.149,u=Math.sqrt(1.301-dy*dy)
    box(c,-u/2,2.319+dy,.374,u,.153,.102)
   }
  }else{
   disk(c,0,2.31,.369,2.36)
   if(v===1)disk(dark,.329,2.47,.46,2.187)
   else for(const [x,y,r] of [[-.536,.624,.332],[.282,-.517,.427],[.615,.071,.238]])disk('#ebbd5a',x,2.316+y,.461,r)
  }
  if(story){
   if(second)star(gold,0,1.116,.972,.382)
   else{
    disk(blue,0,1.166,.942,.769)
    orb(leafy,-.093,1.247,1.014,.466,.28,.096,0,0,-.323)
    orb(leafy,.149,.964,1.014,.265,.146,.068)
   }
  }
  pivot(0,2.303,0,()=>{
   if(story){
    if(night){
     orb(milk,1.307,2.307,.793,.359,.278,.944)
     box(red,1.311,2.298,.836,1.019,.116,.293)
     box(red,1.311,2.494,.392,.131,.253,.313)
    }else{
     box(cream,1.25,2.306,.728,.752,.752,.099,0,0,.786)
     box(coral,1.25,2.306,.797,.633,.633,.111,0,0,.786)
     star(gold,1.25,2.306,.894,.214)
    }
   }
   for(let i=0;i<12;i++)star(i%2?cream:gold,1.389*Math.sin(i*tau/12),2.303+1.388*Math.cos(i*tau/12),.422,.143)
  },(g,t)=>g.rotation.z=t*.193)
 }
 function telescope(v,c){
  for(let i=0;i<3;i++)wire(1.241*Math.sin(i*tau/3),.078,1.241*Math.cos(i*tau/3),0,2.148,0,.193,nut)
  lamp(gold,0,2.137,0,.588)
  const size=v===1?1.15:.869
  pivot(0,2.169,0,()=>at(0,2.597,0,()=>{
   cir(c,.362,0,0,1.076,2.076,1.041,0,0,half)
   cir(slate,-.913,0,0,.649,.638,.626,0,0,half)
   for(let i of [-1.275,-.689,.951,1.377])cir(gold,i,0,0,i<-1?.784:1.233,.136,i<-1?.783:1.227,0,0,half)
   cir(sky,1.455,0,0,.994,.133,.991,0,0,half)
   for(let s of sides)lamp(milk,1.533,.156*s,.267,.133)
  },0,-.37,.456,size),(g,t,f)=>{g.rotation.y=.241*Math.sin(t*1.253)-.291*f;g.rotation.z=.102*Math.sin(t*1.774)+.188*f})
 }
 function planet(v,c){
  cir(slate,0,.218,0,2.83,.414,2.769)
  cir(brass,0,.551,0,2.469,.244,2.353)
  cir(ink,0,.856,0,.276,.878,.279)
  dot(c,0,1.838,0,1.882)
  pivot(0,1.838,0,()=>at(0,1.841,0,()=>{
   if(v===3){
    for(let j=0;j<32;j++){
     const q=j*tau/32
     orb(j%4?trim:cream,1.476*Math.sin(q),0,1.471*Math.cos(q),.43,.117,.43)
    }
   }else if(v===1){
    for(let i=-2;i<3;i++)orb(green,.787*Math.sin(i),.236*i,.749*Math.cos(i),.447,.637,.611)
   }else for(let i=-2;i<=2;i++)cir(i%2?tan:nut,0,i*.349,0,i%2?1.789:i?1.338:1.91,.119,i%2?1.789:i?1.338:1.91)
  },.341,0,.479),(g,t,f)=>g.rotation.y=t*.672+.306*f)
 }
 function egg(v,c){
  for(let j=0;j<12;j++){
   const q=j*tau/12
   leaf(j%2?wood:gold,1.092*Math.sin(q),.633,1.093*Math.cos(q),1.784,.683,.726,.168,q)
  }
  // Keep the chosen shell in the room after the bedtime story. The
  // little one still hears her visitors after a reload or a change of quilt.
  if(!swatch&&S.foldouts?.[9])return dragonBook.nursery(k,v,c,S.foldouts[9],pivot)
  pivot(0,.704,0,()=>{
  orb(milk,0,1.644,0,2.283,3.004,2.281)
  for(let j=0;j<7;j++){
   const q=j*tau/7
   for(let t of [-1,0,1]){
    at(1.072*Math.sin(q+t*.427),1.686+t*.594,1.07*Math.cos(q+t*.427),()=>{
     if(v===2)heart(0,0,-.011,.561,c)
     else if(v===1)box(c,0,0,0,1.179,.231,.149,0,0,.243)
     else dot(c,0,0,0,.387)
    },0,q+t*.427)
   }
  }
  },(g,t,f)=>{
   const beat=Math.pow(Math.max(0,Math.sin(t*1.728)),5)
   g.rotation.z=(.128+.12*f)*beat*Math.sin(t*11.33)
  })
 }
 function lights(v,c){
  const count=[2,1,3][v-1]
  for(let s of sides){
   box(nut,1.367*s,1.486,0,.243,2.969,.26)
   box(brass,1.364*s,.317,0,.544,.584,.561)
   lamp(gold,1.362*s,3.061,0,.383)
  }
  box(nut,0,2.878,0,3.228,.258,.269)
  for(let i=0;i<count;i++){
   const x=(i-(count-1)*.5)*.974
   pivot(x,2.841,0,()=>{
    wire(x,2.891,0,x,2.149,0,.086,gold)
    lantern(x,1.729,0,c,count===1?1.41:count===2?1.096:.801)
   },(g,t,f)=>g.rotation.z=(.133+f*.118)*Math.sin(t*2.742+.182*i))
  }
 }
 const furnishings=[
  [quilt,vase,book],[quilt,hearth,(v,c)=>drinks(v,c,false)],[drums,fan,lion],
  [turtlePool,coralGarden,beacon],[quilt,flagStand,(v,c)=>chest(c)],
  [iceCart,umbrella,(v,c)=>drinks(v,c,true)],[swing,snack,ball],
  [rover,battery,deck],[moon,telescope,planet],[egg,(v,c)=>chest(c,true),lights]
 ][n]
 if(swatch){
  const {i,v}=swatch
  furnishings[i](v,a.props[i].options[v-1].color)
  return
 }
 decking();canopy()
 for(let i=0;i<3;i++){
  const p=spots[i],prop=a.props[i]
  fixture=p;awake=matches(i)||friendship(a)
  // Start with a complete room, then reflect every change in both views.
  const v=decorValue(a,i),c=prop.options[v-1].color
  shield(p.x,p.z,p.w*.5,4.09,()=>at(p.x,.043,p.z,()=>{
   furnishings[i](v,c)
   if(matches(i))for(let s of sides){
    gem(gold,s*1.286,.19,1.622,.417,.601,.41)
    dot(milk,s*1.273,.296,1.788,.11)
   }
  }))
 }
 const host=spots[3]
 cir(slate,host.x,.054,host.z,2.757,.031,2.352)
 cir(accent,host.x,.072,host.z,2.526,.024,2.157)
 for(let j=0;j<9;j++)orb(cream,host.x+1.121*Math.cos(j*tau/9),.093,host.z+.96*Math.sin(j*tau/9),.13,.022,.114)
 if(friendship(a)){
  heart(host.x,3.011,host.z,1.042,red)
  if(bedtime.available(a))bedtime.prop(k,a)
 }
}
