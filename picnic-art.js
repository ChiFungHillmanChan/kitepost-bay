// A checked cloth on the islands. The guest is made by the ordinary cast
// renderer. The flag and plates always reflect the item in the post bag.
const picnicArt=(()=>{
 const cream='#fff6da',gold='#ffb132',berry='#f85357',leaf='#238f62',ink='#502b3c'
 function model(k,r){
  const {box,at,orb,cir,patch,wire,shield}=k
  const {x,z}=kitePicnic.area
  const set=kitePicnic.complete(r),supplies=produce(k)
  shield(x,z,2.54,3.54,()=>at(x,0,z,()=>{
   box(leaf,0,.069,0,4.548,.087,1.75)
   box(cream,0,.126,0,4.284,.036,1.536)
   const col=r.d===4?berry:'#6a5eea'
   for(let i=0;i<14;i++)for(let j=0;j<4;j++)if((i+j)%2)box(col,(i-6.5)*.304,.158,(j-1.5)*.38,.302,.027,.379)
   for(let s of [-1,1]){
    box('#9c5340',.279+s*.867,.532,0,.188,.858,.704)
    cir(gold,.269+s*.741,1.087,-.469,.35,.486,.329)
    orb(cream,.269+s*.741,1.352,-.469,.37,.102,.36)
   }
   box('#834338',.271,.819,0,2.42,.255,1.333)
   box('#ffc665',.271,.962,0,2.471,.149,1.419)
   box(cream,.271,.961,.736,1.865,.476,.054)
   for(let i=0;i<8;i++)box(col,.271+(i-3.5)*.226,1.017,.773,.102,.389,.026)
   if(!set){
    box('#9c533c',.271,1.284,.14,1.381,.524,.788)
    for(let j=0;j<3;j++)box('#eaa353',.271,1.116+j*.171,.14,1.416,.101,.82)
    box(col,.271,1.591,.14,1.488,.139,.904)
    for(let s of [-1,1])wire(.271+s*.54,1.67,.14,.271,2.021,.14,.095,cream)
    for(let i=0;i<r.step;i++)orb(gold,-.107+i*.238,1.313,.594,.172,.17,.084)
   }else{
    for(let j=-1;j<=1;j++){
     const u=.271+j*.69,v=.168+(j?0:-.191)
     cir('#5c99d8',u,1.083,v,.683,.124,.631)
     cir(cream,u,1.141,v,.614,.063,.584)
     if(!r.food){
      orb('#bc622a',u,1.28,v,.494,.309,.482)
      orb('#ffd071',u,1.327,v,.482,.294,.468)
      for(let i=-1;i<=1;i++)box(cream,u+.129*i,1.441,v,.045,.072,.172,0,-.229)
     }else supplies.fruit(r.food-1,u,1.391,v,.432)
    }
   }
   const fx=1.543
   cir('#995445',fx,.75,-.221,.153,1.582,.153)
   cir('#995445',fx,2.213,-.221,.129,1.474,.129)
   orb(gold,fx,3.094,-.221,.378,.389,.359)
   box(ink,fx,2.301,-.173,1.316,1.232,.11)
   box(r.kite.color,fx,2.301,-.091,1.266,1.153,.098)
   if(r.kite.patch)patch(r.kite.patch,fx,2.328,-.012,.995)
   else{
    for(let j=0;j<4;j++)box(gold,fx,2.33,-.009,.148,.991,.074,0,0,j*Math.PI/4)
    orb('#ffdf58',fx,2.33,.033,.727,.702,.147)
   }
  }))
 }
 function pixels({edge,box,line,oval},r){
  const {x,z}=kitePicnic.area,A=Math.round(x*14),B=Math.round(z*10)
  const col=r.d===4?berry:'#6850c9'
  edge(A-32,B-8,65,19,cream,leaf,2)
  for(let i=0;i<15;i++)for(let j=0;j<4;j++)if((i+j)%2)box(A-30+i*4,B-5+j*4,3,3,col)
  for(let s of [-1,1])edge(A+2+s*13,B-8,5,13,'#d69c51')
  edge(A-14,B-15,36,13,'#e49348')
  edge(A-16,B-18,39,9,cream)
  for(let j=0;j<5;j++)box(A-10+j*6,B-9,3,6,col)
  if(kitePicnic.complete(r)){
   for(let i=-1;i<=1;i++){
    const U=A+3+11*i
    oval(U,B-15,6,4,ink);oval(U,B-16,5,3,cream)
    const v=r.food?produceColors[r.food-1]:gold
    oval(U,B-20,5,5,ink);oval(U,B-20,4,4,v)
    if(!r.food)line(U-2,B-22,U+1,B-20,cream,2)
    else if(r.food===2)oval(U,B-23,2,4,v)
    if(r.food)box(U,B-26,4,3,leaf)
   }
  }else{
   edge(A-8,B-29,22,15,'#bc6636')
   edge(A-9,B-31,24,5,col)
   for(let j=0;j<r.step;j++)box(A-5+j*4,B-23,3,4,gold)
   for(let s of [-1,1])line(A+3+s*8,B-31,A+3,B-37,ink,2)
  }
  const F=A+22
  edge(F-2,B-47,5,42,'#bc6636')
  edge(F-11,B-47,23,23,r.kite.color,ink,2)
  if(r.kite.patch)r.kite.patch.forEach((v,i)=>box(F-8+(i%8)*2,B-44+(i>>3)*2,2,2,v))
  else{oval(F,B-36,6,6,gold);box(F-3,B-37,2,2,ink);box(F+2,B-37,2,2,ink)}
  oval(F,B-49,3,3,gold)
 }
 function table(c,g){
  const {oval,line,round,box,shape,curve,star}=bayReunion.brush(c)
  const col=g.shore===4?'#d85951':'#6755ae'
  oval('#6e385357',717,836,403,39)
  for(const x of [435,1004]){
   round(ink,x-22,702,44,150,20);round('#ab6642',x-15,728,30,113,13)
  }
  round(ink,354,687,741,125,30);round('#cd7248',360,706,729,100,26)
  round(cream,372,704,705,89,18)
  for(let i=0;i<17;i++){
   const x=391+i*39
   for(let j=0;j<2;j++)if((i+j)%2===1)box(col,x,708+j*39,39,40)
  }
  round(ink,330,663,790,72,25);round('#fea74e',335,667,780,60,21)
  round('#ffce74',337,664,773,42,17)
  // Two keepsake teacups and three little sharing plates.
  for(let i=-1;i<=1;i++){
   const x=727+i*135,y=660-5*i*i
   oval(ink,x,y+17,73,18);oval('#3e85b3',x,y+13,71,18);oval(cream,x,y+4,71,20)
   for(let d of [-1,1]){
    const v=x+19*d,w=y-21+(d>0?4:-6)
    c.save();c.translate(v,w);c.rotate(d*.19)
    if(!g.meal){
     oval(ink,0,0,36,24);oval('#e28e3b',0,-1,33,21);oval('#ffd171',0,-6,32,17)
     for(let j=-1;j<=1;j++)line('#b46125',11*j-6,-16,11*j,-5,5)
    }else{
     const k=g.meal-1,color=produceColors[k]
     oval(ink,0,0,28,25);oval(color,0,0,24,22)
     if(k===1){oval(ink,0,-19,19,21);oval(color,0,-16,15,21);oval(color,0,0,23,22)}
     if(k===2)for(let j=-1;j<=1;j++)oval(cream,j*11,2-j*j*7,2,3)
     line('#995943',0,-16,5,k===1?-42:-31,6)
     oval(leaf,15,k===1?-39:-27,16,8,-.43)
     oval('#fff9ccad',-11,-8,7,4,-.84)
    }
    c.restore()
   }
  }
  for(let s of [-1,1]){
   const x=727+270*s
   oval(ink,x+32,640,22,23);oval('#ffb071',x+32,640,16,16)
   round(ink,x-33,611,68,65,16);round(s<0?'#54dbc2':'#ff8174',x-29,612,60,60,13)
   oval(cream,x,615,30,10);oval('#c08150',x,617,26,7)
   star(x,647,15,cream)
   curve('#fff2dc99',x,605,x-18,586,x+3,574,6)
  }
  const flagX=728
  line(ink,flagX,512,flagX,614,8)
  round(ink,660,438,134,138,9);round(g.kite.color,666,444,122,126,6)
  if(g.kite.patch)bayReunion.roundPatch(c,g.kite.patch,727,508,13)
  else {star(727,506,57,gold,11);oval('#ffdf60',727,506,36)}
  const patch=lifeStyle().displays?.[g.host]?.patch
  if(patch&&g.host>0)bayReunion.roundPatch(c,patch,720,755,10)
 }
 return {model,pixels,table,landscape:picnicLandscape}
})()


