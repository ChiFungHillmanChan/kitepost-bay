// A shallow, real alcove behind a shop door lets each panel turn into
// the room. The sill and hinge stay fixed. Width and depth are in metres.
function streetOpening(k,x,z,gap,top,recess){
 const {box,part}=k
 function split(col,y,offset,width,height,depth){
  const side=(width-gap)/2
  for(const i of [-1,1])box(col,x+i*(gap+side)/2,y,z+offset,side,height,depth)
  const back=offset-depth*.5
  if(back< -recess)box(col,x,y,z+(back-recess)*.5,gap,height,-recess-back)
 }
 box('#522737',x,top*.5,z-recess+.04,gap,top,.101)
 box('#71404a',x,top*.536,z-recess+.103,gap*.842,top*.681,.054)
 for(const side of [-1,1])box('#632d35',x+side*(gap/2+.031),top*.5,z-recess/2,.081,top,recess+.1)
 box('#76432b',x,top+.11,z-recess/2,gap,.242,recess+.06)
 // Warm wooden steps and the light just inside the doorway.
 box('#914737',x,.084,z+.126-recess/2,gap,.138,recess+.651)
 for(let j=0;j<3;j++){
  const step=recess*.333
  part('bu',['#ffd472','#e89040','#bb5a35'][j],x,.162,z+.302-step*j,gap,.044,step*.94)
 }
 const stripe=gap*.6
 part('bu','#ffae42',x,top*.488,z-recess+.135,stripe,.124,.045)
 part('bu','#ffc151',x,top*.666,z-recess+.14,stripe*.59,.082,.051)
 return split
}
// Shop signs are enamel mosaics. The same physical sign hangs over the
// entrance, over the work bench and on a stamp in the visitor's passport.
const portSigns={
 workshop:'......aa./....baaa./...baaaa./..baaaab./..bbbbb../..bba..../.bb....../bb......./.........',
 hospital:'...rrr.../...rrr.../...rrr.../rrrrrrrrr/rrrrrrrrr/rrrrrrrrr/...rrr.../...rrr.../...rrr...',
 gallery:'......aa./.....aaa./....aaa../...aaa.../..raa..../.rrr...../.rr....../rr......./.........',
 sled:'...bbb.../..bwwwb../.bbwbwbb./.bwwwwwb./bbwwawwb b/bbwwwwwbb/.bwwwwwb./.aabbbaa./.........',
 hotel:'..aa.aa../.awawawa./.awaaa a a./.baaaaab./..aaaaa../..aaaaa../..aa.aa../..aa.aa../.aaa.aaa.',
 bell:'....a..../...aaa.../..aaaaa../..awaaa../..awaaa../..aaaaa../.aaaaaaa./.bbbbbbb./....a....',
 tea:'....b.b../...b.b.../....b..../.rrrrrr../.rwwwwrrr/.rwwwwr.r/..rrrrrr./...rrr.../bbbbbbbbb',
 press:'........./bbbbbbbbb/bwwwwwwwb/braa bbbwb/braa www wb/bwwwbbbwb/bbbbbbbbb/........./.........',
 stage:'..a...a../.rrrarr r./rrwwawwrr/rwbwrwbwr/.rrrarrr./.awrrrwa./..wwwww../..r rrrr../.........',
 aquarium:'........./..a....../.aaaaa..r/aaawbaarr/aaaaaaar./.aaaaa..r/..a....../........./.........',
 dive:'........./.bbbbbbb./bbwwbwwbb/bwcwbwcwb/bcccbcccb/.bbb.bbb./....r..../...rrr.../...bbb...',
 shell:'....r..../..rrwrr../.rwrwrwr./rrwrwrwrr/rrwrwrwrr/.rrwwwrr./..rwwwr../..rrrrr../.........',
 lost:'...bbb.../..b...b../.aaaaaaa./.abr r rb a./.abrrrba./.aaaaaaa./.bbbbbbb./..b...b../.........',
 train:'...aaa.../.bbbbbbb./.rwwrwwr./.rccrccr./.rrrrrrr./.rraaar r./.bbbbbbb./.ww...ww./bbbbbbbbb',
 camp:'....r..../....rrr../....b..../...aba.../..aa baa../.aaabbba./aaabbbbaa/bbbbbbbbb/.........',
 oven:'..aaaaa../.aaba aaa./a awaaaaba/aaaabaaaa/abaaaaaaa/aaaaabaaa/.aabaaaa./..aaaaa../.........',
 cafe:'...rrr.../..rrrrr../.rrrrrrr./..wwwww../.wwwwwww./.aaaaaaa./..aabaa../...aaa.../....a....',
 candy:'........./a..rrr..a/aa rwr rraa/aa rwwrraa/aa rwwwraa/a..rrr..a/........./........./.........',
 dojo:'....r..../...arr.../..aarr r../aaaarrrrr/.rrraa aa./..rraaa../...raa.../....b..../.....b...',
 nursery:'bb.....bb/bbwwwwwbb/.wwwwwww./wbbwwwbbw/wbbwwwbbw/wwwwbwwww/.wwbbbww./..wwwww../.........',
 water:'....c..../...ccc.../..ccccc../.ccccccc./.cwccccc./.cwccccc./..cwccc../...ccc.../.........',
 robot:'....r..../....b..../.ccccccc./cbbbbbbbc/cbwwbwwbc/cbbbbbbbc/.ccccccc./..b...b../.........',
 arena:'....c..../...cac.../..caaac../.ccaaacc./ccaaaaacc/.ccaaacc./..caaac../...cac.../....c....',
 signal:'....a..../..a.a.a../.a..a..a./a.a.a.a.a/a.a.r.a.a/..a.r.a../....r..../...rrr.../..rrrrr..',
 loom:'...b.b.../..rrrrr../.rwarwar./.rwarwar./.rrrrrrr./.awwawwa./.rrrrrrr./..b.b.b../.........',
 palace:'...aaa.../..aa...../.aa....a./.aa...aaa/.aa....a./.aaa...../..aaaaaa./...aaaa../.........',
 air:'..rrrrr../.rrwwwrr./rrwwwwwrr/wwwwwwwww/.rrrrrrr./..b...b../...aaa.../...bbb.../.........',
 forge:'.......b./......bb./.....bb../....bb.../a..bb..../.abb...../..aa...../.b..a..../b........',
 keep:'....r..../...rrr.../..rrrr.r./r.rrrarr./rrrraaar./.rrawaar./.rraawarr/..raaar../...rrr...',
 library:'........./bb.....bb/bwbb.bbrb/bwww brrrb/bwwwbrrrb/bwwwbrrrb/bwwwbrrrb/bbbbbb bbb/....b....'
}
function portMark(id,draw){
 const shades={a:'#ffba27',b:'#563650',c:'#28bcd3',r:'#f84d58',w:'#fff9dc'}
 portSigns[id].replaceAll(' ','').split('/').forEach((row,z)=>{
  for(let i=0;i<row.length;){
   const col=shades[row[i]]
   let end=i+1
   while(row[end]===row[i])end++
   if(col)draw(i,z,end-i,col)
   i=end
  }
 })
}
function portSeal(r,n=55){
 return enamel.stamp(r,n)
}

