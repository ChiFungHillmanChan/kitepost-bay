// One outline per district, in the same metres as the trail and the pier.
// Clockwise in the x / z plane. Smoothing the control points here keeps the
// visible sand, walk boundary, pixel view and miniature atlas in agreement.
const coastlines=[
 // Sunwharf. Two little sheltered beaches flank the raised lighthouse.
 [[.1,1.3],[3,-.9],[9,1.4],[13,-.1],[16,1.6],[18,-1.4],[22,-1.4],[24,1.6],[28,0],[33,1.7],[37,-.7],[40.6,1.6],
  [40,6],[39.27,9.5],[39.8,13],[40.3,17],[40.04,22.3],[38.94,24.81],[33.3,26.9],[30,25.2],[28.5,22.57],[26.4,24.98],
  [24.6,24.84],[22.3,24.4],[17.7,24.4],[15.8,24.84],[13.9,24.98],[11.5,22.57],[9.72,25.2],[6.7,26.9],[1.06,24.81],[-.04,22.3],
  [-.2,17],[.6,12],[.2,9],[1.1,6]],
 // Rain Orchard. The orchard stream divides two broad headlands.
 [[.9,3.4],[3.1,.3],[7,-.7],[10.8,.3],[13.5,2.8],[16,-.8],[20,1.7],[23,.4],[25.8,2.3],[31,-1.3],[36,.4],[39.9,3.2],
  [39.6,8.1],[38.3,10],[40.3,12.6],[40,16.3],[36.8,18.8],[40.1,21],[38.8,24.3],[35.5,26.1],[31.6,25.4],[28,22.4],[25.2,24.7],
  [23,27.4],[18.2,27.1],[15.6,26.2],[12.7,28.1],[8.4,27],[5.9,24.2],[3.9,25.4],[1.1,23.8],[2.8,20.4],[-.2,18.4],[.2,15.4],[2.5,14],[.5,9.6]],
 // Glass Beach. A curling western strand leads into the wave-shaped beach.
 [[2,2.7],[4,.6],[9,0],[16,3.2],[19,.7],[23,.1],[27,2.9],[31,.4],[36,1.1],[39.8,3.7],[39.7,7.6],[34.5,10.1],[36,13.4],
  [39.8,14.2],[40,17.8],[36.2,19.3],[38.4,21.7],[36.6,25.1],[31,26.4],[28.3,24.5],[26.4,24.8],[23.8,26.8],[19.5,26.2],
  [17.1,25.4],[13.3,27.1],[8.4,25.4],[4.2,26.1],[.4,23.7],[1.1,20.5],[4.6,18.3],[1.1,16.2],[.6,14.5],[4.8,12.5],[5.9,8.5],[.7,6.9]],
 // Windmill Hill. Shorter corner cuts leave the edges of the bluff angular.
 [[.3,1.2],[3,.2],[5.5,1.6],[9.3,.2],[12.5,1.5],[16,1.1],[20,-1.5],[24,1.9],[28,.3],[30.6,1.7],[35,-.5],[39.9,1.7],
  [39.5,6.7],[35,9.3],[39.9,11],[38.2,15.5],[33.7,17.3],[39.1,20],[39.7,22.7],[35.1,25.9],[28.4,25.98],[26.2,27.8],[23.7,25.55],
  [22.9,27.3],[17.1,27.5],[16,25.55],[13.7,26.8],[10.1,25.5],[8.7,27.8],[4,25.4],[.3,22.4],[2.3,19.3],[-.3,17.3],
  [1,15.6],[.9,11.1],[4.4,8.7],[.3,7.3]],
 // Blossom Grove. The inland clefts divide soft pairs of petals.
 [[.7,1.4],[4.3,-1.3],[10,.3],[13.2,4.3],[16,.5],[20,-.9],[24,.5],[26.7,4.3],[30,.3],[35.7,-1.3],[39.3,1.4],
  [39.6,4.9],[36.2,6.6],[39.6,8.9],[40.2,12.9],[37.6,14.7],[40.8,16.6],[39.3,20.3],[40.1,22.7],[36,26.6],[31.6,27.1],
  [28.4,23.7],[26.4,26],[24.2,23.6],[22.6,27.8],[17.5,27.8],[15.9,23.6],[13.6,26],[11.6,23.7],[8.4,27.1],[4,26.6],
  [-.1,22.7],[1.6,19.9],[4.6,18.4],[.2,16.3],[.5,12.9],[.4,8.9],[3.8,6.6],[.4,4.9]],
 // Starfall Point. Star tips alternate with tiny moonlit coves.
 [[1.3,1.8],[6.2,1.8],[8.4,-.8],[11.4,2.3],[14.4,2.9],[20,-2.2],[25.6,2.9],[28.6,2.3],[31.6,-.8],[33.8,1.8],[38.7,1.8],
  [36.3,7.4],[40.8,9.1],[37.8,14.4],[33.2,16.9],[39.1,19.1],[39.5,22.1],[35.7,22.9],[34.3,27.4],[29.7,24],[25.2,26.8],
  [23.7,23.1],[22.5,27.7],[17.5,27.7],[16.3,23.1],[14.8,26.8],[10.3,24],[5.7,27.4],[4.3,22.9],[.5,22.1],
  [3.8,19.9],[-.6,17.9],[.4,15.9],[2.2,14.4],[-.8,9.1],[3.7,7.4]]
,...distantCoasts()].map((points,d)=>{
 const rock=[3,5,7,8,10,13,15].includes(d)
 for(let pass=0;pass<(rock?1:2);pass++){
  const f=rock?.11:.23
  points=points.flatMap(([x,z],i)=>{
   const [u,v]=points[(i+1)%points.length],a=(u-x)*f,b=(v-z)*f
   return [[x+a,z+b],[u-a,v-b]]
  })
 }
 return points
})
function coastline(d){return coastlines[d]}

