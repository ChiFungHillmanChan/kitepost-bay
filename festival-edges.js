// Street scenery stays outside the walking rectangle. At the entrance
// the handrail is ankle high. At the back the crowd can see over the cart.
function festivalEdge(k,p,t){
 const {box,cir,orb,part,wire,leaf,at}=k
 const {w,idx,land,shade,inlay,glass,tint,rock,deep,edge,wood,milk,gold,honey,red,sea,jade,ink,
  half,tau,sides,dot,jewel,cone,plate,flat,glow,move,span,petals,spray,mushroom,
  pine,grove,icicles,trimCloud,coral,signLight,rand}=t
 const white='#fff8da',pink='#ff8c9e',iris='#754ab6',orange='#ff8b25',ice='#8ee8ff',black='#241f41'
 const terrain=idx<2||idx===4||idx===6,late=idx>=7
 const ready=floatReady(p)
 function beam(a,b,c,u,v,h,r,col){wire(a,b,c,u,v,h,r,col)}
 function pennants(x,y,z,X,Y,Z,num){
  let last=[x,y,z]
  for(let j=1;j<=num;j++){
   const f=j/num
   const at=[x+(X-x)*f,y+(Y-y)*f-1.171*Math.sin(Math.PI*f),z+(Z-z)*f]
   beam(...last,...at,.057,ink)
   const c=j%4===0?w.bright:j%3===1?milk:j%3===2?red:gold
   if(j<num){
    if(idx===2||idx===6)signLight(at[0],at[1]-.4,at[2],j%2?red:gold)
    else if(late){
     dot(ink,at[0],at[1]-.163,at[2],.36)
     glow(c,at[0],at[1]-.395,at[2],.481)
    }else{
     part('p',c,at[0],at[1]-.343,at[2],.912,.772,.115,0,0,Math.PI)
    }
   }
   last=at
  }
 }
 function fence(x,y,z,x2,z2,h,j,col){
  for(let r=0;r<2;r++)beam(x,y+h*(r?.84:.39),z,x2,y+h*(r?.84:.39),z2,.121,col)
  for(let i=0;i<=j;i++){
   const u=x+(x2-x)*i/j,v=z+(z2-z)*i/j
   box(i%2?wood:col,u,y+h*.5,v,.191,h,.21)
   dot(gold,u,y+h,v,.234)
  }
 }
 function bamboo(x,z,h){
  for(let i=0;i<4;i++){
   cir(i%2?'#a5d53e':'#6ac338',x,(i+.507)*h/4,z,.463,.246*h,.482)
   cir('#21813c',x,(i+.928)*h/4,z,.508,.197,.516)
   if(i===0)continue
   const s=i%2?1:-1
   beam(x,i*h/4,z,x+s*.881,i*h/4+.439,z+.114,.085,wood)
   for(let j=0;j<3;j++)leaf('#399941',x+s*(.822+.264*j),i*h/4+.501+.189*j,z+.122,.276,1.127,.552,0,0,-s*(.719+.299*j))
  }
 }
 function paperHouse(x,z,y,c){
  const h=5.773
  box(w.deep,x,1.48,z,h,3.182,h*.68)
  box(c,x,3.176,z,h+.1,.224,4.086)
  for(let j=-3;j<=3;j++){
   const u=x+j*.773
   box(milk,u,1.847,z+2.023,.588,1.747,.121)
   for(let i=0;i<3;i++)box(c,u,1.374+i*.411,z+2.153,.609,.067,.153)
  }
  for(let j=0;j<8;j++){
   const u=3.264-.372*j
   const h1=y+j*.321
   box(j%2?red:c,x,h1,z,u*2.148,.398,u*1.684)
   for(const s of sides)dot(gold,x+s*u,h1+.121,z+u*.762,.312)
  }
  box(gold,x,y+3.196,z,.142,1.214,.136)
  dot(gold,x,y+3.816,z,.456)
 }
 function city(x,z,h,c){
  box(c,x,h*.5-1.342,z,3.451,h+2.716,3.345)
  box(ink,x,h+.095,z,3.499,.294,3.397)
  for(let j=0;j<Math.floor(h/1.317);j++){
   for(let i=-1;i<=1;i++)box((i+j)%3===0?glass:w.bright,x+i*.881,.866+j*1.316,z+1.669,.556,.681,.108)
  }
 }
 function candy(x,z,h,c){
  cir(milk,x,h*.5,z,.661,h,.667)
  for(let j=0;j<4;j++)cir(c,x,.597+j*h*.25,z,.685,.127*h,.691)
  orb(c,x,h,z,h*.646,h*.632,h*.506)
  for(let j=0;j<8;j++){
   const u=j*tau/8
   orb(white,x+h*.16*Math.cos(u),h+h*.162*Math.sin(u),z+h*.19,h*.29,h*.104,h*.126,0,0,u+.528)
  }
  dot(gold,x,h,z+h*.237,h*.139)
 }
 function turbine(x,y,z,r,c){
  box(wood,x,y*.476,z,.329,y,.365)
  move(x,y,z+.368,()=>{
   for(let j=0;j<5;j++)at(0,0,0,()=>{
    leaf(j%2?c:milk,r*.092,r*.297,0,.228*r,r*.568,r*.14,0,0,.39)
   },0,0,j*1.257)
   dot(gold,0,0,.07,.25*r)
  },(g,time,still)=>{g.rotation.z=still?.144:time*.814})
 }
 function rails(s){
  const x=20+s*16.612
  fence(x,.058,7.06,x,25.232,1.044,7,tint)
  fence(20+s*15.99,.052,25.914,20+s*2.042,25.914,.592,8,terrain?wood:tint)
  for(let h=0;h<6;h++){
   const z=8.219+h*3.318
   if(idx===3)coral(x+.48*s,z,h%2?2.184:1.688,h%2?pink:'#eb4d62')
   else if(idx===1)icicles(x+.51*s,z,1.287+rand(),ice)
   else if(idx===7)box(h%2?sea:pink,x,.882,z,.186,.189,2.84)
   else if(idx===8)trimCloud(x,-.319,z,2.498,h%2?glass:milk)
   else if(idx===9)jewel(red,x,.806,z,.766,1.622,.671)
   else if(idx===2)signLight(x,1.548,z,h%2?red:orange)
   else if(idx===5)orb(h%2?pink:w.bright,x,.721,z,1.132,1.164,1.094)
   else{spray(x,z,1.143);petals(x,.666,z,.716,h%2?milk:honey)}
  }
 }
 for(let s of sides)rails(s)
 box(tint,20,.368,6.392,33.014,.773,.71)
 for(let j=0;j<31;j++)box(j%2?shade:tint,4.28+1.051*j,.777,6.417,1.027,.186,.812)
 switch(idx){
 case 0:
  // A woodland story stage with shelves carved in the bark and reading lamps.
  for(let j=0;j<12;j++)grove(-1.22+j*3.923,-.911,5.447+(j%3)*1.242,j%2?'#357f41':'#5dba43')
  for(let s of sides){
   const x=20+s*10.553
   grove(x,3.125,8.41,'#58be55')
   box(wood,x,2.57,4.686,5.847,4.644,.862)
   for(let j=0;j<3;j++){
    box('#662d25',x,.723+j*1.211,5.325,5.958,.218,.89)
    for(let i=0;i<13;i++){
     const u=x-2.45+i*.407,h=.681+.334*rand()
     box([jade,tint,red,'#4276b0',gold][(j*2+i)%5],u,.837+j*1.215+h*.5,5.243,.386,h,.578)
     box(white,u,1.158+j*1.216,5.543,.196,.072,.083)
    }
   }
   box(wood,x,4.441,5.167,6.178,.279,1.704)
   signLight(x+3.225*s,3.616,5.074,gold)
   for(let k=0;k<5;k++)mushroom(2.94+(s===1?34.27:-.46),7.3+k*3.648,k%2?1.776:1.083,red)
  }
  break
 case 1:
  // Six deep-blue ice sails and a stepped observatory with snow caps.
  for(let j=0;j<13;j++){
   const x=-2.59+3.873*j,h=3.283+rand()*5.882
   cone(j%2?ice:rock,x,h*.5,-.331,6.667,h+2.68,6.657)
   cone(milk,x,h*.899,-.332,3.043,h*.487+1.601,3.016)
  }
  for(let s of sides){
   const x=20+11.37*s
   for(let j=-2;j<=2;j++){
    const h=4.858-1.156*Math.abs(j),u=x+j*1.866
    part('t',tint,u,h*.44,4.11,2.125,h+1.005,2.354)
    cone(ice,u,h+.335,4.11,2.236,2.653,2.467)
    orb(milk,u,h+1.519,4.109,.658,.587,.698)
    jewel(glass,u,h*.691,5.308,.722,1.231,.131)
   }
   for(let j=0;j<4;j++)pine(20+s*18.845,j*5.11+4,4.161+rand()*2.446,milk)
  }
  break
 case 2:
  for(let j=-1;j<8;j++)city(3.825+j*5.212,-2.116,3.71+(j%3)*1.762,w.roof)
  for(let s of sides){
   paperHouse(20+11.071*s,2.688,3.341,jade)
   for(let j=0;j<5;j++)signLight(20+s*(7.688+1.719*j),3.46,5.794,j%2?gold:red)
   for(let j=0;j<3;j++)paperHouse(20+s*21.471,8.052+6.145*j,3.371,'#486193')
  }
  break
 case 3:
  for(let j=0;j<21;j++){
   const x=-2.734+j*2.346
   leaf(j%2?tint:edge,x,.261,2.146,3.974,3.052,3.64)
   coral(x,3.477,2.443+rand()*2.382,j%3?pink:'#ef5263')
  }
  for(let s of sides){
   const x=20+s*10.63
   for(let j=-4;j<=4;j++)orb(j%2?pink:glass,x+1.036*j,2.071,3.599,1.949,5.853,1.399,0,0,-j*.349)
   orb(tint,x,.659,4.126,7.783,1.418,4.533)
   dot(milk,x,1.898,4.451,3.121)
   for(let j=0;j<6;j++){
    const u=20+s*18.76,z=5.681+3.671*j
    dot(j%2?sea:ice,u,.145,z,.887)
    dot(milk,u-.14,.342,z+.323,.221)
   }
  }
  break
 case 4:
  // A railway depot and two water towers, with leaves below the trestle.
  for(let j=0;j<13;j++)grove(-3.344+3.899*j,1.037,5.186+rand()*4.62,[red,orange,gold][j%3])
  for(let s of sides){
   const x=20+10.946*s
   for(let u of sides){
    box(wood,x+1.367*u,1.445,4.041,.323,3.488,.323)
    beam(x+u*1.399,.534,4.05,x-u*1.432,3.016,4.034,.21,wood)
   }
   cir(tint,x,4.551,4.022,4.044,3.066,4.054)
   for(const y of [3.322,5.677])cir(ink,x,y,4.023,4.192,.373,4.204)
   cone(w.roof,x,6.512,4.027,4.894,1.497,4.84)
   plate(milk,x,4.661,6.025,1.61)
   plate('#546e85',x,4.661,6.174,1.274)
   dot(gold,x,4.668,6.232,.496)
   for(let j=0;j<5;j++)grove(20+s*19.375,j*5.074+5.377,2.451+rand()*2.276,j%2?red:orange)
  }
  break
 case 5:
  for(let j=0;j<19;j++)orb(j%2?glass:pink,-2.143+2.374*j,.815,.48,5.237,4.921,5.198)
  for(let s of sides){
   const x=20+10.795*s
   for(let j=-2;j<=2;j++){
    const u=x+j*1.82,h=3.817-Math.abs(j)*.731
    cir(j%2?pink:orange,u,h*.5,3.855,2.997,h+.124,2.977)
    dot(milk,u,h,3.853,2.996)
    dot(red,u,h+1.394,3.853,.641)
    plate('#4e2734',u,h*.715,5.307,.739)
   }
   for(let j=0;j<5;j++)candy(20+s*18.363,6.315+j*4.279,j%2?3.119:4.07,j%2?pink:sea)
  }
  break
 case 6:
  for(let j=0;j<16;j++)bamboo(j*2.739-.941,1.971,2.12+rand()*5.043)
  for(let s of sides){
   const x=20+11.202*s
   paperHouse(x,2.768,3.21,jade)
   for(let j=0;j<4;j++)bamboo(20+s*18.169,6.891+j*5.016,3.236+rand()*1.035)
   for(let j=0;j<5;j++)orb(edge,x+1.239*(j-2),.934,5.96,1.663,1.191,1.186)
  }
  break
 case 7:
  for(let j=0;j<15;j++)city(-5.082+j*3.615,-1.414,3.11+rand()*5.906,j%2?tint:ink)
  for(let s of sides){
   const x=20+10.471*s
   box(ink,x,2.568,4.92,8.348,4.34,.566)
   for(let j=0;j<12;j++){
    const h=.531+rand()*2.983
    for(let q=0;q<Math.ceil(h/.556);q++)box(q>4?pink:q>3?gold:sea,x-3.677+j*.671,1.17+q*.554,5.229,.471,.428,.122)
   }
   for(let j=0;j<5;j++){
    const x=20+s*17.993,z=7.236+j*4.049
    box(black,x,.866,z,1.527,2.778,1.365)
    plate(ink,x,1.525,z+.636,.906)
    plate(j%2?pink:sea,x,1.525,z+.744,.731)
    plate(ink,x,1.515,z+.857,.509)
   }
  }
  break
 case 8:
  for(let j=0;j<19;j++){
   trimCloud(-5.272+j*3.343,1.617+rand()*2.233,1.233,3.1+rand()*1.456,j%2?glass:milk)
   jewel(honey,j*2.642-3.137,4+rand()*3.262,2.027,.426,.826,.344)
  }
  for(let s of sides){
   for(let j=0;j<4;j++)trimCloud(20+s*18.239,-1.192,8.647+j*4.256,3.976,milk)
   turbine(20+11.41*s,4.033,4,6.497,iris)
   turbine(20+15.41*s,2.382,4.71,3.237,pink)
  }
  break
 case 9:
  for(let j=0;j<16;j++){
   const x=-2.244+2.93*j,h=3.56+rand()*3.982
   cir(j%2?t.rock:deep,x,h*.5-.51,1.115,4.335,h+1.36,4.198)
   cir(tint,x,h+.174,1.115,4.53,.513,4.299)
  }
  for(let s of sides){
   const x=20+s*11.166
   box(ink,x,1.882,4.584,6.457,3.874,2.434)
   for(let j=-2;j<=2;j++)box(ink,x+j*1.382,4.011,4.611,.979,1.357,2.339)
   for(let j=-1;j<=1;j++){
    const u=x+j*1.915
    box(red,u,1.482,5.817,1.224,1.833,.197)
    plate(red,u,2.279,5.828,1.226)
    jewel(gold,u,1.543,5.976,.808,1.556,.277)
    jewel(honey,u,1.437,6.077,.346,.931,.186)
   }
   for(let j=0;j<5;j++)icicles(20+s*18.312,j*4.055+6.763,2.313+rand(),orange)
  }
  break
 }
 for(const s of sides){
  const x=20+15.223*s
  for(const u of [x,20+s*5.62]){
   cir(wood,u,3.271,6.527,.264,6.617,.264)
   dot(gold,u,6.578,6.527,.494)
  }
  pennants(x,6.445,6.527,20+s*5.62,6.445,6.527,8)
 }
 // Five lamps at the rear count the same jobs as the little shelf lights.
 for(let j=0;j<5;j++){
  const x=20+(j-2)*1.766
  const lit=floatParts(p)[j]!=='0'
  box(ink,x,4.331,3.585,.153,8.316,.174)
  plate(wood,x,7.866,3.586,1.468,1.467,.187)
  plate(gold,x,7.866,3.669,1.327,1.325,.169)
  plate(lit?gold:ink,x,7.866,3.772,1.121,1.12,.133)
  for(let r=0;r<5;r++)at(x,7.856,3.885,()=>cone(lit?milk:tint,0,.19,0,.451,.579,.139),0,0,r*tau/5)
  if(ready)glow('#defffd',x-.15,8.153,3.971,.116)
 }
}
