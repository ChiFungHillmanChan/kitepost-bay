// Small scenic cuts around each interior. The shops sit in the landscape
// that brought us here. Everything beyond the rail is outside the walk grid.
function roomTerrace(k,g,w,r){
 const {box,orb,cir,part,wire,leaf}=k
 const {d,turf,floor,deep,bright,roof}=w
 const {j,id,game}=r
 const snow='#fffefa',wood='#995321',honey='#efaf60',jet='#46324b',cream='#fff3c4',gold='#ffc130',grass='#51ac49',green='#1e7864',lagoon='#57d3ec',blue='#2a8bc3',red='#eb4046',pink='#ff879d'
 const side=[-1,1],tau=Math.PI*2
 const disk=(c,x,y,z,w,h=w)=>cir(c,x,y,z,w,.095,h,Math.PI/2)
 const size=(c,x,y,z,s)=>orb(c,x,y,z,s,s,s)
 const star=(c,x,y,z,s)=>part('o',c,x,y,z,s,s*1.42,s)
 const fill=(color,x,y,z,a,b)=>cir(color,x,y,z,a,.174,b)
 function outside(){
  const island=d!==9&&d!==13&&d!==14&&d!==15
  const base=d===6?'#7bba52':d===7?'#bee3fd':d===8?'#edac60':d===10?'#d99a46':d===11?'#ef899b':d===12?'#86b947':deep
  if(island){
   for(let i=0;i<4;i++){
    fill(['#88f5eb',cream,'#bb753e',base][i],20,-1.219+i*.19,15.295,31.38-i*.862,20.222-i*.506)
    for(let s of side)fill([lagoon,cream,'#e1a162',base][i],20+9.368*s,-1.216+.19*i,14.691,8.863-.214*i,18.617-.412*i)
   }
   for(let s of side)for(let i=0;i<3;i++){
    const q=20+(8.61+.61*i)*s
    fill([wood,base,turf][i],q,-.538+.186*i,15.452,5.75-i*.872,14.227-.548*i)
   }
   for(let s of side)for(let i=0;i<5;i++)box(i%2?wood:honey,20+3.173*s,-.568,22.666+i*.342,.848,.087,.331)
   for(let s of side)box(wood,20+3.173*s,-.843,23.257,.891,.495,1.882)
  }
  for(let i=0;i<4;i++)box([wood,'#aa7334',honey,gold][i],20,-1.134+i*.172,16.139,17.66-i*.13,.25,13.14-i*.073)
  if(!S.detail)return
  harbourWindow(k,g,w,r)
  // Quiet water around the miniature set. Variation is fixed for each arrival.
  if(island){
   for(let i=0;i<162;i++){
    const x=-7+((i+3)*13.243)%52,z=2+(i*19.619)%29
    if(Math.hypot((x-20)*.672,z-15)<10.44)continue
    box(i%3?'#d9fffa':'#56b9da',x,-1.266,z,.15+.642*Math.cos(i*.682)**2,.077,.086)
   }
  }
  for(let s of side){
   for(let i=0;i<12;i++){
    const x=20+s*(11.061+Math.sin(i*.433)*.917),z=7.882+i*1.099
    if(island){
     const c=d===7?'#c7e9ff':d===8?'#ee7842':d===10?'#f1952a':d===11?'#93dcbc':i%2?grass:green
     leaf(c,x,-.082,z,1.491,1.629,1.384)
     leaf(d===7?snow:d===11?pink:i%3===1?'#91ce52':c,x+.211,.479,z,1.408,1.219,1.394)
     if(i%3===0)g.flower(x,.889,z,cream,.764)
    }
   }
   if(d===6||d===10||d===12||d===7||d===11){
    for(let i=0;i<7;i++){
     const x=20+s*(i>=3?12.974+Math.sin(i*5)*.397:12.179+Math.sin(i*5)*1.352),z=9.939+i*1.916
     const c=d===7?'#84b7f6':d===10?'#ce542b':d===11?'#ea87a0':green
     const h=2.44+Math.cos(i*3.883)**2*4.489
     if(i>=3)fill(base,x,-.408,z,3.259,2.338)
     cir(wood,x,h*.174,z,.456,h*.562,.443)
     if(d===7||d===6){
      for(let n=0;n<3;n++){
       const b=(.689-.13*n)*h
       part('p',c,x,h*(.434+.217*n),z,b,h*.561,b)
       part('p',d===7?snow:n%2?'#59b34e':'#38a157',x,h*(.514+.217*n),z,b*.874,h*.551,b*.852)
      }
     }else{
      leaf(c,x,h*.518,z,3.529,3.551,2.397)
      leaf(d===10?'#ff922c':d===11?pink:grass,x,h*.7,z,3.161,3.122,2.598)
     }
    }
   }
   if(d===8||d===13){
    for(let i=0;i<6;i++){
     const x=20+s*(12.473+Math.sin(i*1.856)),z=7.443+i*2.729
     const c=[roof,bright,deep][i%3],h=2.526+Math.sin(i*6.741+d)*2.237
     box(deep,x,h/2-.65,z,2.677,h+1.27,2.835)
     box(c,x,h,z,2.792,.755,2.854)
     for(let l=0;l<4;l++)for(let m=-1;m<=1;m++)box((m+l)%3?gold:cream,x+m*.691,h-.856-l*.719,z+1.469,.441,.447,.198)
     if(d===8)for(let t=0;t<3;t++)box(i%2?green:red,x,h+.268+.267*t,z,3.208-.397*t,.318,3.311-.697*t)
     else{
      for(let t=0;t<2;t++)box(t?jet:bright,x,h+.492+.136*t,z,2.919-t*.26,.136,2.69-t*.149)
      g.lamp(pink,x,h+.859,z,.477)
     }
    }
    if(d===8)for(let i=0;i<3;i++)g.lanterns(20+11.265*s,.127,10.639+i*3.7,red,3)
   }
   if(d===9){
    for(let i=0;i<5;i++){
     const x=20+s*(11.57+Math.sin(i*1.345)),z=8.9+i*2.714
     orb('#426f8c',x,-.862,z,5.164,1.377,3.286)
     for(let m=-1;m<=1;m++){
      const h=1.737+Math.cos(i+m)*1.368
      leaf(m===-1?green:m?grass:'#77c959',x+m*.64,h*.36,z,.573,h*1.44,.793,0,0,-.272*m)
     }
     for(let j=0;j<3;j++)g.lamp(lagoon,x+.212*j,1.272+j*.685,z+.452,.26+.176*Math.sin(i*j))
    }
    g.fanShell(20+11.847*s,.042,21.298,.792)
   }
   if(d===13||d===15){
    for(let i=0;i<7;i++){
     const x=20+11.946*s,z=9.977+1.94*i
     const c=d===15?'#d5582a':'#5e62d3'
     cir(jet,x,-.74,z,4.06,1.346,2.393)
     fill(c,x,-.189,z,3.313,2.097)
     for(let j=-1;j<=1;j++)star(j?bright:roof,x+1.021*j,.635+j*.216,z,.867+.582*Math.sin(i+1.435*j))
    }
   }
   if(d===14){
    for(let i=0;i<14;i++){
     const x=20+(11.724+2.377*(i%2))*s,z=7.247+1.212*i
     orb('#ceb5f7',x,-.397,z,4.685,2.131,3.888)
     orb('#fff2fc',x,.277,z,3.516,1.746,2.627)
     if(i%3===0)star(gold,x,2,z,.756)
    }
   }
   for(let m=0;m<7;m++){
    const x=20+s*(4.629+.756*m),z=22.677-.137*m
    if(island){
     leaf(d===7?snow:d===10?'#ff8021':green,x,-.137,z,1.426,.749,.867)
     if(m%2===1)g.flower(x,.173,z,d===8?pink:cream,.783)
    }else star(m%2?gold:snow,x,-.146,z,.418)
   }
  }
 }
 function tiles(light){
  // The wall, counters and tile survey all meet at z=10.
  const boards={
   workshop:['#d8985f','#e8b06c','#f7c885'],hotel:['#c68751','#d99964','#e2a765'],
   tea:['#ec9b62','#f8be7e','#ffc78d'],stage:['#ad5343','#bf6551','#ca7960'],
   train:['#ba7c50','#cb9355','#dfae73'],camp:['#e7a755','#edb573','#f3c580'],
   dojo:['#ddac5d','#efc473','#fed48b'],nursery:['#eacf79','#f4df88','#fee79e'],
   palace:['#827bb7','#9684c8','#9f8bcd'],air:['#b97650','#c48558','#dd9b66'],
   library:['#ad6245','#ca7750','#de895e']
  }[id]
  const grid=['press','oven','water','signal','forge'].includes(id)
  if(boards){
   const vertical=['tea','train','palace'].includes(id)
   const rows=vertical?16:12,span=vertical?12:16
   for(let j=0;j<rows;j++){
    for(let i=-1;i<4;i++){
     const a=Math.max(0,i*4+(j%2)*2),b=Math.min(span,(i+1)*4+(j%2)*2)
     if(a>=b)continue
     const n=(i+1+j*2+(j%4<2?1:0))%3
     const f=(b+a)*.5
     box(boards[n],vertical?12.5+j:12+f,.007,vertical?10+f:10.5+j,vertical?.985:b-a-.031,.006,vertical?b-a-.031:.985)
     if(S.detail&&(i+j)%2===0){
      box(boards[0],vertical?12.183+j:12+f,.011,vertical?10+f:10.222+j,vertical?.043:1.393,.001,vertical?1.493:.038)
      box(boards[2],vertical?12.322+j:12.219+f,.011,vertical?10.166+f:10.343+j,vertical?.046:.662,.001,vertical?.699:.041)
     }
    }
   }
   return
  }
  if(grid){
   const [a,b]={
    press:['#eec58d','#ffdc99'],oven:['#ffd1bf','#ffeac9'],water:['#9adab8','#b1e2bf'],
    signal:['#605e99','#7274b3'],forge:['#96667b','#a87085']
   }[id]
   for(let i=0;i<8;i++)for(let l=0;l<6;l++){
    box((i+l)%2?a:b,13+2*i,.007,11+2*l,1.985,.007,1.986)
    if(i*l)box(light,12+2*i,.013,10+2*l,.173,.002,.178,0,.781)
   }
   return
  }
  for(let i=0;i<16;i++)for(let l=0;l<12;l++)if((i+l)%2===0)box(light,12.5+i,.007,10.5+l,.99,.004,.99)
 }
 function rug(tile,paint){
  // Rugs, painted stages and workshop boards follow the purpose of the room.
  const z=16.697
  function disc(c,r,y=.018,u=20,v=z,t=r){cir(c,u,y,v,r,.005,t)}
  const s=(col,u,v,a,b,angle=0,y=.042)=>box(col,u,y,v,a,.006,b,0,angle)
  const round=(col,diam=6.54,depth=diam)=>{
   for(let i=0;i<3;i++)disc([deep,cream,col][i],diam-i*.279,.019+i*.008,20,z,depth-i*.272)
  }
  const runner=(a,b,c,f)=>{
   for(let i=0;i<3;i++)s([f,cream,c][i],20,z,a-.236*i,b-.241*i,0,.022+i*.008)
  }
  const stamp=(id,a,b=0,base=.058)=>portMark(id,(col,row,n,c)=>{
   s(c,20+(col-4.5+n*.5)*a,z+(row-4)*a+b,n*a+.016,a+.016,0,base)
  })
  if(id==='hospital')return false
  if(id==='sled'){
   round('#a7d9fa',9.1,5.79)
   // Little webbed tracks going back up the slope.
   for(const i of side)for(let j=-2;j<=2;j++){
    const u=20+1.77*i+.307*j,v=z+j*.852
    s(snow,u,v,.309,1.282,.34,.051)
    const x=20+.319*i+.268*j,y=v+.209*i
    disc('#498bc9',.493,.054,x,y,.627)
    for(let l=-1;l<=1;l++)disc('#498bc9',.184,.059,x+.209*l,y-.327-.041*(1-l*l))
   }
  }else if(id==='hotel'){
   // A long woven lobby mat and a brass skeleton key.
   runner(6.486,7.169,'#315486','#143c62')
   for(let i=-4;i<=4;i++)for(const k of side){
    s(i%2?gold:'#83d9f8',20+k*2.477,z+i*.638,.316,.315,.785,.056)
   }
   for(let i of side)disc(gold,1.288,.054,20+i*.479,z-1.298)
   disc('#315486',.687,.061,20-.472,z-1.298)
   disc('#315486',.687,.061,20+.472,z-1.298)
   disc(gold,1.119,.059,20,z-1.973)
   disc('#315486',.63,.066,20,z-1.973)
   s(gold,20,z+.601,.393,3.4,0,.062)
   for(let l of [.92,1.815])s(gold,20.469,z+l,1.214,.357,0,.063)
   for(let u of side)s('#72c9ea',20,z+u*2.817,4.124,.13,0,.057)
  }else if(id==='dive'||id==='air'){
   round(id==='air'?'#525c91':'#267b9c',7.14)
   for(let j=0;j<16;j++){
    const a=tau*j/16
    disc(j%4?cream:gold,j%4?.124:.349,.064,20+Math.sin(a)*2.886,z+Math.cos(a)*2.886)
   }
   for(let i=0;i<8;i++){
    const a=tau*i/8,h=i%2?.18:.246
    for(let j=0;j<10;j++){
     const dist=j*h
     s(i===4?red:i%2?honey:cream,20+Math.sin(a)*dist,z+Math.cos(a)*dist,.768-.068*j,h+.022,a,.058)
    }
   }
   disc(gold,1.083,.075);disc(cream,.712,.083)
   if(id==='air')for(let j=0;j<4;j++)for(let k of side)disc(snow,.744-.081*j,.051,20+k*(3.153+j*.412),z+.656*k+.164*(j%2))
  }else if(id==='shell'){
   round('#fdbdc9',8.977,6.126)
   for(let i=0;i<=20;i++){
    const a=-2.357+i*.2357
    const x=20+3.332*Math.sin(a),v=z+1.939*Math.cos(a)
    disc('#b66c91',.541,.05,x,v);disc(snow,.413,.061,x,v-.038);disc('#ffedb0',.176,.069,x-.059,v-.083)
   }
   stamp('shell',.362,-.426,.071)
  }else if(id==='lost'){
   runner(7.97,5.748,'#9f5e3c','#75384c')
   for(let j of side){
    s(honey,20+j*2.586,z,.527,5.29,0,.065)
    s(cream,20+j*2.586,z+.086,.791,.856,0,.071)
    s(wood,20+j*2.586,z+.086,.478,.532,0,.078)
   }
   stamp('lost',.417)
  }else if(id==='train'){
   runner(9.38,5.814,'#b45242','#773945')
   for(let j=-6;j<=6;j++)for(let k of side){
    const x=20+j*.622
    s(honey,x,z+2.043*k,.216,.916,0,.048)
   }
   for(let k of side)for(let j of side)s(cream,20,z+k*2.037+j*.266,8.387,.1,0,.064)
   stamp('train',.334,-.038,.075)
  }else if(id==='camp'){
   for(let j=0;j<4;j++)s([wood,gold,cream,'#cc653a'][j],20,z,4.982-.243*j,4.982-.243*j,.785,.026+j*.006)
   for(let i of side)for(let j of side)s('#f5ac54',20+i*3.584,z+j*1.401,1.011,1.021,.785,.053)
   stamp('camp',.302)
  }else if(id==='oven'){
   round('#bd6e37',6.62)
   disc('#ffcb74',5.632,.054)
   for(let i=0;i<13;i++){
    const a=i*2.4,r=.67+.135*i
    disc(i%2?wood:'#90514a',i%3?.413:.586,.069,20+r*Math.sin(a),z+r*Math.cos(a))
   }
   for(const i of side)disc(wood,.291,.075,20+i*.595,z-.18)
   disc(pink,.52,.074,20,z+.223,.263)
  }else if(id==='candy'){
   for(let j of side){
    for(let l=-3;l<=3;l++)s(l%2?cream:'#e3598b',20+j*(2.6+Math.abs(l)*.225),z+.427*l,1.467-Math.abs(l)*.212,.439,0,.044)
    s(gold,20+j*2.312,z,.369,2.666,0,.055)
   }
   round('#ee6585',5.18)
   for(let j=0;j<48;j++){
    const r=.036*j
    disc(snow,.398,.068,20+r*Math.sin(j*.246),z+r*Math.cos(j*.246))
   }
  }else if(id==='nursery'){
   round(cream,7.02,5.953)
   disc(jet,3.716,.051,20,z+.662,2.512)
   for(let i of [-1.5,-.5,.5,1.5])disc(jet,.931,.057,20+1.149*i,z-1.466+.458*(Math.abs(i)-.5),1.348)
   for(let sign of side)disc(pink,.655,.063,20+.472*sign,z+.616)
   s(pink,20,z+.884,.742,.751,.785,.074)
  }else if(id==='robot'||id==='signal'){
   runner(8.262,5.942,'#44356e',jet)
   if(id==='signal'){
    for(let i=-6;i<7;i++){
     const h=.666+2.944*Math.cos(i*.833)**2*(1-Math.abs(i)/10)
     s(i%2?lagoon:pink,20+.551*i,z,.327,h,0,.065)
     s(cream,20+.551*i,z-h*.5-.217,.341,.206,0,.079)
    }
   }else{
    for(let i of side)for(let j=-1;j<=1;j++){
     s(lagoon,20+2.527*i,z+1.114*j,1.742,.167,0,.057)
     disc(gold,.409,.067,20+3.463*i,z+1.114*j)
    }
    stamp('robot',.383)
   }
  }else if(id==='forge'){
   for(let i=0;i<3;i++){
    const n=5.7-i*.287,c=[jet,gold,'#af4246'][i]
    s(c,20,z,n,3.282-i*.192,0,.024+i*.008)
    s(c,20,z,n*.707,n*.707,.786,.028+i*.008)
   }
   stamp('forge',.409)
  }else if(id==='library'){
   runner(7.844,6.412,'#543755',wood)
   for(let i of side)for(let j=-3;j<=3;j++)s(honey,20+i*3.312,z+j*.698,.221,.377,.786,.065)
   stamp('library',.517)
  }else if(d===7){
   for(let i=0;i<4;i++)disc([deep,cream,lagoon,'#cbf1ff'][i],7.286-i*.211,.017+i*.006)
   for(let i=0;i<6;i++){
    const a=i*tau/6
    s(snow,20,z,.22,6.247,a)
    const x=20+1.875*Math.sin(a),v=z+1.875*Math.cos(a)
    for(const sign of side){
     const b=a+sign*.911
     s(snow,x+.479*Math.sin(b),v+.479*Math.cos(b),.227,1.153,b)
    }
   }
   disc(blue,1.134,.062);disc(snow,.81,.073)
  }else if(d===13||id==='keep'){
   const inner=d===13?'#504794':'#845475'
   for(let l=0;l<4;l++)s([jet,bright,cream,inner][l],20,z,5.783-.177*l,5.783-.177*l,.785,.022+l*.006)
   for(let i=0;i<4;i++){
    s(i%2?bright:roof,20,z,.176,6.372,i*.785,.057)
    for(let sign of side)disc(gold,.351,.065,20+sign*3.226*Math.sin(i*.785),z+sign*3.226*Math.cos(i*.785))
   }
   disc(inner,2.855,.071);s(honey,20,z,1.435,1.437,.785,.085)
   s(cream,20,z,1.436,.371,.785,.096);s(cream,20,z,.366,1.429,.785,.097)
  }else if(game==='echo'||id==='dojo'||id==='forge'){
   for(let i=0;i<3;i++)s([deep,cream,paint][i],20,z,9.24-.328*i,6.911-.296*i,0,.023+i*.006)
   for(let j=-2;j<=2;j++)for(let l=-1;l<=1;l++){
    const u=20+j*1.559,v=z+l*1.86
    s((j+l)%2?roof:deep,u,v,1.37,1.674)
    s((j+l)%2?bright:paint,u,v,.716,.732,.788,.058)
   }
   disc(cream,3.442,.067);disc(red,2.946,.076)
   for(let i=0;i<8;i++)disc(gold,.223,.087,20+Math.sin(i*.785)*1.192,z+Math.cos(i*.785)*1.192)
  }else if(id==='workshop'||id==='air'||d===10){
   for(let i=0;i<3;i++)s([wood,cream,honey][i],20,z,8.85-i*.14,6.28-i*.146,0,.022+i*.006)
   for(let j=-4;j<=4;j++){
    const v=z+j*.631
    s(j%2?'#f6c882':'#ffe4a5',20,v,8.291,.603)
    for(let sign of side)disc(wood,.12,.064,20+3.861*sign,v)
   }
   for(let j=0;j<2;j++)s(j?paint:wood,20,z,3.472-j*.296,3.475-j*.296,.785,.062+j*.009)
   s(cream,20,z,2.328,.683,0,.093);s(cream,20,z,.254,2.453,0,.092)
  }else if(d===9||id==='water'){
   for(let l=0;l<4;l++)disc([deep,cream,paint,lagoon][l],9.964-.267*l,.022+l*.006,20,z,6.973-.247*l)
   for(let j=0;j<6;j++)for(let i=-6;i<=6;i++){
    const u=i*(.559-.063*Math.abs(2.5-j)),v=.655*(j-2.5)+.207*Math.cos(i+j)
    s(j%2?cream:'#bfebec',20+u,z+v,.55,.124,.407*Math.sin(i+j),.056)
   }
  }else if(game==='mosaic'||id==='press'||id==='library'){
   s(paint,20,z,7.832,6.941,0,.024);s(cream,20,z,7.341,6.529,0,.037)
   const pattern=pennantPixels(w)
   for(let l=0;l<64;l++)s(pattern[l],20+(l%8-3.5)*.765,z+((l>>3)-3.5)*.747,.723,.704,0,.052)
  }else if(id==='palace'||d===11||id==='tea'||id==='nursery'){
   for(let i=0;i<11;i++)disc(cream,1.823,.026,20+Math.sin(i*tau/11)*3.079,z+Math.cos(i*tau/11)*3.079)
   for(let l=0;l<3;l++)disc([paint,cream,bright][l],6.89-l*.282,.037+l*.007)
   if(id==='palace'){
    disc(gold,4.588,.074);disc(roof,3.742,.081,20.792,z-.441)
   }else{
    for(let i=0;i<6;i++)disc(i%2?cream:snow,1.863,.074,20+Math.sin(i*tau/6)*1.774,z+Math.cos(i*tau/6)*1.774)
    disc(gold,2.472,.083);disc(cream,1.262,.099)
   }
  }else return false
  return true
 }
 return {outside,tiles,rug}
}