// Cache short strips so each sub-step and path search only checks the local
// bank. Test exact distance to its segments as well as point containment.
const coastStrips=coastlines.map(points=>{
 const rows=Array.from({length:32},()=>[])
 points.forEach(([x,z],i)=>{
  const [u,v]=points[(i+1)%points.length],a=u-x,b=v-z
  const seg={x,z,v,a,b,r:1/(a*a+b*b)}
  const lo=Math.max(0,Math.floor(Math.min(z,v)-1)),hi=Math.min(rows.length-1,Math.floor(Math.max(z,v)+1))
  for(let j=lo;j<=hi;j++)rows[j].push(seg)
 })
 return rows
})
function onShore(d,x,z,margin=0){
 if(z<0||z>=32)return false
 let inside=false
 for(const s of coastStrips[d][Math.floor(z)]){
  const dx=x-s.x,dz=z-s.z
  if((z<s.z)!==(z<s.v)&&dx<dz*s.a/s.b)inside=!inside
  if(margin){
   const k=Math.max(0,Math.min(1,(dx*s.a+dz*s.b)*s.r))
   if((dx-k*s.a)**2+(dz-k*s.b)**2<margin*margin)return false
  }
 }
 return inside
}

// Triangulate the concave top once. A fan from the centre would fill inlets.
function coastTriangles(points){
 const active=points.map((_,i)=>i),tris=[]
 function side(i,j,k){
  const [x,z]=points[i],[u,v]=points[j],[a,b]=points[k]
  return (u-x)*(b-z)-(v-z)*(a-x)
 }
 while(active.length>2){
  const n=active.length
  const ear=active.findIndex((b,j)=>{
   const a=active[(j+n-1)%n],c=active[(j+1)%n]
   return side(a,b,c)>0&&!active.some(k=>k!==a&&k!==b&&k!==c&&side(a,b,k)>=0&&side(b,c,k)>=0&&side(c,a,k)>=0)
  })
  if(ear<0)throw Error('Invalid island outline')
  tris.push(active[(ear+n-1)%n],active[(ear+1)%n],active[ear])
  active.splice(ear,1)
 }
 return tris
}
const shoreCaps=coastlines.map(coastTriangles)
function coastGeometry(d){
 // The offline bundle already includes CylinderGeometry. Its indexed vertex
 // buffers have room for separate caps and the smooth, slightly bevelled rim.
 const points=coastline(d),n=points.length,indices=shoreCaps[d].slice()
 const g=new T.CylinderGeometry(.5,.5,1,n),p=g.getAttribute('position')
 for(let i=0;i<n;i++){
  const [u,v]=points[i],x=u/40-.5,z=v/edgeZ(d)-.5
  p.setXYZ(i,x,.5,z);p.setXYZ(i+n,x,-.5,z)
  p.setXYZ(i+2*n,x,.5,z);p.setXYZ(i+3*n,x*1.008,-.5,z*1.008)
  const a=i+2*n,b=(i+1)%n+2*n
  indices.push(a,b,b+n,a,b+n,a+n)
 }
 for(let i=0;i<shoreCaps[d].length;i+=3){
  const [x,y,z]=shoreCaps[d].slice(i,i+3)
  indices.push(n+x,n+z,n+y)
 }
 for(let i=4*n;i<p.count;i++)p.setXYZ(i,0,0,0)
 g.clearGroups();g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere()
 g.userData.district=d
 return g
}

