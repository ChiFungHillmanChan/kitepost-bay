// Island residents use the courier skeleton. The eyes, fingers, ears,
// collar, soles and tail stay attached in turns, waves and portrait poses.
function littleResident(kit,root,bind,a){
 const {at,box,cir,orb,leaf,part,wire,milk,cream,gold,red,ink}=kit
 const [fur,dark,mark,coat,trim]=a.colors
 root.islander=a.index
 const n=a.index,quill=n===0,seal=n===1,cat=n===2,water=n===3,nut=n===4,
  calf=n===5,panda=n===6,bot=n===7,owl=n===8,drake=n===9
 const tan='#ffde96',warm='#fff0d7',poppy='#ff8b82',nose='#431f33',jade='#43884c',aqua='#6aebed'
 const sides=[-1,1],tau=2*Math.PI,half=Math.PI/2
 const gem=(...args)=>part('o',...args)
 const cone=(...args)=>part('p',...args)
 const dot=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
 const disk=(c,x,y,z,w,h=w,t=.064)=>cir(c,x,y,z,w,t,h,half)
 const paw=panda||bot||calf?dark:owl?trim:fur
 function daisy(x,y,z,r,p){
  for(let i=0;i<5;i++)orb(p,x+r*Math.sin(i*tau/5),y+r*Math.cos(i*tau/5),z,r*1.32,r*1.34,r*.83)
  dot(gold,x,y,z+.037,r*1.56)
 }
 function bow(x,y,z,r,c){
  for(let s of sides){
   orb(c,x+s*r,y+.211*r,z,2.24*r,1.683*r,.961*r,0,0,.401*s)
   wire(x+s*r*.286,y-r*.18,z-.023,x+s*r*.894,y-r*1.56,z-.061,r*.651,c)
  }
  dot(trim,x,y,z+.047,1.194*r)
 }
 function star(x,y,z,r,c=trim){
  for(let i=0;i<5;i++){
   let b=i*tau/5
   cone(c,x+Math.sin(b)*r*.49,y+Math.cos(b)*r*.49,z,.938*r,1.135*r,.492*r,0,0,-b)
  }
  disk(c,x,y,z,.98*r,.98*r,.312*r)
 }
 root.shade=bind('root',()=>part('cs',milk,0,.043,-.047,1.739,.025,1.243))
 bind('chest',()=>{
  part('t',coat,0,.032,0,1.278,1.109,1.114)
  cir(trim,0,-.378,0,1.266,.121,1.096)
  cir(cream,0,-.289,0,1.228,.059,1.064)
  for(let u of sides){
   orb(cream,.203*u,.331,.419,.433,.263,.17,0,0,.629*u)
   wire(.387*u,.406,.301,.418*u,-.268,.423,.056,trim)
  }
  // A different little uniform and pocket for each resident.
  if(quill){
   box(milk,0,-.034,.498,.74,.544,.136)
   box(trim,0,-.119,.571,.629,.211,.052)
   for(let i=-1;i<=1;i++)leaf(jade,i*.153,.084,.601,.238,.148,.047,0,0,.64*i)
  }else if(seal){
   for(let j=-2;j<=2;j++)box(mark,.164*j,-.086,.541-.009*j*j,.124,.122,.064,0,0,.782)
   for(let j=0;j<2;j++)cir(trim,0,.439+.112*j,.033,1.257,.164,1.114)
   box(trim,.296,.21,.548,.249,.656,.15,0,0,.18)
   for(let i=-2;i<=2;i++)box(warm,.359+i*.047,-.128,.553,.025,.118,.072)
  }else if(cat){
   cir(ink,0,.359,0,1.128,.166,1.062)
   // The bell hangs from a gold ring so it can lag behind a turn.
   disk(trim,0,.364,.533,.143,.143,.068)
   for(let i of sides)daisy(i*.287,-.127,.508,.069,milk)
  }else if(water||panda||calf){
   box(milk,0,-.029,.51,.801,.664,.144)
   for(let s of sides){
    wire(s*.36,.492,.331,s*.273,.189,.577,.105,trim)
    dot(gold,s*.27,.201,.607,.109)
   }
   if(water)for(let i=0;i<3;i++){
    disk(coat,.147*i-.167,.063*Math.sin(i*4)-.084,.582,.187)
    disk(aqua,.147*i-.167,.063*Math.sin(i*4)-.084,.592,.148)
   }
   if(calf){daisy(0,-.03,.625,.108,trim);bow(0,.376,.501,.134,trim)}
   if(panda)for(let u of sides){
    wire(-u*.103,-.213,.599,u*.047,.092,.599,.044,jade)
    leaf(mark,u*.094,.026,.616,.277,.12,.083,0,0,.641*u)
   }
  }else if(nut){
   for(let s of sides)for(let j=0;j<3;j++)dot(gold,s*.174,-.241+j*.211,.534,.081)
   wire(.379,.319,.506,-.503,-.321,.564,.134,dark)
   box('#a45a2c',-.369,-.213,.614,.418,.274,.137)
   box(trim,-.369,-.162,.694,.107,.103,.055)
  }else if(bot){
   box(dark,0,.017,.523,.674,.447,.17)
   for(let s of sides)for(let i=0;i<3;i++)disk(milk,.472*s,-.12+i*.148,.341,.076)
  }else{
   for(let i=-2;i<=2;i++)gem(owl?mark:gold,.153*i,-.205,.509-.012*i*i,.191,.287,.095)
   for(let s of sides)wire(s*.449,.386,.326,0,.062,.527,.113,trim)
   star(0,.057,.617,.211)
   dot(owl?'#87bef9':mark,0,.052,.691,.134)
  }
  // Buttons on the back fastening and a short stitched hem.
  for(let j=0;j<3;j++)dot(trim,0,.254-j*.216,-.471-.032*j,.095)
  for(let i=-4;i<=4;i++)box(cream,Math.sin(i*.294)*.618,-.417,-Math.cos(i*.294)*.539,.088,.027,.046,0,-.298*i)
 })
 if(nut||cat||drake||bot||water||seal||calf){
  root.tail=bind('chest',()=>{
   if(nut){
    orb(fur,-.412,-.083,-.047,.912,.503,.415,0,0,.094)
    for(let i=0;i<=14;i++){
     const theta=i*.341-.465,r=.167+i*.031
     const x=-.622+r*Math.cos(theta),y=.468+r*Math.sin(theta)
     dot(i<3?dark:i<6?fur:i<9?mark:fur,x,y,-.159,.393+.023*i)
     if(i>6&&i<11)dot(mark,x,.103+y,-.071,.471)
    }
   }else if(seal){
    orb(fur,-.212,-.044,-.124,.711,.427,.502,0,-.501,.176)
    for(let s of sides)orb(mark,-.608,.066+s*.194,-.344,.812,.437,.387,0,0,-s*.366)
   }else if(bot){
    wire(0,-.115,0,-.508,.163,-.385,.117,dark)
    dot(mark,-.537,.193,-.408,.328);dot(trim,-.589,.22,-.305,.174)
   }else if(water){
    orb(mark,-.644,.031,-.08,1.327,.637,.168,0,0,-.418)
    orb(fur,-.491,.024,-.043,1.113,.34,.341,0,0,-.418)
   }else{
    let previous=[0,-.243,0]
    for(let i=0;i<=13;i++){
     const t=i/13,x=-.906*Math.sin(t*1.87),y=-.243+.939*t*t
     const r=calf?.154:cat?.327:.616-.412*t
     const c=calf?fur:cat?(i<4?dark:i<9?mark:fur):fur
     if(calf)wire(...previous,x,y,-.118,.126,fur)
     previous=[x,y,-.118]
     dot(c,x,y,-.118,r)
     if(drake&&i%2===0)cone(trim,x-.123,y+r*.388,-.119,.316,.347,.242,0,0,t)
    }
    if(calf)leaf(dark,-.918,.781,-.143,.349,.476,.339,0,0,.294)
   }
  })
  root.tail.position.set(-.323,-.176,-.467)
 }
 if(owl||drake)for(let s of sides){
  const wing=bind('chest',()=>{
   for(let i=0;i<4;i++){
    const l=1.054-.062*i,u=(.474-.046*i)*s,v=.285-.186*i
    const angle=s*(.751-i*.342)
    orb(owl?i%2?dark:fur:dark,u,v,-.218,l,.328,.249,0,0,angle)
    orb(owl?mark:trim,u-.042*s,v+.023,-.255,l*.826,.236,.243,0,0,angle)
    wire(.124*s,.012,-.173,u*1.732,v*1.419,-.107,.057,owl?mark:fur)
   }
   orb(fur,s*.157,.125,-.113,.359,.821,.267,0,0,-.749*s)
   dot(trim,s*.857,.659,-.224,.134)
  })
  wing.position.set(s*.399,.023,-.232)
  root[s>0?'wingR':'wingL']=wing
 }
 bind('head',()=>{
  // Separate cheek volumes and forehead markings keep the profile legible.
  orb(fur,0,.018,-.059,2.011,1.686,1.674)
  orb(fur,0,-.231,.031,2.037,1.144,1.472)
  for(let s of sides)orb(fur,.711*s,-.236,.233,.637,.677,.711)
  if(quill){
   orb(mark,0,-.242,.304,1.328,1.116,.79)
   for(let j=0;j<=3;j++)for(let i=0;i<13;i++){
    const u=(i+.51*(j%2))*tau/13,v=.898-.086*j,q=-.036-.236*j
    const x=v*Math.sin(u),y=.03+.832*v*Math.cos(u)
    cone((i+j)%3?'#a6532c':dark,x,y,q,.629,.85,.591,-.174-j*.237,0,-u)
   }
   for(let s of sides)orb(mark,.301*s,-.143,.452,1.179,1.104,.685)

  }else if(seal){
   for(let s of sides)for(let j=0;j<3;j++)orb('#91b6cc',s*(.468+.122*j),-.473+.049*j,.572-.081*j,.091,.072,.087)
   orb(coat,0,.674,-.074,1.93,.907,1.724)
   cir('#a996f4',0,.629,0,1.964,.274,1.803)
   for(let i=0;i<27;i++){
    let q=i*tau/27
    orb(coat,Math.sin(q)*.973,.629,Math.cos(q)*.896,.112,.273,.111)
   }
   star(.417,.677,.871,.231)
  }else if(cat){
   orb(mark,-.524,.289,.087,1.003,.963,1.153)
   orb(dark,.591,.461,-.186,.919,.666,1.089)
   for(let j=0;j<3;j++)orb(j%2?mark:dark,.557*Math.sin(j*2),.066+j*.141,-.681,.566,.595,.377)
   orb(mark,-.347,.409,.518,.586,.679,.355,0,0,.389)
   bow(.602,.587,.557,.2,red)
   daisy(.588,.611,.709,.103,milk)
  }else if(water){
   for(let q of [-1,0,1])orb(mark,q*.211,.577-.067*Math.abs(q),.508,.218,.349,.244,0,0,q*.372)
   for(let s of sides)for(let j=0;j<3;j++)dot(warm,s*(.523+.114*j),.31-j*.091,.571-.053*j,.102)
   orb('#fedee8',0,-.357,.493,1.274,.59,.476)
  }else if(nut){
   for(let s of sides){
    for(let j=0;j<2;j++)orb(j?dark:mark,.246*s-.081*j,.477,-.007,.21,.587,1.456,0,.07*s,-s*.17)
    orb(mark,.452*s,-.25,.467,.951,.661,.555)
   }
   orb(coat,0,.713,-.039,1.844,.612,1.47)
   cir(dark,0,.598,-.014,1.687,.191,1.532)
   cir(trim,0,.635,-.013,1.724,.071,1.603)
   orb(ink,0,.499,.702,1.422,.152,.826)
   disk(trim,0,.753,.736,.294)
   star(0,.753,.79,.12,coat)
  }else if(calf){
   for(let s of sides){
    orb(dark,.403*s,.549,-.26,.673,.453,.954)
    cone(tan,s*.581,.893,-.009,.364,.64,.438,0,0,-.334*s)
    orb(s<0?dark:fur,s*.438,.128,.522,.699,.881,.479)
   }
   orb(dark,.263,-.151,-.719,1.08,.685,.346,0,0,.327)
   for(let j=-1;j<=1;j++)orb(fur,j*.167,.689,.411,.293,.521,.424,0,0,-.366)
   daisy(.676,.437,.54,.153,trim)
  }else if(panda){
   for(let s of sides){
    orb(dark,s*.441,.072,.603,.578,.703,.328,0,0,-s*.681)
    for(let i=0;i<3;i++)leaf(i%2?jade:mark,(.615+.138*i)*s,.631,.446,.401,.163,.171,0,0,s*(.653-.66*i))
   }
   dot(trim,-.647,.631,.562,.258)
  }else if(bot){
   orb(dark,0,.018,.433,1.827,1.323,.813)
   for(let i=-1;i<=1;i++)box(dark,0,.296+i*.125,-.859,.56,.056,.062)
   for(let s of sides){
    disk(mark,s*.693,.412,.632,.188)
    disk(milk,s*.694,.412,.659,.097)
   }
  }else if(owl){
   for(let s of sides){
    orb(mark,.397*s,.104,.423,1.084,1.063,.876)
    disk(dark,.417*s,.109,.803,.809)
    disk(trim,.417*s,.11,.844,.794)
    disk(milk,.417*s,.109,.894,.68)
    for(let j=0;j<3;j++)leaf(mark,.682*s,-.188-.103*j,.372,.763-.09*j,.288,.308,0,0,s*(.331-.152*j))
   }
   for(let j=-1;j<=1;j++)gem(milk,j*.185,.687-.072*Math.abs(j),.517,.154,.243,.135)
   star(-.668,.539,.706,.203)
  }else if(drake){
   for(let j=0;j<4;j++){
    const t=j*.546
    cone(trim,0,.876*Math.cos(t),-.084-.831*Math.sin(t),.429,.61,.542,-t)
   }
   for(let s of sides){
    wire(.543*s,.529,-.169,.662*s,.986,-.167,.247,tan)
    cone(trim,.772*s,1.112,-.167,.289,.542,.314,0,0,-s*.561)
    for(let j=0;j<3;j++)gem(mark,(.361+.172*j)*s,.467-.07*j,.596-.056*j,.162,.23,.117)
   }
  }
  // Different snouts should still read from the angled harbour camera.
  if(owl)cone(trim,0,-.178,1.003,.276,.343,.301,Math.PI-.427)
  else if(calf||drake){
   orb(mark,0,-.239,.769,.959,.567,.499)
   for(let s of sides)orb(calf?'#9e4751':dark,s*.211,-.184,.993,.111,.088,.054)
  }else if(!water&&!bot){
   for(let s of sides)orb(quill?mark:cream,.143*s,-.219,.723,.504,.422,.361)
   orb(cat?'#e66368':nose,0,-.123,.9,quill?.264:.209,quill?.16:.134,.145)
   dot(cream,-.047,-.096,.961,.042)
  }
  if(seal||cat)for(let s of sides)for(let i=0;i<2;i++){
   wire(.483*s,-.268-.092*i,.769,(.997+.081*i)*s,-.219-.182*i,.614,.031,dark)
   dot(dark,s*(.382+.058*i),-.228-i*.069,.796,.046)
  }
  for(let s of sides){
   const z=bot?.77:owl?.761:.673
   orb(bot?trim:poppy,.653*s,owl?-.362:-.21,z,.245,.131,.092)
   for(let k of sides)orb('#ffd1ab',.653*s+.044*k,owl?-.36:-.21,z+.037,.029,.075,.031,0,0,-.342)
   if(!owl&&!panda&&!bot)orb(calf?trim:quill?dark:water?'#be4372':drake?dark:milk,s*.374,.362,.708,.154,.067,.058,0,0,-s*.243)
  }
 })
 for(let s of sides){
  const side=s<0?'L':'R'
  if(!seal)bind('ear'+side,()=>{
   if(cat||nut||owl){
    const y=nut?.073:-.017
    cone(cat&&s>0?dark:fur,.03*s,y,.072,.919,.965,.756,0,0,-.074*s)
    cone(owl?mark:cat?poppy:tan,.026*s,y+.018,.195,.607,.738,.516,0,0,-.056*s)
    if(nut)for(let i=0;i<3;i++)leaf(dark,s*(.05+i*.094),.423-.038*i,.089,.147,.347,.168,0,0,-.29*i*s)
   }else if(water){
    for(let i=-1;i<=1;i++){
     const x=(.509-i*.142)*s,y=-.506+i*.438
     wire(.189*s,-.816,.107,x,y,.11,.126,dark)
     for(let j=-1;j<=1;j++)leaf(j?mark:fur,x+j*.066*s,y+.084*j,.128,.568,.238,.175,0,0,s*(.578+i*.493+j*.275))
     dot(milk,x+.171*s,y+.063,.199,.104)
    }
   }else if(bot||calf||drake){
    if(bot){
     orb(dark,.303*s,-.535,.14,.486,1.074,.691,0,0,.143*s)
     orb(mark,.382*s,-.565,.194,.493,.839,.499,0,0,.143*s)
     orb(trim,.381*s,-.719,.406,.27,.139,.173)
     box(cream,.427*s,-.444,.424,.23,.079,.054)
    }else if(calf){
     orb(s>0?fur:dark,.358*s,-.641,.072,.928,.498,.378,0,0,-.494*s)
     orb(mark,.376*s,-.677,.213,.691,.233,.183,0,0,-.477*s)
     if(s>0)disk(trim,.617,-.976,.173,.279,.281)
    }else for(let j=0;j<3;j++){
     const x=(.289+.041*j)*s,y=-.355-j*.214
     leaf(j%2?mark:fur,x,y,.073,.819,.343,.392,0,0,s*(.615-j*.26))
     gem(trim,x+.114*s,y,.246,.265,.168,.097)
    }
   }else{
    orb(panda?dark:fur,.148*s,-.327,.125,.628,.633,.51)
    orb(panda?'#5d4455':poppy,.148*s,-.327,.261,.427,.431,.332)
   }
  })
  bind('shoulder'+side,()=>{
   orb(coat,.059*s,-.124,0,.469,.684,.483,0,0,s*.144)
   cir(trim,.073*s,-.272,0,.455,.132,.467)
   if(bot)for(let i=0;i<3;i++)orb(aqua,.112*s,-i*.089,.209,.127,.043,.061)
   if(owl)for(let i=0;i<3;i++)leaf(i===1?fur:mark,(.12+i*.111)*s,-.153,.117,.176,.652,.266,0,0,s*.317)
  })
  bind('elbow'+side,()=>{
   orb(paw,.053*s,-.111,.027,.333,.448,.36,0,0,s*.213)
   if(bot||drake)cir(trim,.044*s,-.162,.027,.393,.087,.391)
  })
  bind('hand'+side,()=>{
   orb(paw,0,0,0,.376,seal?.58:.344,seal?.222:.373)
   for(let j=-1;j<=1;j++)orb(paw,.084*j,-.093,.107,.144,.166,.152)
   if(!calf&&!seal){
    orb(bot?aqua:poppy,0,-.031,.181,.147,.113,.049)
    for(let j=-1;j<=1;j++)dot(bot?milk:poppy,.069*j,.061,.163,.052)
   }
  })
  bind('thigh'+side,()=>orb(paw,0,-.101,0,.386,.486,.429))
  bind('knee'+side,()=>orb(paw,0,-.07,0,.327,.419,.324))
  bind('shoe'+side,()=>{
   orb(paw,0,.029,.051,.459,.319,.63)
   if(bot||nut||water){
    orb(dark,0,-.051,.058,.481,.175,.673)
    orb(coat,0,.057,.119,.494,.254,.62)
    box(trim,0,.169,.206,.292,.051,.108)
   }else for(let i=-1;i<=1;i++){
    orb(calf?'#78463d':paw,.119*i,.033,.261,.179,.186,.199)
    if(drake||owl)cone(tan,.119*i,.018,.361,.138,.23,.167,half)
   }
  })
 }
 if(quill){
  root.charm=bind('head',()=>daisy(0,0,0,.179,milk))
  root.charm.position.set(.742,.496,.544)
 }else if(seal){
  root.charm=bind('head',()=>{
   for(let j=0;j<6;j++)orb(milk,.127*Math.sin(j*tau/6),.141,.131*Math.cos(j*tau/6),.317,.351,.34)
  })
  root.charm.position.set(0,1.007,0)
 }else if(cat){
  root.charm=bind('chest',()=>{
   dot(trim,0,-.144,0,.342);dot(milk,-.066,-.096,.126,.056)
   box(dark,0,-.189,.16,.236,.024,.03);dot(dark,0,-.214,.16,.058)
  })
  root.charm.position.set(0,.393,.574)
 }else if(bot){
  root.charm=bind('head',()=>{
   wire(0,0,0,.202,.409,.091,.066,ink)
   dot(trim,.237,.483,.131,.306);dot(milk,.181,.539,.219,.096)
  })
  root.charm.position.set(.136,.671,-.242)
  root.soundBars=Array.from({length:5},(_,i)=>{
   const h=.117+.171*Math.abs(Math.sin(i*2.41))
   const b=bind('chest',()=>part('bu',i%2?aqua:trim,0,h*.5,0,.077,h,.026))
   b.position.set(.115*i-.23,-.139,.62)
   return b
  })
 }
 const ex=owl?.416:calf||drake?.449:water?.416:.392
 const ez=owl?.942:bot?.852:calf||panda||quill?.79:.75
 root.smile=bind('head',()=>{
  for(let s of sides)for(let f of sides)wire(s*ex,.115,ez+.065,s*ex+.129*f,.032,ez+.071,.064,bot?aqua:nose)
 })
 root.smile.visible=false
 bind('eyes',()=>{
  for(let s of sides){
   const x=s*ex
   if(bot){
    orb(aqua,x,.078,ez,.155,.356,.091)
    orb(milk,x,.111,ez+.041,.074,.216,.038)
    continue
   }
   if(panda||owl||calf)orb(warm,x,.073,ez-.011,.289,.372,.176)
   orb(nose,x,.081,ez+.019,.24,owl?.324:.342,.187)
   orb('#2a1824',x,.101,ez+.058,.212,.261,.146)
   orb(owl||cat?'#b76424':water||seal||drake?'#2676a1':'#804432',x,-.003,ez+.098,.154,.121,.052)
   dot(milk,x-.034,.156,ez+.139,.08);dot(cream,x+.052,.024,ez+.132,.047)
   if(water||cat||nut)wire(x+s*.074,.182,ez+.09,x+s*.152,.237,ez+.081,.033,nose)
  }
 })
 const z=calf||drake?1.001:owl?1.074:water?.804:bot?.893:.899
 root.mouth=bind('head',()=>{
  if(owl){cone('#f2792b',0,.088,0,.201,.225,.152,2.873);return}
  if(cat||seal||bot||calf){
   const c=bot?trim:nose
   const wide=calf?.136:.099
   for(let s of sides){
    wire(0,.018,0,s*wide,-.036,-.007,.029,c)
    wire(s*wide,-.036,-.007,s*wide*1.627,.017,-.025,.032,c)
   }
  }else{
   orb(nose,0,-.033,.017,drake?.242:.222,.182,.098)
   orb(poppy,0,-.074,.062,.159,.078,.048)
   for(let s of sides)wire(0,-.026,.018,s*.154,.038,.019,.032,nose)
   if(drake)cone(milk,.076,-.008,.073,.062,.084,.035,Math.PI)
  }
 })
 root.mouth.position.set(0,calf||drake?-.355:water||bot?-.149:owl?-.378:-.262,z)
 return root
}

