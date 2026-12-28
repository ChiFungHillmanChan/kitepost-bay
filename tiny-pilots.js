// Two district hosts and their apprentices. Their head is the local origin.
// Separate eyelids, paws and flight feathers use the same joints on screen,
// in the rooms and on the album page. These are original Bay characters.
const tinyPilots=(()=>{
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 const ink='#40243a',amber='#e17e19',peach='#ff8f81',choco='#704131',honey='#ffb128',gold='#ffdd53',
  cream='#fff2b6',white='#fffdf3',sky='#70dcf9',aqua='#b6f8fb',navy='#3d4788',lilac='#ab95ff',wine='#b44063',mint='#2caf98'
 const sides=[-1,1]
 function brooch(k,d,shape,c){
  const {at,orb,leaf,cir,part}=k
  const pin=(h,w,r,color)=>cir(color,0,h,r,w,.109,w,Math.PI/2)
  if(d===4){
   if(!shape){
    for(let m=0;m<5;m++)orb(white,.187*cos(tau*m/5),.187*sin(tau*m/5),0,.279,.273,.182)
    pin(0,.315,.071,amber);pin(.024,.239,.112,gold)
   }else if(shape===1){
    for(const s of sides)at(.087*s,.145,0,()=>{
     orb('#1a766e',0,.052,0,.261,.574,.161)
     orb(s<0?mint:'#7fd859',0,.061,.063,.242,.506,.143)
     orb(cream,0,.029,.137,.046,.31,.031)
    },0,0,-s*.798)
    orb(peach,0,-.031,.106,.277,.268,.213)
   }else{
    for(const s of sides){
     orb(wine,s*.201,.014,0,.331,.434,.185,0,0,s*.428)
     orb('#ff8084',s*.202,.047,.057,.307,.369,.153,0,0,s*.382)
     orb(cream,s*.24,.106,.117,.093,.071,.058)
    }
    orb(gold,0,.027,.116,.239,.27,.174)
   }
  }else if(!shape){
   for(let i=0;i<7;i++){
    const a=(i-3)*.664,r=.187,w=.263-.058*Math.abs(i-3)
    orb(gold,-r*cos(a),r*sin(a),0,w,w,.2)
   }
   part('o',white,.119,.031,0,.151,.287,.121)
  }else if(shape===1){
   orb(gold,0,0,0,.396,.387,.189)
   for(let j=0;j<5;j++)at(0,0,0,()=>part('p',gold,0,.221,0,.252,.313,.143),0,0,j*tau/5)
   orb(white,-.063,.07,.122,.106,.114,.05)
  }else{
   orb(lilac,0,0,0,.523,.51,.456)
   cir(gold,0,-.007,0,.843,.093,.703,.3,.045,.488)
   orb(cream,-.099,.113,.171,.128,.12,.062)
  }
 }
 function hull(k,d,v,guide){
  const {at,orb,leaf,wire,cir,box,part}=k
  const bee=d===4,c=guide?bee?honey:gold:flightSchool.tones[d-4][v.color]
  const shell=bee?choco:navy
  if(bee){
   orb(amber,0,-.722,-.09,1.083,1.276,.977)
   orb(honey,0,-.657,-.09,1.081,1.21,.981)
   for(const [y,w] of [[-.86,1.084],[-1.122,.89]])cir(ink,0,y,-.088,w,.133,w*.907)
   part('p',shell,0,-1.33,-.108,.293,.404,.284,Math.PI)
   for(const s of sides){
    wire(.25*s,.427,-.079,.316*s,.831,-.08,.068,shell)
    wire(.316*s,.831,-.08,.544*s,1.066,-.077,.067,shell)
    orb(ink,s*.566,1.112,-.08,.259,.261,.234)
    orb(cream,s*.556-.028,1.165,.008,.089,.09,.082)
   }
   orb(amber,0,-.026,-.032,1.817,1.615,1.56)
   orb(c,0,.029,.036,1.821,1.568,1.54)
   orb(guide?'#ffde58':'#fff1b4',0,-.08,.246,1.691,1.28,1.274)
   for(let j=-1;j<=1;j++)orb(c,j*.268,.552-.016*j*j,.391,.418,.345,.328,0,0,-j*.306)
   if(!guide)at(-.507,.591,.486,()=>brooch(k,d,v.shape,c),-.28,.002,.491,.816)
   else{
    for(const s of sides)orb('#e78022',.652*s,-.511,-.271,.338,.312,.241)
    at(-.452,.579,.49,()=>brooch(k,d,0,c),0,0,0,.842)
   }
  }else{
   const sun=guide?gold:c
   for(let j=0;j<5;j++)at(0,0,0,()=>{
    part('p',guide?amber:navy,0,.855,-.091,1.097,.921,.834)
    part('p',sun,0,.851,.028,1.177,.981,.791)
    orb(guide?cream:sky,0,1.243,.015,.194,.182,.17)
    orb(white,-.054,1.071,.162,.083,.169,.071,0,0,-.247)
   },0,0,j*tau/5)
   orb(guide?honey:navy,0,-.015,-.087,1.887,1.789,1.277)
   orb(sun,0,.018,.022,1.923,1.776,1.389)
   orb(guide?'#ffdf70':'#fff4e8',0,-.048,.221,1.733,1.407,1.157)
   for(const s of sides){
    orb(guide?amber:navy,s*.653,-.995,-.086,.443,.471,.436,0,0,.155*s)
    orb(sun,s*.674,-.967,-.047,.416,.404,.438)
   }
   const key=guide?1:v.shape
   at(-.538,.546,.451,()=>brooch(k,d,key,c),0,0,.222,.803)
   for(let j=0;j<3;j++)orb(white,.265+j*.116,.522-.048*j,.595,.074,.077,.085)
  }
  const coat=guide?bee?mint:'#8663e0':bee?wine:navy
  for(const s of sides)orb(peach,.522*s,-.194,bee?.736:.65,.307,.163,.095,0,s*.468,.092*s)
  for(const s of sides)orb('#ffdbbe',.512*s,-.187,bee?.783:.697,.066,.085,.041)
  orb(coat,0,-.681,.049,1.345,.285,1.11,.051,0,-.077)
  orb(cream,0,-.636,.139,1.226,.116,1.054,.051,0,-.077)
  orb(amber,.014,-.725,.64,.288,.289,.151)
  orb(gold,.014,-.694,.711,.216,.213,.083)
  if(guide){
   box(cream,.376,-.964,.455,.261,.42,.066,-.136,.134,.397)
   box(coat,.39,-.951,.509,.208,.343,.053,-.136,.134,.397)
  }
  const m=bee?.861:.781
  for(const s of sides){
   for(let j=0;j<4;j++){
    const a=j*.334,b=a+.334
    const lip=q=>[s*.123*sin(q),-.173-.107*cos(q),m-.012*(1-cos(q))]
    wire(...lip(a),...lip(b),.049,ink)
    const p=lip(b)
    orb(ink,...p,.051,.051,.049)
   }
   orb(ink,s*.139,-.192,m-.012,.041,.037,.034)
  }
  orb(ink,0,-.278,m,.06,.053,.054)
 }
 function eyes(k,d,blink){
  const {orb,wire}=k
  for(const s of sides){
   const a=s*.313,h=.014,z=d===4?.845:.763
   if(blink){
    wire(a-.119,h-.021,z,a,h+.049,z+.022,.047,ink)
    wire(a,h+.049,z+.022,a+.119,h-.021,z,.047,ink)
   }else{
    orb(ink,a,h,z,.196,.291,.115,0,.178*s,0)
    orb(d===4?'#944427':'#6476b2',a,h-.052,z+.039,.153,.154,.059)
    orb(white,a-.029,h+.066,z+.063,.089,.093,.039)
    orb(cream,a+.028,h-.081,z+.066,.051,.053,.037)
   }
  }
 }
 function wing(k,d,v,s){
  const {orb,wire,part,at}=k
  // A short covered root connects each moving feather to the back.
  // This remains visible in profile and from behind in the booth.
  orb(d===4?'#81d8fa':navy,s*.106,-.065,.042,.388,.392,.356)
  if(d===4){
   orb(aqua,s*.139,-.041,-.096,.269,.254,.089)
   for(let j=0;j<2;j++)at(s*(j?.441:.583),j?-.093:.344,-.036,()=>{
    const w=j?.813:1.336,h=j?.434:.671
    orb(j?sky:'#7bc4ec',0,0,0,w,h,.254)
    orb(j?aqua:white,0,.021,.047,w-.065,h-.105,.217)
    orb('#b4f5ff',0,.022,.124,w*.688,h*.534,.077)
    wire(-w*.36,0,.165,w*.257,0,.165,.036,white)
    orb(white,s*.336*w,.027,.151,.082,.102,.046)
   },0,0,(j?-.369:.842)*s)
  }else{
   orb(navy,s*.265,-.204,-.071,.431,.79,.297,0,0,s*.526)
   orb(lilac,s*.218,-.102,-.223,.232,.504,.138,0,0,s*.511)
   for(let j=0;j<3;j++){
    const x=s*(.55-.084*j),y=j*.249-.358
    const c=[navy,lilac,sky][j]
    wire(s*.067,-.121,.008,x,y,-.133,.167,c)
    orb(c,x,y,-.133,1.232-.043*j,.347,.281,0,-s*.169,s*(.901-j*.24))
    orb(cream,x+s*.196,y+.124,-.266,.173,.08,.046,0,0,s*(.924-j*.21))
    part('o',j===1?cream:gold,x+s*.419,y+.345,-.051,.191,.327,.126,0,0,-s*.591)
   }
  }
 }
 function paw(k,d,s){
  const {orb}=k
  const c=d===4?choco:navy
  orb(c,s*.138,-.144,0,.244,.476,.266,0,0,s*.763)
  orb(c,s*.27,-.261,.047,.312,.303,.32)
  orb(cream,s*.271,-.221,.161,.287,.275,.255)
  for(let i of [-1,0,1])orb(white,s*.278+.091*i,-.177-.033*i*i,.219,.118,.139,.148)
 }
 function sculpt(k,d,v,guide,blink,frame=null){
  hull(k,d,v,guide);eyes(k,d,blink)
  for(const s of sides){
   k.at(s*.451,-.521,-.467,()=>wing(k,d,v,s),0,0,s*(frame?.flap??.066))
   k.at(s*.49,-.481,.157,()=>paw(k,d,s),0,0,frame?s*(s===1?frame.wave:frame.rock):0)
  }
 }

 // Rotate the hinge position using the same XYZ order as kit.at. Flaps
 // turn about local Z, so the two wings never leave the shoulder sockets.
 function attach(p,u,v,w){
  const {x,y,z,pitch:a,turn:b,roll:c,scale:r}=p
  const A=cos(c)*u-sin(c)*v,B=sin(c)*u+cos(c)*v
  const C=cos(b)*A+sin(b)*w,D=cos(b)*w-sin(b)*A
  return [x+r*C,y+r*(cos(a)*B-sin(a)*D),z+r*(sin(a)*B+cos(a)*D)]
 }
 function mount(k,d,v,guide,route){
  let last=-999,still,body
  function joint(u,v,w,paint,tilt=()=>0,visible=()=>true){
   k.pivotAt(0,0,0,paint,(g,t,calm)=>{
    if(last!==t||still!==calm){last=t;still=calm;body=route(t,calm)}
    const [x,y,z]=attach(body,u,v,w)
    Object.assign(g.position,{x,y,z})
    Object.assign(g.rotation,{x:body.pitch,y:body.turn,z:body.roll+tilt(body)})
    g.scale.setScalar(visible(body)?body.scale:.00001)
   })
  }
  joint(0,0,0,()=>hull(k,d,v,guide))
  joint(0,0,0,()=>eyes(k,d,false),undefined,p=>!p.blink)
  joint(0,0,0,()=>eyes(k,d,true),undefined,p=>p.blink)
  for(const s of sides){
   joint(s*.451,-.521,-.467,()=>wing(k,d,v,s),p=>s*p.flap)
   joint(s*.49,-.481,.157,()=>paw(k,d,s),p=>s*(s===1?p.wave:p.rock))
  }
 }
 function pose(d,v,t,calm,guide=false,place=-1,player=null){
  const a=calm?.486:t,up=guide||flightSchool.lit(v,d)
  const p={x:0,y:0,z:0,pitch:-.339,turn:0,roll:0,scale:1,flap:0,wave:0,rock:0,blink:!up||!calm&&cos(a*1.824+.65)>.994}
  p.flap=up?.092+(calm?0:(d===4?.304:.168)*sin(a*(d===4?11.469:4.996))):-.35
  p.rock=calm?.1:.203*sin(a*2.772)
  p.wave=p.rock
  if(guide){
   const gap=player?Math.hypot(player.x-13,player.z-13):20
   const close=Math.max(0,Math.min(1,(4.657-gap)*.44))
   p.x=p.z=13;p.y=(d===4?1.906:1.849)+(calm?0:.084*sin(a*2.31))+.107*close
   p.scale=d===4?1:.941
   p.turn=calm?0:.281*sin(a*.636)+close*.136*Math.min(1,Math.max(-1,(player?.x??13)-13))
   p.roll=calm?0:sin(a*1.772)*(.029+close*.032)
   const salute=calm?.72:Math.max(0,Math.min(1,Math.sin(a*1.88)*1.97+.151))
   p.wave+=close*salute*(calm?1.032:1.323+.288*sin(a*11.15))
  }else if(place>=0){
   const k=flightSchool.pulse(a,calm)
   const joy=k?sin(k.u*Math.PI)**2:0
   p.x=20;p.z=12.179
   p.scale=place===2?.866:.968
   p.y=(up?3.224:2.592)+(!up?.027:.111)*sin(a*2.911)+.423*joy
   p.pitch=up?-.381:-.51
   p.turn=calm?0:.173*sin(a*.937)+(k?.key==='r'?.51:-.51)*joy
   p.roll=(up?.039:.077)*sin(a*1.421)+.223*joy
   p.wave+=.779*joy
   if(place===2&&v.ready){
    const line=v.trail||(!v.mask?'':flightSchool.loops[v.last])
    const side=c=>c==='R'?1:-1
    let x=0
    for(let i=0;i<line.length;i++)x+=side(line[i])
    if(k&&['l','r','launch'].includes(k.key)){
     const e=Math.min(1,k.u*1.27)
     x-=side(line.at(-1))*(1-e*e*(3-2*e))
    }
    p.x+=x*.693
   }
  }else{
   // An arc above the plaza. Each letter is a real west/east hop,
   // with a quicker turn when the pilot changes direction twice in a row.
   const route=flightSchool.loops[v.last]
   let f=calm?.82:((a*.267)%4+4)%4,i=Math.floor(f),u=f-i,h=.5-.5*cos(Math.PI*u)
   const dir=route[i]==='L'?-1:1
   let step=0
   for(let j=0;j<i;j++)step+=route[j]==='L'?-1:1
   const theta=f*Math.PI*.5
   p.x=20+(step+h*dir)*5.451
   p.y=3.455+.754*sin(theta*2)+1.293*sin(Math.PI*u)**2
   p.z=17.88-3.142*cos(theta)
   const vel=sin(Math.PI*u)*dir
   p.turn=calm?0:vel*1.263
   p.roll=.283*vel
   p.pitch=-.311+.21*sin(u*tau)
   p.scale=.647
  }
  return p
 }
 const closest=()=>crew.on&&Math.hypot(crew.x-13,crew.z-13)<Math.hypot(S.x-13,S.z-13)?crew:S
 function outdoors(k,d){
  const v=flightSchool.get(d)
  k.shield(13,13,1.73,3.31,()=>mount(k,d,v,true,(t,calm)=>pose(d,v,t,calm,true,-1,closest())))
  if(!v.mask)return
  const fly=(t,calm)=>pose(d,v,t,calm)
  k.shield(20,17,12,5.98,()=>mount(k,d,v,false,fly))
  if(S.detail)for(let j=0;j<7;j++){
   const color=j%3===0?white:j%3===1?flightSchool.tones[d-4][v.color]:cream
   k.shield(20,17,12,6,()=>k.pivotAt(0,0,0,()=>{
    k.part('o',color,0,0,0,.143,.438,.133)
    k.part('o',color,0,0,0,.386,.112,.144)
   },(g,t,calm)=>{
    if(calm){g.scale.setScalar(.00001);return}
    const p=fly(t-.174*(j+1),false)
    Object.assign(g.position,{x:p.x,y:p.y,z:p.z})
    g.rotation.z=t*.47-j*.911
    g.scale.setScalar((1-j*.119)*(.897+.206*cos(t*3.46-j)))
   }))
  }
  k.pivotAt(0,0,0,()=>k.cir(d===4?'#da9b54':'#46418c',0,0,0,1.091,.029,.746),(g,t,c)=>{
   const p=fly(t,c)
   Object.assign(g.position,{x:p.x,y:.121,z:p.z})
   g.scale.setScalar(Math.hypot(p.x-20,p.z-17)<3?.00001:1.473-p.y*.138)
  })
 }
 // Plot each feather, antenna and paw in the town's low-resolution
 // coordinate system. Keep outlines at least one whole pixel wide.
 function pixels({box,oval,line,shape},d,t){
  const v=flightSchool.get(d),calm=S.calm,bee=d===4
  const round=Math.round
  const screen=p=>[round(p.x*14),round(p.z*10-p.y*11.25)]
  function sprite(p,guide){
   const [x,y]=screen(p),s=p.scale
   const coat=guide?bee?mint:lilac:bee?wine:navy
   const c=guide?gold:flightSchool.tones[d-4][v.color]
   const rim=bee?choco:navy
   const dx=round(3.9*sin(p.turn)*s),dy=round(4*p.roll*s)
   const u=a=>x+round(a*s),b=a=>y+round(a*s)
   const q=(a,m,w,h,col)=>oval(u(a),b(m),Math.max(1,round(w*s)),Math.max(1,round(h*s)),col)
   const tile=(a,m,w,h,col)=>box(u(a),b(m),Math.max(1,round(w*s)),Math.max(1,round(h*s)),col)
   const outline=(a,m,w,h,col,border=ink)=>{
    const W=Math.max(1,round(w*s)),H=Math.max(1,round(h*s))
    oval(u(a),b(m),W+1,H+1,border);oval(u(a),b(m),W,H,col)
   }
   if(!guide&&Math.hypot(p.x-20,p.z-17)>=3)oval(x,round(p.z*10),round(9.8-p.y),2,bee?'#dca05a':'#534782')
   for(const h of sides){
    const high=round(11*p.flap)
    if(bee){
     outline(h*12-dx,4-high,6,5,white,navy)
     outline(h*11-dx,8-high*.56,5,3,sky,navy)
     q(h*14-dx,6-high,3,2,aqua);tile(h*13-dx,1-high,2,2,white)
    }else{
     for(let j=0;j<3;j++){
      const A=u(h*(17-j)-dx),B=b(4-high-j*2)
      line(u(h*7),b(8-j),A,B,navy,4)
      line(u(h*7),b(8-j),A,B,j===1?lilac:sky,2)
      box(A,B,2,2,gold)
     }
    }
   }
   if(bee){
    shape(x,y,[[0,round(s*17)],[round(s*4),round(s*10)],[-round(s*4),round(s*10)]],ink)
    outline(0,9,6,5,honey);tile(-6,9,13,2,ink);tile(-4,13,9,1,ink)
    for(const h of sides){
     const a=round(dy*h)
     line(u(h*4),b(-7),u(h*7),b(-13-a),ink,2)
     outline(h*7,-13-a,1.6,1.5,choco);tile(h*7-1,-14-a,1,1,white)
    }
   }else{
    for(const h of sides)outline(h*6,10,3,3,c)
    const star=(r,f)=>shape(x,y,Array.from({length:10},(_,j)=>{
     const a=j*tau/10-p.roll,R=r*(j%2?.482:1)
     return [round(s*R*sin(a)),round(-s*R*cos(a))]
    }),f)
    star(19.2,ink);star(16.9,c)
    for(const h of sides)q(h*14,-4-h*dy,1,1,white)
    q(0,-14,1,1,white)
   }
   for(const h of sides){
    const w=h===1?p.wave:p.rock
    const a=h*(10+3*sin(w)),m=10-w*6
    line(u(h*6),b(7),u(a),b(m),rim,3);outline(a,m,2,2,cream,rim)
   }
   outline(0,7,8,2,coat)
   outline(1,9,1,1,gold,brownRim)
   outline(0,-1,11,9,c)
   q(dx*.7,1,9,6,guide?'#ffeb99':bee?cream:'#fff1df')
   for(let j=0;j<3;j++)q(dx*.8+(j-1)*3,-5,2,1.7,c)
   for(const h of sides){
    const z=round(h*dy),a=h*4+dx
    q(h*6.5+dx,2.6-z,2,1,peach)
    if(p.blink)tile(a-1,-1-z,3,1,ink)
    else{
     tile(a-1,-2-z,2.7,4,ink)
     tile(a-1,-2-z,1,1,white)
     tile(a,1-z,1,1,bee?choco:navy)
    }
   }
   tile(dx-1,3,3,1,ink);tile(dx-1.76,2,1,1,ink);tile(dx+1.76,2,1,1,ink)
   const charm=guide?bee?0:1:v.shape,A=-7+dx*.7,B=-8+dy*.8
   if(bee&&charm===0){
    for(let j=0;j<5;j++)q(A+2.5*sin(j*tau/5),B+2.5*cos(j*tau/5),1.5,1.5,white)
    q(A,B,1.7,1.7,amber)
   }else if(bee){
    for(const h of sides)outline(A+h*2,B,1.7,2,charm===1?mint:peach)
    q(A,B+1,1,1,gold)
   }else{
    outline(A,B,3,3,charm===2?lilac:gold)
    if(!charm)q(A+1.5,B-1.6,2.5,2.5,navy)
    if(charm===1){tile(A-3,B,7,1,white);tile(A,B-3,1,7,white)}
    if(charm===2)line(u(A-4),b(B+2),u(A+4),b(B-2),gold,1)
   }
  }
  const brownRim='#8d541e'
  sprite(pose(d,v,t,calm,true,-1,closest()),true)
  if(!v.mask)return
  if(S.detail&&!calm)for(let j=0;j<7;j++){
   const [x,y]=screen(pose(d,v,t-.174*(j+1),false)),r=j<4?2:1
   const c=j%3===0?white:j%3===1?flightSchool.tones[d-4][v.color]:cream
   box(x-r,y,r*2+1,1,c);box(x,y-r,1,r*2+1,c)
  }
  sprite(pose(d,v,t,calm),false)
 }
 // The postcard mirror and guide portraits have the same four working
 // joints as their larger counterparts at home in the bay.
 function portraitPose(o,t,still,action='still'){
  const {d,v,guide}=o,doze=!guide&&!flightSchool.lit(v,d)
  const p=pose(d,v,still?.632:t,still,true),a=still?0:t,b=.5-.5*cos(a*3.7)
  Object.assign(p,{x:0,y:2.057,z:0,turn:0,scale:d===4?1.103:1.056,pitch:-.146,roll:-.042})
  if(doze||action==='dream'){
   p.blink=true;p.pitch=-.022;p.roll=-.158
   p.flap=-.323;p.wave=p.rock=-.062
   p.y=1.941+.026*sin(a*2.86)
   return p
  }
  if(still)return p
  p.y+=.063*sin(t*2.919)
  p.roll+=.045*sin(2.71*t)
  if(action==='wave'||action==='use'||action==='chat'){
   p.wave=.944+.391*sin(t*9.887)
   p.roll+=.125;p.pitch-=.019*b
  }else if(action==='dance'||action==='sing'){
   const dance=action==='dance',phase=t*(dance?5.321:3.248)
   p.turn=.399*sin(phase);p.roll=.216*cos(phase)
   p.wave=.921+.731*cos(phase);p.rock=.921-.731*cos(phase)
   p.y+=.216*sin(phase)**2
   if(!dance)p.pitch-=.115*b+.132*sin(t*7.81)**2
  }else if(action==='thank'){
   p.wave=p.rock=-.599;p.pitch+=.747*b
   p.blink=b>.57;p.y-=.143*b
  }else if(action==='wow'||action==='cheer'){
   p.wave=p.rock=.352+1.091*b
   p.y+=(action==='wow'?.131:.474)*b
   p.pitch-=.161*b
  }else if(action==='hug'){
   p.blink=true;p.roll=.138
   p.wave=p.rock=-.894-.455*b
  }else if(action==='walk'){
   p.roll=.098*sin(a*7.86)
   p.wave=.314+.481*sin(a*7.86)
   p.rock=.31-.47*sin(a*7.86)
   p.y+=.114*sin(a*7.86)**2
  }
  return p
 }
 const portrait=(d,guide=false)=>({d,v:flightSchool.get(d),guide})
 function figure(k,o){
  const actor=new T.Group(),joints=[]
  let frame
  const parts={...k,pivotAt:(x,y,z,paint,place)=>{
   k.start();paint()
   const g=k.finish(true)
   actor.add(g);joints.push([g,place])
  }}
  mount(parts,o.d,o.v,o.guide,()=>frame)
  actor.fly=(t,still,action)=>{
   frame=portraitPose(o,t,still,action)
   for(const [g,f] of joints)f(g,t,still)
  }
  return actor
 }
 function cameo(host,o,turn,action){
  const c=document.createElement('canvas')
  c.width=c.height=144
  c.className='pixelOutfit'
  c.setAttribute('role','img')
  c.setAttribute('aria-label',o.guide?islandGuideName(o.d):flightSchool.pet(o.d))
  host.replaceChildren(c)
  const p=c.getContext('2d',{willReadFrequently:true})
  const started=performance.now(),still=S.calm||!action||action==='still'
  let last=-100
  function frame(ms){
   if(!c.isConnected||host.closest('dialog:not([open])'))return
   if(ms-last>=70){
    last=ms
    const t=(ms-started)*.001
    const state=portraitPose(o,t,still,action)
    p.clearRect(0,0,144,144)
    portPixels(p,null,null,72,123,{hatch:true,...o,state,rad:turn*Math.PI/2})
   }
   if(!still)requestAnimationFrame(frame)
  }
  frame(started)
 }
 function portraitPixels(k,o){
  const p=o.state||portraitPose(o,0,true)
  const scale=p.scale*.946
  k.at(0,1.846+(p.y-2.057)*.701,0,()=>sculpt(k,o.d,o.v,!!o.guide,p.blink,p),p.pitch-.085,p.turn+(o.rad??-.115),p.roll,scale)
 }
 return {mount,pose,outdoors,attach,sculpt,brooch,pixels,figure,portrait,portraitPose,portraitPixels,cameo}
})()