// Promenade end caps and widths vary with the inlets along each side.
function coastRoad(d){return [[3,37],[3,34.5],[5.85,36.2],[3.15,31.95],[5.7,37.05],[3.4,31.16]][d]}

// A fixed walk around the contour distributes the same tide pools, beach
// stones, shell clusters and short plants in both views. They stay outside
// the traversable strip so they never require additional invisible walls.
function tideMarks(d,place){
 const p=coastline(d),edge=edgeZ(d)
 let next=1.1,n=0
 for(const [i,[x,z]] of p.entries()){
  const [u,v]=p[(i+1)%p.length],length=Math.hypot(u-x,v-z)
  for(;next<length;next+=.91+(n*317%100)/100){
   const a=x+(u-x)*next/length,b=z+(v-z)*next/length
   n++
   if(b>edge-4&&Math.abs(a-20)<4||Math.abs(b-17)<2.6)continue
   const kind=(n+d*5)%10
   const r=kind<3?1.43:kind===3||kind===4?.52:-.23
   place(kind,a+(a/20-1)*r,b+(2*b/edge-1)*r,.74+.31*Math.sin(n*1.452))
  }
  next-=length
 }
}
function shorelineDetail({at,box,cir,orb,leaf,part,cream,milk,gold},d){
 const night=d===5
 const stone=night?'#6973b8':d===3?'#819594':'#8a9993'
 const algae=night?'#a49cfa':d===4?'#ff94ba':'#8dc857'
 tideMarks(d,(kind,x,z,k)=>{
  if(kind<3){
   cir(night?'#99d2fb':'#daffec',x,-.455,z,1.05*k,.056,.628*k)
   if(kind===1){
    leaf(stone,x,-.368,z,k,.795*k,.5*k)
    leaf(night?'#989aeb':'#c5bf95',x+.453*k,-.402,z+.114,.62*k,.476*k,.584*k)
   }else{
    box(milk,x+.384*k,-.351,z+.22,.42*k,.041,.068)
    box(milk,x+.532*k,-.342,z+.32,.19*k,.041,.052)
   }
  }else if(kind===3||kind===4){
   if(!night&&kind===3)for(let i=-2;i<=2;i++){
    orb(i%2?'#f88678':'#ffa3a9',x+i*.093*k,-.149,z+.026*Math.abs(i),.14*k,.187*k,.388*k,0,-.274*i)
   }else for(let i=0;i<5;i++)at(x,-.131,z,()=>{
    part('o',night?'#fff390':'#ff8556',0,0,k*.123,k*.18,k*.148,k*.448)
   },0,Math.PI*.4*i)
  }else if(kind===5||kind===8){
   if(d!==2)for(let j=-1;j<=1;j++){
    leaf(j===0?algae:night?'#87ccf8':'#51ab61',x+j*.151*k,.122*k,z,.128*k,(j===0?.568:.411)*k,.131*k,0,0,-j*.549)
   }
  }else if(kind===6||kind===9){
   for(let j=0;j<3;j++)orb(j===1?night?'#c3b7ff':'#e4d98a':cream,x+.133*j,.064,z+.11*(j%2),.221*k,.141*k,.161*k)
  }
 })
}
function shorelinePixels({box,oval,line,flower,shape,shine},d,uu,vv){
 const night=d===5
 tideMarks(d,(kind,a,b,k)=>{
  const x=Math.round(a*uu),y=Math.round(b*vv)+(kind<3?6:kind<5?3:0)
  if(kind<3){
   oval(x,y,Math.round(9*k),Math.max(1,Math.round(3*k)),night?'#b4d9ff':'#e1fffe')
   if(kind===1){
    oval(x,y-2,Math.round(6*k),Math.max(1,Math.round(4*k)),night?'#6365ae':'#88988b')
    box(x-3,y-4,4,2,night?'#a496ff':'#c9cfad')
   }else box(x+4,y+2,4,1,'#ffffff')
  }else if(kind<5){
   if(kind===3&&!night){
    for(let i=-2;i<3;i++)line(x,y,x+i*2,y+Math.abs(i)-4,i%2?'#f17e73':'#ff9da7',2)
   }else shine(x,y-1)
  }else if(kind===5||kind===8){
   if(d!==2)for(let j=-1;j<=1;j++)line(x,y,x+j*3,y-4+Math.abs(j),night?'#a9caff':d===4?'#ff95ae':'#57ac48',2)
  }else if(kind===6||kind===9){
   box(x,y,3,2,night?'#ccbcff':'#fff5b3');box(x-2,y-2,2,1,'#ffe8a5')
  }
 })
}

