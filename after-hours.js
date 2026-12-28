// Night lanterns hang on brackets, lintels or on the distant rail. Keep
// every path clear and the bases of the doors visible. The small lantern
// figures are mounted at the same height as the lamp on their island map.
function islandLantern(k,i,tint=0){
 const {part,at,box,cir,wire,orb}=k,red='#fa4349',gold='#ffb12d',cream='#fff297'
 const pale='#fffde5',ink='#54273d',teal='#57f4ca',pink='#fc8ac0',navy='#31235c'
 const hue=['#c5ff6b','#72e9ff','#ff6847','#63e9ee','#ff934a','#ff8fb1','#79febb','#72f8ff','#eac9ff','#ffaa43'][i]
 const bright=col=>tint?'#ffe0a1':col
 const dot=(c,x,y,z,w,h=w,d=w)=>part('su',c,x,y,z,w,h,d)
 const ball=(c,x,y,z,w,h=w,d=w)=>orb(c,x,y,z,w,h,d)
 const disc=(c,x,y,z,w,h=w)=>part('cu',c,x,y,z,w,.036,h,1.571)
 const tile=(c,x,y,z,w,h,d=.069,angle=0)=>part('bu',c,x,y,z,w,h,d,0,0,angle)
 const pair=fn=>{for(const s of [-1,1])fn(s)}
 const gem=(c,x,y,z,w,h)=>part('ou',c,x,y,z,w,h,.41)
 const blush=(r,y,z)=>{
  pair(s=>{
   ball(ink,r*s,y,z,.079,.128,.057)
   dot(pink,1.42*r*s,y-.067,z-.03,.115,.061,.039)
  })
  tile(ink,0,y-.061,z+.014,.083,.033,.027)
 }
 const daisy=(x,y,z,size,c)=>at(x,y,z,()=>{
  for(let n=0;n<5;n++)at(0,0,0,()=>dot(c,0,.163,0,.208,.322,.111),0,0,n*1.2566)
  dot(cream,0,0,.074,.17)
 },0,0,0,size)
 switch(i){
 case 0: // A firefly in a cap, tip of the abdomen aglow
  pair(s=>orb('#75b5b1',s*.284,.052,-.028,.477,.728,.26,0,0,s*.64))
  ball(ink,0,.144,.013,.523,.693,.436)
  dot(bright(hue),0,-.157,.093,.563,.582,.472)
  ball('#764340',0,.35,0,.553,.427,.431)
  pair(s=>{
   wire(s*.117,.421,0,s*.252,.703,0,.038,ink)
   dot(cream,s*.252,.703,0,.114)
   dot(pale,s*.114,.351,.206,.056,.071,.039)
  })
  break
 case 1: // Carved ice star
  for(let j=0;j<6;j++)at(0,0,0,()=>{
   tile(hue,0,.331,0,.081,.529)
   pair(s=>tile(pale,s*.086,.371,.047,.181,.066,.061,s*.831))
   dot(cream,0,.58,.024,.116)
  },0,0,j*1.0472)
  dot(bright(hue),0,0,.065,.616,.629,.427)
  blush(.133,.015,.263)
  break
 case 2: // Red paper lantern with a gold knot
  dot(bright(red),0,.054,0,.971,.914,.955)
  for(let j=-2;j<=2;j++)part('cu',j?gold:cream,0,.054+.167*j,0,.982-.071*j*j,.037,.982-.071*j*j)
  for(const s of [-1,1]){
   cir(ink,0,.05+.426*s,0,.572,.104,.566)
   part('cu',gold,0,.05+.446*s,0,.608,.046,.612)
  }
  daisy(0,.041,.476,.991,cream)
  for(let j=-1;j<=1;j++)tile(gold,j*.101,-.579,0,.058,.266)
  break
 case 3: // Floating jellyfish
  dot(bright(hue),0,.191,0,.868,.766,.836)
  for(let j=-2;j<=2;j++){
   dot(pale,j*.173,-.026,.024,.213,.19,.604)
   for(let l=0;l<4-j%2;l++)dot(l%2?pink:teal,.167*j+.05*Math.sin(j+l*1.57),-.163-l*.094,.047,.083,.157,.111)
  }
  blush(.179,.204,.398);dot(pale,-.218,.369,.269,.097)
  break
 case 4: // Pressed maple leaf
  for(let j=-2;j<=2;j++)at(0,-.191,0,()=>{
   gem(j%2?gold:bright(hue),0,.401,0,.302,.761-.051*Math.abs(j))
   tile(cream,0,.291,.174,.033,.597)
  },0,0,j*.817)
  tile(gold,0,-.361,0,.069,.436)
  break
 case 5: // Ribbon cherries
  pair(s=>{
   wire(0,.364,0,s*.26,-.079,0,.069,ink)
   dot(s===1?bright(hue):bright(red),s*.253,-.104,0,.54,.539,.537)
   dot(cream,s*.253-.091,.029,.217,.104,.132,.055)
   orb('#56dc78',.177*s,.354,0,.483,.241,.191,0,0,s*.632)
  })
  dot(cream,0,.419,.131,.144)
  break
 case 6: // Bamboo cub
  pair(s=>ball(ink,.317*s,.339,0,.353))
  dot(pale,0,.052,0,.956,.82,.696)
  pair(s=>{
   orb(ink,.198*s,.101,.294,.222,.272,.131,0,0,.411*s)
   dot(pale,.191*s,.139,.359,.083)
  })
  ball(ink,0,-.033,.351,.117,.069,.049)
  daisy(.32,.346,.172,.631,teal)
  dot(teal,0,-.373,0,.291)
  break
 case 7: // Robot puppy screen
  pair(s=>box(navy,.433*s,.136,0,.251,.537,.418,0,0,.415*s))
  tile(bright(hue),0,.039,0,.931,.758,.53)
  tile(navy,0,.052,.262,.816,.629,.04)
  pair(s=>tile(hue,s*.177,.108,.291,.089,.15))
  tile(pink,0,-.041,.29,.129,.119,.071,.785)
  tile(teal,0,.472,0,.053,.321)
  dot(pink,0,.675,0,.165)
  break
 case 8: // Moon with three stars
  for(let n=0;n<11;n++)at(.026,.121,0,()=>dot(bright(cream),0,-.372,0,.385-.021*n,.31,.274),0,0,-1.741+n*.287)
  for(const [x,y,z,r] of [[.13,.22,.096,.342],[.427,.383,0,.181],[.461,-.374,0,.172]]){
   gem(hue,x,y,z,r*.36,r);gem(pale,x,y,z+.019,r,r*.36)
  }
  break
 case 9: // Dragon with illuminated horns
  pair(s=>{
   part('p',gold,.222*s,.454,0,.185,.531,.226,0,0,-s*.454)
   dot(bright(red),.34*s,.189,-.023,.459,.293,.261)
  })
  dot(bright(hue),0,.024,0,.891,.783,.719)
  blush(.178,.128,.337)
  dot(cream,0,-.133,.311,.59,.32,.272)
  pair(s=>ball(ink,.104*s,-.104,.45,.045))
  break
 }
}