// Finishing touches for the staff uniforms. Each hand-held miniature
// follows the wrist while the right hand remains free for a greeting.
function staffLook(r,code){
 const look={...guestStyle(code),duty:r.id}
 Object.assign(look.avatar,salon.uniform(code))
 if(r.id==='hospital'){
  const coat={...look.items[1],base:'#c4f7ed',dark:'#216b76',trim:'#37b39b',accent:'#f57481'}
  const boot={...look.items[3],boot:'#4ab7ac',trim:'#ffffff'}
  look.items=[look.items[0],coat,look.items[2],boot,null]
  look.jacket=coat.base
 }
 return look
}
function clinicCap(kit){
 const {orb,box,cir,part,milk}=kit
 const jade='#148375',rose='#ff8389'
 orb(milk,0,.255,-.021,2.094,.917,1.75)
 cir(milk,0,.103,0,2.137,.251,1.92)
 cir(jade,0,.015,0,2.15,.093,1.933)
 for(let s of [-1,1]){
  orb(milk,.752*s,.643,-.068,.511,1.362,.477,0,0,-s*.336)
  orb(rose,.786*s,.657,.094,.291,1.033,.333,0,0,-s*.375)
 }
 box(jade,0,.282,.888,.726,.584,.137,0,0,.061)
 for(let a of [0,Math.PI/2])box(milk,0,.293,.974,.137,.429,.091,0,0,a)
 for(let s of [-1,1])part('o',rose,s*.647,.225,.738,.237,.25,.187)
}
function staffTools(kit,rig,bind,id){
 const {at,box,orb,cir,wire,leaf,part,milk,cedar,cream,gold,ink,red}=kit
 const sea='#3fb7c4',mint='#60c280',pink='#ff7ba0',honey='#ffce51',jade='#146859',brass='#ad6032',blue='#3e73c7',half=Math.PI/2,tau=Math.PI*2
 const sides=[-1,1],gem=(...p)=>part('o',...p)
 const bead=(c,x,y,z,r)=>orb(c,x,y,z,r,r,r)
 const disc=(c,x,y,z,r)=>cir(c,x,y,z,r,.059,r,half)
 if(id==='hospital')bind('chest',()=>{
  for(let s of sides){
   wire(.319*s,.449,.478,.381*s,.286,.587,.052,ink)
   wire(.381*s,.286,.587,.302*s,.075,.63,.049,ink)
   wire(.302*s,.075,.63,.157*s,.01,.649,.051,ink)
   wire(.157*s,.01,.649,0,.006,.66,.052,ink)
  }
  wire(0,.013,.664,.126,-.202,.663,.048,ink)
  disc(jade,.118,-.229,.681,.232);disc(milk,.116,-.228,.713,.149)
 })
 if(id==='hotel')bind('chest',()=>{
  for(let s of sides)orb('#905030',s*.138,.341,.548,.306,.219,.166,0,0,s*.407)
  bead(gold,0,.346,.641,.127)
  for(let j=0;j<3;j++)bead(gold,.257,.158-.201*j,.553,.063)
 })
 rig.prop=bind('handL',()=>at(-.193,-.026,.271,()=>{
  switch(id){
  case 'hospital':
    box(jade,0,-.119,0,.754,.592,.277)
    box(milk,0,-.127,.117,.678,.493,.166)
    box(jade,0,.173,0,.334,.202,.098)
    for(let a of [0,half])box(red,0,-.098,.211,.113,.378,.062,0,0,a)
    break
  case 'hotel':
    disc(gold,-.131,.206,0,.412);disc(cedar,-.131,.205,.045,.172)
    wire(-.117,.162,0,.213,-.289,0,.097,gold)
    box(gold,.239,-.181,0,.251,.099,.102,0,0,.644)
    box('#256e8d',-.247,-.064,.018,.209,.339,.07,0,0,-.179)
    bead(milk,-.248,.021,.048,.073)
    break
  case 'gallery':
    orb('#cf8744',-.121,-.012,0,.818,.539,.153,0,0,.589)
    for(let j=0;j<5;j++)bead([red,milk,gold,sea,blue][j],-.119+.244*Math.sin(j*1.093),.204*Math.cos(j*1.093),.104,.133)
    wire(.193,-.256,.139,-.274,.395,.093,.065,cedar)
    orb(red,-.309,.47,.068,.134,.258,.115,0,0,.581)
    break
  case 'sled':case 'camp':
    wire(.128,-.495,.086,-.126,.841,0,.067,brass)
    if(id==='camp')for(let j=0;j<6;j++)box(j%2?red:cream,-.145-j*.101,.692,.023,.102,.433-.067*j,.063)
    else {cir(ink,.107,-.367,.089,.29,.049,.264);cir(milk,-.103,.634,.035,.124,.291,.118,0,0,.19)}
    break
  case 'stage':
    cir(red,0,.016,0,.721,.392,.707,half)
    for(let q of sides)disc(honey,0,.016,.174*q,.736)
    disc(milk,0,.016,.224,.626);disc(red,0,.023,.255,.267)
    wire(.28,-.193,.119,-.487,.528,.028,.075,cedar)
    bead(gold,-.479,.528,.026,.152)
    break
  case 'dive':
    for(let s of sides){disc(ink,.198*s,0,0,.454);disc(sea,.198*s,0,.033,.348);disc(milk,.198*s-.076,.061,.066,.109)}
    wire(-.397,-.077,0,-.428,.463,0,.071,gold)
    bead(red,-.428,.464,0,.102)
    break
  case 'shell':
    for(let i=-3;i<=3;i++)orb(i%2?pink:'#ffb6c4',.256*Math.sin(.463*i),.314*Math.cos(.463*i)-.141,0,.211,.609,.195,0,0,-.453*i)
    bead(milk,0,-.117,.111,.351)
    break
  case 'lost':
    box(cedar,0,-.176,0,.698,.573,.336)
    box(brass,0,-.153,.141,.679,.512,.212)
    for(let u of sides)box(gold,.206*u,-.176,.113,.074,.566,.295)
    box(cedar,0,.142,0,.311,.174,.079)
    box(cream,.142,-.087,.27,.163,.191,.043,0,0,-.284)
    break
  case 'cafe':case 'candy':
    if(id==='cafe'){
     part('t',honey,0,.032,0,.387,.493,.395,Math.PI)
     for(let i=0;i<2;i++)bead(i?pink:milk,0,.301+.293*i,0,.452)
     bead(red,0,.843,0,.181)
    }else{
     wire(.172,-.211,0,-.192,.417,0,.066,milk)
     disc(red,-.192,.422,0,.676)
     for(let i=0;i<15;i++){
      const a=i*.537
      disc(cream,-.192+.018*i*Math.cos(a),.422+.018*i*Math.sin(a),.042,.091)
     }
    }
    break
  case 'nursery':
    for(let i=0;i<3;i++){
     cir(mint,-.082*i,.168+i*.096,.047*i,.093,.931,.097,0,0,.243*i)
     leaf(jade,-.102*i,.623-i*.143,.099,.481,.122,.167,0,0,.576*(1-i))
    }
    break
  case 'arena':case 'signal':
    if(id==='signal'){
     box(ink,0,.097,0,.388,.677,.302)
     box(sea,0,.218,.139,.291,.183,.088)
     wire(.123,.393,0,.203,.801,0,.05,ink)
     bead(red,.208,.842,0,.118)
     for(let i=0;i<3;i++)box(honey,0,-.127+i*.076,.158,.276,.029,.08)
    }else{
     box(ink,0,.094,0,.828,.431,.303)
     for(let q of [0,half])box(sea,-.183,.109,.177,.086,.261,.074,0,0,q)
     for(let s of sides)bead(s===1?red:gold,.212+.079*s,.108+.068*s,.162,.123)
    }
    break
  case 'palace':
    wire(.117,-.245,.075,-.179,.592,0,.069,brass)
    for(let i=0;i<5;i++)part('p',honey,-.189+.148*Math.sin(i*tau/5),.687+.148*Math.cos(i*tau/5),.013,.289,.336,.146,0,0,-i*tau/5)
    bead(cream,-.189,.687,.063,.162)
    break
  case 'forge':
    wire(.083,-.291,.057,-.137,.597,0,.113,cedar)
    box(ink,-.165,.608,0,.753,.333,.347,0,0,.277)
    for(let s of sides)box(honey,-.157+.289*s,.608+.072*s,0,.081,.357,.389,0,0,.271)
    break
  case 'keep':
    gem('#3cbec5',0,.077,0,.948,1.021,.334)
    gem(gold,0,.077,.063,.759,.893,.314)
    gem(red,0,.102,.117,.456,.575,.266)
    break
  case 'library':
    for(let s of sides){
     box(ink,.188*s,.11,0,.417,.564,.166,0,-s*.167)
     box(cream,.18*s,.123,.062,.364,.52,.151,0,-s*.182)
     for(let j=0;j<4;j++)box(cedar,.18*s,-.011+j*.099,.162,.23,.026,.038)
    }
    box(red,.119,-.132,.193,.047,.286,.064)
    break
  }
 }))
}