function buildPort(k,w,indoor){
 islandNotes.mount(k,w,indoor)
 if(k.dusk)eveningScene(k,w,indoor,k.dusk)
 if(indoor&&outdoor(indoor.id))return fieldSet(k,indoor)
 const {at,box,cir,orb,leaf,part,wire,shield}=k
 const grove=islandGarden(k,w),guild=portGuild(k,w),{buildingFinery,pavingPattern,streets}=guild
 const {turf,deep,bright,roof,floor,d}=w
 const snow='#fffef1',cream='#fff0c5',choc='#78434a',walnut='#91512d',wood='#c17e47',gold='#ffb62a',red='#f84d47',dark='#422e50',glass='#78dcee'
 const night=d>=13,ice=d===7,green=d===6||d===12,china=d===8||d===12||d===14
 const sides=[-1,1],tau=2*Math.PI
 const disk=(col,x,y,z,w,h=w,t=.105)=>cir(col,x,y,z,w,t,h,Math.PI/2)
 const cone=(c,...args)=>part('p',c,...args)
 const safe=fn=>shield(0,0,0,0,fn)
 const metal=(x,y,z)=>{orb(gold,x,y,z,.24,.26,.22);orb(cream,x-.05,y+.055,z+.085,.079,.09,.06)}
 function sign(r,x,y,z,size){
  enamel.hang(k,r,x,y,z,size)
 }
 function lantern(x,y,z,s=1,color=red){
  at(x,y,z,()=>{
   cir(choc,0,.58,0,.07,.77,.07)
   orb(color,0,0,0,.77,.96,.78)
   for(const j of [-.38,0,.38])cir(gold,0,j,0,j?.52:.8,.078,j?.52:.8)
   orb(cream,-.136,.119,.336,.144,.25,.063)
   for(let i=-1;i<=1;i++)wire(i*.061,-.3,0,i*.081,-.9,0,.06,gold)
  },0,0,0,s)
 }
 function pane(x,y,z,w,h,c,shutters=false){
  box(c,x,y,z,w+.29,h+.32,.24)
  box(cream,x,y,z+.06,w+.14,h+.13,.24)
  if(k.dusk){
   part('bu',k.dusk===1?'#ffd289':'#fff3b0',x,y,z+.16,w,h,.15)
   part('bu','#ffae58',x,y+h*.33,z+.241,w,h*.28,.027)
   part('bu','#ffc773',x,y-h*.378,z+.239,w,h*.231,.032)
  }else{
   box(night?gold:glass,x,y,z+.16,w,h,.15)
   box(night?'#ed7f3e':'#39afcb',x,y+h*.33,z+.241,w,h*.28,.027)
  }
  for(const side of sides){
   box(snow,x+side*w*.25,y+h*.061,z+.253,.113,h*.47,.037,0,0,-.45)
   if(shutters)for(let j=0;j<4;j++)box(c,x+side*(w/2+.27),y+h*(j-1.5)/4,z+.2,.38,h*.216,.14,.22)
  }
  box(cream,x,y,z+.28,.087,h,.094);box(cream,x,y+h*.1,z+.28,w,.08,.083)
  box(choc,x,y-h*.5-.14,z+.11,w+.42,.17,.56)
 }
 function blooms(x,y,z,c,n=4){
  for(let j=0;j<n;j++){
   const u=x+.44*(j-(n-1)/2)
   leaf('#439652',u,y,z,.77,.51,.7)
   for(let i=0;i<5;i++)orb(j%2?c:snow,u+.14*Math.sin(i*tau/5),y+.215+.13*Math.cos(i*tau/5),z+.246,.216,.21,.16)
   orb(gold,u,y+.216,z+.331,.15,.14,.095)
  }
 }
 function door(r,c,h=2.64){
  const top=h-.54
  disk(choc,0,top+.525,.02,2.54,.932,.33)
  for(const s of sides)box(choc,s*1.163,top*.51,.095,.224,top,.34)
  disk(cream,0,top+.486,.18,2.34,.716,.24)
  box(choc,0,top+.109,.186,2.306,.211,.316)
  for(const s of sides)box(cream,s*1.105,top*.5,.21,.159,top,.24)
  for(let side of sides){
   const leaf=()=>{
    box(c,.503*side,1.08,.425,.962,2.016,.125)
    box(cream,.495*side,1.435,.511,.751,1.04,.065)
    box(glass,.495*side,1.445,.551,.644,.9,.058)
    box(snow,.495*side,1.46,.593,.108,.716,.044,0,0,-.41)
    metal(.22*side,.919,.59)
   }
   if(k.hinge)k.hinge(r.x,r.z,-side,leaf,-side)
   else leaf()
   box(choc,side*1.29,1.12,.192,.19,2.36,.24)
   lantern(side*1.32,2.33,.47,.51,bright)
  }
  for(let i=0;i<2;i++)box(i?snow:wood,0,.064+i*.062,.414-i*.11,3.08-i*.31,.095,1.21-i*.09)
  if(worldClear(r))for(const i of [-1,0,1])part('o',gold,i*.39,2.369,.44,.32,.451,.28)
 }
 function gable(W,D,H,c,trim,flat=false){
  const slope=flat?.185:.462
  for(let i=0;i<10;i++){
   const wid=W*(10-i)/10
   box(i%2?cream:'#ffe4a6',0,H+i*W*slope/20,-D*.5,wid,W*slope/20+.01,D)
  }
  for(let s of sides){
   const width=W/2+.47
   const pitch=Math.atan(slope)
   box(trim,s*width/2,H+width*slope/2-.24,-D*.5,width/Math.cos(pitch),.38,D+1.06,0,0,-s*pitch)
   for(let j=0;j<=10;j++){
    const z=.39-(D+.81)*j/10
    box(c,s*width/2,H+width*slope/2-.07,z,width/Math.cos(pitch),.39,(D+.87)/9.9,0,0,-s*pitch)
    if(!ice){
     const tint=d===6?(c===deep?'#378866':'#e9a046'):d===10?(c===deep?'#be6744':c===bright?'#ea9730':'#1c6867'):c
     wire(s*width,H+.171,z,0,H+width*slope+.171,z,.207,tint)
     orb(tint,s*width,H+.169,z,.354,.333,.355)
     wire(s*width,H+.013,z+.071,s*width,H+.023,z-.296,.153,trim)
    }
    if(ice&&j%2===1)wire(s*width,H+.276,z,0,H+width*slope+.276,z,.078,'#bbd9ed')
   }
   wire(s*(width+.02),H-.06,.793,0,H+width*slope-.02,.793,.33,cream)
   if(!ice)for(let i=1;i<6;i++){
    const x=i*width/6
    for(let l=0;l<5;l++)box(c,s*x,H+(width-x)*slope+.132,-.16-l*(D+.86)/5,.051,.06,(D+.96)/5,0,0,-s*pitch)
   }
   if(ice){
    box('#d9eeff',s*width/2,H+width*slope/2+.14,-D*.5,width/Math.cos(pitch),.24,D+.99,0,0,-s*pitch)
    for(let i=0;i<7;i++){
     const h=H+width*slope*(6-i)/6
     orb(snow,s*i*width/6,h,.716,1.13,.66,.736)
     if(i>1)cone(i%2?'#8ad6fe':'#b6ebff',s*i*width/6,h-.371,.768,.349,.576+.487*(i%3===1),.353,Math.PI)
    }
   }
  }
  cir(trim,0,H+(W/2+.47)*slope+.04,-D*.5,.447,D+1.34,.415,Math.PI/2)
 }
 function shop(r){
  const {j,id,x,z,w:W,depth:D}=r
  const lead=j===1,cap=lead?roof:j===2?bright:deep
  const inn=id==='hotel',clinic=id==='hospital',turret=id==='keep'||id==='bell'||id==='palace'
  const H=lead?4.68:3.57,wall=clinic?'#ffe6cd':ice?'#effaff':night?'#ffdaae':j===2?'#ffdec3':cream
  const frame=night?dark:green?walnut:deep
  safe(()=>at(x,0,z,()=>{
   const split=streetOpening(k,0,0,2.096,2.077,.831)
   split(frame,.19,-D*.5,W+.16,.47,D+.19)
   split(wall,H/2+.17,-D*.5,W,H-.22,D)
   box(wall,0,H*.5+1.034,-.399,2.136,H-1.934,.799)
   for(let i=0;i<3;i++)split(i===1?gold:frame,.412+i*.23,.013,W,.174,.182)
   for(let s of sides){
    const u=s*(W*.303)
    box(frame,s*(W*.5-.097),H/2,.03,.25,H,.26)
    const display=s===(['gallery','tea','camp','water'].includes(id)?1:-1)&&worldClear(r)
    if(display){
     at(u,1.061,.162,()=>windowShelf(k,r))
     continue
    }
    if(deliveryCount(w)>j&&s===(['gallery','tea','camp','water'].includes(id)?-1:1)){
     at(u,.846,.108,()=>letterWindow(k,w,r))
     continue
    }
    pane(u,1.94,.081,lead?2.41:1.58,lead?1.93:1.59,frame,green)
    if(!night)blooms(u,1.043,.43,j===0?bright:red,lead?5:3)
    else for(let i=-2;i<=2;i++)orb(i%2?glass:gold,u+i*.38,.752,.32,.225,.219,.219)
   }
   box(frame,0,H-.22,.014,W+.22,.258,.416)
   if(inn||turret){
    for(let s of sides){
     const u=s*(W*.5-.2)
     cir(frame,u,H*.56,-.72,2.05,H*1.12,2.05)
     for(let i=0;i<5;i++)cir(i%2?wall:ice?glass:'#ffcb88',u,.55+i*H*.21,-.72,2.08,H*.19,2.08)
     cone(cap,u,H*1.1+1.27,-.72,2.71,3.62,2.71)
     orb(gold,u,H*1.1+3.09,-.72,.46,.46,.46)
    }
   }
   if(china){
    for(let i=0;i<(lead?2:1);i++){
     const h=H+i*1.604
     const span=1-i*.32
     box(red,0,h-.211,-D*.5,W*span,1.272,D*span)
     const color=d===8?(j===0?'#189a8b':j===2?'#db3435':'#b32635'):d===12?'#247970':'#684dac'
     // Stepped tile courses and upturned corner finials.
     for(let l=0;l<5;l++){
      const ww=(W+1.53-l*.79)*span,dd=(D+1.27-l*.65)*span
      box(color,0,h+.17+l*.262,-D*.5,ww,.372,dd)
      box(l===0?gold:frame,0,h+.023+l*.262,-D*.5,ww+.071,.128,dd+.11)
      for(let b=-6;b<=6;b++)box(color,ww*.075*b,h+.26+l*.262,-D*.5+dd*.49,.211,.217,.892,.5)
     }
     box(gold,0,h+1.588,-D*.5,(W-2)*span,.266,.402)
     for(const side of sides){
      for(let i=0;i<4;i++){
       const u=side*(W*.5+i*.246)*span
       box(color,u,h+.172+i*i*.061,-D*.5,.578,.269,(D+1.34)*span)
       box(gold,u,h+.072+i*i*.061,-D*.5+(D*.5+.705)*span,.538,.132,.196)
      }
      metal(side*(W*.5+.766)*span,h+.909,-D*.5+(D*.5+.671)*span)
     }
     for(let s of sides){
      const e=s*(W*.5+.723)*span
      wire(0,h+.242,-D*.45+D*span*.56,e*.842,h+.231,-D*.45+D*span*.56,.344,gold)
      wire(e*.842,h+.231,-D*.45+D*span*.56,e,h+1.084,-D*.45+D*span*.56,.34,gold)
      if(i||!k.dusk)lantern(e*.728,h-.558,-D*.45+D*span*.56,1.12)
     }
    }
   }else if(d===9||d===11||id==='arena'){
    box(cap,0,H,-D*.5,W+.714,.54,D+.83)
    orb(cap,0,H+.17,-D*.5,W+1,lead?5.6:4.4,D+.67)
    for(let i=-4;i<=4;i++){
     const u=i*W/9
     orb(i%2?cream:bright,u,H+.19,.2,W/7,.91,.83)
    }
    if(d===11)for(let i=0;i<23;i++){
     const a=i*2.4,v=(i+1)/26,rho=Math.sqrt(1-v*v)
     orb([gold,snow,red,glass][i%4],rho*(W+.79)*.5*Math.cos(a),H+.14+(lead?2.85:2.3)*v,-D*.5+rho*(D+.75)*.5*Math.sin(a),.57,.38,.5)
    }
    if(id==='dive')for(let i=0;i<4;i++)disk(gold,(i-1.5)*1.55,H+.89,.035,.47)
   }else if(d===13||clinic||id==='forge'){
    for(let i=0;i<4;i++)box([frame,cap,gold,cream][i],0,H+i*.152,-D*.5,W+.72-i*.16,.174,D+.84-i*.16)
    if(clinic)for(let s of sides){
     box('#f69d82',s*3.72,H+1.07,-D*.56,2.73,1.31,3.35)
     for(let i=-1;i<=1;i++)pane(s*3.72+i*.79,H+1.16,-D*.56+1.62,.462,.71,deep)
     box(roof,s*3.72,H+1.87,-D*.56,3.18,.349,3.71)
    }
    else for(let s of sides)for(let i=0;i<3;i++)cir(i%2?red:frame,s*W*.36,H+i*.736+.61,-2,.861,.811,.851)
   }else gable(W,D,H,cap,frame,id==='train')
   if(lead||d===8||id==='candy'){
    for(let i=-5;i<=5;i++){
     const a=i*W/10.8,c=i%2?cream:cap
     box(c,a,3.45,.577,W/10.65,.178,1.52,.325)
     orb(c,a,3.144,1.282,W/10.2,.415,.27)
    }
   }
   door(r,frame)
   buildingFinery(r,W,D,H,cap,frame)
   sign(r,0,lead?H+.57:H+.366,china?1.675:1.371,lead?2.294:1.82)
   if(lead){
    for(let s of sides)for(let i=0;i<4;i++)metal(s*(2.2+i*.6),H-.24,.49)
    if(inn)for(let i=-2;i<=2;i++)part('o',gold,i*.601,H+1.795-Math.abs(i)*.168,1.227,.359,.472,.276)
   }
  }))
 }

 function yard(){
  const pale=['#88c855','#82c6ed','#f8a540','#47cbb7','#de8143','#f9a695','#72c785','#f8da95','#9fa2de','#ffb653'][d-6]
  islandSquare(k,w,pale)
  pavingPattern(pale)
  if(d===6||d===12){
   islandBrooks(k,w)
   const x=brookX(w,17)
   for(let i=0;i<=10;i++)box(d===12?i%2?'#ccad57':'#f0d379':i%2?wood:'#ebad61',x-1.625+i*.325,.152+.041*Math.sin(i*.314),16.99,.315,.09,5.31)
   for(let s of sides){
    const z=16.966+2.61*s
    for(let j=-2;j<=2;j++){
     cir(walnut,x+j*.853,.462,z,.213,1.12,.213)
     metal(x+j*.853,1.06,z)
     if(j<2)wire(x+j*.853,.88,z,x+(j+1)*.853,.88,z,.15,red)
    }
   }
  }
  if(d===10){
   for(let i=0;i<45;i++)box(walnut,i*.796+2.5,.049,20.75,.354,.06,1.4)
   for(const s of sides)box('#677280',20,.105,20.75+s*.423,35.81,.087,.125)
  }
  if(S.detail){
   for(let i=0;i<240;i++){
    const x=2+(i*137.897)%36,z=1+(i*23.37)%23
    if(!onShore(d,x,z,.45)||Math.abs(z-17)<2.4||Math.hypot((x-20)/2,z-16.69)<8.48)continue
    box(i%3?floor:bright,x,.022,z,.21+i%6*.036,.023,.156)
   }
   grove.horizon()
  }else if(d===10)mapleViaduct(k,w)
  tourTrees(w).forEach(([x,z],i)=>{
   if(i===8||i===9)return
   const n=i===4+d%2?0:i===6||i===7?i-5:-1
   const perch=n>=0&&!patrol.active()&&observed(fieldPaths[d-6].notes[n])
   grove.tree(x,z,i<6?4.257:2.87,i,perch)
  })
  windowStreet(k,w)
  if(china||d===11||d===13)for(let s of sides)for(let i=0;i<=11;i++){
   const x=20+s*(3.9+i*.64),y=6.45-1.59*Math.sin(i*.285)
   if(i)wire(x,y,6.64,x-s*.64,6.45-1.59*Math.sin((i-1)*.285),6.64,.047,choc)
   if(i%2)lantern(x,y-.662,6.64,.718,i%3?red:bright)
  }
  for(const r of w.rooms)shop(r)
  nightWatch.hall(k,w.rooms[1],false)
  if(patrol.win(w)){
   const m=w.rooms[1]
   for(const s of [-1,1]){
    const x=m.x+s*(worldClear(m)?m.w*.437:2.51),z=m.z+.95
    wire(x,3.46,m.z-.18,x,3.46,z,.098,walnut)
    lantern(x,2.49,z,1.105,patrol.side[+(s>0)])
   }
  }
  streets()
  fieldGate(k,fieldPaths[w.d-6])
 }
 function frame(x,y,z,r,size){
  box(walnut,x,y,z,size+.44,size+.44,.15)
  box(gold,x,y,z+.076,size+.29,size+.29,.124)
  box(cream,x,y,z+.124,size+.131,size+.131,.131)
  at(x,y,z+.201,()=>enamel.paint(k,r,size/21.24))
 }
 function furnishing(r){
  const {j,id,game}=r
  const chairs=id==='hospital'||id==='hotel'
  const ocean=d===9,hot=d===11||id==='tea',studio=game==='mosaic',arena=game==='guard'
  const tile=ice?'#e5f9ff':ocean?'#a3eee6':id==='hospital'?'#f9d7dd':night?'#cfb5f6':china?'#ffda94':'#ffdeaf'
  const paint=ice?'#81bae9':id==='hospital'?'#56bba9':j===1?roof:j?deep:bright
  const counter=ice?'#597abb':green?walnut:night?dark:deep
  const terrace=roomTerrace(k,guild,w,r)
  terrace.outside()
  const dressing=fitRoom(k,guild,w,r,paint,counter)
  // A cutaway theatre with a continuous floor and a short stair back outside.
  box(dressing.sky,20,-1.46,14,180,.28,130)
  box(counter,20,-.437,16,16.96,.748,12.79)
  box(gold,20,-.165,16,16.8,.156,12.63)
  box(tile,20,-.076,16,16.34,.159,12.27)
  terrace.tiles(chairs?'#fff0df':ice?'#f5fcff':ocean?'#c7f9e9':night?'#dfcaf9':'#ffe5bd')
  for(let i=0;i<4;i++)box(i%2?gold:choc,20,-.121-i*.176,22.32+i*.411,4.4-i*.171,.31,.42)
  if(!terrace.rug(tile,paint)){
  for(let u of [0,1,2,3])cir([paint,cream,paint,tile][u],20,.014+u*.005,16.72,7.61-u*.27,.005,7.61-u*.27)
  for(let i=0;i<16;i++){
   const a=i*tau/16
   box(cream,20+2.886*Math.cos(a),.036,16.72+2.886*Math.sin(a),.523,.008,.523,0,.735-a)
  }
  if(id==='hospital'){
   box(snow,20,.035,16.72,3.69,.011,1.034)
   box(snow,20,.036,16.72,1.036,.011,3.69)
  }else for(let i=0;i<6;i++)cir(cream,20+1.42*Math.sin(i*tau/6),.037,16.72+1.42*Math.cos(i*tau/6),.7,.01,1.03)
  }
  box(cream,20,2.86,9.72,16.55,5.84,.42)
  box(ocean?'#37afbd':id==='hospital'?'#a4ebde':ice?'#bddefe':night?'#7563ac':tile,20,3.84,9.939,16.12,3.21,.067)
  for(let i=0;i<=16;i++)box(i%2?paint:counter,12+i,1.021,9.996,.963,2.01,.127)
  for(let y of [.22,2.1,5.49,5.815])box(y===2.1?gold:counter,20,y,9.945,16.85,.233,.494)
  for(let side of sides){
   const x=20+side*8.149
   box(paint,x,.252,16,.34,.58,12.56)
   for(let i=0;i<6;i++){
    const z=11+i*2.048,h=4.428-i*.697
    box(counter,x,h/2,z,.326,h,.328)
    orb(gold,x,h+.102,z,.424,.435,.424)
    if(i)wire(x,h-.21,z,x,h+.488,z-2.04,.127,cream)
   }
   for(let i=0;i<4;i++){const z=11+i*2.657;grove.tree(x+side*(i>=2?4.436:2.37),z,i===3?2.21:4.27,i)}
   for(let i=0;i<3;i++)blooms(x+side*.586,.376,13+i*2.748,paint)
  }
  const spots=venueProps(r).slice(0,3)
  for(const [i,p] of spots.entries()){
   const x=p.x
   if(i===2){
    // Portal framed with a miniature of the connected room.
    box(counter,x,2.137,10.136,3.531,4.364,.566)
    box(gold,x,2.053,10.447,3.289,4.094,.186)
    box(paint,x,1.941,10.587,3.031,3.884,.189)
    for(let s of sides){
     pane(x+s*.659,2.494,10.677,.821,1.291,counter)
     metal(x+s*.297,1.382,10.846)
    }
    for(let j=0;j<4;j++)box(j%2?cream:paint,x,.411-j*.117,10.697+j*.4,3.45,.236,.469)
    sign(w.rooms[(r.j+1)%3],x,4.42,10.71,1.42)
    continue
   }
   const c=i===0?paint:counter
   if(!i&&dressing.wall(x)){
    // Bespoke counter display fitted.
   }else if(id==='library'||id==='lost'){
    box(counter,x,3.69,10.13,4.28,3.051,.352)
    for(let j=0;j<3;j++){
     const h=2.509+j*.864
     box(wood,x,h,10.346,4.226,.136,.469)
     for(let l=0;l<9;l++){
      const u=x-1.791+l*.448,b=[glass,red,cream,gold,paint][(l+3*j)%5]
      const tall=.437+.083*((j+l)%4)
      if(hot||id==='hospital'||ocean){
       cir(b,u,h+.276,10.49,.332,.457,.325)
       cir(cream,u,h+.454,10.49,.337,.092,.334)
       cir(choc,u,h+.587,10.49,.171,.17,.163)
      }else{
       box(b,u,h+tall/2+.054,10.469,.357,tall,.241)
       box(cream,u,h+.235,10.601,.287,.071,.021)
      }
     }
    }
   }else if(studio||arena||id==='hotel'){
    for(let s of sides)frame(x+s*1.164,3.617,10.121,w.rooms[s===1?j:(j+1)%3],1.666)
   }else pane(x,3.762,10.113,3.31,2.37,counter,true)
   // A full-depth bay has a second tier behind the working surface.
   // The same footprint moves the signs, approach and collision boundary.
   if(p.d>2)dressing.tier(x,i)
   at(0,0,p.d-2,()=>{
   const bench=()=>{box(c,x,.712,11.246,3.913,1.383,1.473)
    for(let y of [.179,1.311,1.487])box(y===1.311?gold:cream,x,y,11.224,4.03,.111,1.672)
    for(let s of sides)box(counter,x+1.611*s,.746,12.011,.122,1.076,.095)
   }
   if(chairs&&!i){
    for(let a=0;a<3;a++)cir([paint,gold,cream][a],x,.678+a*.381,11,4.223+a*.04,a?.164:1.31,2.159)
   }else bench()
   if(!i)sign(r,x,.786,12.131,.836)
   else for(let s of sides)metal(x+s*.727,.774,12.021)
   if(i){dressing.stationTools(x);return}
   if(dressing.primary(x))return
   const u=x-1.102
   if(hot||id==='nursery'){
    for(let l=-1;l<=1;l++){
     cir(cream,x+l*1.214,1.602,11.354,.984,.091,.984)
     for(let n=0;n<3;n++)orb([gold,snow,red][(i+l+1)%3],x+l*1.214+.213*Math.cos(n*2.1),1.819,11.354+.207*Math.sin(n*2.1),.49,.397,.497)
    }
   }else if(ocean||id==='water'){
    box('#3db4d4',x,2.011,11.368,3.63,.962,.839)
    for(let j=-2;j<3;j++){
     const u=x+.641*j
     orb(j%2?gold:red,u,1.981+.213*(j%2),11.797,.551,.269,.136)
     orb(choc,u+.136,2.032+.213*(j%2),11.867,.068,.077,.06)
     part('o',cream,u-.287,1.981+.213*(j%2),11.792,.264,.401,.116)
    }
    box(cream,x,2.56,11.309,3.83,.13,.97)
   }else if(game==='type'||arena||id==='robot'){
    box(dark,x,2.239,11.111,2.463,1.422,.468)
    box(glass,x,2.238,11.382,2.163,1.182,.122)
    frame(x,2.23,11.466,r,.686)
    for(let j=0;j<6;j++)box(j%2?gold:cream,x-1.014+j*.405,1.639,11.82,.339,.167,.287)
   }else if(id==='hotel'){
    for(let l=-2.5;l<=2.5;l++){
     const a=x+l*.57
     wire(a,1.513,11,a,2.421,11,.106,counter)
     disk(gold,a,2.28,11.161,.425)
     box(gold,a,1.974,11.161,.123,.523,.146)
     box(gold,a+.102,1.841,11.161,.248,.13,.124)
    }
   }else if(game==='echo'){
    for(let j=0;j<5;j++){
     const u=x-1.355+j*.68
     part('t',j%2?gold:bright,u,2+j*.088,11.371,.67,.818+j*.179,.648)
     metal(u,2.43+j*.181,11.363)
    }
   }else{
    for(let j=0;j<4;j++)box(j%2?cream:bright,u,1.621+j*.13,11.374,1.126,.11,.918,0,.16*j)
    box(counter,x,1.877,11.197,.854,.631,.867);box(cream,x,2.236,11.156,.774,.144,.795)
    if(id==='hospital'){box(red,x,1.9,11.638,.133,.425,.051);box(red,x,1.9,11.639,.42,.129,.051)}
    orb(gold,x+1.279,1.772,11.363,.722,.47,.696);metal(x+1.279,2.021,11.362)
   }
   })
  }
  dressing.decorate()
  nightWatch.hall(k,r,true)
  // Keep the lit counter unobstructed. These lanterns frame the wall
  // rather than hanging across the faces and the route through the sky.
  for(let j=0;j<6;j++){
   const x=12.489+j*2.967
   if(Math.abs(x-spots[0].x)<2.38)continue
   lantern(x,5.197,10.916,.612,j%2?gold:paint)
  }
  for(const s of [-1,1]){
   const at=spots[0].x+s*2.087
   lantern(at,5.409,10.91,.393,s===1?gold:paint)
  }
 }
 if(indoor?.parent)buildHideout(k,guild,w,indoor)
 else if(indoor)furnishing(indoor)
 else yard()
}

