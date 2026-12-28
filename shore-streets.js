// Physical workshop feedback. All coordinates are in metres. Tile glimmers,
// rain and flutter are visual only, and stop in calm mode.
function inletTrack(flow){
 if(flow===1)return [[16.48,4.447],[18.899,4.447],[19.228,4.275],[22.36,4.275],[23.771,4.893],[25.651,4.893]]
 if(flow===2)return [[16.48,12.033],[22.8,12.033],[25.538,14.442],[30.701,14.442],[32.638,15.989],[34.117,15.989]]
 return [[16.48,1.615],[16.48,9.104],[16.48,11.39],[16.48,15.782]]
}
function waterAt(t,route){
 const segs=route.slice(1).map(([x,z],i)=>Math.hypot(x-route[i][0],z-route[i][1]))
 let dist=(t%1)*segs.reduce((a,b)=>a+b,0)
 for(let i=0;i<segs.length;i++){
  if(dist<segs[i]||i===segs.length-1){
   const x=route[i][0],z=route[i][1],u=route[i+1][0]-x,v=route[i+1][1]-z
   return [x+u*dist/segs[i],z+v*dist/segs[i],Math.atan2(u,v)]
  }
  dist-=segs[i]
 }
}
const bayWind=()=>[.54,1.12,2.13][shoreGames.get('wind')]
function rainDrop(i,time,calm){
 const phase=calm?.01+(i*.348)%1:(time*1.176+.414*i)%1
 const u=(i%4-1.5)*.627+(Math.floor(i/4)%2-.5)*.341
 const v=(Math.floor(i/4)-1)*.791
 return [22.02+u+.29*phase,3.254-2.967*phase,4.939+v,Math.max(.118,Math.min(1,phase*9,(1-phase)*9))]
}
function shoreOutside(k,d){
 const {at,pivotAt,box,cir,orb,part,leaf,wire,shield}=k
 const {basket,pane,chime,fan,vane,scale}=shoreModels(k)
 const gold='#ffc438',brown='#9f522d',dark='#59303a',red='#ec5747',wood='#cf8645',green='#67b536',teal='#16958e',blue='#3785c9',plum='#7848ae',snow='#fff6d4',sea='#2bd8e3',pink='#ff94a6'
 const paint=S.craft||{},sides=[-1,1]
 if(d===1){
  // The glass-covered branches are flush with the path. The water only
  // flows through the damaged mill after Nori's channel has been repaired.
  const route=inletTrack(shoreGames.get('flow'))
  if(S.n>=4){
   if(paint.flow)for(let j=1;j<route.length;j++){
    const [x,z]=route[j-1],[u,v]=route[j],angle=Math.atan2(u-x,v-z),len=Math.hypot(u-x,v-z)
    at((x+u)/2,.122,(z+v)/2,()=>{
     box('#628e72',0,.001,0,.533,.056,len+.078)
     box('#19bfda',0,.031,0,.387,.029,len+.022)
     for(let i=0;i<len/.87;i++)box('#e7e0b1',0,.056,-len/2+.16+i*.87,.545,.04,.084)
    },0,angle)
    cir(teal,x,.142,z,.607,.101,.605);cir(gold,x,.194,z,.279,.077,.276)
   }
   for(let m=0;m<(S.detail?6:3);m++){
    pivotAt(16.5,.201,4,()=>{
     orb(m%2?snow:sea,0,0,0,.183,.09,.495)
     box(snow,0,.013,.053,.078,.094,.389)
    },(g,t,calm)=>{
     const [x,z,a]=waterAt(t*.152+.157*m,route)
     g.position.set(x,.214,z);g.rotation.y=a
    })
   }
   for(let i=0;i<6;i++)pivotAt(15.177+i*.563,.23,11.213,()=>{
    orb(i%2?sea:snow,0,0,0,.251,.274,.265)
   },(g,t,calm)=>{
    const f=(i*.481+t*1.087)%1
    g.position.y=.246+1.043*Math.sin(f*Math.PI)
    g.position.z=10.564+f*1.287
    g.scale.setScalar(.235+.817*Math.sin(f*Math.PI))
   })
  }
  // A visible handle on the gauge. It stays inside its existing footprint.
  box(wood,15.875,.72,19.336,.42,1.42,.329)
  cir(teal,15.863,1.527,19.341,.755,.316,.759)
  box(gold,15.865,1.871,19.341,.239,.586,.234)
  box(red,15.865,2.112,19.341,1.076,.171,.23,0,Math.PI*(paint.flow||0)/3)
  if(S.n>=5||paint.wrap!=null)shield(25,10,1.794,2.418,()=>{
   for(let j=0;j<3;j++)basket(25+.906*(j-1),.885,10.074,(j+(paint.wrap||0))%3,.655,true)
   if(S.n>=5)for(let j=0;j<3;j++)basket(25.993+(j-1)*.609,.689,21.05,j,.42,true)
  })
  if(S.n>=6||paint.sky!=null){
   const weather=paint.sky??2
   for(let s of sides){
    box(brown,22+s*1.206,1.917,4.821,.16,3.837,.159)
    for(let i=0;i<5;i++)leaf(i%2?green:'#279e52',22+s*(1.13+.154*(i%2)),1.671+.416*i,4.858,.477,.397,.445)
   }
   box(wood,22,3.59,4.83,2.919,.157,.213)
   if(weather)for(let j=-2;j<=2;j++)orb(j%2?snow:'#cdf7f3',22+j*.684,4.119-.103*j*j,4.824,1.385,1.217,1.054)
   if(!weather)orb(gold,22,4.221,4.844,1.633,1.69,.869)
   else if(weather===1){
    for(let i=0;i<5;i++)pivotAt(22,2.124+i*.219,4.99,()=>{
     orb('#c4f6f6',0,0,0,1.279,.149,.234)
    },(g,t)=>g.position.x=22+Math.sin(t*.565+i*1.343)*.981)
   }else for(let i=0;i<12;i++)pivotAt(22,3.2,4.912,()=>{
    orb(i%3?'#308bec':sea,0,0,0,.144,.397,.148,0,0,.17)
   },(g,t,calm)=>{
    const [x,y,z,s]=rainDrop(i,t,calm)
    g.position.set(x,y,z);g.scale.setScalar(s)
   })
  }
  return
 }
 if(d===2){
  boardwalkSigns(k)
  tideBench(k)
  strandToys(k)
  if(S.n>=9||paint.beats){
   for(let j=0;j<4;j++){
    const x=6.894+1.148*j,y=3.574,z=14.983
    const note=+(paint.beats||'0112')[j]
    pivotAt(x,y,z,()=>{
     wire(0,0,0,0,-.922+note*.106,0,.044,brown)
     chime(0,-1.41+note*.116,0,note,strandPalette[note],note===1?.636:.548)
    },(g,t,calm)=>{
     const a=strandScore(t),on=a.step===j
     g.visible=!activeRide
     g.rotation.z=calm?0:(on?.317*a.pulse:.063*Math.sin(t*2.242+j))
     g.scale.setScalar(on?1+.127*a.pulse:1)
    })
   }
   for(const x of [6.254,10.978])cir(brown,x,1.792,14.983,.14,3.599,.15)
   box(gold,8.616,3.571,14.983,4.893,.149,.129)
  }
  return
 }
 if(d!==3)return
 // The westerly breeze travels east. The vane points to its source. Nearby
 // windsocks, streamers and kite tails show the opposite direction of travel.
 const air=S.n>=10||paint.wind!=null
 if(air){
  vane(31,2.487,20,1.37)
  const breeze=bayWind()
  const first=7.012,z=18.84
  cir(wood,first,2.079,z,.15,4.203,.172)
  orb(gold,first,4.219,z,.247,.255,.249)
  for(let j=0;j<9;j++)pivotAt(first+.299*j+.145,3.816,z,()=>{
   box(j%2?snow:red,0,0,0,.343,.467-j*.011,.161)
  },(g,t)=>{
   const phase=t*3.456*breeze-j*.587
   const low=(1.4-breeze)*.075*j
   g.position.y=3.816-low+.191*Math.sin(phase)
   g.rotation.z=-.229*Math.cos(phase)-(1.4-breeze)*.203
  })
 }
 if(S.n>=11)scale(15.765,1.133,6.532,.784,true)
 else for(let s of sides)box(brown,16+.514*s,.673,6,.184,1.345,1.533)
 for(let s of sides)box(brown,31+s*.502,.58,20,.184,1.162,1.49)
 if(S.n>=12){
  for(let j of sides){
   at(6+j*.504,1.998,17,()=>{
    box(plum,0,.026,0,1.101,1.316,.19)
    box(snow,0,.053,.116,.996,1.18,.114)
    for(let n=0;n<3;n++)box([red,gold,teal][n],0,.362-.304*n,.195,n===2?.466:.711,.131,.042)
   },-.266,j*.157,-j*.072)
   for(let n=0;n<3;n++)box(n%2?pink:gold,6+j*.183,1.673+.337*n,17.292,.14,.121,.095)
  }
 }
 for(let x of sides)for(let i=0;i<3;i++){
  const u=20+x*(6.617+i*3.498)
  if(!S.detail)cir(wood,u,.975,24.11,.121,1.961,.117)
  fan(u,1.864,24.12,.859,air?-(1.41+i*.262)*bayWind():0)
 }
}

