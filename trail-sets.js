// Architectural silhouettes and moving scenery for each of the ten habitats.
function scenicLandmark(k,p,t){
 const {box,leaf,orb,part,cir,at,wire}=k
 const {w,idx,won,marks,sky,soil,turf,light,trail,deep,edge,rock,wood,milk,gold,honey,red,ink,sea,jade,half,tau,sides,dot,jewel,cone,plate,flat,ripple,glow,move,span,petals,spray,mushroom,pine,grove,icicles,trimCloud,coral,signLight,rand}=t
 const green='#36a967',pink='#ff7495',peach='#ffcea8',dark='#372645'
 const ys=Array.from({length:10},(_,i)=>7.59+i*1.888)
 // Every viewpoint has a horizon behind the set, including wide screens.
 function lines(x,y,z,u,v,h){
  let last
  for(let i=0;i<=14;i++){
   const q=i/14,a=x+(u-x)*q,b=y+(v-y)*q-Math.sin(Math.PI*q)*1.717,c=z+(h-z)*q
   if(last)wire(...last,a,b,c,.059,wood)
   if(i%2)signLight(a,b-.341,c,i%4===1?red:honey)
   last=[a,b,c]
  }
 }
 function rocks(color1,color2,n=16){
  for(let i=0;i<n;i++){
   const x=-3+46*i/(n-1),r=3.582+rand()*3.871
   leaf(i%2?color1:color2,x,.244,-1.498+rand()*2.92,8.386,r*1.827,6+rand()*1.408)
  }
 }
 function town(){
  for(let i=0;i<17;i++){
   const x=-5+3.077*i,y=3.261+rand()*5.374
   box([wood,rock,deep][i%3],x,y/2,-2.821,3.074,y,4.7)
   for(let j=0;j<3;j++)for(let q=0;q<4;q++)box(q%2===j%2?honey:edge,x+(j-1)*.734,y-.716-q*.951,-.451,.366,.482,.131)
   box(ink,x,y+.1,-2.931,3.126,.329,4.793)
   if(i%2===0){
    cir(rock,x,y+.598,-2.931,1.347,.872,1.347)
    cone(edge,x,y+1.261,-2.931,1.652,.514,1.654)
   }
  }
 }
 function rail(x,z,u,v,height,c){
  const steps=Math.ceil(Math.hypot(x-u,z-v)/1.962)
  for(let i=0;i<=steps;i++){
   const a=x+(u-x)*i/steps,b=z+(v-z)*i/steps
   box(c,a,height*.493,b,.187,height,.214)
   orb(gold,a,height,b,.285,.366,.311)
  }
  wire(x,height*.812,z,u,height*.812,v,.174,c)
  wire(x,height*.35,z,u,height*.35,v,.092,c)
 }
 function fernWall(){
  for(let i=0;i<21;i++){
   const x=-2.6+2.346*i,z=2.5+rand()*2.35
   if(i%3===0)pine(x,z,7.356+rand()*1.846,deep)
   else grove(x,z,4.53+rand()*2.599,i%2?green:edge)
  }
 }
 function star(x,y,z,r,c){
  for(let i=0;i<5;i++){
   const a=1.257*i
   jewel(c,x+Math.sin(a)*r*.24,y+Math.cos(a)*r*.24,z,r*.509,.786*r,.149*r,0,0,-a)
  }
 }
 switch(idx){
 case 0:{
  rocks('#399455','#176954')
  fernWall()
  for(const s of sides)for(const [i,z] of ys.entries()){
   const x=20+s*(17.553+rand()*1.627),h=5.91-i*.396
   if(i%2===1)grove(x,z,h)
   else pine(x,z,h,deep)
   if(i%3===1)mushroom(20+s*15.857,z,.933,red)
   else spray(20+s*15.752,z,.864)
  }
  // The oak's leafy house has a branch balcony, a rope ladder, round
  // window frames with shutters, a door bell and a little brass chimney.
  const x=19.241
  for(let i=-2;i<=2;i++){
   const u=14.44+i*.446
   box(i%2?'#68e5fa':sea,u,.694,6.057,.465,1.689,.479,-.272)
   orb(milk,u,.218,6.414,.669,.497,.509)
   leaf(rock,u+.859*Math.sign(i),.489,5.581,1.344,1.248,1.391)
  }
  for(const h of sides){
   for(let j=0;j<=2;j++){
    const dx=h*(1.394+j*.913)
    wire(x+h*.645,1.747,4.477,x+dx,.161,6.179-.517*j,1.338-.2*j,wood)
   }
   wire(x,3.289,3.817,x+h*3.264,5.895,3.748,1.171,wood)
   wire(x+h*2.314,5.085,3.711,x+h*4.376,5.734,4.273,.626,soil)
   for(let i=0;i<3;i++)signLight(x+h*(3.012+i*.637),4.858-.261*i,4.497,i%2?gold:'#ff8b48')
  }
  part('t',wood,x,3.445,4.021,5.65,7.144,4.758)
  for(let i=-3;i<=3;i++)cir(i%2?soil:wood,x+i*.656,2.684,5.461-.066*i*i,.603,5.273,.896)
  for(const j of [-3,-2,-1,0,1,2,3]){
   const u=x+j*1.734,y=7.97-j*j*.174
   leaf(j%2?deep:green,u,y,2.92,5.91,4.94,5.42)
   leaf(j%2?edge:green,u,y-.271,5.236,4.564,3.294,3.522)
   if(j%2)leaf(turf,u-.746,y,5.927,2.843,2.879,2.717)
   for(let i=0;i<3;i++)dot(gold,u+i*.662-.47,y-.66-rand()*.364,6.745,.263)
  }
  for(let i=0;i<3;i++){
   const u=x+(i-1)*1.37,y=i===1?3.818:2.781,z=i===1?6.092:5.918
   plate(ink,u,y,z,1.376);plate('#e79b4c',u,y,z+.095,1.183)
   plate(observed(p.notes[i])?'#ffed8b':'#459a9c',u,y,z+.154,.947)
   box(wood,u,y,z+.214,.097,1.006,.059)
   box(wood,u,y,z+.214,1.006,.098,.057)
   box('#ee8547',u,y-.697,z+.292,1.225,.283,.37)
   for(let j=-1;j<=1;j++)petals(u+j*.374,y-.532,z+.291,.225,j?milk:pink)
  }
  plate(ink,x,1.134,6.052,1.949)
  plate(won?honey:'#ed6f38',x,1.134,6.169,1.684)
  plate(wood,x,1.459,6.257,.664)
  plate(won?milk:sea,x,1.459,6.327,.553)
  dot(gold,x+.493,1.025,6.287,.184)
  for(let i=0;i<8;i++)box(soil,x-2.677,1.098+i*.473,6.267,.902,.118,.151)
  for(let h of sides)wire(x-2.677+h*.352,.455,6.279,x-2.677+h*.352,4.721,6.279,.065,wood)
  cir(rock,x+3.651,7.614,4.008,.613,2.62,.613);cir(red,x+3.65,9.026,4.014,.904,.413,.904)
  for(const u of [6,10,26.26,32.476]){
   mushroom(u,6.524,1.33+rand()*.738,red);mushroom(u+1.09,6.763,.784,gold)
  }
  if(won)for(let i=0;i<14;i++){
   const u=13.88+i*.953,y=3.286+rand()*3.02
   move(u,y,6.49,()=>glow('#fff063',0,0,0,.232),(g,t)=>g.position.y=y+.29*Math.sin(t*2+i))
  }
  break
 }
 case 1:{
  rocks('#4b87d1','#3f62a8')
  // Ribbons of aurora between the icy peaks.
  for(let i=0;i<45;i++){
   const x=-4+1.118*i,y=6.99+1.048*Math.sin(i*.32)
   for(let j=0;j<3;j++)part('bu',[won?'#98ffd8':'#91dcef','#b4e7ff','#d6b6ff'][j],x,y+j*.476,-1.188,1.19,.589,.208,0,0,.293*Math.cos(i*.32))
  }
  for(let i=0;i<12;i++)icicles(i*3.811-1,3.817,4.216+rand()*2.361,i%2?'#387dd0':'#74cfe7')
  for(let h of sides)for(const [i,z] of ys.entries()){
   const x=20+h*17.18
   icicles(x,z,Math.max(1.56,4.166-i*.299),i%2?rock:'#86b0f6')
   orb(milk,x,.177,z,3.643,1.161,2.691)
  }
  const x=16.67
  // A lit cave with a twelve-facet arch and hanging crystal bells.
  plate('#244574',x,2.34,4.517,9.892,9.572)
  plate('#243982',x,1.191,4.652,9.243,9.147)
  for(let i=0;i<12;i++){
   const a=(i+.5)*Math.PI/12
   box(i%2?'#60d3ef':'#98e5fc',x+5.31*Math.cos(a),1.696+5.281*Math.sin(a),4.842,1.763,1.784,2.152,0,0,a)
   box(milk,x+5.763*Math.cos(a),1.707+5.753*Math.sin(a),5.896,.276,1.692,.341,0,0,a)
   if(i>1&&i<10)cone(milk,x+4.353*Math.cos(a),1.33+4.357*Math.sin(a),5.831,.392,1.2+.717*Math.cos(i*4.321),.436,Math.PI)
  }
  for(let h of sides){
   box(edge,x+h*5.32,.983,4.887,1.81,2.042,2.062)
   icicles(x+h*4.78,6.443,3.076)
  }
  for(let j=0;j<3;j++){
   const u=x+(j-1)*2.151,y=4.286-Math.abs(j-1)*1.133
   const lit=observed(p.notes[j]),hang=y-6.171
   move(u,6.171,5.161,()=>{
    wire(0,hang,0,0,0,0,.044,milk)
    jewel(lit?[pink,honey,'#8bfada'][j]:'#6ec4ff',0,hang,0,1.273,2.528,1.346)
    jewel(milk,-.184,hang+.183,.358,.328,1.176,.329)
   },(g,time,calm)=>{
    g.rotation.z=lit&&!calm?.133*Math.sin(1.76*time+j*2.21):0
    g.rotation.y=lit&&!calm?.266*Math.sin(1.18*time+j):0
   })
  }
  if(won)for(let j=-3;j<=3;j++)star(x+j,1.734-.193*Math.abs(j),5.617,.489,honey)
  for(let i=0;i<32;i++){
   const x=4.7+rand()*29,z=8+rand()*16.44
   span(x,z,x+.37,z+.45,.039,.047,milk,.007)
   span(x+.37,z+.45,x+.268,z+.77,.039,.037,milk,.007)
  }
  break
 }
 case 2:{
  town()
  // A walk along the tiled terraces of a neighbourhood lantern fair.
  for(let h of sides){
   const X=20+h*17.418
   for(const [i,z] of ys.entries()){
    box(i%2?red:edge,X,.312,z,3.42,.194,2.116,0,0,h*.467)
    for(let u=-2;u<=2;u++)wire(X-h*1.611,-.386,z+u*.391,X+h*1.62,1.215,z+u*.391,.171,i%2?edge:deep)
    if(i%4===0){
     const x=20+h*15.84
     cir(wood,x,1.59,z,.17,3.68,.18)
     cir(gold,x,3.542,z,.26,.281,.248)
     signLight(x,2.833,z,red)
    }
   }
   rail(20+15.746*h,7.37,20+15.746*h,24.57,1.237,red)
  }
  for(let j=0;j<3;j++){
   const x=7+j*13
   box(deep,x,1.791,3.097,12.688,3.617,5.804)
   box(edge,x,3.714,3.392,13,.369,5.799)
   for(let h of sides){
    box(wood,x+h*3.245,4.787,3.236,7.199,.266,6.445,0,0,-h*.277)
    for(let i=0;i<13;i++)wire(x,5.884,.342+i*.513,x+h*6.585,4.012,.342+i*.513,.27,j%2?jade:rock)
    orb(gold,x+h*6.41,4.145,6.51,.599,.632,.53)
   }
   for(let i=-2;i<=2;i++){
    box(wood,x+i*2.45,1.915,6.109,2.174,2.771,.178)
    box(i===0?red:honey,x+i*2.45,1.931,6.265,1.75,2.306,.174)
    for(let a=-1;a<=1;a++)box(deep,x+i*2.45+a*.423,1.939,6.377,.097,2.358,.136)
    box(wood,x+i*2.45,2.463,6.381,1.827,.128,.133)
   }
   if(observed(p.notes[j]))for(let i=-2;i<=2;i++)signLight(x+i*2.416,3.077,6.721,i%2?red:honey)
  }
  rail(4.737,7.092,35.4,7.092,1.137,wood)
  lines(4,5.405,8.311,17,5.482,7.452)
  lines(17,5.482,7.452,35.482,5.636,8.554)
  // A silk parade dragon. Seven independently nodding sections.
  for(let j=0;j<9;j++){
   const x=13.86+1.633*j,y=5.266+.829*Math.sin(j*1.54)
   move(x,y,6.789,()=>{
    if(j===0){
     orb(red,0,.254,.176,2.863,2.17,1.713)
     orb('#ff9141',0,-.106,.904,2.391,.772,1.473)
     box(ink,0,-.388,1.39,1.628,.313,.358)
     for(const h of sides){
      dot(milk,h*.679,.764,1.027,.931)
      dot(ink,h*.655,.813,1.384,.573)
      dot(milk,h*.64-.1,.96,1.654,.153)
      dot(gold,h*.351,.027,1.621,.268)
      cone(honey,h*.973,1.492,.079,.551,1.263,.581,0,0,-h*.637)
      cone(milk,h*.581,-.417,1.52,.297,.438,.293,Math.PI)
      wire(h*.947,.04,1.373,h*1.897,.495,1.538,.098,gold)
      wire(h*1.897,.495,1.538,h*2.136,.299,1.538,.087,gold)
     }
    }else{
     dot(j%2?red:'#fd752c',0,0,0,1.778)
     cir(honey,.094,0,0,1.808,.184,1.809,0,0,half)
     cone(gold,0,.963,0,.429,.666,.422,0,0,-.499)
     orb(milk,0,-.513,.522,1.229,.579,.477)
    }
   },(g,time,calm)=>{g.position.y=y+(won&&!calm?.527*Math.sin(j*1.297-time*3.36):0)})
  }
  for(let i=0;i<31;i++){
   const x=5+rand()*30,z=8+rand()*16
   box(i%3?red:milk,x,.047,z,.118,.026,.269,0,rand()*tau)
  }
  break
 }
 case 3:{
  const mint='#18baa7',azure='#139cb0'
  box(sea,20,-1.214,14,59,.253,51)
  // Crescent sand bars and a coral nursery in shallow turquoise water.
  for(let j=0;j<28;j++){
   const h=j%2?-1:1,x=20+h*(17.28+rand()*2.33),z=1.5+Math.floor(j/2)*2.12
   flat(azure,x,-1.042,z,4.633,3.919)
   leaf(j%2?deep:rock,x,-.724,z,2.665,1.304,3.153)
   coral(x,z,.912+rand()*1.857,[pink,'#ff7348','#9671d8'][j%3])
   for(let i=0;i<3;i++)orb(mint,x+h*(i-.86)*.286,.368,z-.179,.346,1.919-.282*i,.151,0,0,-h*(i-.77)*.467)
  }
  for(let j=0;j<17;j++){
   const x=4+j*2.019,z=5.816+Math.sin(j*1.676)*.691
   leaf(j%2?rock:deep,x,-.149,z,3.148,2.614,3.263)
   if(j%2)coral(x,z,2.622,j%3?'#fc6992':red)
   else icicles(x,z,2.844,'#73ecdc')
  }
  for(let j=0;j<19;j++){
   const a=Math.PI*j/18,x=20+7.748*Math.cos(a),y=1.346+5.611*Math.sin(a)
   leaf(j%2?'#18ae9e':'#15909f',x,y,5.965,2.849,2.793,2.664)
   dot(rock,x-.262,y+.21,6.815,1.181)
   if(j%3===0)at(x,y+.397,5.817,()=>coral(0,0,2.194,'#ff8970'))
   if(j%3===1)star(x,y+.278,7.31,.942,j%2?peach:honey)
   if(j%2)orb(j%3?milk:peach,x+.29,y-.211,7.038,.506,.517,.539)
  }
  // Clam pearls mark the three sketches. A shoal returns once they glow.
  for(let j=0;j<3;j++){
   const x=16.91+j*3.16
   for(let h=-2;h<=2;h++)orb(h%2?peach:'#ffbac4',x+h*.381,1.135-.107*h*h,6.738,.629,1.884,.566,-.177,0,-h*.352)
   orb(pink,x,.318,6.77,2.383,.541,1.311)
   dot(observed(p.notes[j])?milk:'#79c7cb',x,.984,7.067,1.107)
   if(observed(p.notes[j]))glow(honey,x-.143,1.304,7.562,.251)
  }
  for(let j=0;j<(won?13:4);j++){
   const x=7.359+j*1.988,y=2.82+rand()*3.288,z=2.982+rand()*1.637
   move(x,y,z,()=>{
    const c=[gold,peach,pink][j%3]
    orb(c,0,0,0,1.171,.649,.338)
    cone(c,.657,0,0,.674,.539,.155,0,0,half)
    orb(milk,.037,0,0,.131,.665,.343)
    dot(ink,-.339,.069,.154,.114)
   },(g,t,calm)=>{
    if(calm)return
    g.position.x=x+Math.cos(t*.807+j)*2.176
    g.position.y=y+.429*Math.sin(t*1.366+j*.853)
    g.rotation.y=Math.cos(t*3.872+j)*.255
   })
  }
  for(const s of sides)for(let j=0;j<6;j++){
   const x=20+s*(11.159+rand()*3.965),z=8.137+j*2.724
   for(let i=1;i<5;i++)flat(j%2?milk:trail,x+.391*i,.036,z+.47*Math.sin(i*.665),.25,.116)
  }
  break
 }
 case 4:{
  rocks('#b44322','#e48533')
  for(let j=0;j<17;j++)grove(-3+j*2.908,1.076,4.422+rand()*3,[red,'#db5d2d','#faa224'][j%3])
  for(let h of sides)for(const [j,z] of ys.entries()){
   const x=20+h*17.436
   if(j%2===0)grove(x,z,6.643-.467*j,[red,'#f3901c','#f5c02a'][j%3])
   else leaf(rock,x,-.41,z,4.167,3.566,3.375)
   if(j>2)spray(20+h*15.875,z,.721,j%2?red:honey)
  }
  // Stone piers, seven brick arches, a signal box and a narrow-gauge train.
  for(let j=0;j<8;j++){
   const x=.69+j*5.46
   box(soil,x,1.011,4.368,1.083,6.497,3.778)
   for(let i=0;i<5;i++)box(i%2?soil:rock,x,1.036*i,4.529,1.273,.977,3.981)
   if(j===7)continue
   for(let i=0;i<9;i++){
    const a=(i+.5)*Math.PI/9
    box(i%2?'#bc7051':'#dc8f5d',x+2.73+2.706*Math.cos(a),1.946+2.221*Math.sin(a),4.816,.865,.992,3.518,0,0,a)
   }
   for(const h of sides)wire(x+2.73+h*2.73,2.133,6.241,x+2.73,4.016,6.21,.227,wood)
  }
  box(wood,20,4.659,4.57,44,.401,3.793)
  for(let i=0;i<42;i++)box('#b56039',-.918+i*1.037,4.903,4.569,.584,.121,2.891)
  for(let h of sides)box(ink,20,5.037,4.613+h*.981,43.949,.14,.187)
  for(let j=0;j<3;j++){
   const u=7.2+j*12.84
   box(wood,u,1.578,6.812,.163,3.172,.168)
   box(ink,u,3.203,6.847,.896,1.542,.357)
   for(let i=0;i<2;i++)plate(i===+observed(p.notes[j])?i?'#8efd81':red:rock,u,3.51-.619*i,7.069,.503)
  }
  move(22.32,5.154,4.691,()=>{
   for(let i=0;i<4;i++){
    const x=6.415-i*4.421,c=[red,'#13987c',gold,'#358ba3'][i]
    box(ink,x,.396,0,4.176,.392,2.078)
    if(i){
     box(c,x,1.416,0,4.043,1.714,2.006)
     for(let j=-1;j<=1;j++){
      box(honey,x+1.21*j,1.65,1.03,1.052,.963,.108)
      box('#643c37',x+1.21*j,1.674,1.133,.075,.86,.058)
     }
     box(wood,x,2.434,0,4.271,.262,2.29)
    }else{
     box(c,x-.881,1.678,0,2.208,2.104,2.179)
     box(honey,x-.838,1.958,1.105,1.464,.926,.064)
     box(ink,x-.907,2.83,0,2.578,.241,2.441)
     cir(red,x+.886,1.252,0,1.411,2.109,1.41,0,0,half)
     cir(ink,x+1.469,2.188,0,.557,1.143,.557)
     cir(gold,x+1.469,2.736,0,.802,.216,.811)
     dot(honey,x+2.083,1.376,0,.528)
    }
    for(let h of sides){
     const u=x+h*1.121
     plate(ink,u,.282,1.141,.933);plate(gold,u,.29,1.213,.517)
    }
   }
  },(g,t,calm)=>{
   if(won&&!calm){g.position.x=20+10.31*Math.sin(t*.462);g.position.y=5.154+.034*Math.sin(19*t)}
  })
  for(let i=0;i<43;i++){
   const x=4.931+rand()*30,z=7.886+rand()*16.344
   for(let h=-1;h<=1;h++)leaf(i%2?red:gold,x+h*.084,.047,z+h*h*.113,.191,.071,.329,0,h*.473)
  }
  break
 }
 case 5:{
  rocks('#fd81a5','#f2b65d')
  for(let i=0;i<14;i++){
   const x=-1.54+i*3.247,h=4.272+rand()*4.233
   cir(soil,x,h/2,1.918,3.31,h,3.311)
   orb(i%2?milk:peach,x,h,1.978,3.584,1.786,3.611)
   dot(red,x,h+.891,1.976,.683)
   for(let j=0;j<4;j++)box(wood,x,h-.89-1.693*j,3.568,2.633,.133,.133)
  }
  function pop(x,z,h,c){
   cir(milk,x,h*.499,z,.186,h,.184)
   plate(c,x,h,z,h*.667,h*.664,.466)
   for(let i=0;i<36;i++){
    const a=i*.376,r=h*(.024+.008*i)
    dot(milk,x+Math.sin(a)*r,h+Math.cos(a)*r,z+.199,h*.113)
   }
   for(const i of [-1,1])leaf(c,x+i*h*.097,h*.552,z+.137,.851,.543,.361,0,0,i*.311)
   dot(honey,x,h*.551,z+.361,.367)
  }
  for(let h of sides)for(const [i,z] of ys.entries()){
   const x=20+h*16.569
   orb(i%2?edge:milk,x,.096,z,3.323,2.543,3.47)
   if(i%3===0)pop(x,z,5.062-i*.372,[red,sea,'#bf6cc8'][i%4%3])
   if(i%2)petals(20+h*15.491,.253,z,.745,i%3?red:milk)
  }
  const x=15.611,z=3.114
  part('t','#ef845c',x,3.529,z,7.592,7.271,6.274)
  for(let j=0;j<5;j++)cir(j%2?milk:honey,x,.854+j*1.312,z,7.472-.418*j,.345,6.19-.341*j)
  cone(pink,x,8.019,z,7.953,3.715,7.451)
  orb(milk,x,9.108,z,3.876,1.754,3.404)
  dot(red,x,10.14,z,.997)
  plate(wood,x,1.139,6.064,2.103,2.495)
  plate(red,x,1.126,6.184,1.815,2.164)
  dot(gold,x+.462,1.269,6.296,.194)
  move(x,5.528,6.186,()=>{
   for(let j=0;j<4;j++)at(0,0,0,()=>{
    box(wood,0,1.745,.03,.219,4.126,.183)
    box(milk,.446,2.413,.027,.988,3.134,.189)
    for(let i=0;i<5;i++)box(i%2?pink:red,.529,1.222+i*.582,.111,.818,.273,.194,0,0,-.298)
    dot(gold,0,4,.024,.326)
   },0,0,j*half)
   plate(wood,0,0,.32,1.221);plate(honey,0,0,.431,.898);dot(red,0,0,.477,.527)
  },(g,t,calm)=>g.rotation.z=.279+(won&&!calm?.848*t:0))
  // A stack of honeycomb cells fills up as the sketches are stamped.
  for(let j=0;j<3;j++){
   const u=26.431+j*2.331,y=2.164+(j%2?1.034:0)
   plate(wood,u,y,5.381,2.772,3.043,.962)
   plate(gold,u,y,5.971,2.471,2.642)
   plate(observed(p.notes[j])?honey:'#a95944',u,y,6.059,1.986,2.223)
   if(observed(p.notes[j]))at(u,y,6.319,()=>{orb(gold,0,.035,0,1.132,.742,.673);for(let h of sides)orb(milk,h*.242,.447,0,.428,.652,.314,0,0,-h*.514)})
   dot('#d68a48',u,y-1.191,5.572,1.749)
  }
  for(let j=0;j<21;j++)petals(4.982+rand()*29.061,.09,7.853+rand()*16.524,.368,j%3?milk:pink)
  break
 }
 case 6:{
  rocks('#248366','#497962')
  fernWall()
  for(const h of sides)for(const [i,z] of ys.entries()){
   const x=20+h*(17+rand()*.484),r=7.259-i*.477
   for(let j=-1;j<=1;j++){
    const u=x+.411*j
    cir(j?deep:edge,u,r*.485,z,.295,r,.318)
    for(let v=1;v<=r;v++){
     cir(j?edge:turf,u,v-.26,z,.361,.092,.359)
     if(v%2===1)leaf(j?edge:green,u+h*j*.237,v-.345,z+.357,.943,.256,.485,-.363,0,j*.405)
    }
   }
   spray(20+h*15.832,z,.887,deep)
  }
  const x=24.72
  for(let i=-4;i<=4;i++){
   const u=x+i*1.41,h=4.038+2.246*Math.cos(i*.748)
   leaf(i%2?rock:deep,u,h*.235,4.35,4.126,h*1.567,4.291)
   leaf(edge,u,h*.966,4.397,3.678,.965,3.055)
  }
  for(let i=-2;i<=2;i++)box(i%2?'#79edf1':'#37c6de',x+i*.496,2.726,6.279,.538,6.634,.729,-.054)
  for(let i=0;i<11;i++){
   const u=23.682+rand()*2.071
   orb(milk,u,.267,6.913,.909,.773,.815)
   move(u,3.055,6.751,()=>orb('#c8faff',0,0,0,.136,1.413,.169),(g,t,calm)=>{
    g.position.y=calm?1.528+.28*i:5.561-(t*6.819+i*1.731)%5.406
   })
  }
  // An articulated deer-scarer. The counterweight tips toward the pool.
  for(let i=0;i<3;i++){
   const u=9.117+4*i
   cir(wood,u,1.464,5.143,.421,3.181,.413)
   cir(edge,u,1.679,5.164,.296,3.689,.295)
   box(wood,u,3.541,4.926,4.398,.286,.816)
   signLight(u,2.526,5.586,observed(p.notes[i])?gold:green)
  }
  for(let h of sides)cir(wood,10.781,1.289,7.621+h*.349,.19,2.686,.178)
  move(10.781,2.589,7.621,()=>{
   cir('#83b339',0,0,0,.515,4.632,.515,0,0,half)
   for(let j=-2;j<=2;j++)cir(honey,j*.842,0,0,.566,.119,.559,0,0,half)
   cir(deep,-2.325,0,0,.441,.066,.441,0,0,half)
   dot(wood,0,0,.318,.357)
  },(g,t,calm)=>g.rotation.z=.052+(won&&!calm?.384*Math.cos(t*1.823):-.139))
  if(won)for(let i=0;i<7;i++){
   move(8.536,1.46,7.612,()=>dot('#7cf5fe',0,0,0,.148),
    (g,t,calm)=>{g.position.y=calm?.621+i*.183:.528+(i*.246-t*1.46%1.641+3.282)%1.641})
  }
  for(const x of [8.953,30.23]){
   const z=x<20?9.781:20.814
   for(let j=0;j<4;j++){
    const u=x+.74*(j-1.52)
    move(u,.925,z,()=>{
     for(let i=0;i<4;i++)orb('#eefff5',.103*Math.cos(i*1.63),i*.217,0,.164+i*.052,.319,.189)
    },(g,t,calm)=>{
     const age=calm?.46:(t*.396+j*.362)%1
     g.position.x=u+.116*Math.cos(age*6.143);g.position.y=.577+age*1.257;g.scale.setScalar(Math.sin(age*Math.PI)*.791)
    })
   }
  }
  for(let x of [5.934,33.14]){
   box(wood,x,.186,6.993,1.453,.409,1.541)
   box(wood,x,.989,6.999,.661,1.397,.599)
   box(honey,x,1.653,6.991,1.039,1.145,1.038)
   cone(rock,x,2.549,6.999,2.262,.912,2.267)
   dot(milk,x,3.076,6.999,.402)
  }
  break
 }
 case 7:{
  town()
  box('#262550',20,-1.811,14,62,.187,48)
  for(let i=0;i<49;i++){
   const x=i%2?1.737:38.359,z=rand()*27
   flat(i%3?'#595396':'#c55bc3',x+rand()*3-1.5,-1.69,z,.187+rand()*1.237,.125)
  }
  // A working dock crane handles three independently charged cargo boxes.
  for(let h of sides){
   const x=20+h*16.93
   for(let i=0;i<9;i++){
    const z=8.597+i*2.01
    box(deep,x,.123,z,1.612,.483,1.949)
    for(let j=-1;j<=1;j++)box(i%2?honey:sea,x,.381,z+j*.471,.985,.069,.201,0,.528)
    if(i%2===0){
     cir(ink,x,1.244,z,.273,2.717,.279)
     part('su',sea,x,2.11,z,.299,1.23,.31)
     orb(milk,x,2.741,z,.283,.138,.281)
    }
   }
  }
  rail(4.91,7.311,35.16,7.311,1.115,deep)
  const x=11.44
  for(let h of sides)box(gold,x+h*1.321,3.339,4.487,.317,7.252,1.527)
  for(let i=0;i<4;i++)box(gold,x,.887+1.653*i,4.595,3.124,.229,.693,0,0,i%2?.559:-.559)
  box(gold,x,6.932,4.454,4.628,.571,3.135)
  box(deep,x+.62,7.901,4.389,2.496,1.614,2.18)
  box(sea,x+.754,7.983,5.52,1.92,1.048,.176)
  for(let h of sides)box(h===1?gold:wood,17,8.822+h*.659,4.342,24.162,.267,.994)
  for(let i=0;i<21;i++)box(gold,5.452+i*1.14,8.753,4.347,.215,1.972,.596,0,0,i%2?.762:-.762)
  for(let h of sides)wire(25+h*.694,8.378,4.345,25+h*.694,6.332,4.344,.093,honey)
  box(ink,25,6.353,4.357,2.404,.464,.958)
  wire(25,6.39,4.368,25,5.48,4.351,.227,gold)
  for(let j=0;j<3;j++){
   const u=17.621+j*5.697
   box([pink,'#278dde','#0aacbb'][j],u,1.482,4.636,5.353,3.195,3.258)
   for(let i=0;i<9;i++)box(rock,u-2.195+i*.532,1.536,6.306,.152,2.724,.146)
   for(const h of sides)box(deep,u,1.471+1.416*h,6.383,5.218,.224,.249)
   plate(ink,u,1.48,6.491,1.939)
   const c=observed(p.notes[j])?honey:rock
   for(let v of [-1,1])jewel(c,u-.098*v,1.486+.276*v,6.61,.607,1.087,.274,0,0,-.546)
   if(observed(p.notes[j]))for(let i=0;i<4;i++)part('bu',sea,u-1.716+i*1.144,2.992,6.543,.614,.113,.112)
  }
  // Harbour power ring and its revolving turbine.
  const u=32.788
  plate(ink,u,5.37,4.764,5.316,5.316,.752)
  plate(won?sea:rock,u,5.37,5.211,4.932)
  plate(deep,u,5.37,5.391,4.482)
  move(u,5.37,5.517,()=>{
   for(let h=0;h<5;h++)at(0,0,0,()=>{
    leaf('#93dce6',0,1.169,.008,.651,1.557,.199,0,0,-.493)
    jewel(milk,.121,1.623,.059,.163,.593,.136,0,0,-.494)
   },0,0,h*1.257)
   dot(gold,0,0,0,.955)
  },(g,t,calm)=>g.rotation.z=calm?0:-t*(won?2.998:.241))
  if(won)for(let i=0;i<10;i++)for(const h of sides){
   part('bu',i%2?pink:'#3ff7ef',20+15.591*h,.106,7.665+1.716*i,.147,.063,1.033)
  }
  break
 }
 case 8:{
  box('#413270',20,-1.98,14,61.79,.143,56.7)
  for(let h of sides)for(let [j,z] of ys.entries()){
   trimCloud(20+h*16.98,.443+rand()*1.036,z,3.314-j*.124,j%3===0?'#f2d4ff':light)
   if(j%2===1)star(20+h*15.948,.872,z,.71,honey)
  }
  for(let j=0;j<12;j++){
   const x=-1.4+j*4.174
   trimCloud(x,1.418+Math.sin(j*1.764),2.951,5.528,'#b6a9ff')
   trimCloud(x,1.518,5.673,3.584,light)
  }
  for(let j=0;j<50;j++){
   const x=-4+rand()*48,z=rand()*4.321-2.164
   star(x,2.536+rand()*6.71,z,.236+rand()*.312,j%3?honey:milk)
  }
  // The far crescent is made of overlapping facets, opening to the right.
  const u=10.075,v=5.129
  for(let i=0;i<29;i++){
   const a=.894+i*.16,r=Math.sin(Math.PI*(i+.3)/28.66)
   orb(i%2?honey:'#ffe57c',u+Math.cos(a)*3.52,v+Math.sin(a)*3.481,3.928,2.66*r+.163,2.618*r+.151,1.388*r+.148)
  }
  for(let i=-1;i<=1;i++)star(u+i*1.486,v+.519+Math.abs(i)*.691,3.937,i===0?1.267:.529,milk)
  // A curved instrument on three brass legs faces the sky.
  const bx=31.064
  for(let j=0;j<3;j++)wire(bx,3.38,4.613,bx+1.973*Math.sin(j*2.09),.016,4.617+1.398*Math.cos(j*2.09),.278,gold)
  dot(ink,bx,3.269,4.615,1.258)
  move(bx,4.15,4.768,()=>at(0,0,0,()=>{
   cir(deep,0,0,0,1.214,4.51,1.205,0,0,half)
   for(let i=-2;i<3;i++)cir(honey,i*.991,0,0,1.5-.166*i,.194,1.495-.173*i,0,0,half)
   cir(sea,-2.307,0,0,1.301,.23,1.285,0,0,half)
   cir(gold,2.374,0,0,.651,.762,.65,0,0,half)
  },0,.309,-.452),(g,time,calm)=>{
   g.rotation.y=won&&!calm?.143*Math.sin(.749*time):0
   g.rotation.z=won&&!calm?.135*Math.cos(.749*time):0
  })
  const stars=[[15.4,5.23],[17.7,6.42],[19.3,4.47],[20.9,6.96],[23.3,5.81],[25.796,6.556],[24.73,3.68],[22.67,2.69],[19.34,4.47]]
  for(let i=0;i<stars.length;i++){
   const [x,y]=stars[i],on=observed(p.notes[(i/3)|0])
   star(x,y,6.461,.612+i%2*.381,on?'#ffde3c':milk)
   if(i&&(won||on&&i%3))wire(...stars[i-1],6.432,x,y,6.432,.092,honey)
  }
  // Inlaid constellations reflected on the glassy lake.
  for(let i=0;i<25;i++){
   const x=5+rand()*29,z=8+rand()*15
   jewel(i%2?milk:honey,x,.057,z,.209,.063,.634)
   jewel(i%2?milk:honey,x,.055,z,.462,.069,.17)
  }
  for(let i=0;i<8;i++)trimCloud(3.23+i*4.7,-1.27,28.733+Math.sin(i*1.721),3.935,edge)
  break
 }
 case 9:{
  box('#fc6d30',20,-1.975,14,63.37,.194,56.032)
  for(let i=0;i<30;i++){
   const x=-4.61+i*1.731,r=3.99+rand()*5.704,z=1.37+rand()*1.765
   part('t',i%2?deep:rock,x,r*.445,z,3.394,r,3.43)
   cir(i%2?wood:rock,x,r*.957,z,2.389,.181,2.39)
   if(i%3===1)icicles(x,z+.733,r*.282,red)
  }
  for(let h of sides)for(const [i,z] of ys.entries()){
   const x=20+h*(17.258+rand()*.711),r=5.599-.427*i
   part('t',i%2?deep:rock,x,r*.327,z,3.4,r*1.4,3.36)
   cir(wood,x,r,z,2.313,.22,2.286)
   if(i%3===1)icicles(x,r*.06+z,r*.827,'#f27639')
   if(i%2){
    jewel(gold,20+h*15.965,.882,z,.737,2.749,.842,0,0,.175*h)
    jewel('#ff7134',20+h*16.391,.613,z+.437,.688,1.766,.708,0,0,-.277*h)
   }
  }
  // A cutaway basalt cone with veins of glowing rock.
  const x=24.16
  for(let i=-2;i<=2;i++){
   const h=6.586-Math.abs(i)*1.377
   part('t',i%2?rock:deep,x+i*1.731,h*.339,2.285,5.831,h*1.255,5.839)
   leaf(wood,x+i*1.73,h*.741,4.151,2.68,1.416,2.844)
  }
  part('t',rock,x,3.014,3.428,9.166,6.351,6.197)
  for(let i=0;i<5;i++){
   const u=x+(i-2)*1.167,h=6.113,v=5.225-(i-2)**2*.137
   wire(u,h,v,u+.453,h-1.412,v+.326,.261,edge)
   wire(u+.453,h-1.412,v+.326,u-.164,h-2.021,v+.451,.321,edge)
   wire(u-.164,h-2.021,v+.451,u-.491,h-3.761,v+.686,.222,gold)
  }
  cir(deep,x,6.147,3.424,6.494,.573,4.354)
  cir(edge,x,6.426,3.427,5.551,.229,3.657)
  cir(won?'#fff29a':'#ff9c38',x,6.527,3.42,4.088,.182,2.479)
  for(let j=0;j<(won?16:5);j++){
   const u=x+Math.cos(j*2.31)*1.544,v=3.47+Math.sin(j*2.224)
   move(u,7.791,v,()=>jewel(j%2?light:honey,0,0,0,.272,.411,.334),(g,t,calm)=>{
    const u=calm?.294+j*.042:(t*.664+j*.619)%1
    g.position.y=6.661+Math.sin(u*Math.PI)*(won?3.626:1.325);g.rotation.z=2.485*u
   })
  }
  // At the forge, each page wakes a different bellows.
  for(let i=0;i<3;i++){
   const x=6.194+4.449*i,z=5.28,on=observed(p.notes[i])
   box(wood,x,1.674,z,4.228,3.616,3.23)
   box(rock,x,3.54,z,4.476,.364,3.728)
   for(let h of sides){
    box(ink,x+h*1.67,1.635,z+1.618,.339,3.364,.281)
    for(let j=0;j<4;j++)dot(gold,x+h*1.666,.527+j*.783,z+1.817,.136)
   }
   cir(deep,x,4.212,z,2.284,1.536,2.297)
   cir(gold,x,4.918,z,2.617,.339,2.643)
   plate(gold,x,1.899,z+1.592,2.951)
   plate(ink,x,1.904,z+1.707,2.605)
   if(on)for(let i=-1;i<=1;i++){
    leaf(red,x+i*.546,1.67,z+1.891,.728,1.571-i*i*.417,.184)
    cone(honey,x+i*.536,1.527,z+2.032,.665,1.219,.185,0,0,-.235*i)
   }
  }
  for(let j=0;j<26;j++)flat(rock,4.977+rand()*29.838,.043,7.823+rand()*16.92,.255,.141)
  break
 }
 }
}
