// The islands share one user-selected sky. No real-time clock, closed
// shops, sleep requirement or daily reset. The original bay and rides keep
// their own lighting. Centres are world coordinates for both painters.
const awayLight=(d=S.d)=>d>=6?S.islandSky||0:0
// Unused footlights stay far away. A zero distance factor would
// accidentally light the entire island, including ordinary interiors.
function lampBank(spots){
 const b=new Float32Array(40)
 b.set(spots)
 for(let i=spots.length;i<b.length;i+=4){b[i+1]=-100;b[i+3]=1}
 return b
}
// Paint the whole sheet of water, including the strip beyond the pixel
// depth map on a portrait screen. Do not darken this base twice.
function windowPalette(d,inside,phase){
 const colours=inside&&d===7?['#a9e4f6','#aad4eb','#c0eafa','#e1fcff','#ffffff']:
  inside&&d>=13?[['#554997','#9781c4','#784664'][d-13],'#6663a2','#827aca','#b096d6','#fceaff']:
  ['#39bed2','#2cb2ca','#4dd8dc','#7fe3e4','#fffdf3']
 if(!phase)return colours
 const base=phase===1?[1.04,.779,.727]:[.42,.495,.744]
 const add=phase===1?[6,2,9]:[15,12,23]
 return colours.map(c=>'rgb('+base.map((m,i)=>Math.min(255,Math.floor(m*parseInt(c.slice(1+2*i,3+2*i),16)+add[i]))).join(',')+')')
}
function lampPositions(w,r){
 const spots=[]
 function lamp(x,y,z,size){spots.push(x,y,z,1/(size*size))}
 if(!r){
  for(const b of w.rooms){
   for(const s of [-1,1])lamp(b.x+s*b.w*.268,1.65,b.z+.711,b.j===1?5.78:5.12)
  }
  lamp(20,1.95,26.31,5.3)
  lamp(20,2.46,18.01,7.83)
  for(const p of streetStage.pair(w.d)){
   if(deliveryCount(w)>(p.side?2:0)){
    const stage=streetStage.place(p)
    lamp(stage.x,1.53,stage.z+.245,4.353)
   }
  }
 }else if(r.float){
  for(const o of festivalStations(r))lamp(o.x,1.66,o.z,4.35)
  lamp(20,3.39,10.86,7.13)
  for(const plate of festivalChoices())lamp(plate.x,.48,plate.z,3.73)
 }else if(outdoor(r.id)){
  lamp(yardAt(w.d).gate,2.41,7.41,5.58)
  for(const n of r.notes)lamp(n.x,1.29,n.z,5.17)
  lamp(20,1.61,24.82,5.01)
  lamp(6.1,2.35,12,4.72)
  lamp(33.9,2.35,19,4.72)
  lamp(20,3.63,16.41,6)
 }else{
  for(const x of [13.55,19.75,26.45])lamp(x,2.68,11.46,6.83)
  for(const x of [12.81,27.19])lamp(x,1.73,18.34,5.82)
  lamp(20,2.31,21.55,5.71)
  lamp(20,1.81,16.83,7.17)
  lamp(20,6.29,10.81,6.56)
  if(S.detail){
   lamp(20.64,.014,-.92,stampCount(w)?4.437:2.963)
   lamp(windowVessel.x,.45,windowVessel.z,4.488)
  }
 }
 return lampBank(spots)
}
// Lighting injected on the town material only. A fitting room has no
// matching streetlights, even when a photo is taken while the sun is down.
// One bank of ten quadratic pools keeps the draw count constant.
function poolShader(shader,glow,lamps,p1,p2){
 shader.uniforms.courierLamp=p1
 shader.uniforms.partnerLamp=p2
 shader.uniforms.streetGlow=glow
 shader.uniforms.lamps=lamps
 shader.vertexShader='varying vec3 streetPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  #ifdef USE_INSTANCING
   streetPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  #else
   streetPos=(modelMatrix*vec4(transformed,1.)).xyz;
  #endif`)
 shader.fragmentShader='varying vec3 streetPos; uniform float streetGlow; uniform vec4 lamps[10]; uniform vec3 courierLamp,partnerLamp;\n'+
 shader.fragmentShader.replace('#include <opaque_fragment>',`
  if(streetGlow>.001){
   float total=0.;
   for(int li=0;li<10;li++){
    vec3 offset=streetPos-lamps[li].xyz;
    float nearLight=max(0.,1.-dot(offset,offset)*lamps[li].w);
    total+=nearLight*nearLight;
   }
   total=min(1.16,total)*streetGlow;
   outgoingLight+=total*(vec3(.057,.025,.004)+diffuseColor.rgb*vec3(.731,.391,.107));
   outgoingLight+=vec3(.016,.009,.042)*streetGlow;
   // A small shared glow follows the two couriers through unlit corners.
   // Use the nearest lamp so standing shoulder-to-shoulder never clips.
   vec3 courierDelta=streetPos-courierLamp;
   vec3 partnerDelta=streetPos-partnerLamp;
   float amber=max(0.,1.-min(dot(courierDelta,courierDelta),dot(partnerDelta,partnerDelta))*.083);
   outgoingLight+=streetGlow*amber*amber*(vec3(.032,.018,.003)+diffuseColor.rgb*vec3(.48,.363,.198));
  }
  #include <opaque_fragment>`)
}
// Invert the two-axis depth projection at a pixel to find the same light
// pools. This runs once per backdrop and only on touched pixels in motion.
function shadePixels(w,r,phase,width,rise,run,sx,sy,W,H){
 const lights=lampPositions(w,r),sunset=phase===1
 const lighting=sunset?.342:r&&!outdoor(r.id)?.792:1
 const radius=run*run+rise*rise
 const warm=sunset?[1.04,.779,.727]:[.42,.495,.744]
 const lift=sunset?[6,2,9]:[15,12,23]
 const surface=new Uint8Array(W*H)
 const px=new Float32Array(W)
 for(let x=0;x<W;x++)px[x]=(x-sx)/width
 const light=(pixels,depth,i)=>{
  const n=pixels[i]
  if(!n||surface[i])return
  const x=px[i%W],z0=((i/W)|0)-sy,d=depth[i]
  const y=d< -9000?0:(run*d-rise*z0)/radius
  const z=d< -9000?z0/run:(run*z0+rise*d)/radius
  let mask=0
  for(let j=0;j<lights.length;j+=4){
   const dx=x-lights[j],dy=y-lights[j+1],dz=z-lights[j+2]
   const near=1-(dx*dx+dy*dy+dz*dz)*lights[j+3]
   if(near>0)mask+=near*near
  }
  mask=Math.min(1.16,mask)*lighting
  const red=Math.min(255,(n&255)*(warm[0]+mask*.571)+lift[0]+34*mask)
  const green=Math.min(255,((n>>8)&255)*(warm[1]+mask*.348)+lift[1]+23*mask)
  const blue=Math.min(255,((n>>16)&255)*(warm[2]+mask*.119)+lift[2]+4*mask)
  pixels[i]=0xff000000|(blue<<16)|(green<<8)|(red|0)
 }
 return {surface,light}
}
