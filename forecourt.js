// Pavement lives below the feet. The two views share every line, including
// the play markings and narrow paths. No decorative piece can block a door.
function islandBrooks(k,w){
 const {box,cir,leaf,orb}=k
 const stops=brooks[w.id]
 const bamboo=w.id==='bamboo'
 const water=bamboo?['#629975','#f8de9e','#239d9c','#36cbc4']:['#52ae78','#fbe597','#239bb7','#43d6df']
 for(let i=1;i<stops.length;i++){
  const a=stops[i-1][0],b=stops[i][0],n=Math.ceil((b-a)/.99)
  for(let j=0;j<n;j++){
   const z=a+(b-a)*j/n,v=z+(b-a)/n,x=brookX(w,z),u=brookX(w,v)
   const yaw=Math.atan2(u-x,v-z),span=Math.hypot(u-x,v-z)
   water.forEach((c,g)=>{
    const width=[2.66,2.36,1.96,1.69][g],h=.076+g*.009
    box(c,(x+u)/2,h,(z+v)/2,width,.007,span+.012,0,yaw)
    if(i!==1||j)cir(c,x,h,z,width,.007,width)
   })
  }
 }
 for(let i=0;i<37;i++){
  const z=.36+i*.68,x=brookX(w,z)
  if(z>14.3&&z<19.58)continue
  box(i%3?'#8defec':'#fff9d6',x+Math.sin(i*7.86)*.437,.116,z,.26+i%4*.09,.016,.088,0,.18*Math.sin(z))
  if(!S.detail)continue
  if(i%6===1){
   const s=i%12===1?1:-1
   for(let j=0;j<3;j++){
    leaf(j===1?'#a9d740':'#4aaa66',x+s*(.985+.06*j),.221,z+(j-1)*.15,.115,.57,.196,(j-1)*.36,.31,-s*.43)
   }
  }else if(i%7===2){
   const u=x+.29*Math.sin(i)
   orb('#e67135',u,.117,z,.273,.025,.427)
   for(const s of [-1,1])leaf('#f98b3d',u+s*.056,.121,z-.222,.111,.021,.198,0,-s*.54)
   orb('#ffead5',u,.132,z+.044,.24,.014,.118)
  }
 }
}