// From a tall window the other bank is visible behind the walls. Keep
// it beyond the back of the set, well outside the 8 by 6 walking grid.
// The boat downstage is the same vessel which calls at the real pier.
function harbourWindow(k,g,w,r){
 const {at,box,cir,orb,part,wire,leaf}=k
 const {d,bright,roof}=w,n=d-6
 const milk='#fffdee',ink='#4a3761',blue='#6899ce'
 const tan='#bf8254',gold='#ffc750',pink='#ff899c',rose='#f45850',jade='#389679',lime='#94d56b'
 const forest=n===0,polar=n===1,night=n>6
 const land=['#81c769','#eefbff','#f0ac69','#6ad5ce','#efaa58','#ffc5d9','#a6d575','#7769cf','#d0b8fd','#b45455'][n]
 const shore=['#6cb0a5','#81c4ea','#cc755c','#42b6c7','#d17442','#e689aa','#4cad87','#57428b','#ab95e3','#84344b'][n]
 const froth=polar?'#b4e2fb':night?'#a098e4':'#aeefe7'
 const count=stampCount(w)
 const atoll=(x,z,a,b,y=0)=>{
  cir(froth,x,-1.251,z,a+.943,.169,b+1.06)
  cir(shore,x,-1.139+y*.5,z,a,1.227+y,b)
  cir(land,x,-.544+y,z,a-.122,.344,b-.132)
 }
 const cone=(c,x,y,z,a,h,b)=>part('p',c,x,y,z,a,h,b)
 const jewel=(c,x,y,z,r)=>part('o',c,x,y,z,r,r*1.69,r)
 function pine(x,y,z,h){
  const snowy=polar
  cir(tan,x,y+h*.208,z,.232,h*.46,.261)
  for(let j=0;j<3;j++){
   const a=h*(.67-.108*j)
   cone(snowy?blue:j%2?jade:'#5bab73',x,y+h*(.443+.195*j),z,a,.499*h,a)
   cone(snowy?milk:j%2?lime:'#73c16e',x,y+h*(.514+.195*j),z,a*.909,.493*h,a*.917)
  }
 }
 // A two-level village and one distinctive skyline for each inlet.
 const left=15.43+(r.j-1)*.612,right=25.3+(r.j-1)*.634
 const far=-6.296,near=-3.175
 for(let i=0;i<84;i++){
  const x=5.433+i*13.196%29.182,z=i%2?-15.421+i*17.583%18.637:27.831+i*13.272%10.595
  const c=night?i%4?'#aba4e9':'#fae8ff':polar?i%4?'#acd4eb':milk:i%4?'#75d9d8':'#d4ffff'
  box(c,x,-1.263,z,.371+(.5+.416*Math.sin(i))*.995,.067,.144)
  if(i%4===2){
   box(c,x+.657,-1.261,z+.281,.57,.063,.106)
   box(c,x-.162,-1.261,z+.407,.374,.063,.126)
  }
 }
 for(let i=0;i<7;i++){
  const x=8.456+i*3.877,z=far-4.013+Math.cos(i*2.462)
  const h=.41+1.209*Math.cos(i*7.184+n)**2
  if(night){
   if(n===8)orb('#c2b9ee',x,-1.13,z,4.871,h,2.314)
   else for(let j=-1;j<=1;j++)jewel(j?bright:gold,x+.933*j,-.365-.527*j,z,.152+j*.043)
  }else{
   cir(froth,x,-1.224,z,4.443,.113,2.282)
   orb(polar?'#daeeff':n===5?'#e7aecb':'#69bfc4',x,-1.29,z,4.103,h+1.1,1.905)
   if(i%2===1)orb(polar?milk:n===5?'#fbeada':'#91d4c8',x,-.893,z,3.82,h+.721,1.761)
  }
 }
 atoll(left,far,10.921,5.523)
 atoll(right,near,8.442,4.912,-.14)
 if(forest||polar){
  for(let i=0;i<5;i++){
   const h=2.37+2.164*Math.cos(i*1.161)**2
   pine(left-3.619+i*1.686,-.532,far-.817+.593*(i%2),h)
  }
  for(let i=-1;i<2;i++)pine(right+2.433+i*.881,-.575,near-.437,2.325+(i===0?.779:0))
  if(forest){
   for(let i=-1;i<2;i++)g.mushroom(left+i*1.53,-.454,far+1.313,i===0?1.617:1.124,i===0?rose:gold)
   // A little arched footbridge meets both banks.
   const a=left+3.726,b=right-3.318
   for(let j=0;j<9;j++){
    const u=j/8,x=a+(b-a)*u,y=-.395+.53*Math.sin(u*Math.PI),z=far+.519+u*2.313
    box(j%2?'#e29b62':tan,x,y,z,.487,.182,1.375,0,-.538)
    if(j%2===0)for(let s of [-1,1])cir(ink,x-s*.281,y+.294,z+s*.498,.159,.831,.16)
   }
   for(let i=-1;i<=1;i++)g.flower(right+i*.963,-.386,near+.653,i?milk:gold,.81)
   g.mushroom(right-.871,-.359,near-.201,1.982)
  }else{
   for(let i=0;i<4;i++){
    const x=left-2.186+i*1.614
    cone('#85c8e8',x,-.188,far+1.237,1.901,1.82,1.46)
    cone(milk,x,.101,far+1.237,1.52,1.385,1.15)
   }
   for(let s of [-1,1])g.penguin(right-.725+.861*s,-.486,near+.267,s<0?.862:1.176,s<0)
   for(let j=0;j<3;j++)cir(milk,12+j*1.267,-1.022,-.616-j*.619,.974+.74*j,.681,1.128)
  }
 }else if(n===2||n===6){
  for(let i=-2;i<=2;i++)for(let u of [-1,1]){
   const x=(u<0?left:right)+i*1.41,z=(u<0?far:near)-.779
   if(n===6){
    const h=1.59+2.87*Math.sin(i*1.372+.163)**2
    cir(jade,x,h*.498-.389,z,.232,h,.239)
    for(let j=1;j<=3;j++){
     cir(lime,x,j*h*.249-.283,z,.311,.129,.298)
     leaf(j%2?lime:'#4bb892',x+(j%2?.354:-.341),j*h*.297-.058,z,.941,.304,.547,0,0,j%2?.424:-.486)
    }
   }else{
    const h=1.32+(u>0?.47:1.292)*(i%2===0?1:.11)
    box(i%2?milk:rose,x,h*.489-.391,z,1.364,h,1.174)
    cone(roof,x,h+.027,z,2.206,1.246,1.914)
    for(let s of [-1,1])part(k.dusk?'bu':'b',k.dusk?gold:i%2?ink:gold,x+s*.296,h-.991,z+.623,.317,.601,.057)
   }
  }
  if(n===2){
   for(let s of [-1,1]){
    const x=left+2.964*s
    cir(ink,x,.57,far+1.228,.211,2.417,.212)
    g.lamp(gold,x,1.881,far+1.228,.339)
   }
   for(let j=-3;j<=3;j++){
    const x=left+j*.868,y=.681+.061*j*j
    orb(j%2?gold:rose,x,y,far+1.233,.702,.873,.662)
    box(ink,x,y+.439,far+1.232,.386,.161,.337)
    wire(x,y+.427,far+1.232,x+.461,y+.508+j*.076,far+1.232,.057,tan)
   }
   g.dumpling(right,-.447,near+.976,1.023)
  }else{
   g.cub(right-.176,-.43,near+.649,.971)
   for(let j=-2;j<=2;j++){
    const h=.407+.911*Math.cos(j*.788),x=left+j*1.466
    cir('#986e4d',x,h*.5-.29,far+.761,1.956,h,1.543)
    cir('#6ec6cd',x,h-.219,far+.768,1.83,.166,1.412)
   }
  }
 }else if(n===3){
  for(let i=-4;i<=4;i++){
   const x=left+.984*i,h=.571+2.798*Math.cos(i*.991)**2,c=i%2?pink:gold
   cir(c,x,h/2-.439,far,.375,h,.369)
   for(let s of [-1,1]){
    wire(x,h*.433-.264,far,x+.459*s,h-.831,far+.016,.176,c)
    g.lamp(milk,x+.47*s,h-.81,far,.229)
   }
   g.lamp(c,x,h-.464,far,.457)
  }
  g.fanShell(right,-.396,near,1.452)
  for(let i=0;i<3;i++)jewel(gold,right-2.781+.717*i,.004,near+.981,.439)
 }else if(n===4){
  for(let i=0;i<8;i++){
   const x=left-3.449+i*1.039
   cir(tan,x,.617,far-.658,.245,2.253,.259)
   leaf(i%2?gold:rose,x,1.159+.798*Math.sin(i*1.211),far-.658,2.297,2.673,2.312)
  }
  // A short autumn viaduct, with the last carriage at the tunnel.
  box(ink,left+2.117,-.16,far+1.43,10.539,.387,1.283)
  for(let j=-1;j<3;j++)box(tan,left+2.332+j*2.209,-.791,far+1.431,.42,1.413,1.319)
  for(let j=0;j<4;j++){
   const x=left-1.68+2.197*j
   box(j===3?rose:jade,x,.761,far+1.433,2.112,1.214,1.015)
   box(gold,x,1.358,far+1.426,2.179,.144,1.16)
   for(let s of [-1,1]){
    box('#bfecef',x+.493*s,.877,far+1.962,.611,.571,.042)
    cir(ink,x+.551*s,.112,far+1.867,.426,.173,.421,Math.PI/2)
   }
  }
  g.stackLogs(right,-.477,near,3)
  for(let i=0;i<3;i++)leaf(i?gold:rose,right-1.752+i*.779,.085,near+1.162,.851,.648,.83)
 }else if(n===5){
  for(let i=-2;i<=2;i++){
   const h=1.255+Math.cos(i*1.16)*1.488,x=left+1.892*i
   cir(tan,x,h*.396,far,.141,h+.763,.141)
   cir(i%2?pink:jade,x,h+.041,far,1.873,.361,1.869,Math.PI/2)
   for(let j=0;j<7;j++)orb(milk,x+.47*Math.sin(j*.946),h+.057+.478*Math.cos(j*.946),far+.171,.337,.716,.118,0,0,-j*.946)
  }
  for(let j=0;j<3;j++)g.cupcake(right+(j-1)*1.726,-.469,near+.399*(j%2),j===1?1.198:.765)
 }else if(n===7){
  for(let i=-2;i<=2;i++){
   const x=left+i*1.85,h=2.415+Math.cos(i*2.453)*1.014
   box(ink,x,h*.5-.398,far,1.626,h,1.498)
   for(let j=0;j<3;j++)part(k.dusk?'bu':'b',j%2?bright:roof,x,h-.695-.439*j,far+.757,1.147,.191,.163)
   orb(bright,x,h-.441,far,.457,.543,.465)
  }
  for(let s of [-1,1]){
   box(ink,right+s*1.231,.69,near,1.876,2.492,1.665)
   for(let j=0;j<3;j++)cir([bright,ink,roof][j],right+s*1.231,.518,near+.761+j*.128,1.44-.371*j,.171,1.44-.371*j,Math.PI/2)
  }
 }else if(n===8){
  for(let s of [-1,1])for(let i=-3;i<4;i++)orb(i%2?milk:'#ffe9fb',(s<0?left:right)+i*1.024,-.088+.311*Math.cos(i),s<0?far:near,2.193,1.823,2.919)
  g.flightShip(left+.823,2.183,far+1,1.392)
  for(let s of [-1,1])jewel(gold,right+s*1.183,1.673,near,.844)
 }else{
  for(let i=-2;i<=2;i++){
   const x=left+1.837*i,h=1.88+1.384*Math.cos(i*2.974)
   box('#7a405d',x,h*.5-.441,far,1.8,h,1.262)
   cone(roof,x,h+.315,far,2.23,1.471,2.115)
   part('bu',gold,x,Math.max(.011,h-.938),far+.641,.51,.549,.136)
  }
  g.imp(right,-.519,near,1.271,count===3)
  jewel(gold,right-1.699,.293,near+.446,.642)
 }
 // Floating lights are tied to the three real counters in the street.
 for(let j=0;j<3;j++){
  const x=19.59+j*1.078,z=-1.016+(j-1)**2*.453
  cir(froth,x,-1.254,z,1.059,.082,1.07)
  cir(tan,x,-1.058,z,.742,.364,.771)
  if(worldClear(w.rooms[j])){
   part('su','#ffcb38',x,-.581,z,.683,.782,.68)
   part('su','#fffca2',x-.061,-.471,z+.303,.261,.47,.188)
   cir('#ff8b31',x,-.164,z,.406,.146,.398)
   part('ou',milk,x,.208,z,.389,.574,.329)
   part('bu',milk,x,.215,z,.625,.096,.093)
   for(let s of [-1,1])part('bu',gold,x+.282*s,-1.205,z+.724,.266,.064,.169)
  }else{
   orb('#fff1cc',x,-.581,z,.619,.673,.613)
   cir(ink,x,-.175,z,.386,.116,.369)
  }
 }
 const x=windowVessel.x,z=windowVessel.z
 const ship=()=>{
  at(0,0,0,()=>mailBoat(k,w,(S.sailings||[]).includes(w.id)),0,.156,0,.744)
  for(let s of [-1,1])for(let j=0;j<4;j++){
   orb(j%2?milk:froth,-1.709+j*1.22,-.24,s*(1.057-.06*j)-.156*(j-1),1.27,.081,.186,0,.131+s*(.216-.121*j))
  }
 }
 if(k.pivotAt&&!S.calm)k.pivotAt(x,-.968,z,ship,(o,t,c)=>{
  o.position.y=-.966+(c?0:.056*Math.sin(t*2.373))
  o.position.x=x+(c?0:1.06*Math.sin(t*.377))
  o.rotation.x=c?0:.044*Math.sin(t*1.943)
  o.rotation.z=c?0:.034*Math.sin(t*2.192)
 })
 else at(x,-.965,z,ship)
}
const windowVessel={x:17.064,z:30.486}