// Blossom Grove's flowering canopy and Starfall Point's observatory are
// drawn directly on the saved card. The shore stays with the invitation.
function picnicLandscape(c,d){
 const {box,shape,round,curve,line,star,oval,wash}=bayReunion.brush(c)
 const ink='#543948',night='#372962',gold='#ffcd4e',light='#fffbe9'
 const grove=d===4
 wash(grove?'#5bcaec':'#282068',grove?'#fefad3':'#d683bd',0,415)
 function flower(x,y,r,v){
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4
   oval(v,x+Math.sin(a)*r*.654,y-Math.cos(a)*r*.654,r*.414,r*.509,a)
  }
  oval(gold,x,y,r*.392)
 }
 function bee(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s)
  for(let j of [-1,1]){
   oval(ink,10+j*18,-26,14,36,j*.64)
   oval('#e4faff',10+j*18,-26,10,31,j*.64)
  }
  oval(ink,0,0,48,32);oval(gold,0,0,42,26)
  for(let j of [0,1])round(ink,1+j*17,-26,9,54-j*6,8)
  oval(ink,-26,0,4);oval('#ed7663',-25,10,6,4)
  c.restore()
 }
 function cloud(x,y,s,v){
  oval(v,x,y,75*s,48*s)
  oval(v,x-71*s,y+17*s,91*s,45*s)
  oval(v,x+44*s,y+24*s,66*s,41*s)
 }
 if(grove){
  oval('#fff096',995,162,119);oval('#fffcc5',995,162,94)
  cloud(1012,212,.913,'#fffffb')
  cloud(446,264,.77,'#fdf4d7')
  cloud(1160,265,1.525,'#fbfff3')
 }else{
  for(let j=0;j<83;j++){
   const x=j*757%1440,y=32+203*j%283
   star(x,y,4+j%13*.38,j%2?'#ecfaff':'#ffd364',4)
  }
  oval('#ffda65',1046,161,85)
  oval('#4e3b8a',1012,123,73)
  for(const [x,y] of [[380,42],[505,232],[1020,297],[1270,241]]){
   line('#e1d3ff55',x-112,y-16,x,y,4)
   line('#e1d3ff99',x-53,y-8,x,y,5)
   star(x,y,17,gold)
  }
 }
 shape(grove?'#789d91':'#624789',[[0,289],[115,307],[299,207],[517,337],[706,323],[919,367],[1231,267],[1440,235],[1440,477],[0,477]])
 shape(grove?'#439783':'#443272',[[0,348],[133,312],[294,345],[428,309],[686,391],[810,363],[1132,286],[1342,334],[1440,311],[1440,447],[0,447]])
 wash(grove?'#38c2c5':'#5b5cb2',grove?'#82ebd9':'#9888c9',422,176)
 for(let j=0;j<46;j++){
  const x=j*113%1440,y=433+j*83%118
  line(j%3?'#ffffff64':'#ffde92',x,y,x+22+j%8*7,y,5)
 }
 if(grove){
  // Striped honey hut with a tiny bee over the arched door.
  round(ink,1158,291,219,175,21);round('#ffbf44',1166,297,202,162,12)
  for(let j=0;j<3;j++)line('#d77c34',1171,346+41*j,1361,346+41*j,7)
  for(let j=0;j<4;j++){
   const x=1264,y=289-j*42,w=151-j*26
   oval(ink,x,y,w,47);oval(j%2?'#ffe371':'#ffb83e',x,y,w-6,41)
  }
  round('#7e3d32',1227,366,78,100,31);round('#ad6644',1234,374,64,89,25)
  oval('#ffea68',1288,418,6)
  for(let s of [-1,1]){round(ink,1246+s*70,348,36,38,9);round('#7ae3ce',1252+s*70,353,24,28,5)}
  flower(1265,171,42,'#fff2f3')
  curve(ink,126,463,99,270,105,147,57)
  curve('#ae6143',122,464,86,270,102,147,38)
  curve(ink,105,263,234,208,305,131,22)
  for(let j=0;j<9;j++){
   const x=-72+51*j,y=131+Math.sin(j*1.325)*28,s=1.19-.043*j
   cloud(x,y+52,s,'#df6588')
   cloud(x,y,s,j%2?'#ffabc8':'#ff9cb4')
   cloud(x+23,y-22,s*.713,'#ffd2d9')
  }
  for(let j=0;j<18;j++)flower(10+j*83%379,63+j*127%159,10+j%15,j%2?'#fff9e7':'#f4799a')
  bee(235,295,.863);bee(312,381,.578);bee(1082,263,.589)
  for(let j=0;j<12;j++){
   const x=145+j*39%201,y=224+j*133%177
   oval('#ffb8c6',x,y,6,13,j)
  }
 }else{
  // Brass telescope, celestial globe, terraced dome and crescent lane.
  for(let s of [-1,1]){
   const x=s<0?169:1271,w=s<0?126:152
   round(night,x-w,306,2*w,179,24)
   round('#7875cb',x-w+8,317,w*2-16,157,18)
   for(let j=-2;j<=2;j++){
    round(ink,x+j*44-14,350,28,65,13);round('#ffdd9c',x+j*44-10,356,20,55,10)
    line(night,x+j*44-11,380,x+j*44+12,380,5)
   }
   oval(night,x,314,w+8,120);oval('#6c50b1',x,314,w,112)
   curve('#ad82ba',x-73,310,x-33,224,x,204,7)
   curve('#ad82ba',x+73,310,x+31,226,x,204,7)
   round(night,x-w-13,306,2*w+26,35,15)
   round(gold,x-w-9,312,2*w+18,19,9)
   star(x,292,29,'#ffda63')
   c.save();c.translate(x,190);c.rotate(.369*s)
   round(night,-102,-31,204,59,17)
   round('#b97646',-94,-25,188,46,12)
   for(let j of [-1,1])round(gold,j*67-7,-31,17,59,11)
   oval(night,-s*102,-3,19,39)
   oval('#82edfd',-s*102,-3,13,32)
   c.restore()
  }
  for(let j=0;j<3;j++){
   const x=337-j*61,y=439+j*17
   shape(night,[[x-36,y],[x-29,y-71],[x,y-108],[x+31,y-75],[x+38,y]])
   shape(['#59d9e2','#a588ed',gold][j],[[x-25,y-6],[x-23,y-66],[x,y-92],[x+24,y-70],[x+32,y-6]])
   line('#fffcdfc9',x-9,y-78,x-11,y-25,6)
  }
 }
 for(let side of [-1,1])for(let j=0;j<10;j++){
  const x=(side<0?0:1440)+-side*j*40,y=434+j*37%70
  oval(grove?'#207c69':'#23295d',x,y,86,41)
  oval(grove?'#3ca970':'#414787',x,y-13,63,32)
  if(grove)flower(x,y-27,17+j%11,['#f9537f','#fff8f1','#ffbc4e'][j%3])
  else star(x,y-22,16+j%7,j%2?'#abebff':gold)
 }
}