function islandSquare(k,w,edge){
 const {d,floor,rooms}=w,{cir,box}=k
 const tau=Math.PI*2,sides=[-1,1]
 const dark=['#80ba59','#72bcde','#dd914e','#4dbfbc','#b56737','#ec9164','#66ae68','#626199','#9584d2','#995467'][d-6]
 const warm='#fff5cc',cream='#fffdf2',lights=S.detail
 // Keep etched lines and inlays to distinct levels, including intersections.
 const oval=(c,x,z,a,b=a,y=.018,yaw=0)=>cir(c,x,y,z,a,.006,b,0,yaw)
 const slab=(c,x,z,a,b,y=.025,yaw=0)=>box(c,x,y,z,a,.006,b,0,yaw)
 const line=(c,x,z,u,v,r=.112,y=.046)=>slab(c,(x+u)*.5,(z+v)*.5,r,Math.hypot(x-u,z-v)+r*.5,y,Math.atan2(u-x,v-z))
 const bead=(c,x,z,size=.24,y=.052)=>slab(c,x,z,size,size,y,.785)
 function cut(c,x,z,a,b,u,y){
  slab(c,x,z,a-2*u,b,y)
  slab(c,x,z,a,b-2*u,y)
  for(const s of sides)for(const t of sides)slab(c,x+s*(a*.5-u),z+t*(b*.5-u),u*1.414,u*1.414,y,.785)
 }
 function loop(c,x,z,a,b,span=1,phase=0,y=.042){
  const n=Math.ceil(42*span)
  let u,v
  for(let j=0;j<=n;j++){
   const t=phase+tau*span*j/n,h=x+a*Math.sin(t),g=z+b*Math.cos(t)
   if(j)line(c,h,g,u,v,.092,y)
   u=h;v=g
  }
 }
 function petals(c,x,z,dia,h=.041,angle=0){
  for(let j=0;j<5;j++){
   const a=angle+tau*j/5
   oval(c,x+dia*.314*Math.sin(a),z+dia*.314*Math.cos(a),dia*.351,dia*.537,h,a)
  }
  oval('#ffc75e',x,z,dia*.353,dia*.353,h+.008)
 }
 function cross(c,x,z,s=1,h=.044){
  for(const a of [0,Math.PI/2])slab(c,x,z,.173*s,1.058*s,h,a)
  bead(c,x,z,.347*s,h)
 }
 // Door aprons and the pier neck always meet the hard ground, allowing
 // rooms to keep different street setbacks and entrance widths.
 slab(floor,20,23,5.67,7.54,.019)
 for(const r of rooms){
  const width=r.j===1?6.33:4.81
  slab(floor,r.x,(r.z+17)/2,width,17-r.z,.021)
  if([8,10,13,15].includes(d))cut(floor,r.x,r.z+1.02,width+1.33,5.47,1.11,.023)
  else oval(floor,r.x,r.z+.92,width+1.71,5.47,.023)
 }
 if(d===6){
  // Two sunny glades, a worn walk through each, and a wildflower meadow.
  for(const [x,z,a,b] of [[9.33,16.32,12.61,10.02],[24.47,16.26,22.62,12.76],[19.76,18.19,11.84,11.19],[31.32,16.7,11.4,8.64]]){
   oval('#abd85e',x,z,a+.76,b+.69,.009)
   oval(floor,x,z,a,b,.017)
  }
  for(let i=0;i<26;i++){
   const x=2.86+i*1.363,z=17+.356*Math.sin(x*.49)
   oval(floor,x,z,2.93,3.55+Math.cos(i)*.35,.023)
  }
  if(lights){
   for(const r of rooms)for(let j=0;j<4;j++){
    const x=r.x+.27*Math.sin(j*3.4),z=r.z+1.224+j*.82
    oval('#b4d976',x,z,1.585-j*.107,.735,.032,.157*Math.cos(j))
    oval('#f3eeaf',x,z-.079,1.555-j*.107,.695,.037,.157*Math.cos(j))
   }
   for(const [x,z] of [[5.3,19.35],[9.2,21.02],[16.47,12.65],[23.22,21.65],[27.7,13.51],[32,20.17],[34.54,19.65],[5.14,14.05],[15.96,22.58],[27.92,21.52]]){
    petals(Math.round(x)%3?'#fcffd4':'#fbb3b3',x,z,.65)
    for(const s of sides)oval('#a4cf64',x+s*.475,z+s*.29,.24,.505,.04,.883)
   }
   // A stamped raccoon trail leads down to the river.
   for(let j=0;j<10;j++){
    const x=7.07+j*.5,z=18.91+.188*(j%2)+.27*Math.sin(j*.78)
    oval('#bfce76',x,z,.226,.304,.038)
    for(let n=-1;n<=1;n++)oval('#bfce76',x+.145,z+n*.103,.116,.091,.038)
   }
  }
 }else if(d===7){
  // Blue ice, scalloped snow banks and two crossing skate traces.
  oval(dark,20,17.31,34.46,14.49,.01)
  oval(cream,20,17.31,34.28,14.21,.015)
  oval('#b8e7fb',20,17.31,33.36,13.39,.024)
  slab('#b8e7fb',20,17,36,3.08,.024)
  if(lights){
   for(let j=0;j<22;j++){
    const a=tau*j/22,x=20+16.81*Math.sin(a),z=17.31+6.74*Math.cos(a)
    if(Math.abs(x-20)<4.5||z<13.97||Math.abs(z-17)<2)continue
    oval('#f7fcff',x,z,2.124+Math.cos(j*.83),.96,.028)
   }
   for(const s of sides){
    loop('#ecfaff',20+s*9.18,17.22,5.23,2.946,.812,s*.75,.035)
    loop('#d2f6ff',20+s*9.18,17.22,5.018,2.81,.69,s*.75+.2,.04)
    loop('#e7faff',20+s*8.61,15.78,2.432,2.137,.91,-1.4*s,.04)
    for(let i=0;i<5;i++)cross(i%2?'#88cff2':cream,20+s*(5.63+i*2.36),15.81+2.795*Math.sin(i*2.35+.44*s),.52+i%2*.26)
   }
   for(let j=0;j<13;j++){
    const x=31.71-.65*j,z=22.77-j*.123+.279*(j%2)
    oval('#92cae9',x,z,.368,.236,.041,j%2?.051:-.4)
   }
  }
 }else if(d===8){
  // Staggered bricks span Lantern Quay. Small square holes in the four
  // round brass inlays recall the little coins on festival red strings.
  cut('#bc6d43',20,16.92,32.78,12.64,2.71,.011)
  cut('#ffe79d',20,16.92,32.43,12.28,2.57,.014)
  cut('#eba95e',20,16.92,31.91,11.73,2.41,.024)
  slab('#ffdb94',20,17,36,3.24,.026)
  if(lights){
   for(let i=-3;i<=3;i++)for(let j=-5;j<=5;j++){
    const u=j*2.58+(i%2)*.68
    if(Math.abs(u)>11.75&&Math.abs(i)===3)continue
    slab(['#ffd792','#ffdc9d','#ffdf98'][Math.abs(i*7+j)%3],20+u,17+i*1.59,2.508,1.512,.033)
   }
   for(const t of sides){
    for(const s of sides){
     const x=20+s*10.25,z=17+t*3.655
     oval('#df7845',x,z,1.406,1.406,.041)
     oval('#ffe689',x,z,1.174,1.174,.047)
     slab('#df7845',x,z,.517,.516,.054)
     for(const h of [-1,1])line('#e58950',x+h*.615,z,x+h*3.015,z,.127)
    }
   }
  }
 }else if(d===9){
  // Wet shingle, foam and shallow curves around the lagoon.
  for(const [x,z,a,b] of [[8.81,16.44,12.73,10.51],[20.75,16.47,21.93,14.28],[31.72,16.02,10.52,9.97]]){
   oval('#fff9d1',x,z,a+.96,b+1.16,.01)
   oval('#93ddd0',x,z,a+.39,b+.52,.013)
   oval(floor,x,z,a,b,.024)
  }
  slab(floor,20,17,36,3.24,.024)
  if(lights){
   for(const s of sides){
    for(let j=0;j<7;j++){
     const x=20+s*(5.19+j*1.677),z=19.97+.894*Math.cos(j*.86)
     oval('#ebfff1',x,z,1.219,.488,.036)
     oval('#b1eedb',x+.382,z+.197,.857,.322,.042)
    }
    for(let j=0;j<3;j++){
     const x=20+s*(7.1+3.166*j),z=15.198+2.104*Math.sin(j*1.745+s)
     for(let i=-2;i<=2;i++){
      const a=i*.507
      line('#73d6c1',x,z,x+.814*Math.sin(a),z-.814*Math.cos(a),.135)
     }
     oval('#fff6b6',x,z,.425,.429,.049)
    }
   }
   for(let j=0;j<25;j++){
    const x=5.27+(j*9.71)%29,z=12.94+(j*5.09)%7.13
    if(Math.abs(x-20)>4.71)for(const i of [0,1])oval(i?warm:'#85d8c6',x,z,.278-i*.135,.282-i*.131,.039+i*.008)
   }
  }
 }else if(d===10){
  // Warm station boards. The cream line breaks for the marked crossings.
  slab('#b47349',20,16.37,33.28,11.52,.01)
  slab('#e3a56a',20,16.33,32.92,11.25,.024)
  slab(floor,20,17.08,36,3.02,.026)
  for(let j=0;j<13;j++){
   const z=11.24+j*.84
   slab(['#ffd796','#ffcf86','#ffd08e','#ffda96'][j%4],20,z,32.68,.769,.031)
   if(lights)for(let i=-2;i<3;i++){
    const x=20+i*6.7+(j%4-1.5)*1.39
    slab('#e7a263',x,z,.081,.794,.036)
    for(let s of sides)oval('#dca262',x+s*.224,z,.105,.105,.043)
   }
  }
  for(const s of sides){
   for(let i=0;i<11;i++)slab(warm,20+s*(3.83+i*1.138),19.518,.826,.183,.043)
   for(let j=-2;j<=2;j++)slab('#ffe3a4',20+s*11.56+j*.417,20.72,.36,2.138,.085)
   if(lights){
    for(let j=0;j<3;j++){
     const x=20+s*(6.23+j*.867)
     for(const q of sides)line('#fff3b1',x,17,x-.502*s,17+q*.658,.191,.04)
    }
    for(const [j,[u,z]] of [[12.71,15.11],[9.16,18.67],[6.05,13.51],[14.83,18.61],[5.55,21.36]].entries()){
     const x=20+s*u,c=j%2?'#ec995a':'#edaf44'
     for(let i=-2;i<=2;i++)bead(c,x+i*.156,z-.239+.056*i*i,.347-Math.abs(i)*.057)
     line(c,x,z,x+s*.086,z+.267,.097)
    }
   }
  }
 }else if(d===11){
  // A fluted sugar-cookie path with a fine icing border on its lip.
  for(let j=0;j<30;j++){
   const a=tau*j/30
   for(let i=0;i<2;i++)oval(i?'#fff3d0':'#da8b54',20+14.26*Math.sin(a),17.12+5.29*Math.cos(a),4.09-i*.36,3.141-i*.36,.011+i*.004)
  }
  oval('#fff3d0',20,17.11,29.08,11.11,.015)
  oval('#ffb88d',20,17.13,29.96,11.78,.026)
  oval(floor,20,17.127,29.436,11.276,.031)
  slab(floor,20,17,36,3.16,.031)
  if(lights)for(let i=0;i<36;i++){
   const a=tau*i/36,x=20+13.45*Math.sin(a),z=17.13+5.07*Math.cos(a)
   if(Math.abs(x-20)<3.5||Math.abs(z-17)<1.5)continue
   oval('#fffef1',x,z,.767,.73,.04)
   const sprinkles=['#ee9685','#a5dac0','#f6af54','#df99c8','#e1bcf8']
   for(let j=0;j<2;j++)slab(sprinkles[(i+j*2)%5],x+.141-.226*j,z+.062*j,.115,.394,.047,j*.75-i*.911)
  }
 }else if(d===12){
  // The nursery has a gravel court with raked circular beds and a row of
  // stepping stones. Leaf-green bamboo sleepers mark the raised footpath.
  for(const [x,z,a,b] of [[9.74,16.99,12.14,10.24],[19.13,16.92,13.64,13.57],[31.44,16.53,10.97,10.18]]){
   oval('#80c076',x,z,a+.469,b+.494,.011)
   oval(floor,x,z,a,b,.016)
  }
  slab(floor,20,17,36,3.41,.021)
  for(const [x,z] of [[11.94,14.2],[8.14,18.62],[30.21,18.7]]){
   for(let i=0;i<6;i++)oval(i%2?'#dce9a7':'#c6db8e',x,z,5.28-i*.708,4.94-i*.644,.025+.0024*i)
   for(let i=-1;i<=1;i++)slab('#9ac06a',x+i*.28,z+.094*i*i,.236,.516,.049,i*.89)
  }
  for(let i=0;i<22;i++){
   const x=3.84+i*1.509,z=16.989+.352*Math.cos(i*1.51)
   if(Math.abs(x-20)<4.791||Math.abs(x-26)<1.21)continue
   const angle=Math.cos(i)*.261
   oval('#7fb483',x,z,1.49,1.623,.043,angle)
   oval(i%3?'#e0e8b6':'#ecf1cc',x,z-.097,1.448,1.433,.048,angle)
  }
  for(const r of rooms)for(let i=0;i<4;i++){
   const z=r.z+1.313+i*.458
   slab('#93c36c',r.x,z,3.019,.401,.037)
   slab('#cce58b',r.x,z,2.942,.241,.044)
   if(lights)for(const s of sides)slab('#6d9a5c',r.x+s,z,.131,.369,.047)
  }
 }else if(d===13){
  // Two circuits leave the sides of the central socket and turn towards
  // the lab and school. These are paving, not separate hit targets.
  cut('#513f81',20,16.92,34.14,13.26,3.43,.013)
  cut('#97f5ee',20,16.92,33.84,12.81,3.25,.016)
  cut('#7773bb',20,16.92,33.26,12.28,3.11,.024)
  cut(floor,20,16.92,32.54,11.57,2.95,.029)
  slab(floor,20,17,36,2.83,.029)
  for(let s of sides){
   const c=s>0?'#ffaacb':'#8beae6'
   for(let j=-1;j<=1;j++){
    const points=[[3.74,16.87+j*1.11],[7.28-j*.64,16.87+j*1.11],[9.41-j*.64,14.74+j*1.11],[11.896-j*.562,14.74+j*1.11]]
    for(let i=1;i<4;i++){
     const [u,v]=points[i-1],[x,z]=points[i]
     line('#7164ac',20+s*u,v,20+s*x,z,.349,.036)
     line(c,20+s*u,v,20+s*x,z,.153,.043)
    }
    const [x,z]=points[3]
    for(let i=0;i<2;i++)oval(i?c:'#655fa7',20+s*x,z,.887-i*.295,.887-i*.295,.042+i*.006)
   }
   if(lights)for(let i=0;i<9;i++)slab(i%3?c:warm,20+s*(4.86+i*.997),20.487,.496,.667,.038,.395*s)
  }
 }else if(d===14){
  // Sky paths billow out over the lavender turf. A different stitched
  // constellation sits on either side of the central moon.
  const clouds=[[8.19,14.88,8.58],[12.3,17.56,9.36],[16.73,15.49,12],[22.42,16.98,13.67],[29.89,15.61,10.41],[33.75,17,6.34],[20,20.11,9.98]]
  for(let i=0;i<3;i++)for(const [x,z,a] of clouds){
   const n=(2-i)*.84
   oval([dark,'#fff8ff',floor][i],x,z,a+n,.858*a+n,.011+.007*i)
  }
  slab(floor,20,17,36,3.149,.025)
  for(const [j,points] of [
   [[6.36,16.51],[9.7,17.27],[11.64,16.19],[13.81,16.81],[12.02,19.02],[9.7,17.27]],
   [[25.25,15.93],[27.63,14.74],[29.04,17.26],[32.84,16.68],[30.22,18.18],[30.68,20.21]]].entries()){
   for(let i=0;i<points.length;i++){
    const [x,z]=points[i]
    if(i)line('#aca5df',...points[i-1],x,z,.129,.032)
    cross(cream,x,z,.962+(i%2)*.378)
    bead(j?'#f6b651':'#e9a2d9',x,z,.304,.052)
   }
  }
  if(lights)for(let i=0;i<24;i++){
   const x=4.77+(7.339*i)%29.971,z=12.87+(i*9.143)%7.742
   if(Math.abs(x-20)>4.48)bead(cream,x,z,.167+i%3*.062)
  }
 }else{
  // Brick-red bastions flank a runner from the beacon to the harbour.
  cut('#733d59',20,16.997,32.85,12.969,2.973,.01)
  cut('#ffc55e',20,16.997,32.352,12.396,2.85,.014)
  cut('#b97060',20,16.997,31.882,11.94,2.703,.024)
  slab(floor,20,17,36,3.164,.026)
  for(let s of sides){
   for(let i=-2;i<=2;i++)for(let j=0;j<6;j++){
    const x=20+s*(4.946+j*1.986),z=17.002+i*2.007
    if(j===5&&Math.abs(i)===2)continue
    slab(['#df9c84','#d69685','#dc9682'][Math.abs(i*2+j)%3],x,z,1.927,1.957,.031)
    if(lights&&j%2&&!i)for(let g=0;g<2;g++)slab(g?'#eea371':'#b46351',x,z,.719-g*.325,.706-g*.325,.035+g*.006,.785)
   }
   if(s===1)for(let n=0;n<3;n++)slab(['#743652','#ffb958','#d55549'][n],20,17.513,6.45-n*.417,15.78,.037+n*.004)
   for(let j=0;j<6;j++)bead('#ffbc70',20+s*2.349,10.984+j*2.47,.448,.049)
  }
 }
 // A central emblem remains visible during the two-player guard game.
 if([8,10,13,15].includes(d)){
  const flat=d===10?.824:1
  for(const [i,c] of [dark,edge,floor].entries()){
   const a=9.43-i*.417
   cut(c,20,17,a,a*flat,1.96-.187*i,.052+i*.0026)
  }
 }else{
  const color=d===6?'#abd35c':d===11?'#ffcca0':edge
  oval(color,20,17,9.15,9.15,.052)
  oval(floor,20,17,8.81,8.81,.057)
  if(lights)for(let i=0;i<16;i++){
   const a=tau*i/16,x=20+3.948*Math.sin(a),z=17+3.948*Math.cos(a)
   if(d===6||d===12)oval(color,x,z,.254,.538,.062,a+.656)
   else slab(color,x,z,.351,.342,.062,a+.785)
  }
 }
}