// The hotel, street, trail and festival all share the same motif.
function eveningScene(k,w,r,phase){
 if(!phase)return
 const {at,part,wire,cir,orb}=k
 const i=w.d-6,navy='#4c2a4b',gold='#faad32',cream='#fff7bd'
 const pearl=(u,v,h,size,c=cream)=>part('su',c,u,v,h,size,size,size)
 const lamp=(x,y,z,size)=>{
  wire(x,y+.41*size,z,x,y+1.19*size,z,.062,navy)
  cir(gold,x,y+1.12*size,z,.278*size,.117,.244*size)
  at(x,y,z,()=>islandLantern(k,i),0,.054,0,size)
 }
 function garland(x,y,z,width,count,drop){
  const atX=n=>x+(n/count-.5)*width
  const atY=n=>y-drop*Math.sin(Math.PI*n/count)
  for(let n=0;n<=count;n++){
   const u=atX(n),v=atY(n)
   if(n<count)wire(u,v,z,atX(n+1),atY(n+1),z,.043,navy)
   if(n>0&&n<count){
    wire(u,v,z,u,v-.177,z,.033,navy)
    pearl(u,v-.178,z,n%3?.152:.222,[w.bright,cream,'#ffa448','#8bf9f5',cream][n%5])
   }
  }
 }
 if(!r){
  k.shield(0,0,0,0,()=>{
   for(const b of w.rooms){
    const h=b.j===1?4.68:3.57,span=b.w*.415
    for(const s of [-1,1]){
     const x=b.x+s*span
     wire(x,h+.154,b.z-.123,x,h+.154,b.z+1.177,.116,navy)
     lamp(x,h-.833,b.z+1.031,.832)
    }
    garland(b.x,h+.268,b.z+.893,span*2,10,.334)
   }
  })
  for(const s of [-1,1]){
   for(let n=0;n<4;n++){
    // Leave the floats of the 12.69 m seaplane and the different
    // overhangs of the ten ferries at 32.86 m a clear berth.
    const [x,v]=(s===1?[[24.33,29.48],[26.52,30.21],[38.89,28.53],[39.94,26.26]]:
     [[15.97,31.97],[9.37,31.88],[7.23,29.51],[5.08,28.22]])[n]
    cir(navy,x,-.489,v,1.14,.258,.692)
    part('tu',n%2?gold:w.roof,x,-.238,v,1.111,.372,.641,Math.PI)
    pearl(x,.086,v,.515,cream)
    pearl(x,.302,v,.241,gold)
    const gleam=()=>{
     // Bands of light broken by ripples. The far strips are dimmer.
     for(let j=0;j<6;j++){
      const tx=(j%2?.089:-.129)*(1+j*.179)
      const nudge=Math.sin(j*1.44+n)*.097
      part('bu',['#ffa458','#fff497','#ffd165','#ffb174','#d27f75','#816797'][j],
        tx+nudge,0,.519+j*.237,1.198-j*.145,.024,.158)
     }
    }
    if(k.pivotAt)k.pivotAt(x,-.543,v,gleam,(g,time,calm)=>{
     g.position.x=x+(calm?0:.135*Math.sin(time*2.26+x))
     g.position.z=v+(calm?0:.086*Math.cos(time*2.94+v))
     g.rotation.y=calm?0:.103*Math.cos(time*1.838+x)
    })
    else at(x,-.543,v,gleam)
   }
  }
 }else if(r.float){
  for(const s of [-1,1]){
   garland(20+9.693*s,5.385,6.635,7.231,9,.714)
   lamp(20+13.258*s,4.324,6.681,1.009)
  }
 }else if(outdoor(r.id)){
  for(const s of [-1,1]){
   const x=yardAt(w.d).gate+2.744*s
   const z=6.121
   cir(navy,x,2.257,z,.143,4.587,.152)
   pearl(x,4.592,z,.307,gold)
   lamp(x,3.441,z,.83)
   for(const h of [9.63,14.56,21.615]){
    const u=s<0?4.073:35.927
    cir(navy,u,.947,h,.116,2.032,.119)
    pearl(u,2.015,h,.513)
    pearl(u,2.295,h,.166,gold)
   }
  }
 }else{
  for(const s of [-1,1]){
   const x=20+7.49*s
   lamp(x,4.52,10.891,.877)
   garland(20+4.479*s,5.499,10.811,6.073,9,.333)
  }
 }
}