// A short, species-specific action sits over the shared walk and hand poses.
// Only upper-body joints are affected, leaving the planted feet undisturbed.
// The inset mirrors, both travellers and the pixel painter use the same beat.
function islanderMood(n,t,m,still=false){
 let tilt=0,nod=0,turn=0,ears=0,flick=0,tail=0,flutter=0,charm=0,paws=0,voice=0
 if(!still){
  const {stride=0,walk=0,wave=0,cheer=0,jump=0,near=0,gesture=0,feel}=m
  const pi=Math.PI,sin=Math.sin
  const greet=Math.max(wave,cheer,jump,near*.61,gesture,feel?.pop||0,feel?.sing||0)
  const pause=(1-walk)*(1-Math.max(greet,feel?.dance||0,feel?.bow||0,feel?.dream||0))
  const step=sin(stride)*walk
  // The cosine envelope has horizontal tangents at both ends. A flick can
  // ease back to a resting ear without a jump when the interval wraps.
  const dur=[4.71,5.84,5.19,3.79,3.87,5.63,6.08,3.73,6.29,4.63][n]
  const p=(t+n*.431)%dur
  const env=(start,width)=>{
   const v=(p-start)/width
   return v<=0||v>=1?0:sin(pi*v)**2
  }
  const perk=env(.26,1.61)*pause
  switch(n){
  case 0: // Clover sniffs twice, then looks up through the flower.
   nod=.123*perk*(.52+.66*sin(t*12.2))
   turn=-.16*perk
   ears=.158*perk*sin(t*13.5)
   charm=.147*step+.216*perk*sin(8.19*t)+.24*greet
   paws=.24*perk
   break
  case 1: // Mallow sways side to side. The pompom settles a beat later.
   tilt=.117*sin(2.71*t)*(.68+.32*pause)
   nod=.103*perk
   paws=.239*perk+.157*greet
   tail=.124*sin(3.33*t)+.22*step
   charm=.318*sin(2.71*t-.562)+.264*step-.38*jump
   break
  case 2: // Peony turns an ear, the bell and the tip of her tail follow.
   flick=env(.35,.59)*.294+env(.81,.43)*.216
   turn=.206*perk
   tilt=-.084*perk
   tail=.235*sin(2.91*t)+.113*step
   charm=.26*walk*sin(stride-.364)+.159*perk*sin(t*7.31)+.12*greet
   break
  case 3: // Ripple's gills fan open, followed by a sweep of the tail.
   ears=.117*sin(4.09*t)+.181*perk+.094*greet
   tilt=.071*sin(2.045*t)
   tail=.194*sin(4.09*t-.88)
   nod=.061*sin(4.09*t)
   break
  case 4: // Rowan pricks both tufted ears before scanning the platform.
   ears=-.119*env(.186,.631)
   turn=.257*perk*sin(t*4.97)
   tail=.128*sin(5.34*t)+.169*step-.145*greet
   paws=.29*perk
   break
  case 5: // Pudding flicks each ear separately and dips her nose.
   nod=.151*perk
   flick=.153*(env(.3,.71)-env(2.61,.93))
   ears=.091*sin(t*2.41)+.124*greet
   tail=.229*sin(2.83*t)+.119*sin(5.66*t)
   break
  case 6: // Momo leans in, one paw raised, to inspect a bamboo tip.
   tilt=-.163*perk
   turn=.118*perk
   nod=.086*perk
   paws=.469*perk
   ears=.092*perk*sin(t*9.44)
   break
  case 7: // Orbit tunes in. The aerial and the signal bars spring back.
   turn=.162*pause*(env(.216,.691)-env(.827,.719))
   tilt=.113*perk
   charm=.231*sin(t*4.42)*(.311+.489*walk+.524*greet+.42*perk)+step*.129
   tail=.206*sin(t*(2*pi/3.73)*4)
   voice=.29+.357*greet+.281*perk
   break
  case 8: // Lyra's long glance gives the folded wings time to fan out.
   turn=.337*pause*(env(.262,1.942)-env(2.428,2.186))
   flutter=.369*perk+.236*greet*sin(t*8.43)
   ears=.058*sin(t*2.894)
   break
  case 9: // Cinder takes a deep breath and stretches both wings.
   nod=-.114*perk
   flutter=.267*sin(t*6.21)*(walk+.78*greet)+.458*perk
   tail=.193*sin(t*3.76)+.12*step
   paws=.212*perk
  }
 }
 return {tilt,nod,turn,ears,flick,tail,flutter,charm,paws,voice}
}
function poseIslander(rig,t,still,m){
 const n=rig.islander,j=rig.joints
 const a=islanderMood(n,t,m,still)
 j.head.rotation.x+=a.nod
 j.head.rotation.y+=a.turn
 j.head.rotation.z+=a.tilt
 if(rig.charm)rig.charm.rotation.z=a.charm
 if(rig.tail)rig.tail.rotation.z+=a.tail
 for(const s of [-1,1]){
  const id=s<0?'L':'R'
  j['ear'+id].rotation.z+=s*a.ears+(s>0||n===5?a.flick:0)
  j['elbow'+id].rotation.x-=a.paws*(n===6&&s<0?.27:1)
  j['shoulder'+id].rotation.z+=s*.58*a.paws
  if(rig['wing'+id])rig['wing'+id].rotation.z+=s*a.flutter
 }
 if(rig.soundBars)for(const [i,b] of rig.soundBars.entries()){
  b.scale.y=1+a.voice*Math.sin(8.04*t+i*1.873)*.671
 }
}