// Stamp the district's emblem into the promenade. Each inlay stays flat so a
// child can cross it freely. Pixel and 3D brushes consume the same template.
function promenade(d,paint){
 const tile=(c,x,z,w,h,a=0)=>paint(false,c,x,z,w,h,a)
 const dot=(c,x,z,w,h=w,a=0)=>paint(true,c,x,z,w,h,a)
 const cream='#fff4ce',teal='#5bbfb1',amber='#ffc25e'
 if(d===1){
  // A pear along the stream, keeping the stepping stones visible on its left.
  dot('#f5b060',20,17,4.17)
  dot(cream,20,17,3.92)
  dot('#f4ba40',20,17.42,2.07,1.88)
  dot('#f4ba40',20,16.78,1.33,1.83)
  tile('#9c663a',20.06,15.86,.14,.71,.25)
  dot('#72bf52',20.53,15.84,.51,.91,-1.19)
  dot(cream,19.41,17.26,.21,.46,.34)
 }else if(d===2){
  // The pink shell and a dotted trail of sea glass lead to the rides.
  for(let j=0;j<8;j++){
   const z=5.09+j*.79
   tile(j%2?'#ed9952':'#eca162',20,z,5.69,.76)
   for(let x of [17.39,22.61])dot('#a05638',x,z,.115)
  }
  dot(teal,20,17,5.82)
  dot('#baf2dd',20,17,5.52)
  for(let k=-2;k<=2;k++){
   const a=k*.403
   dot(k%2?'#f3746c':'#ff9677',20+1.195*Math.sin(a),18.13-1.195*Math.cos(a),1.08,2.71,-a)
   dot(cream,20+1.772*Math.sin(a),18.13-1.772*Math.cos(a),.18,.84,-a)
  }
  dot('#ee745c',20,18.17,1.42,.61)
  dot('#ffb792',20,18.13,1.14,.4)
 }else if(d===3){
  // Inlaid pinwheel on the hill.
  for(let i=0;i<4;i++){
   const a=i*Math.PI*.5,x=Math.cos(a),z=-Math.sin(a)
   for(let j=0;j<6;j++){
    const r=.45+j*.414,y=.155+j*.106
    tile([teal,'#f49158',amber,'#a8cd58'][i],20+x*r-z*y,17+z*r+x*y,.419,2*y,a)
   }
  }
  dot('#ce7444',20,17,1.43)
  dot(cream,20,17,1.24)
  dot(amber,20,17,.64)
 }
 if(d>0){
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,r=3.84,x=20+r*Math.cos(a),z=17+r*Math.sin(a)
   const c=[cream,'#f7c965',teal,'#f6b860','#f495a2','#6e6ad4'][d]
   if(d===1&&(x<18.65||z<14.27))continue
   if(d===4)dot(c,x,z,.28,.62,a)
   else if(d===5){tile(c,x,z,.46,.46,Math.PI/4);dot(cream,x,z,.21)}
   else dot(i%2?c:cream,x,z,.31)
  }
 }
}