// A small orthographic depth buffer gives the chart's models stepped pixel
// edges without relying on WebGL. Bake once on entry, then draw live sprites.
function portPixels(c,w,room,ox,oy,exhibit,live,skyOverride){
 const [W,H,sx,sy]=exhibit?.fold?[384,216,192,145]:exhibit?.swatch?[320,320,160,236]:exhibit?.guest?[168,168,84,140]:exhibit?.theatre?[240,200,120,167]:exhibit?.inlet?[392,268,196,165]:exhibit?[144,144,72,123]:[860,534,150,170]
 const pixels=c.getImageData(ox-sx,oy-sy,W,H)
 const color=new Uint32Array(pixels.data.buffer),depth=new Float32Array(W*H).fill(-1e4)
 // Save the unroofed ground once. Only the little area behind a walker will
 // be shown. Smaller devices never need to rasterise the whole port on a step.
 const cut=live?.ground
 let bare=cut&&c.getImageData(ox-sx,oy-sy,W,H)
 let underneath=cut&&new Uint32Array(bare.data.buffer)
 let floorZ=cut&&new Float32Array(W*H).fill(-1e4)
 const motions=[],touched=[]
 let front=false,overlay
 // Parent rotations matter for miniature furniture and inclined roofs.
 // Coordinates follow the same XYZ Euler order as the 3D scene.
 let axes=[1,0,0,0,1,0,0,0,1],dx=0,dy=0,dz=0
 const vector=(x,y,z)=>[
  axes[0]*x+axes[1]*y+axes[2]*z,
  axes[3]*x+axes[4]*y+axes[5]*z,
  axes[6]*x+axes[7]*y+axes[8]*z
 ]
 const [width,rise,run]=exhibit?.fold?[30,30*paperBook.cos,30*paperBook.sin]:exhibit?.swatch?[46,39.8,24]:exhibit?.guest?[44.55,43.72,8.559]:exhibit?.theatre?exhibit.theatre.id==='cafe'?[42.653,39.626,15.711]:[48.8,45.33,17.976]:exhibit?.inlet?[28.32,22.7,15.39]:exhibit?.dish!=null?[39.98,32.36,14.91]:exhibit?.word?[40.19,40.27,8.21]:exhibit?.guardian?[31.5,31,5.1]:exhibit?.lamp?[76,76,7]:exhibit?.hat?[34,34,6]:exhibit?.held?[77,77,13]:exhibit?.floatJob?[14.8,14.8,4.2]:exhibit?[33,30,12]:[14,11,10]
 const project=(x,y,z)=>[sx+x*width,sy+z*run-y*rise,y*run+z*rise]
 const phase=exhibit||room==='glasshouse'||typeof room==='string'&&shoreRooms.room(room)?0:skyOverride??(typeof S==='object'?S.islandSky||0:0)
 const tint=phase?shadePixels(w,room,phase,width,rise,run,sx,sy,W,H):null
 const rgb=(v,l)=>Math.min(255,Math.floor(v*l/9)*9)
 function face(A,B,C,hex,unlit){
  const ax=A[0],ay=A[1],bx=B[0]-ax,by=B[1]-ay,cx=C[0]-ax,cy=C[1]-ay
  const scale=bx*cy-by*cx
  if(Math.abs(scale)<.0001)return
  const x0=Math.max(0,Math.floor(Math.min(ax,B[0],C[0]))),y0=Math.max(0,Math.floor(Math.min(ay,B[1],C[1])))
  const x1=Math.min(W,Math.ceil(Math.max(ax,B[0],C[0]))),y1=Math.min(H,Math.ceil(Math.max(ay,B[1],C[1])))
  if(x1<=x0||y1<=y0)return
  const bz=B[2]-A[2],cz=C[2]-A[2]
  const nx=(by*cz-bz*cy)/scale,ny=(bz*cx-bx*cz)/scale
  const glow=unlit?1:Math.min(1.1,.693+(.373-.101*nx-.19*ny)/Math.sqrt(1+nx*nx+ny*ny))
  const col=(255<<24)|(rgb(hex&255,glow)<<16)|(rgb(hex>>8&255,glow)<<8)|rgb(hex>>16,glow)
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   const u=x+.5-ax,v=y+.5-ay
   const i=(u*cy-v*cx)/scale,j=(v*bx-u*by)/scale
   if(i<-.00001||j<-.00001||i+j>1.00001)continue
   const key=y*W+x,z=A[2]+bz*i+cz*j
   if(underneath&&!front&&z>=floorZ[key]){floorZ[key]=z;underneath[key]=col}
   if(z<depth[key])continue
   if(tint)tint.surface[key]=+unlit
   if(overlay){
    if(!overlay[key])touched.push(key)
    overlay[key]=col
   }else color[key]=col
   depth[key]=z
  }
 }
 function part(kind,col,x,y,z,a,b,h,rx=0,ry=0,rz=0){
  if(a>80)return
  const hex=parseInt(col.slice(1),16),flat=kind.endsWith('u')
  const cx=Math.cos(rx),cy=Math.cos(ry),cz=Math.cos(rz),ux=Math.sin(rx),uy=Math.sin(ry),uz=Math.sin(rz)
  const dot=(i,j,k)=>{
   const u=a*i*cz-b*j*uz,v=a*i*uz+b*j*cz,m=h*k*cy-u*uy
   const X=x+u*cy+h*k*uy,Y=y+v*cx-m*ux,Z=z+v*ux+m*cx
   return project(dx+axes[0]*X+axes[1]*Y+axes[2]*Z,dy+axes[3]*X+axes[4]*Y+axes[5]*Z,dz+axes[6]*X+axes[7]*Y+axes[8]*Z)
  }
  const rect=(p,q,r,s)=>{face(p,q,r,hex,flat);face(p,s,r,hex,flat)}
  const box=kind[0]==='b',detail=a>6?18:a>1.35?10:6
  const count=box?4:kind[0]==='o'?4:detail
  const ring=(y,r)=>Array.from({length:count},(_,i)=>box?dot(i===0||i===3?-.5:.5,y,i<2?-.5:.5):dot(r*Math.cos(i*2*Math.PI/count),y,r*Math.sin(i*2*Math.PI/count)))
  const ball=kind[0]==='s'||kind[0]==='l'
  const rings=ball?[[-.5,0],[-.331,.372],[0,.5],[.331,.372],[.5,0]]:kind[0]==='o'?[[-.5,0],[0,.5],[.5,0]]:[[-.5,.5],[.5,kind[0]==='t'?.34:kind[0]==='p'?.03:.5]]
  let prev
  for(let j=0;j<rings.length;j++){
   const [y,r]=rings[j],row=ring(y,r)
   for(let i=0;i<count;i++){
    const k=(i+1)%count
    if(j)rect(prev[i],prev[k],row[k],row[i])
    if(r&&(j===0||j===rings.length-1))face(row[0],row[i],row[k],hex,flat)
   }
   prev=row
  }
 }
 const at=(x,y,z,fn,rx=0,ry=0,rz=0,s=1)=>{
  const prev=[dx,dy,dz,axes],[X,Y,Z]=vector(x,y,z)
  dx+=X;dy+=Y;dz+=Z
  const stretch=Array.isArray(s)?s:null
  if(stretch)s=1
  if(rx||ry||rz){
   const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(ry),d=Math.sin(ry),e=Math.cos(rz),f=Math.sin(rz)
   const i=vector(c*e,a*f+b*d*e,b*f-a*d*e)
   const j=vector(-c*f,a*e-b*d*f,b*e+a*d*f)
   const k=vector(d,-b*c,a*c)
   axes=[i[0],j[0],k[0],i[1],j[1],k[1],i[2],j[2],k[2]].map(v=>v*s)
  }else if(s!==1)axes=axes.map(v=>v*s)
  if(stretch)axes=axes.map((v,i)=>v*stretch[i%3])
  fn();[dx,dy,dz,axes]=prev
 }
 const wire=(x,y,z,u,v,g,r,c)=>{
  const length=Math.hypot(u-x,v-y,g-z)
  part('b',c,(u+x)/2,(v+y)/2,(g+z)/2,r,length,r,Math.atan2(g-z,v-y),0,-Math.asin((u-x)/length))
 }
 const f=key=>(...args)=>part(key,...args)
 function shield(x,z,a,b,draw){
  const prior=front
  front=true
  try{draw()}finally{front=prior}
 }
 const kit={dusk:phase,at,box:f('b'),cir:f('c'),orb:f('s'),leaf:f('l'),part,wire,shield}
 if(live){
  kit.pivotAt=(x,y,z,draw,pose)=>{
   const g={position:{x,y,z},rotation:{x:0,y:0,z:0},size:1,scale:{setScalar:v=>g.size=v}}
   motions.push({g,draw,pose})
  }
  kit.hinge=(x,z,pivot,draw,swing)=>{
   kit.pivotAt(x-pivot,0,z+.504,()=>at(pivot,0,-.504,draw),(g,t,calm,weight)=>{
    const aim=calm?0:portSwing(x,z,swing)
    g.rotation.y+=weight*(aim-g.rotation.y)
   })
  }
 }
 if(room==='glasshouse')buildGlassHouse(kit)
 else if(typeof room==='string'&&shoreRooms.room(room))buildShoreRoom(kit)
 else if(exhibit?.fold)exhibit.fold(kit)
 else if(exhibit?.guest){
  // Compress the pupil and both catchlights about the eye centre.
  kit.eyelid=(y,draw)=>{
   const f=exhibit.guest.mood.eye
   at(0,y*(1-f),0,()=>{
    axes=axes.map((v,i)=>i%3===1?v*f:v)
    draw()
   })
  }
  fieldCreature(kit,exhibit.guest)
 }
 else if(exhibit?.swatch){
  const {a,i}=exhibit.swatch
  // A little more overhead space on the bedding, record player & rock pool.
  const tilt=[0,3,9,12,23].includes(a.index*3+i)
  at(0,0,0,()=>buildHideout(kit,portGuild(kit,w),w,a,exhibit.swatch),tilt?.284:0,.082)
 }
 else if(exhibit?.hatch)tinyPilots.portraitPixels(kit,exhibit)
 else if(exhibit?.theatre)at(0,0,0,()=>paperTheatre(kit,exhibit.theatre,exhibit.pos,exhibit.tick,exhibit.end),0,exhibit.rad||0)
 else if(exhibit?.inlet)modelInlet(kit,exhibit.inlet,(c,a,b,d)=>face(project(...a),project(...b),project(...d),parseInt(c.slice(1),16),false))
 else if(exhibit?.dish!=null)at(0,.165,0,()=>teaDish(kit,exhibit.dish),0,exhibit.rad||0)
 else if(exhibit?.word)at(0,.053,0,()=>wordModel(kit,exhibit.word),0,exhibit.rad||0)
 else if(exhibit?.guardian)guardianPixels(kit,exhibit.guardian,exhibit.pose,exhibit.rad)
 else if(exhibit?.lamp)at(0,.651,0,()=>islandLantern(kit,exhibit.lamp-1))
 else if(exhibit?.hat)at(0,1.31,0,()=>islandHat(exhibit.hat,kit),0,exhibit.rad||0)
 else if(exhibit?.held)at(0,.411,0,()=>handProp(exhibit.held,kit,exhibit.tilt?(x,y,z,axis,fn)=>{
  const [u,v,w,rx,ry,rz]=propJoint(x,y,z,axis,exhibit.tilt)
  at(u,v,w,fn,rx,ry,rz)
 }:null),0,exhibit.rad||0)
 else if(exhibit?.floatJob)at(0,.131,0,()=>festivalFloat(kit,exhibit.floatJob,exhibit.parts),0,exhibit.rad||0)
 else if(exhibit?.boat)at(0,1.01,0,()=>mailBoat(kit,exhibit.boat,exhibit.awarded),0,exhibit.rad,0,.556)
 else if(exhibit?.charm)at(0,1.722,0,()=>hangingCharm(kit,exhibit.charm),0,exhibit.rad,0,.957)
 else if(exhibit)at(0,0,0,()=>miniature(kit,exhibit.r),0,exhibit.rad)
 else buildPort(kit,w,room)
 // A one-pixel contour only at significant breaks in depth.
 function outline(col,z,i){
  if(z[i]<-9000||z[i]-Math.min(z[i-W],z[i+W],z[i-1],z[i+1])<9.71)return
  col[i]=0xff000000|(((col[i]&0xfefefe)>>>1)+0x211023)
 }
 if(tint)for(let i=0;i<depth.length;i++){
  if(!live?.water||depth[i]>-9000)tint.light(color,depth,i)
  if(cut&&(!live?.water||floorZ[i]>-9000))tint.light(underneath,floorZ,i)
 }
 for(let i=W;i<depth.length-W;i++)outline(color,depth,i)
 c.putImageData(pixels,ox-sx,oy-sy)
 if(!live)return
 if(cut){
  const obstruction=new Uint8Array(W*H)
  for(let i=W;i<depth.length-W;i++){
   outline(underneath,floorZ,i)
   if(depth[i]-floorZ[i]>.12)obstruction[i]=1
  }
  cut.putImageData(bare,0,0)
  bare=underneath=floorZ=null
  live.uncover=(pen,p)=>{
   const u=Math.round(p.x*width),v=Math.round(p.z*run),foot=(sy+v)*W+sx+u
   // Compare depth at the feet, shoulders and crown, in screen space.
   let hidden=false
   for(const h of [0,9,19,31,38]){
    const i=foot-h*W
    if(obstruction[i]&&depth[i]>p.z*rise+h*run/rise+2.9){hidden=true;break}
   }
   if(!hidden)return false
   pen.save()
   pen.beginPath()
   // A softly stepped oval matches the sprite contours at integer scale.
   for(let row=-6;row<=6;row++){
    const radius=Math.floor(Math.sqrt(49-row*row)*3.6)
    pen.rect(u-radius,v-22+row*5,2*radius+1,5)
   }
   pen.clip()
   pen.globalAlpha=.836
   pen.drawImage(cut.canvas,u+sx-26,v+sy-53,53,67,u-26,v-53,53,67)
   pen.restore()
   return true
  }
 }
 if(!motions.length)return
 // The propellers, hinges and trail landmarks use the same local pivots and
 // transforms as the 3D scene. Only previously touched pixels need clearing.
 const fixed=depth.slice(),ink=live.actor.createImageData(W,H)
 overlay=new Uint32Array(ink.data.buffer)
 let last
 live.paint=(pen,time,calm)=>{
  if(last===undefined||time<last||(!calm&&time-last>=1/15)){
   const step=last===undefined||time<last||calm?1:1-Math.exp(-11*(time-last))
   last=time
   for(const i of touched){overlay[i]=0;depth[i]=fixed[i]}
   touched.length=0
   for(const {g,draw,pose} of motions){
    pose(g,time,calm,step)
    const p=g.position,r=g.rotation
    if(g.size>.002)at(p.x,p.y,p.z,draw,r.x,r.y,r.z,g.size)
   }
   if(tint)for(const i of touched)tint.light(overlay,depth,i)
   for(const i of touched)outline(overlay,depth,i)
   live.actor.putImageData(ink,0,0)
  }
  pen.drawImage(live.actor.canvas,-sx,-sy)
 }
}
