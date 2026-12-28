// East-facing nursery windows, beaded stems and a gravity-fed watering line.
// Shared geometry is batched by the town renderer and the pixel depth painter.
function glassPlants(k,v,small=false){
 const {at,box,cir,orb,part,wire}=k
 const type=cropKind(v),stage=cropStage(v)
 const shadow='#86442c',clay='#e46641',light='#ff9b56',cream='#fff0c1',sage='#377f50',mint='#79c950',gold='#ffbd31'
 part('t',shadow,0,.386,0,1.732,.788,1.711,Math.PI)
 part('t',clay,0,.447,0,1.705,.738,1.719,Math.PI)
 cir(cream,0,.798,0,1.824,.209,1.838)
 cir(light,0,.926,0,1.989,.204,1.964)
 cir(stage===2?'#522e3f':'#763724',0,1.039,0,1.758,.091,1.728)
 for(let i=0;i<7;i++){
  const a=i*2.75,r=.473+.138*(i%2)
  orb(i%2?'#ae7354':'#9c5836',Math.sin(a)*r,1.085,Math.cos(a)*r,.133,.068,.125)
 }
 if(!stage)return
 const top=[0,1.564,2.139,2.64][stage]
 wire(0,1.081,0,-.092,top-.433,0,.102,sage)
 wire(-.092,top-.433,0,.053,top,0,.09,sage)
 for(let j=0;j<stage;j++)for(let s of [-1,1]){
  const h=top-.162-j*.374,z=(j%2-.5)*.385
  const dir=(j%2?-s:s)*.373
  const w=.729+.145*stage-.142*j
  orb(s>0?mint:'#389d5a',s*.309,h,z,w,.243,.539,.13,dir,s*.489)
  if(!small)wire(0,h-.117,z,s*.447,h+.151,z+.127,.039,'#b6dc69')
 }
 if(stage===3){
  const fruit=produce(k).fruit
  fruit(type,.064,top+.37,.055,1.158)
  if(!small)for(let s of [-1,1])fruit(type,s*.679,top-.425,.258,.611)
 }else if(stage===2){
  for(let j=0;j<5;j++){
   const a=2*Math.PI*j/5
   orb(type===2?'#ffb3c6':cream,Math.cos(a)*.239,top+.215+Math.sin(a)*.225,0,.291,.336,.153,0,0,a)
  }
  orb(gold,0,top+.185,.125,.329,.299,.204)
 }else orb(produceColors[type],.042,top+.094,0,.291,.299,.203)
 if(!small)at(-.746,1.35,.423,()=>{
  box('#a9643f',0,0,0,.112,.919,.122)
  box(cream,0,.472,0,.732,.709,.106)
  produce(k).fruit(type,0,.437,.098,.479)
 },0,-.1,.139)
}
function glassWindow(k){
 const {at,box,orb}=k
 const c=S.club
 box('#733e2c',15.192,2.155,10.598,3.169,.178,.871)
 box('#ffaf57',15.192,2.271,10.621,3.173,.096,.884)
 for(let j=0;j<3;j++)at(15.192+(j-1)*.818,2.319,10.598,()=>glassPlants(k,c?.beds[j]||0,true),0,0,0,.356)
 for(let i=0;i<9;i++)orb(i<(c?.full||0)?'#ffd557':'#b06c46',15.192+.298*(i-4),2.182,11.052,.172,.16,.132)
}
function buildGlassHouse(k){
 const {at,box,cir,orb,wire,part,shield,pivotAt}=k
 const cream='#fff2c9',milk='#fff8e4',gold='#ffb735',orange='#f58747',red='#ed5142',wood='#ba6c39',bark='#743b31',turq='#33b8aa',jade='#20847d',spruce='#166059',fern='#3a9848',lime='#92ce49',blue='#82ddfc',ink='#392638'
 const c=S.club,food=produce(k)
 const signs=[-1,1]
 function bloom(x,y,z,size,color){
  at(x,y,z,()=>{
   for(let j=0;j<5;j++){
    const a=Math.PI*.4*j
    orb(color,Math.cos(a)*.277,Math.sin(a)*.277,0,.36,.373,.235)
   }
   orb(gold,0,0,.119,.332,.332,.222)
  },0,0,0,size)
 }
 // Lapped waves beyond the walkable strip. Pixel mode brings its own sea.
 if(k.milk){
  box('#39bee0',20,-1.331,15,240,.243,241)
  for(let i=0;i<154;i++){
   const x=20+Math.cos(2.34*i)*(10.51+i%23),z=15+Math.sin(i*2.34)*(11+i%22)
   box(i%3?'#52d6dc':'#96ffff',x,-1.171,z,1.457+i%4*.37,.032,.154)
   if(!(i%3))box('#beffff',x,-1.178,z,.116,.064,.583)
  }
 }
 for(let s of signs){
  const x=20+8.21*s
  for(let j=0;j<6;j++){
   const z=10.5+2.106*j,r=4.03-(j%2?.23:.061)-j*.138
   cir('#87ebe5',x,-1.036,z,r+.625,.116,r+.788)
   cir('#eeaf57',x,-.787,z,r,.573,r+.335)
   cir('#81be43',x,-.411,z,r-.154,.247,r+.296)
   cir('#aacc55',x,-.28,z,r-.237,.071,r+.229)
  }
  for(let j=0;j<12;j++){
   const x1=x+s*(.297+j%4*.346),z1=10+.992*j
   orb(j%3?fern:lime,x1,.207,z1,.785,.968,1.217)
   if(j%2===0)bloom(x1,.661,z1+.366,.542,j%4?cream:'#ff8ea3')
  }
  for(let j=0;j<2;j++){
   const x1=x+s*(j?.76:1.356),z1=10.293+j*1.281
   cir(bark,x1,.481,z1,.427,2.069,.409)
   for(let r=0;r<4;r++)orb(r%2?'#67b443':fern,x1+Math.sin(r*1.624)*.419,2.055+.229*r,z1+Math.cos(r*1.624)*.477,1.83,1.752,1.712)
   orb(lime,x1,2.947,z1,1.972,1.796,1.989)
   for(let m=-1;m<=1;m++)food.fruit(1,x1+m*.543,2.106+m*.232,z1+1.077,.515)
  }
 }
 // Faceted sea-green stone foundation and ceramic tiles.
 box(jade,20,-.658,16,16.95,1.016,12.817)
 box(cream,20,-.225,16,16.759,.316,12.736)
 for(let i=0;i<8;i++)for(let j=0;j<6;j++){
  const x=13+2*i,z=11+2*j
  box((i+j)%2?'#ffdb9c':'#ffe7b5',x,-.037,z,1.985,.107,1.988)
  if(i<7&&j<5)box(jade,x+1,.031,z+1,.239,.023,.241,0,.785)
 }
 cir('#cf7848',20,.041,17.66,6.815,.04,5.611)
 cir(cream,20,.063,17.66,6.57,.045,5.411)
 cir('#44b598',20,.085,17.66,6.209,.045,5.028)
 for(let j=0;j<24;j++){
  const a=Math.PI*j/12
  box(cream,20+2.828*Math.sin(a),.117,17.66+2.252*Math.cos(a),.361,.026,.117,0,a)
 }
 for(let j=-1;j<=1;j++)orb(j?cream:gold,20+j*.599,.128,17.25+.296*Math.abs(j),.645,.041,1.092,0,-j*.35)
 orb(cream,20,.125,18.366,1.539,.044,1.09)
 // Three glazed arches, striped valances, brass drip pipe and working taps.
 for(let i=0;i<3;i++){
  const x=14.64+5.36*i
  box(spruce,x,2.925,9.69,5.382,5.923,.21)
  for(let j=-1;j<=1;j++){
   const dx=x+j*1.662
   box('#73c4dd',dx,2.663,9.842,1.63,4.876,.139)
   box('#9fdef1',dx,3.541,9.907,1.603,2.872,.056)
   box('#61c7ae',dx,1.234,9.911,1.602,2.108,.069)
   for(let n=0;n<2;n++)orb(n?'#7ac94a':'#439d6d',dx+n*.349,1.151+.412*Math.sin(j+1.28*i),9.959,1.649,2.223,.118)
   for(let n=0;n<2;n++)wire(dx-.43+n*.294,3.229,9.99,dx+.222+n*.294,4.012,9.99,n?.052:.097,'#c7f2f4')
  }
  for(let y of [.327,2.917,5.128])box(cream,x,y,10.011,5.152,.139,.182)
  for(let j=-2;j<3;j++){
   const color=(i+j)%2?turq:cream
   box(color,x+j*1.066,5.625,10.123,1.081,.194,1.325,.421)
   orb(color,x+j*1.066,5.342,10.746,1.09,.626,.218)
  }
 }
 for(let i=0;i<=3;i++){
  const x=11.96+i*5.36
  box(jade,x,2.98,9.997,.309,6.15,.532)
  box(gold,x,5.973,10.031,.438,.262,.622)
  orb(cream,x,6.242,10.05,.355,.39,.355)
  for(let j=0;j<7;j++){
   const y=5.91-j*.378
   orb(j%2?fern:lime,x+.21*(j%2?1:-1),y,10.419,.659,.531,.35,0,0,j%2?-.73:.73)
   if(j%3===1)bloom(x,y,10.625,.462,i%2?'#ffa3b8':milk)
  }
 }
 box(jade,20,.664,10.201,15.926,1.234,.524)
 box(spruce,20,1.324,10.231,15.937,.173,.593)
 wire(12.27,3.947,10.165,27.73,3.947,10.165,.208,'#bb742b')
 for(let j=0;j<3;j++){
  const x=glassHouse.potX(j),v=c?.beds[j]||0,t=cropStage(v)
  for(let s of signs)wire(x+s*1.036,.137,11.18,x+s*1.036,.856,11.18,.205,bark)
  box(bark,x,.688,11.74,2.884,.759,1.736)
  box(wood,x,.89,11.794,2.806,.897,1.833)
  box('#f1a852',x,1.039,11.82,3.055,.241,2.152)
  for(let i=0;i<=j;i++)orb(cream,x+(i-j*.5)*.371,.614,12.728,.211,.211,.098)
  shield(x,11.82,1.474,4.435,()=>at(x,1.153,11.82,()=>glassPlants(k,v)))
  const u=x+1.113
  wire(u,3.927,10.18,u,3.927,11.49,.153,gold)
  wire(u,3.927,11.49,u,3.656,11.49,.189,gold)
  cir(orange,u,3.644,11.49,.481,.153,.463)
  box(t===2?turq:red,u,4.054,11.056,.522,.104,.17,0,t===2?1.57:0)
  if(t===2)pivotAt(u,3.34,11.49,()=>{
   orb('#24baef',0,0,0,.222,.299,.224)
   orb(milk,-.051,.033,.091,.05,.102,.036)
  },(g,time,calm)=>{
   const f=calm?.36:(time*.946+j*.341)%1
   g.position.x=u-.583*f;g.position.y=3.538-f*f*1.278;g.position.z=11.49+f*.442
   g.scale.setScalar(calm?1:Math.min(1,7*f,7*(1-f)))
  })
 }

 // Padded fox perch with nine friendship beads, and Fig's produce cart.
 for(let sign of signs){
  const x=20+sign*8.22
  box(jade,x,.423,16,.217,.819,12.27)
  for(let i=0;i<7;i++){
   const z=10+2*i
   box(cream,x,1,z,.247,1.956,.249)
   orb(gold,x,1.946,z,.358,.351,.352)
   if(i%2)for(let j=0;j<3;j++){
    const dx=x+sign*(.49+j*.62)
    orb(j%2?fern:lime,dx,.843,z,1.28-j*.143,1.713-j*.364,2.121)
    bloom(dx,1.501-j*.203,z+.553,.606,[cream,orange,'#ff7786'][i%3])
   }
  }
  box(cream,x,1.42,16.065,.239,.123,12.149)
  box(turq,x,.894,16,.204,.116,12.118)
  box(jade,20+5.171*sign,.241,22.24,6.243,.47,.373)
  for(let j=-1;j<=1;j++)box(jade,20+sign*1.056+j*.179,.074,21.923-Math.abs(j)*.148,.214,.042,.216,0,.785)
 }
 box(bark,20,-.15,22.38,4.129,.302,1.229)
 for(let j=-1;j<=1;j++)box(cream,20+j*1.226,.059,22.392,1.198,.133,1.262)
 for(let sign of signs){
  box(wood,20+sign*2.087,.59,22.105,.335,1.165,.343)
  orb(gold,20+sign*2.087,1.219,22.105,.441,.431,.439)
 }
 shield(13.44,15.73,1.258,2.1,()=>at(13.44,0,15.73,()=>{
  cir(wood,0,.475,0,2.281,.877,1.775)
  cir(bark,0,.112,0,2.334,.227,1.892)
  orb('#e36564',0,.942,0,2.496,.538,1.99)
  orb('#ffce61',0,1.089,0,2.033,.411,1.721)
  for(let s of signs){
   part('p',red,s*.817,1.352,-.329,.519,.674,.48,0,0,-s*.246)
   box(cream,s*.743,1.404,-.146,.164,.231,.147)
  }
  for(let i=0;i<9;i++)orb(i<(c?.full||0)?gold:bark,.222*(i-4),.641,.88-.019*(i-4)**2,.19,.205,.136)
  if(c?.snacks?.length){
   cir(turq,.837,1.071,.626,.892,.168,.732)
   food.fruit(c.snacks.at(-1),.837,1.311,.654,.477)
  }
 }))
 shield(26.52,15.41,1.29,2.519,()=>at(26.52,0,15.41,()=>{
  for(let s of signs)for(let z of [-.61,.61])cir(bark,.93*s,.342,z,.59,.282,.589,0,0,1.57)
  box(wood,0,.815,0,2.631,.768,1.74)
  box(bark,0,1.141,0,2.708,.211,1.846)
  for(let s of signs)wire(s*1.128,.655,-.713,s*1.128,2.76,-.713,.157,jade)
  for(let i=-2;i<=2;i++){
   const colour=i%2?cream:red
   box(colour,i*.576,2.692,-.131,.579,.188,1.732,.213)
   orb(colour,i*.576,2.471,.689,.623,.389,.204)
  }
  for(let j=0;j<3;j++){
   const x=(j-1)*.83
   box(orange,x,1.346,0,.816,.316,1.581)
   box(bark,x,1.509,0,.687,.076,1.368)
   const n=c?.food[j]||0
   for(let a=0;a<Math.min(3,n);a++)food.fruit(j,x,1.704+(a===2?.343:0),a===2?0:a*.551-.271,.56)
   box(cream,x,.906,.891,.696,.579,.123)
   food.fruit(j,x,.916,.979,.361)
  }
 }))
 shield(26.77,19.63,1.06,2.4,()=>at(26.77,0,19.63,()=>food.counter('gifts'),0,-.513))
 if(S.sightings?.length)guestSeat(k,windowGuests.here(),windowGuests.room,true)
 // Fig sends a little winged envelope when she receives the pear.
 if(c?.mail.includes(1)){
  pivotAt(13.283,3.257,14.77,()=>{
   box(milk,0,0,0,1.11,.732,.153)
   for(let s of signs)wire(s*.548,.344,.074,0,-.063,.116,.059,red)
   food.fruit(1,0,-.079,.126,.37)
   for(let s of signs)orb(milk,s*.69,.262,-.011,.562,.237,.118,0,0,s*.552)
  },(g,t,calm)=>{g.position.y=3.301+(calm?0:.092*Math.sin(2.038*t));g.rotation.z=calm?-.13:.121*Math.sin(t*1.955)})
 }
}

