// A small hand-built archipelago. Positions are metres east and south.
function makeWorld(canvas) {
 const {Vector3:V,Group,Color}=T
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true})
 if(!gl)return flatWorld(canvas)
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true})
 const scene=new T.Scene, camera=new T.OrthographicCamera(-20,20,15,-15,.1,150)
 const sun=new T.DirectionalLight('#fff2dc',2.22),sky=new T.HemisphereLight('#fffaff','#d4bbdc',1.94)
 sun.position.set(6,29,24);sun.target.position.set(20,0,15)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-26,right:26,top:23,bottom:-23,near:1,far:61})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.045;sun.shadow.bias=-.0003
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 scene.add(sun,sun.target,sky)
 const softShadow=new T.MeshBasicMaterial({color:'#57302f',transparent:true,opacity:.24,depthWrite:false})
 const forms={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(.5,.5,1,24),p:new T.CylinderGeometry(.03,.5,1,8),t:new T.CylinderGeometry(.34,.5,1,12),s:new T.SphereGeometry(.5,16,10),l:new T.DodecahedronGeometry(.5),o:new T.OctahedronGeometry(.5)}
 // One mesh per profile. A rounded jaw has a continuous surface through
 // the cheek. The cap, locks, ears and mouth still share instance batches.
 function profile(key,segments,rings,section){
  const shape=new T.SphereGeometry(.5,segments,rings)
  const positions=shape.attributes.position
  for(let i=0;i<positions.count;i++){
   const xyz=section(2*positions.getX(i),2*positions.getY(i),2*positions.getZ(i))
   positions.setXYZ(i,.5*xyz[0],.5*xyz[1],.5*xyz[2])
  }
  positions.needsUpdate=true
  shape.computeVertexNormals()
  shape.computeBoundingBox()
  shape.computeBoundingSphere()
  forms[key]=shape
 }
 const plush=(x,p)=>Math.abs(x)<1e-6?0:Math.sign(x)*Math.pow(Math.abs(x),p)
 profile('h',24,16,(x,y,z)=>[x*(1-.123*y+.195*y*y),y,z*(1-.038*y)+.086*Math.max(0,-y)])
 profile('e',16,12,(x,y,z)=>[x*(.92-.573*y),y,z*(.927-.28*y)])
 profile('q',16,10,(x,y,z)=>[plush(x,.48),plush(y,.52),plush(z,.5)])
 profile('m',16,12,(x,y,z)=>[x*(1+.206*y),y*(y>0?.282:1)+.454*x*x,z])
 profile('v',16,12,(x,y,z)=>[x*(1-.67*y*y),y,z-.577*y*y-1.29*Math.abs(x)])
 profile('j',16,12,(x,y,z)=>[x+.34*y*y,y*(.812-.59*x)+.239*x*x,z*(.979-.396*x)])
 const lit=new T.MeshLambertMaterial,unlit=new T.MeshBasicMaterial
 // Painted outlines grow softer on rounded edges. Studio patches stay unlit.
 const lamps={value:new Float32Array(40)},streetGlow={value:0}
 let lightLevel=0
 // The character mirror shares the town material. Limit the pools to
 // the scene pass, restoring neutral lights for portrait and outfit work.
 function paintTown(cam){
  streetGlow.value=lightLevel
  try{renderer.render(scene,cam)}finally{streetGlow.value=0}
 }
 lit.onBeforeCompile=shader=>{
  if(typeof poolShader==='function')poolShader(shader,streetGlow,lamps,walker,walker2)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   float rim = 1.0 - smoothstep(0.045, 0.41, abs(normal.z));
   outgoingLight = mix(outgoingLight, vec3(.09,.026,.034) + .12*outgoingLight, rim*.84);
   #include <opaque_fragment>`)
 }
 const tmp=new T.Object3D,shade=new Color
 let guards,partner,petActor,palActor,visitors=[],group,hero,bird,moth,rotor,midway,parkDeck,skyKites=[],rand,style
 function start(x=0,y=0,z=0){
  group=new Group;group.position.set(x,y,z);scene.add(group);group.parts={};group.batches={};return group
 }
 function part(f,col,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz);tmp.scale.set(w,h,d);tmp.updateMatrix()
  add(f,col)
 }
 function finish(moving=false,foreground=false){
  for(const [key,list] of Object.entries(group.parts)){
   const canCover=foreground||key.endsWith('#'),paint=key[1]==='u'
   const mat=key==='cs'?softShadow:canCover?(paint?frontPaint:frontLit):(paint?unlit:lit)
   const mesh=new T.InstancedMesh(forms[key[0]],mat,list.length)
   for(let i=0;i<list.length;i++){mesh.setMatrixAt(i,list[i][0]);mesh.setColorAt(i,shade.set(list[i][1]))}
   mesh.castShadow=!moving&&!paint&&key!=='cs';mesh.receiveShadow=true;mesh.frustumCulled=false
   group.batches[key]=mesh;group.add(mesh)
  }
  group.parts=null
  return group
 }
 const box=(...a)=>part('b',...a),cir=(...a)=>part('c',...a),orb=(...a)=>part('s',...a),leaf=(...a)=>part('l',...a)
 const cream='#fff3cd',milk='#fffcf1',wood='#ae6339',cedar='#7a422e',gold='#ffae26',red='#f05542',aqua='#26b8be',ink='#3c3340',grass='#9adc62',sea='#32c4d8',indigo='#316496'
 function wire(x,y,z,X,Y,Z,w,col){
  const dx=X-x,dy=Y-y,dz=Z-z
  tmp.position.set((x+X)/2,(y+Y)/2,(z+Z)/2);tmp.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx,dy,dz).normalize());tmp.scale.set(w,Math.hypot(dx,dy,dz),w);tmp.updateMatrix()
  add('b',col)
 }
 // Push local transforms while authoring small objects. On the GPU they are
 // still ordinary members of the same batch as the surrounding terrain.
 let pocket=null,kidModels=new Map(),inkModels=new Map(),local=null,npcs3D=[],parade=[],boats=[],waterGlints
 function at(x,y,z,draw,rx=0,ry=0,rz=0,scale=1){
  const prev=local
  tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz)
  tmp.scale.set(scale,scale,scale);tmp.updateMatrix()
  local=tmp.matrix.clone()
  if(prev)local.premultiply(prev)
  try{draw()}finally{local=prev}
 }
 function add(key,col){
  const matrix=tmp.matrix.clone()
  if(local)matrix.premultiply(local)
  // Large facades opt in explicitly. Catch the other tall objects on
  // walkable streets as well, including small signs, moving props, valves
  // and the arrows on the boarding jetty. Low paving keeps its flat batch.
  const m=matrix.elements
  const reachesFace=streetView&&group.position.y+m[13]+.5*(Math.abs(m[1])+Math.abs(m[5])+Math.abs(m[9]))>1.14
  if(shielded||reachesFace)key+='#'
  ;(group.parts[key]??=[]).push([matrix,col])
 }
 // Solid facades and furniture never change scale or position. Only the
 // pixels between the camera and the courier can open a small sight line.
 // This uses camera space so the window follows both zoom and camera angle.
 const walker2={value:new V()},walker={value:new V()},size={value:1},rideCut={value:0}
 const frontLit=new T.MeshLambertMaterial,frontPaint=new T.MeshBasicMaterial
 function sightLine(shader){
  if(this===frontLit)lit.onBeforeCompile(shader)
  shader.uniforms.walker=walker
  shader.uniforms.walker2=walker2
  shader.uniforms.playerScale=size
  shader.uniforms.rideCut=rideCut
  shader.vertexShader='uniform float rideCut; uniform vec3 walker; uniform vec3 walker2; varying vec3 nearPlayer; varying vec3 nearGuest;\n'+
   shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    nearGuest = mvPosition.xyz - (viewMatrix * vec4(walker2,1.)).xyz;
    nearPlayer = mvPosition.xyz - (viewMatrix * vec4(walker,1.)).xyz;
    // During an onboard shot, omit whole foreground decorations before
    // rasterization, preserving the uninterrupted terrain and ride models.
    if(rideCut<0.){
     vec4 origin = modelMatrix * instanceMatrix[3];
     vec3 delta = (viewMatrix * (origin - vec4(walker,1.))).xyz;
     float height = length(instanceMatrix[1].xyz)*.5;
     if(origin.y>.19 && delta.z>1.27 && abs(delta.x)<1.27 && delta.y>-.659-height && delta.y<1.456+height){
      gl_Position = vec4(2.,2.,2.,1.);
     }
    }
    if(rideCut>0.){
     vec4 centre=modelMatrix*instanceMatrix[3];
     if(centre.y>.35 && (viewMatrix*centre).z > -rideCut) gl_Position=vec4(2.,2.,2.,1.);
    }`)
  shader.fragmentShader='uniform float playerScale; varying vec3 nearPlayer; varying vec3 nearGuest;\n'+
   shader.fragmentShader.replace('#include <opaque_fragment>',`
    if(playerScale>0. && nearGuest.z > 0.08){
     vec2 gap2 = nearGuest.xy / playerScale;
     if(length(vec2(gap2.x,max(0.,abs(gap2.y)-.46)))<1.01) discard;
    }
    if(playerScale>0. && nearPlayer.z > 0.08) {
     vec2 gap = nearPlayer.xy / playerScale;
     float dist = length(vec2(gap.x, max(0., abs(gap.y)-0.42)));
     if(dist < 1.06) {
      float grain = fract(dot(floor(gl_FragCoord.xy),vec2(.25,.5)));
      if (dist < .85+.16*grain) discard;
      outgoingLight = mix(outgoingLight,vec3(1.,.89,.53),.45);
     }
    }
    #include <opaque_fragment>`)
 }
 frontLit.onBeforeCompile=frontPaint.onBeforeCompile=sightLine
 // Characters may stand between the courier and the camera. Preserve
 // the edges of their silhouette, opening a feathered window only where
 // they actually hide one of the players. Mirrors use the normal materials.
 const crowdLit=new T.MeshLambertMaterial,crowdPaint=new T.MeshBasicMaterial
 function crowdView(shader){
  if(this===crowdLit)lit.onBeforeCompile(shader)
  Object.assign(shader.uniforms,{walker,walker2,playerScale:size})
  shader.vertexShader='uniform vec3 walker; uniform vec3 walker2; varying vec3 ahead; varying vec3 ahead2;\n'+
   shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    ahead = mvPosition.xyz - (viewMatrix * vec4(walker,1.)).xyz;
    ahead2 = mvPosition.xyz - (viewMatrix * vec4(walker2,1.)).xyz;`)
  shader.fragmentShader=`
   uniform float playerScale; varying vec3 ahead; varying vec3 ahead2;
   float inFrontOf(vec3 offset){
    vec3 gap = offset / max(.1, playerScale);
    float width = length(vec2(gap.x,max(0.,abs(gap.y)-.451)));
    return (1.-smoothstep(.734,1.191,width))*smoothstep(.01,.363,gap.z);
   }
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    if (playerScale>0.) {
     float amount = max(inFrontOf(ahead),inFrontOf(ahead2));
     float grain = fract(dot(floor(gl_FragCoord.xy),vec2(.25,.625)));
     if (amount>grain+.05) discard;
    }
    #include <opaque_fragment>`)
 }
 crowdLit.onBeforeCompile=crowdPaint.onBeforeCompile=crowdView
 function clearSight(actor){
  actor.traverse(o=>{
   if(o.material===lit)o.material=crowdLit
   if(o.material===unlit)o.material=crowdPaint
  })
 }
 let shielded=false,streetView=false
 function shield(x,z,width,height,draw){
  const prev=shielded
  shielded=true
  try{draw()}finally{shielded=prev}
 }
 // Adjacent pixels of the same colour share a box. Unlit paint retains
 // the exact Studio colours, including cells in the background.
 function patch(p,x,y,z,size,tilt=0){
  if(!p)return
  at(x,y,z,()=>{
   for(let row=0;row<8;row++)for(let i=row*8;i<row*8+8;){
    let j=i+1
    while(j<row*8+8&&p[i]===p[j])j++
    if(p[i])part('bu',p[i],((i%8+(j-i)/2)-4)*size/8,(3.5-row)*size/8,0,(j-i)*size/8+.002,size/8+.002,.024)
    i=j
   }
  },tilt)
 }
 // Each moving door has one fixed hinge in the local facade. Authoring
 // its pieces in shop coordinates keeps trim and handles aligned at rest.
 let doorLeaves=[],propeller,lifeMotion,weather,automata=[]
 function hinge(x,z,pivot,draw,swing=-1,reach){
  const frame=local,shell=group
  const g=start(x-pivot,0,z+.504)
  local=null
  try{
   at(pivot,0,-.504,draw)
   finish(true)
   doorLeaves.push({g,x,z,swing,reach})
  }finally{local=frame;group=shell}
 }
 // Keep only the parts that actually move out of the surrounding batch.
 function pivotAt(x,y,z,draw,pose){
  const frame=local,shell=group,g=start(x,y,z)
  local=null
  try{
   draw()
   // Hinged chimes and the waterwheel leaf can swing or rise above
   // their starting height. Give the complete moving piece the street
   // cutaway so either courier's face stays visible throughout the arc.
   finish(true,lowView())
   automata.push({g,pose})
  }finally{local=frame;group=shell}
 }
 const kit={hinge,pivotAt,at,box,cir,orb,leaf,part,wire,cream,milk,cedar,wood,gold,red,aqua,ink,indigo,patch,bunting,shield}
 function bunting(x,z,X,Z,h=3.1){
  for(let a of [0,1]){let u=a?X:x,v=a?Z:z;cir(cedar,u,h/2,v,.14,h,.14);orb(gold,u,h,v,.33,.33,.33)}
  let n=Math.ceil(Math.hypot(X-x,Z-z)/.82),H=i=>h-Math.sin(i*Math.PI/n)*.72
  for(let i=1;i<=n;i++){
   const a=(i-1)/n,b=i/n,u=x+(X-x)*a,v=z+(Z-z)*a
   wire(u,H(i-1),v,x+(X-x)*b,H(i),z+(Z-z)*b,.048,cedar)
   part('p',[red,gold,milk,aqua,'#ff82aa'][i%5],u+(X-x)/n*.5,(H(i-1)+H(i))*.5-.25,v+(Z-z)/n*.5,.57,.62,.12,Math.PI,-Math.atan2(Z-z,X-x))
  }
 }
 function tree(x,z,k=1,fruit=false){bayTrees.tree(kit,fruit?1:S.d,x,z,k,S.n,S.detail)}
 function pine(x,z,h=4){bayTrees.pine(kit,x,z,h,S.detail)}
 function flower(x,z){
  let col=[milk,'#ff7393','#ffdb26','#f65838'][Math.floor(rand()*4)]
  box('#409b44',x,.16,z,.07,.36,.07);box('#52ab3e',x,.13,z,.33,.13,.13,0,rand()*2,.4)
  box(col,x,.34,z,.37,.11,.13);box(col,x,.34,z,.12,.12,.36);box(gold,x,.406,z,.135,.05,.135)
 }
 function fence(x,z,X,Z){
  let n=Math.ceil(Math.hypot(X-x,Z-z)/1.3)
  for(let i=0;i<=n;i++){let u=x+(X-x)*i/n,v=z+(Z-z)*i/n;box(cream,u,.5,v,.22,1,.22);part('p',wood,u,1.13,v,.34,.28,.34)}
  for(let y of [.31,.77])wire(x,y,z,X,y,Z,.135,milk)
 }
 function bench(x,z,col=wood){
  for(let k of [-1,1]){box(cedar,x+k,.37,z,.23,.7,.79);box(cedar,x+k,.88,z-.34,.18,.97,.16)}
  for(let i=0;i<3;i++)box(col,x,.75,z-.2+.25*i,2.68,.14,.22)
  for(let i=0;i<2;i++)box(col,x,1+i*.25,z-.34,2.68,.21,.15)
 }
 function board(x,z,col=aqua){
  box(cedar,x,.62,z,.21,1.25,.17);box(wood,x,1.28,z,1.58,1.08,.24);box(cream,x,1.28,z+.13,1.36,.88,.06)
  for(let i=0;i<3;i++)box(i?col:red,x,1.51-.22*i,z+.17,1-i*.17,.115,.04)
 }
 function pots(x,z,col=red){
  box(wood,x,.26,z,1.85,.48,.72);box('#d78b43',x,.48,z,1.97,.12,.83)
  for(let i=-2;i<=2;i++){leaf('#579e40',x+.36*i,.66,z,.58,.62,.64);orb(i%2?milk:col,x+.36*i,.89,z+.08,.34,.34,.34)
   for(let s of [-1,1]){
    leaf(i%2?col:'#fb6b97',x+.357*i+s*.073,1.109+(i%2)*.109,z-.136,.279,.259,.269)
    leaf('#67ba3d',x+.371*i+s*.134,.717,z+.261,.318,.218,.315)
   }}
 }
 function house(x,z,w,d,roof,trim,kind=''){shield(x,z,w/2+.327,6.191,()=>building(x,z,w,d,roof,trim,kind))}
 function workDoor(x,z,w,h,accent){
  for(const s of [-1,1])box(cedar,x+s*(w*.5+.092),h*.5+.062,z-.063,.177,h+.145,.255)
  box(cedar,x,h+.101,z-.036,w+.364,.188,.316)
  const {reach,hinge:axis}=shoreRooms.list(S.d)
  hinge(x,axis,w/2,()=>{
   box(accent,0,h/2,.504,w,h,.128)
   box(cedar,0,h*.688,.58,w*.759,h*.421,.079)
   box('#84d9ed',0,h*.688,.637,w*.649,h*.358,.066)
   box(cream,0,h*.688,.682,w*.663,.069,.055)
   box(cream,0,h*.688,.687,.079,h*.358,.054)
   for(const s of [-1,1]){
    box(cedar,s*.213*w,h*.239,.583,.366*w,h*.289,.078)
    box(accent,s*.213*w,h*.239,.635,.278*w,h*.251,.056)
   }
   orb(gold,.337*w,h*.445,.687,.211,.211,.211)
  },1,reach)
 }
 function building(x,z,w,d,roof,trim,kind){
  const y=3.05,F=z+d/2
  const split=streetOpening(kit,x,F,1.353,2.494,1.182)
  split('#e29b59',.34,-d/2,w+.18,.68,d+.16)
  split(cream,1.78,-d/2,w,2.61,d)
  box(cream,x,2.793,z,1.393,.703,d)
  for(let i of [-1,1])for(let j of [-1,1])box(trim,x+i*(w/2-.1),1.85,z+j*(d/2-.075),.28,2.59,.27)
  for(let i=0;i<7;i++){
   box(i%2?roof:trim,x,y+.185+i*.325,z,w+.82-i*.23,.4,(d+1.3)*(1-i/7))
   box(roof,x,y+.225+i*.325,z,w+.85-i*.23,.33,(d+1.33)*(1-i/7))
   const tiles=Math.ceil(w*1.316),width=(w+.815-i*.23)/tiles
   for(let j=0;j<tiles;j++){
    const pos=x+(j-(tiles-1)/2)*width,v=z+(d+1.33)*(1-i/7)*.5
    box(roof,pos,y+.404+i*.325,v-.192,width-.033,.107,.446)
    if(i%2===1)box(trim,pos+.471*width,y+.402+i*.325,v-.213,.053,.085,.383)
   }
  }
  box(trim,x,y+2.47,z,w-.56,.22,.38)
  box(cedar,x+w*.29,5.14,z-.53,.66,1.73,.71)
  box(cream,x+w*.29,6,z-.53,.84,.31,.86)
  workDoor(x,F+.171,1.26,2.44,trim)
  if(w>5)for(let s of [-1,1]){
   const u=x+s*1.199
   box(cedar,u,1.961,F+.201,.401,.731,.487)
   box('#ffdb84',u,1.978,F+.278,.357,.536,.491)
   part('p',cedar,u,2.424,F+.258,.743,.317,.742)
  }
  box('#ce8447',x,.13,F+.39,1.89,.26,.62)
  for(let i of [-1,1]){
   let u=x+i*w*.31
   box(trim,u,1.64,F+.075,w*.211,1.67,.16);box('#6ad8ee',u,1.64,F+.162,w*.182,1.45,.07)
   box(milk,u,1.64,F+.21,.085,1.47,.08);box(milk,u,1.67,F+.215,w*.182,.1,.08)
   box(wood,u,.75,F+.23,w*.24,.13,.48)
   if(w>5)pots(u,F+.49,i===1?red:gold)
  }
  for(let i=0;i<11;i++){
   let u=x+w*(i-5)/12,c=i%2?milk:roof
   box(c,u,3.02,F+.5,w/12+.014,.14,1.41,.35)
   box(c,u,2.65,F+1.12,w/12,.39,.17)
   orb(c,u,2.48,F+1.12,w/12,.28,.17)
  }
  if(kind){
   cir(trim,x,4.41,F-.62,2.38,.43,2.38,Math.PI/2);cir(milk,x,4.41,F-.39,2.14,.2,2.14,Math.PI/2)
   if(kind==='mail'){
    box(aqua,x,4.42,F-.26,1.49,.96,.1)
    for(let i of [-1,1])wire(x+.7*i,4.83,F-.19,x,4.29,F-.19,.1,milk)
    box(red,x,4.32,F-.12,.3,.29,.1,0,0,.78)
   }else{
    orb('#e69523',x,4.41,F-.25,1.56,.89,.53,0,0,.23)
    for(let i=-1;i<=1;i++)box(cream,x+i*.36,4.49+i*.09,F,.13,.41,.04,0,0,-.36)
   }
  }
 }
 function tower(x,z,mill=false){shield(x,z,2.17,9.27,()=>{if(mill)spire(x,z,mill);else at(x,0,z,()=>spire(0,0,false),0,0,0,.766)})}
 function spire(x,z,mill){
  let h=6.2
  for(let i=0;i<7;i++){
   const w=(mill?5:4.2)-i*.206,col=mill?(i===0?wood:cream):(i%2===1?red:milk)
   const y=(i+.5)*h/7
   if(mill&&i<3)millCourse(kit,x,y,z,w,h/7+.03,col)
   else cir(col,x,y,z,w,h/7+.03,w)
  }
  if(mill){
   streetOpening(kit,x,z+2.42,1.132,2.09,1.095)
   box(cream,x,2.421,z+2.248,1.42,.554,.131)
   box(gold,x,.151,z+2.688,1.421,.221,.577)
   workDoor(x,z+2.59,1.02,2.06,'#704fa6')
   orb(gold,x,h+2.4,z,.48,.48,.48)
   loftShelter(kit)
  }else{
   box(cedar,x,1.14,z+2,1.32,2.28,1.11)
   box(aqua,x,1.03,z+2.58,1.02,2.06,.11)
   cir(indigo,x,h,z,4.36,.35,4.36)
   part(S.n>=3?'cu':'c',S.n>=3?'#fff391':'#f2bc4b',x,h+.98,z,2.54,1.66,2.54)
   for(let i=0;i<10;i++){let a=i*Math.PI/5;cir(indigo,x+1.29*Math.cos(a),h+.97,z+1.29*Math.sin(a),.12,1.86,.12)}
   for(let i=0;i<14;i++){
    const a=i*Math.PI/7,u=x+2.067*Math.cos(a),v=z+2.067*Math.sin(a)
    cir(gold,u,h+.475,v,.088,.789,.088)
    wire(u,h+.805,v,x+2.067*Math.cos(a+.449),h+.805,z+2.067*Math.sin(a+.449),.096,cream)
   }
   cir(red,x,h+1.9,z,3.55,.29,3.55);part('p',red,x,h+2.62,z,3.5,1.39,3.5)
   cir(cedar,x,h+3.44,z,.15,1.06,.15);orb(gold,x,h+4,z,.44,.44,.44)
   for(let i of [3,5]){cir(indigo,x,i,z+(4.2-i*.21)/2,.79,.22,.79,Math.PI/2);cir('#85dcea',x,i,z+(4.2-i*.21)/2+.13,.56,.13,.56,Math.PI/2)}
  }
 }
 function dock(x,z,n=11){
  for(let i=0;i<n;i++)box(['#d79353','#eba664','#e39857'][i%3],x,.01,z+i*.81,6.06,.28,.77)
  for(let i of [-1,1])for(let j of [0,3,6,n-1]){
   let u=x+i*2.83,v=z+.81*j;cir(cedar,u,.04,v,.44,1.42,.44);cir(cream,u,.61,v,.48,.17,.48);cir('#da9356',u,.76,v,.44,.12,.44)
  }
 }
 function smallHouse(x,z,w,design,jobs=false){
  const roof=design?.color||(jobs?'#706bbf':'#269e82'),trim=jobs?'#413b81':'#22665a'
  const F=z+1.367
  box(wood,x,.209,z,w+.112,.419,2.741)
  box(cream,x,1.049,z,w,1.471,2.71)
  for(let s of [-1,1]){
   const u=x+s*w*.293
   box(trim,x+s*(w/2-.066),1.057,F,.162,1.509,.153)
   if(design?.deco===6){
    cir(trim,u,1.108,F+.026,.936,.181,.936,Math.PI/2)
    cir('#84dcf4',u,1.108,F+.115,.715,.089,.715,Math.PI/2)
   }else{
    box(trim,u,1.097,F,.878,.957,.127)
    box('#84dcf4',u,1.084,F+.079,.693,.794,.091)
   }
   box(milk,u,1.101,F+.167,.068,.766,.033)
   box(milk,u,1.117,F+.182,.713,.061,.028)
   box(wood,u,.583,F+.156,1.011,.146,.452)
   for(let j=-1;j<=1;j++)leaf(j%2?red:gold,u+j*.278,.756,F+.298,.24,.218,.247)
  }
  box(cedar,x,.854,F,1.065,1.709,.161);box(roof,x,.804,F+.103,.821,1.591,.133)
  box(trim,x,1.214,F+.197,.499,.427,.048);box('#82d7ef',x,1.214,F+.229,.361,.312,.056)
  box(wood,x,.097,F+.211,1.226,.171,.432)
  orb(gold,x+.27,.635,F+.193,.168,.166,.168)
  const shape=design?.f||0,n=shape===2?3:6
  box(trim,x,1.828,z,w+.441,.188,3.066)
  for(let i=0;i<n;i++){
   const q=i/n,b=1-q,y=1.977+q*(shape===1?1.269:.984)
   const width=shape===0?w+.462-.195*q:shape===1?w+.406:w+.362-q*1.171
   const depth=shape===0?3.256*Math.sqrt(1-q*q):3.227*b
   box(roof,x,y,z,width,1.3/n+.044,depth)
   for(let j=-3;j<=3;j++)box(roof,x+j*(width/7),y+.65/n+.029,z+depth*.5-.132,width/7-.047,.069,.309)
  }
  if(design?.deco===7)for(let j=-4;j<=4;j++)box(j%2?milk:roof,x+j*w/9,1.73,F+.253,w/9,.148,.587,.458)
  if(design?.deco===8){
   box(cedar,x+1.507,3.017,z,.116,1.766,.123)
   box(red,x+1.849,3.684,z,.781,.374,.101)
  }
  at(x,2.822,F+.238,()=>{
   box(trim,0,0,0,1.36,1.18,.213)
   box(cream,0,.015,.087,1.245,1.091,.172)
   if(jobs){
    box(cedar,0,.126,.177,.457,.337,.136)
    box(cedar,0,-.036,.203,.911,.524,.154)
    box('#f6b532',0,-.051,.286,.845,.216,.061)
    box(milk,0,-.016,.318,.177,.171,.083)
   }else if(design?.patch)patch(design.patch,0,0,.202,1.025)
   else{
    box(red,0,-.034,.187,.551,.566,.112,0,0,.786)
    for(let s of [-1,1])orb(red,s*.197,.165,.201,.476,.486,.16)
   }
  },-.645)
 }
 function paving(){
  // A patterned stone promenade in the harbour, with a compass-kite inlay.
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   at(20,.076,17,()=>{
    box('#ffcc74',0,0,3.914,.851,.011,.156)
    box('#f2b463',0,.013,4.256,.379,.022,.379,0,.786)
   },0,a)
  }
  for(let i=0;i<4;i++)at(20,.101,17,()=>{
   for(let j=0;j<7;j++){
    const dy=.155+j*.367
    box(['#e7804c','#f5a947','#68bfba','#ffb83f'][i],0,0,dy,1.358-j*.201,.035,.369)
    box('#ffecaa',-.054,.023,dy,.064,.017,.354)
   }
  },0,i*Math.PI/2)
  cir('#e49e51',20,.137,17,1.739,.043,1.739)
  cir(cream,20,.163,17,1.513,.038,1.513)
  box('#31aeab',20,.186,17,.86,.036,.86,0,.785)
  box(cream,20,.202,17,.417,.042,.417,0,.785)
 }
 function landmass(d){
  const night=d===5&&shorePlots.sky()>0
  box(night?'#2f387e':d===2?'#138dba':'#118eac',-5,-.86,9,200,.36,200)
  let turf=beyond(d)?.turf||['#84cc5c','#82c64e','#ffdd91','#8cc755','#9ade74',night?'#54599e':'#96d4c6'][d],edge=edgeZ(d)
  if(forms.g?.userData.district!==d){
   forms.g?.dispose()
   forms.g=coastGeometry(d)
  }
  const rings=night?['#4f7ac9','#6f92e5','#94ebfa','#887ccb','#b3a5ef',turf]:
   ['#56d9db','#7feada','#ccfff1','#e7a567','#ffe199',turf]
  for(let i=0;i<3;i++){
   const spread=[7.81,5.25,3.41][i]
   part('g',(night?['#364d95','#3e62ac','#497ac0']:['#149fba','#1bacbd','#27c8cc'])[i],20,-.877+i*.022,edge/2,40+spread*2,.42,edge+spread*2)
  }
  for(let i=0;i<rings.length;i++){
   const spread=[2.42,1.66,1.08,.93,.8,0][i]*(d===2?1.14:1)
   const top=[-.58,-.51,-.438,-.378,-.24,0][i]
   part('g',rings[i],20,top-.21,edge/2,40+spread*2,.42,edge+spread*2)
  }
  shorelineDetail(kit,d)
  for(let i=0;i<850;i++){
   let x=rand()*98-28,z=rand()*74-22
   if(x>0&&x<40&&z>-.3&&z<edge)continue
   box(night?rand()>.6?'#696fc3':'#3686bc':rand()>.45?'#69e7e6':'#1eb7d5',x,-.64,z,.42+rand()*1.83,.02,.09+rand()*.31)
  }
  for(let i=0;i<116;i++){
   let x=rand()*68-14,z=rand()*49-6
   if(x>-2&&x<42&&z>-2&&z<edge+2)continue
   box('#c7ffff',x,-.612,z,.52,.02,.102);box('#c7ffff',x,-.61,z,.119,.02,.43)
  }
  coastWorks(kit,d)
  if(beyond(d)){
   buildPort(kit,beyond(d))
   dock(20,edge-.7,Math.round((32.45-edge)/.81));gate(d)
   return
  }
  let sand=d===2?'#f4d6a4':night?'#afa3ef':'#ffd588'
  const [west,east]=coastRoad(d)
  box(sand,(west+east)/2,.013,17,east-west,.04,4.05)
  for(const end of [west,east])cir(sand,end,.012,17,4.07,.04,4.07)
  box(sand,20,.018,14.38,5.73,.045,19.25)
  box(sand,20,.017,edge-2,5.69,.041,4.13)
  if(d===0){
   cir('#f3bd6a',20,.015,16.46,22,.046,14.4)
   cir('#ffdd98',20,.017,16.46,21.697,.048,14.146)
   for(const x of [doors.post[0],doors.bakery[0]])cir('#ffdd98',x,.018,15.939,10.927,.034,6.51)
   for(const x of frontLots)cir('#ffdb94',x,.014,promenadeZ-1.072,6.701,.036,5.439)
  }else if(d===2){
   for(let i=0;i<35;i++){
    const x=4.67+i*.952
    box(i%3?'#fbe4bd':'#ffebc7',x,.036,17,.922,.024,3.887)
   }
  }
  let pave=.049
  districtPaths(d,(round,c,x,z,w,h,a)=>{
   if(d===2){
    // Low-contrast shell paths leave the ride entrances easy to read.
    if(c==='#965839')return
    c=c==='#bb6637'?'#e6be84':c==='#ffc16e'?'#ffdfa7':'#ffebc3'
   }
   pave+=.000026
   part(round?'c':'b',c,x,pave,z,w,.001,h,0,a)
  })
  cir(d===2?'#f2cc92':night?'#d7acff':'#fbbf71',20,.041,17,11.73,.033,11.73)
  cir(d===2?'#ffedc7':night?'#c7bdfd':'#ffe39b',20,.059,17,10.86,.025,10.86)
  if(d!==2)for(let i=0;i<26;i++){let a=i*Math.PI/13;box('#fff3bd',20+Math.sin(a)*4.96,.08,17+Math.cos(a)*4.96,1.05,.05,.67,0,a)}
  let height=.079
  promenade(d,(round,c,x,z,w,h,a)=>{
   if(d===2&&z<11){
    if(round)return
    c=c==='#ed9952'?'#f7d59b':'#ffdeb0'
   }
   height+=.00077
   part(round?'cu':'bu',c,x,height,z,w,.003,h,0,a)
  })
  for(let i=0;i<65;i++){
   const x=1.65+rand()*36.7,z=15.33+rand()*3.3
   if(Math.abs(x-20)>5.55&&d!==2&&x>=west&&x<=east)box(night?'#d7c6ff':i%3?'#ffdf9f':'#efbf78',x,.041,z,rand()*.49+.22,.012,.24)
  }
  for(let i=0;i<566;i++){
   let x=1.04+rand()*37.9,z=1.39+rand()*(edge-2.25)
   if(!onShore(d,x,z,.37)||Math.abs(x-20)<3.03||Math.abs(z-17)<2.11||Math.hypot(x-20,z-17)<5.8)continue
   if(!d&&x>23.6&&x<28&&z>19.3)continue
   if(d>=4&&(Math.abs(x-7)<3.25||Math.abs(x-33)<3.25)&&z>7&&z<16)continue
   if(d===2&&i%4)continue
   if(i%5===0&&d!==2&&d!==5)flower(x,z)
   else box(night?'#b3b8ff':d===2?'#ffcd74':(i%3?'#92ce50':'#b4eb74'),x,.017,z,.11+rand()*.37,.036,.12+rand()*.32)
  }
  dock(20,edge-.7,Math.round((32.45-edge)/.81))
  gate(d)
 }
 function district(d){
  landmass(d)
  if(beyond(d))return
  districtGardens(kit,d)
  if(d>=4){
   island3D(kit,d);bedsOutside(kit,d)
   const picnic=kitePicnic.active(d)
   if(picnic)picnicArt.model(kit,picnic)
   return
  }
  if(d===0){
   paving()
   for(let x of [2,5,8,12,15,24,27,31,36,39])tree(x,3.2,.83+rand()*.44)
   for(const [x,z,k] of quayTrees)tree(x,z,k+rand()*.063)
   fence(1.5,6,1.5,13);fence(38.6,6,38.6,13)
   tower(20,4.9)
   for(const id of Object.keys(doors))harbourHouse(kit,id,style)
   if(style.displays?.[1])at(24.921,.14,21.1,()=>craftedFurniture(kit,style.displays[1]),0,0,0,.633)
   if(style.displays?.[2]){
    const p=style.displays[2]
    box(wood,18.032,1.177,7.29,2.15,.164,1.461)
    at(18.032,1.254,7.29,()=>smallHouse(0,0,4.52,p),0,.086,0,.442)
   }
   bunting(12.64,11.9,18,9.37,3.01);bunting(22,9.37,27.52,11.9,3.01)
   bench(finds[2].x,finds[2].z,style.bench||'#d87a31');pots(28,13,aqua);at(finds[4].x,.484,finds[4].z,()=>board(0,0));box(wood,finds[4].x,.276,finds[4].z,.21,.55,.17)
   // The curbside post box sits clear of both possible cottage roofs.
   at(finds[0].x,0,finds[0].z,()=>{
    cir(cedar,0,.71,0,.23,1.42,.23)
    cir(cedar,0,.124,0,.849,.248,.792);cir(gold,0,.274,0,.597,.091,.619)
    box(red,0,1.45,0,1.23,1.32,.83);cir(red,0,2,0,1.23,.83,1.23,Math.PI/2)
    box(ink,0,1.87,.44,.91,.19,.09);box(milk,0,1.39,.44,.63,.31,.1)
    box(gold,.66,2.1,0,.1,.68,.2);box(red,.822,2.43,0,.416,.27,.116)
    box(gold,0,.908,0,1.261,.108,.883)
    for(const s of [-1,1])orb(gold,s*.468,1.095,.462,.09,.09,.091)
   })
   box(red,26,.057,21,3,.06,2.2)
   for(let i=0;i<5;i++)for(let j=0;j<4;j++)if((i+j)%2===0)box(cream,24.8+i*.6,.097,20.175+j*.55,.599,.05,.549)
   if(S.club?.donated)produce(kit).picnic(style.displays?.[1])
   sunwharfChanges(kit,style)
   cir(wood,15,1.18,8,.13,2.36,.13);part('t',gold,15,1.86,8,.99,.91,.99);orb(cedar,15,1.38,8,.32,.32,.32)
   cir(cedar,24,1.63,10,.13,3.26,.13);box(red,24.63,2.93,10,1.26,.65,.13);box(cream,24.63,2.93,10.08,.33,.33,.13)
   for(let x of [13.8,26.8]){tree(x,5.96,.86);pots(x===13.8?11.84:x,22.7)}
  }else if(d===1){
   for(let x of [3.6,7.5,11.3,26,30,34,38])for(let z of [3.71,8.24,12.4])if(x!==26||z!==12.4)tree(x,z,x===11.3&&z===8.24?.54:.76+rand()*.34,true)
   for(let x of [3.7,6.7,32,35,37.9])tree(x,22,.91,true)
   fence(29,16.1,35,16.1);fence(8,25,15,25);house(11.54,20,5.6,3.58,'#41b389','#167d67')
   for(let i=0;i<14;i++)box(i<5&&S.n<4?'#c7ac7d':sea,16.5,.096,1.4+i*1.49,2.59,.055,1.52)
   for(let z of [6.26,16,17.47,19.1])for(let i=0;i<4;i++)box('#dd934e',16.5,.169,z+i*.38,3.22,.12,.36)
   orchardInlet(kit)
   bench(22,5);bench(25,10);pots(26,21,gold);produce(kit).garden()
   leaf('#e0d4a7',8,.38,13,1.74,1.27,1.41);bunting(20.8,5,25,5,3.44)
   if(S.n>=5)bunting(23.5,19.3,31.8,20.4)
   shoreOutside(kit,d)
  }else if(d===2){
   midway=pearlMidway(kit)
   fence(25,9.6,35,9.6);fence(4,15,14,15);bench(18,11);house(10.8,21.7,5.4,3.63,'#f89537','#dd5421')
   if(S.n<7){board(24,4);board(5,17)}

  }else{
   for(let x of [2,6,10,14,26,30,34,38]){pine(x,3,4+rand()*3);pine(x-1,6,3+rand()*2)}
   for(let x of [3,5,35,38]){pine(x,21.55,5.86);pine(x,12,4.98)}
   tower(20,6,true);board(19,25);board(6,17);bench(13,10);bench(9,20);fence(4.4,24.1,14,24.1);fence(25,24.1,35.6,24.1)
   for(let i=0;i<7;i++)leaf('#959781',26+i, .32,17,1.33,1.3,1.2)
   for(let x of [16,31])box(wood,x,.56,x===16?6:20,1.58,1.12,1.44)
   bunting(7,18.8,14,18.8);cir(wood,27,.88,12,.25,1.76,.25);cir(indigo,27,1.766,12,.548,2,.548,Math.PI*.39,.42)
   shoreOutside(kit,d)
  }
  for(let i=0;i<15;i++){let x=rand()*36+2,z=[2,edgeZ(d)-1][i%2];if(d===2||!onShore(d,x,z,.6)||z>10&&(Math.abs(x-20)<3.5||(d===0&&(x<10||x>29))))continue;leaf('#67ba48',x,.4,z,1.52,1.03,1.22)}
 }
 function wheels(d){
  if(d!==1&&d!==3)return
  rotor=d===3?start(20,6.057,8.977):start(17,2.76,10.2)
  if(d===3)millSails(kit,shoreGames.get('squares'))
  else millCups(kit)
  finish(true,true)
 }
 function animations(d){
  const edge=edgeZ(d)
  for(const [i,[x,z,k,a]] of [[d?32.86:29.2,edge+(d?4.231:5.332),1.099,.21],[2.82,edge+5.765,.827,-.293],[44.74,9,.791,.663]].entries()){
   start(x,0,z)
   at(0,-.492*(1-k),0,()=>i===0&&beyond(d)?mailBoat(kit,beyond(d),seaMail.visited(beyond(d))):harbourBoat(kit,d,i),0,a,0,k)
   boats.push(finish(true))
  }
  start(12.69,0,29.268)
  for(let s of [-1,1]){
   orb(indigo,s*.783,-.224,0,.529,.596,3.796)
   wire(s*.718,.128,-.315,s*.448,.872,-.29,.109,wood)
   wire(s*.718,.128,1.073,s*.448,.872,.821,.109,wood)
   box(red,s*3.266,1.652,.195,.849,.196,1.383)
  }
  orb(milk,0,.991,0,1.416,1.339,5.573)
  orb(indigo,0,1.211,1.419,1.369,1.122,1.679)
  box(gold,0,1.679,.221,6.183,.171,1.397)
  for(let s of [-1,1]){
   box(cream,s*2.467,1.689,.219,.224,.18,1.436)
   wire(s*2.03,1.57,.203,s*.634,.736,.156,.089,cedar)
   for(let n=0;n<3;n++){
    const x=s*(.685-.051*n)
    cir(indigo,x,1.182,.554-.533*n,.428,.181,.428,0,0,Math.PI*.5)
    cir('#63d5ed',x+s*.094,1.184,.554-.533*n,.315,.086,.312,0,0,Math.PI*.5)
   }
   box(cream,s*.082,1.729,-2.268,.024,.291,.287,.782)
  }
  box(red,0,1.329,-2.176,.177,1.695,1.171)
  box(gold,0,.982,-2.361,2.161,.111,.673)
  cir(red,0,.971,2.478,1.059,.566,1.059,Math.PI/2)
  orb(gold,0,.967,2.872,.337,.341,.318)
  let plane=finish(true);plane.rotation.y=1.071;boats.push(plane)
  if(d===2)plane.scale.setScalar(.748)
  propeller=start(0,.961,2.819)
  box(ink,0,0,0,2.326,.138,.142)
  for(const side of [-1,1])box(milk,side*1.035,0,0,.169,.156,.149)
  plane.add(finish(true))
  start()
  for(let i=0;i<326;i++){
   const x=rand()*76-18,z=rand()*55-11
   if(x>-.36&&x<40.36&&z>-.6&&z<edge+.42)continue
   box(i%3?'#82f4ed':'#eefcf2',x,-.568,z,.615+rand()*1.217,.047,.102)
  }
  waterGlints=finish(true)

 }
 // A pair of independent piers leaves a clear walking lane. The flight
 // plaque is attached to the right upright, well clear of the courier.
 function gate(d){
  const c=d>=2?'#138a85':indigo
  for(const side of [-1,1]){
   const X=20+2.15*side
   cir(cedar,X,1.41,30.5,.299,2.76,.299)
   cir(c,X,.55,30.5,.513,.95,.513)
   for(let y of [.21,.87,2.42])cir(cream,X,y,30.5,.529,.127,.529)
   orb(gold,X,2.86,30.5,.418,.448,.418)
   orb(cream,X-.065,2.969,30.61,.112,.134,.114)
   box(c,X+side*.274,1.799,30.49,1.421,1.109,.351)
   box(cream,X+side*.274,1.797,30.697,1.239,.929,.109)
   box(c,X+side*.274,1.792,30.77,1.123,.841,.088)
   for(let i of [-1,1])wire(X+side*.08,1.78,30.859,X+side*.442,1.78+i*.284,30.86,.124,milk)
   for(let i=0;i<3;i++){
    const y=28.2-i*.97
    cir(cedar,20+side*2.111,.28,y,.243,.49,.243)
    orb(gold,20+side*2.111,.54,y,.331,.32,.331)
    orb(milk,20+side*2.11,.621,y+.064,.213,.184,.189)
   }
  }
  // Wind sock, beacon and a pair of inset boarding chevrons.
  cir(cedar,17.85,3.46,30.5,.111,1.49,.111)
  for(let i=0;i<5;i++)cir(i%2?milk:red,17.664-i*.289,4.066-i*i*.016,30.5,.626-i*.079,.31,.626-i*.079,0,0,Math.PI*.5+i*.079)
  for(let z of [29.52,30.17])for(let s of [-1,1])box(milk,20+s*.279,.213,z,.704,.049,.149,0,s*.574)
 }
 // Assemble detachable room models using the same shapes and surface colours.
 function buildProp(draw){
  const old=group
  const obj=start()
  scene.remove(obj)
  try{
   draw({...kit,shield:(x,z,w,h,fn)=>fn()})
   return finish(true)
  }finally{group=old}
 }
 const tailor={...kit,start,finish}
 function doll(k,x,z,look=style){
  const actor=characterRig(tailor,look,k)
  const scale=S.room?.88:.663
  actor.scale.set(scale,scale,scale)
  actor.position.set(x,.063,z)
  scene.add(actor)
  return actor
 }
 // Other players on the street. Tailor at most one new arrival per frame.
 // Model construction is spread across frames. Defer the matching tag
 // until this specific child and outfit have a model in this scene.
 const kidReady=p=>!!p.look&&kidModels.get(p.id)?.look===p.look
 function drawKids(cast,t,calm,surface){
  const present=new Set(cast.map(p=>p.id))
  for(const [id,m] of inkModels){
   if(!cast.some(p=>p.id===id&&p.ask===m.request)){
    disposeGroup(m);inkModels.delete(id)
   }
  }
  for(const [id,m] of kidModels)if(!present.has(id)){disposeGroup(m);kidModels.delete(id)}
  let sewing=true
  for(const [i,p] of cast.entries()){
   const look=players.style(p)
   let model=kidModels.get(p.id)
   if(!model||model.look!==look){
    if(!sewing)continue
    sewing=false
    if(model)disposeGroup(model)
    model=doll(0,p.x,p.z,look);model.scale.setScalar(p.level<townRules.FIRST?.575:.628)
    model.look=look;clearSight(model);kidModels.set(p.id,model)
   }
   model.position.set(p.x,surface(p.x,p.z),p.z)
   model.rotation.y=p.m.yaw
   poseCharacter(model,t+i*1.7,p.m.stride,p.m.wave,-.37,calm,p.m.walk,p.m)
   if(p.ask)drawInkMoth(p,model.position.y,t)
  }
 }
 // The signal stays upright, even if the owner turns or waves. Detaching
 // it here leaves the walk, face, job uniform and nearby children intact.
 function drawInkMoth(p,ground,t){
  let m=inkModels.get(p.id)
  if(!m){
   const piece=part=>buildProp(k=>streetInk.model(k,p.ask.trouble,part))
   m=piece('body')
   m.request=p.ask
   m.sails=[piece(-1),piece(1)]
   m.parcel=piece(0)
   m.parcel.position.set(0,-.07,.172)
   m.add(...m.sails,m.parcel)
   m.scale.setScalar(.91)
   clearSight(m)
   inkModels.set(p.id,m)
   scene.add(m)
  }
  const side=streetInk.side(p),bob=Math.sin(t*3.1),sway=Math.sin(t*1.56)
  const level=p.level<townRules.FIRST?1.74:1.913
  m.position.set(p.x+side*(1.058+sway*.062),ground+level+bob*.115,p.z+.202)
  m.rotation.set(-.36,-.174*side+.118*sway,.084*Math.sin(t*2.79))
  m.parcel.rotation.z=.17*Math.sin(t*2.79-1.74)
  m.parcel.rotation.x=.089*Math.sin(t*3.1-1.37)
  for(const [i,wing] of m.sails.entries()){
   const s=i?1:-1
   wing.rotation.y=s*(.33-.57*Math.sin(t*9))
   wing.rotation.z=s*.18*Math.cos(t*9)
  }
 }
 // A tiny shoulder companion is separate from the character skeleton.
 // A daily encounter can therefore change it without resetting the street,
 // the second player, moving friends, an outfit or the active walk.
 function drawPocket(t,ride,ground){
  const state=pocketWeather.phase()
  if(pocket&&pocket.state!==state){disposeGroup(pocket);pocket=null}
  if(!state)return
  if(!pocket){
   pocket=buildProp(k=>pocketWeather.model(k,state))
   pocket.state=state
   if(state===2){
    pocket.wings=[-1,1].map(s=>buildProp(k=>pocketWeather.model(k,state,s)))
    pocket.add(...pocket.wings)
   }
   clearSight(pocket)
   scene.add(pocket)
  }
  pocket.visible=!ride
  if(ride)return
  const side=pocketWeather.side(),bob=Math.sin(t*3.7),sweep=Math.sin(t*2.4)
  pocket.position.set(S.x+side*(1.126+.032*sweep),ground+1.741+bob*.059,S.z+.126)
  pocket.rotation.set(-.246,-side*.212+.093*sweep,-side*(state===1?.241:.11)+.084*bob)
  if(pocket.wings)for(const [i,wing] of pocket.wings.entries())wing.rotation.y=(i?1:-1)*(.323-.428*Math.sin(10*t))
 }
 function disposeGroup(g){
  g.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
  g.parent?.remove(g)
 }
 // One reusable transparent canvas for the tailor's mirror. The same joints,
 // clothing, palette, patches and motion as the walking world are used here.
 let mirror,portraitScene,lens
 function mirrorSize(width,height){
  if(!mirror){
   const canvas=document.createElement('canvas')
   const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
   if(!context)return
   mirror=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
   portraitScene=new T.Scene()
   const light=new T.DirectionalLight('#fff4da',2.43)
   light.position.set(-4,7,6)
   portraitScene.add(light,new T.HemisphereLight('#fffaff','#e8bdd7',1.927))
   lens=new T.OrthographicCamera(-2.31,2.31,2.31,-2.31,.1,30)
   lens.position.set(0,3.613,10);lens.lookAt(0,1.94,0)
  }
  if(mirror.domElement.width!==width||mirror.domElement.height!==height)mirror.setSize(width,height,false)
  return mirror
 }
 function letterStudio(r,ending){
  return letterMirror(r,ending,buildProp,mirrorSize,disposeGroup)
 }
 function windowLens(n){
  if(!mirrorSize(560,560))return
  return guestFrames.sculpt(n,buildProp,mirrorSize,disposeGroup)
 }
 function guardLens(looks){
  if(!mirrorSize(864,288))return
  const old=group
  try{return guardSculptor(tailor,buildProp,mirrorSize,disposeGroup,looks)}
  finally{group=old}
 }
 function paperStage(draft){
  const mirror=mirrorSize(1280,720)
  if(!mirror||mirror.getContext().isContextLost())return
  return paperBook.build(draft,{buildProp,mirrorSize,disposeGroup})
 }
 function teahouse(state){
  if(!mirrorSize(1280,720))return
  const old=group
  try{return teaTheatre(state,tailor,buildProp,mirrorSize,disposeGroup)}
  finally{group=old}
 }
 function preview(el,look,turn=0,action='still',role=0){
  if(!el||!mirrorSize(512,512))return
  const collectible=look?.collectible
  const pet=look?.kitFox
  const ornament=look?.ornament
  const float=look?.floatJob
  const guardian=look?.guardian,pilot=look?.pilot
  const actor=look?.study?buildProp(k=>look.study.customer&&look.study.kind===2?
   k.at(0,.401,0,()=>smallHouse(0,0,4.52,look.study.design),.209,0,0,.839):
   printRoom.model(k,look.study)):look?.sweet!=null?buildProp(k=>k.at(0,.53,0,()=>teaDish(k,look.sweet),0,0,0,1.119)):look?.specimen?buildProp(k=>k.at(0,.437,0,()=>wordModel(k,look.specimen),0,0,0,1.314)):pilot?tinyPilots.figure(tailor,pilot):guardian?guardianRig(tailor,guardian):float?buildProp(k=>k.at(0,.263,0,()=>festivalFloat(k,float,look.parts),0,0,0,.45)):ornament?buildProp(k=>k.at(0,1.839,0,()=>hangingCharm(k,ornament))):pet?bayFox.figure(tailor,pet):collectible?buildProp(k=>miniature(k,collectible)):role===7?makeGull():characterRig(tailor,look,role)
  // Attach a little tea stool to the turntable, never to the pelvis.
  // Its cushion ends just behind the knee so both feet hang free.
  if(action==='sit'&&role!==7){
   const stool=buildProp(k=>{
    const {box,cir,orb}=k
    for(let s of [-1,1])for(let z of [-.607,-.05]){
     box(cedar,.451*s,.004,z,.157,.622,.137,0,0,s*.093)
     cir(gold,s*.474,-.199,z,.173,.063,.177)
    }
    cir(wood,0,.261,-.323,1.507,.128,1.057)
    cir('#199b8b',0,.36,-.323,1.541,.129,1.059)
    cir('#ffce55',0,.372,-.323,1.559,.04,1.066)
    for(let i of [-1,1])orb(cream,.521*i,.344,.062,.096,.081,.049)
   })
   actor.add(stool)
   actor.position.y=.319
   actor.scale.setScalar(look.items?.[0]?.theme==='roles'?.896:.923)
  }
  if(pet){actor.scale.setScalar(1.372);actor.position.y=1.302}
  if(role===7){
   actor.scale.setScalar(1.718)
   actor.position.y=1.363
   actor.floorShade=buildProp(({part})=>part('cs',milk,0,-.516,.002,1.09,.011,.649))
   actor.add(actor.floorShade)
  }
  portraitScene.add(actor)
  const tile=document.createElement('canvas'),ctx=tile.getContext('2d')
  tile.width=tile.height=512
  tile.className='outfitPreview';tile.role='img'
  tile.setAttribute('aria-label',pilot?(pilot.guide?islandGuideName(pilot.d):flightSchool.pet(pilot.d)):t('Outfit preview','服飾預覽'))
  el.replaceChildren(tile)
  const animate=action!=='still'&&!S.calm,began=performance.now()
  // Leave headroom for long ears at the top of a cheer.
  if(action!=='sit'&&!role&&look.items?.[0]?.theme==='roles'){
   // The bent wizard tip and tall woodpecker comb need extra headroom,
   // particularly as a waving courier tips their head back.
   actor.scale.setScalar(animate&&action==='cheer'?.843:.942)
   actor.position.y=.043
  }else if((role===1||role===6)&&action!=='sit'&&action!=='cheer'){
   actor.scale.setScalar(.939)
   actor.position.y=.057
  }else if(!guardian&&!pilot&&role!==7&&animate&&action==='cheer')actor.scale.setScalar(.89)
  let last=0
  function paint(ms){
   if(!tile.isConnected||el.closest("dialog:not([open])")){disposeGroup(actor);return}
   if(ms-last>=32||!last){
    last=ms
    const time=animate?(ms-began)*.001:0
    const m=mirrorMotion(action,time,!animate,role,look.propSet)
    if(action==='sit'&&role!==7)posePassenger(actor,{id:'wheel',time,still:!animate},1)
    else if(pilot)actor.fly(time,!animate,action)
    else if(guardian)flyGuardian(actor,guardianPose(guardian,time,!animate,action,guardian.kick,guardian.turn))
    else if(pet){
     const f=bayFox.poseAt(action,time,true)
     actor.scale.setScalar(f.hearts||action==='flip'||action==='cheer'?1.103:1.372)
     actor.position.y=(action==='flip'||action==='cheer'?1.543:1.302)+f.rise*.434
     bayFox.pose(actor,f,-.13)
    }else if(role===7){
     const p=gullMotion(time,m,!animate,action==='roost'||action==='sit')
     actor.flap(p)
     actor.position.y=1.363+p.lift
     actor.floorShade.position.y=-p.lift/actor.scale.y
     actor.floorShade.scale.x=1-.4*p.lift
    }else if(!look.study&&look.sweet==null&&!look.specimen&&!float&&!collectible&&!ornament)poseCharacter(actor,time,m.stride,m.wave,-.111,!animate,m.walk,m)
    actor.rotation.y=turn*Math.PI/2+(action==='spin'?time*1.6:0)
    mirrorSize(512,512).render(portraitScene,lens)
    ctx.clearRect(0,0,512,512);ctx.drawImage(mirror.domElement,0,0)
   }
   portraitScene.remove(actor)
   if(animate)requestAnimationFrame(ms=>{portraitScene.add(actor);paint(ms)})
   else disposeGroup(actor)
  }
  paint(began)
 }
 // Both the postcard booth and the walking world use the same gull.
 function makeGull(){
  // The feet, head, beak, eyes, wing feathers and neckerchief have their
  // own pivots. The same small bird perches in town and plays in the booth.
  start()
  part('h',milk,0,-.012,0,.941,.801,1.069)
  for(let j=-1;j<=1;j++){
   const x=.112*j
   part('e','#3b4b69',x,.072,-.488,.234,.453,.163,-1.309,j*.131)
   part('e','#bbcbdb',x,.053,-.396,.236,.438,.166,-1.309,j*.131)
  }
  cir('#245374',0,.191,.181,.838,.168,.806)
  for(const s of [-1,1]){
   part('q',indigo,s*.196,.182,.325,.447,.14,.452,.262,-s*.412,s*.236)
   for(let j=0;j<6;j++){
    const u=.173*j
    wire(s*(.061+u*.376),.13+.082*u,.592-.197*u,s*(.089+u*.368),.134+(j%2?.018:-.008)+.086*u,.586-.197*u,.021,'#ffedbe')
   }
  }
  part('q','#21446a',0,.123,.579,.182,.144,.164,.211,.1,.184)
  orb(gold,0,.124,.667,.086,.081,.04)
  const o=finish(true)
  function joint(parent,x,y,z,draw){
   start(x,y,z);draw()
   const link=finish(true)
   parent.add(link)
   return link
  }
  const cranium=joint(o,0,.32,.239,()=>{
   part('h',milk,0,.149,.077,.948,.817,.856)
   for(const s of [-1,1]){
    orb('#ff996e',s*.328,.101,.368,.178,.156,.107,-.113,s*.261)
    for(let j=0;j<2;j++)orb('#ffc997',s*(.3+j*.045),.121,.42,.016,.042,.022,0,0,-.263)
   }
   // Rounded upper bill with a dark inside and two minute nostrils.
   part('h','#bc5432',0,.112,.546,.336,.118,.312)
   part('h','#ffc13f',0,.138,.558,.347,.129,.367)
   for(const s of [-1,1])orb('#ae571e',s*.063,.19,.582,.024,.023,.042,-.218)
  })
  const crest=joint(cranium,0,.488,.02,()=>{
   for(let j=-1;j<=1;j++)part('e',milk,j*.086,.103-j*j*.028,-.058,.169,.314-j*j*.081,.129,-.907,.114,j*-.737)
  })
  const gaze=joint(cranium,0,.235,.427,()=>{
   for(const s of [-1,1]){
    orb('#392633',s*.202,0,0,.129,.187,.1,0,.258*s)
    orb('#78503a',s*.201,-.049,.023,.085,.066,.064)
    orb(milk,s*.202-.018,.039,.044,.045,.049,.037)
    orb('#ffc878',s*.202+.01,-.037,.057,.025,.026,.019)
   }
  })
  const bill=joint(cranium,0,.083,.421,()=>{
   part('h','#e78426',0,-.026,.137,.302,.096,.334)
   orb('#a73423',0,.013,.139,.242,.051,.278)
   orb('#ff7c6b',0,.028,.188,.175,.041,.159)
  })
  const knot=joint(o,0,.111,.563,()=>{
   for(const s of [-1,1]){
    part('e',indigo,.089*s,-.141,.013,.116,.347,.109,-.207,.187*s,s*.386)
    orb('#ffe6aa',.113*s,-.189,.069,.04,.043,.025)
   }
  })
  o.wings=[];o.feet=[]
  for(const s of [-1,1]){
   const foot=joint(o,.179*s,-.26,.07,()=>{
    wire(0,0,0,0,-.213,.011,.079,'#bc6920')
    cir('#ee8c21',0,-.124,.011,.091,.113,.096)
    for(let j=-1;j<=1;j++){
     part('e',gold,j*.064,-.208,.084,.134,.249,.069,-1.519,-j*.496)
     orb('#ffcd3f',j*.059,-.219,.119,.126,.075,.198,0,j*.464)
    }
   })
   o.feet.push(foot)
   const wing=joint(o,s*.319,.101,.031,()=>{
    orb(milk,s*.269,0,0,.793,.241,.603)
    for(let j=-1;j<=1;j++){
     part('e','#39466b',s*(.718-j*j*.072),-.016,j*.14-.036,.239,.429,.156,0,-j*s*.367,-s*1.58)
     part('e','#bdcbdd',s*(.531-j*j*.049),.033,j*.145-.018,.254,.428,.17,0,-j*s*.332,-s*1.48)
     part('e',milk,s*(.317-j*j*.041),.056,j*.144,.277,.422,.19,0,-j*s*.226,-s*1.45)
    }
   })
   o.wings.push(wing)
  }
  o.scale.setScalar(.813)
  o.flap=p=>{
   cranium.rotation.set(p.pitch,p.turn,p.tilt)
   crest.rotation.x=p.flutter
   gaze.scale.y=1-.926*p.lid
   bill.rotation.x=.064+.613*p.open
   knot.rotation.set(-p.flutter,.153*p.turn,.443*p.tilt)
   for(let i=0;i<2;i++){
    const s=i?1:-1
    // Fold the tips over the tail. The body stays planted on the perch.
    o.wings[i].rotation.set(.071+.295*p.fold,s*p.fold,s*p.wing+p.asym,'YXZ')
    o.feet[i].rotation.x=p.foot+s*p.stride
   }
  }
  return o
 }
 function build(){
  for(let g of [...scene.children])if(g.isGroup){
   disposeGroup(g)
  }
  let seed=3141+S.d;rand=()=>((seed=seed*16807%2147483647)/2147483647)
  rotor=bird=moth=midway=waterGlints=null;skyKites=[];style=lifeStyle()
  pocket=null;kidModels.clear();inkModels.clear();npcs3D=[];parade=[];boats=[];doorLeaves=[];propeller=null;lifeMotion=weather=null;automata=[]
  start()
  const pier=S.d===2&&S.pier&&!S.room
  const phase=kit.dusk=S.d===5?(S.room?0:shorePlots.sky()):awayLight()
  lightLevel=phase===1?.38:phase===2?(S.room&&!currentField()?.77:1):0
  lightPark(phase,false)
  if(phase){
   lamps.value=S.d===5?lampBank([
    7,1.96,12.44,.046,33,1.96,12.44,.046,20,3.46,10.617,.042,20,1.61,17,.052,
    27,1.47,10.64,.064,10,.86,21.5,.063,30,.86,21.5,.063,20,1.743,27,.04,
    13,1.847,13,.081,20,6.42,8.93,.053
   ]):lampPositions(dayTrip(),currentField()||venue(S.room))
   if(phase===2){
    sun.color.set('#afc3ff');sun.intensity=.87
    sky.color.set('#95afff');sky.groundColor.set('#ae8fc8');sky.intensity=1.21
   }
  }
  parkDeck=null
  if(pier)midway=starPier(kit,start,finish)
  else if(S.room){
   if(S.room==='glasshouse')buildGlassHouse(kit)
   else if(shoreRooms.here())buildShoreRoom(kit)
   else if(currentField())buildPort(kit,dayTrip(),currentField())
   else if(venue(S.room))buildPort(kit,dayTrip(),venue(S.room))
   else{
    furnishedRoom(kit,style)
    if(S.detail)terrace(kit)
   }
   finish()
  }else{
   streetView=true
   try{district(S.d)}finally{streetView=false}
   if(midway){
    finish()
    start()
    shoreOutside(kit,2)
    if(S.n<7)board(12,16)
    if(S.n<9&&!S.craft?.beats)bunting(4,14.3,10,14.3)
    bunting(11.38,14.3,16,14.3)
    fence(19,20.48,24,20.48)
    smallFinds(kit)
    parkDeck=finish(false,true)
    midway=midway(start,finish)
   }else{
    shield(20,15,21,8,()=>smallFinds(kit));finish()
    wheels(S.d)
   }
   animations(S.d)
   const day=kitePicnic.active(S.d)
   if(day){
    const actor=doll(day.h+1,...kitePicnic.hostPlace)
    actor.role=day.h+1
    npcs3D.push(actor)
   }
   for(let [i,n] of npcs.entries())if(n.d===S.d){
    const actor=n.suit?doll(0,n.x,n.z,visitorLook(n)):doll(i+1,n.x,n.z)
    actor.role=i+1
    npcs3D.push(actor)
   }
  }
  if(S.detail&&!pier)lifeMotion=streetDetails(kit,start,finish)
  if(dayTrip()&&S.detail&&!S.calm)weather=islandAir(kit,start,finish)
  if(!S.room&&S.d===2&&!pier){
   parade=parkGuests(0).map(({look,x,z})=>{
    const model=doll(0,x,z,look)
    model.scale.setScalar(.532)
    return model
   })
  }
  visitors=dayTrip()&&!S.room?tourCast(dayTrip()).map(p=>{
   if(p.guardian){
    const spirit={i:p.guardian.i,storm:false}
    const friend=guardianRig(tailor,spirit)
    friend.scale.setScalar(.588)
    friend.position.set(p.x,.387,p.z)
    friend.keeperSpirit=spirit
    start()
    part('cs',milk,0,-.612,0,2.028,.043,1.169)
    friend.add(finish(true))
    scene.add(friend)
    return friend
   }
   const npc=doll(0,p.x,p.z,guestStyle(p.code))
   npc.scale.setScalar(.582)
   return npc
  }):[]
  if(venue(S.room)){
   const v=keeper(venue(S.room))
   const host=doll(v.role,v.x,v.z,v.look)
   host.scale.setScalar(.749);host.shopkeeper=true
   visitors.push(host)
  }
  palActor=PAL.look?doll(0,PAL.x,PAL.z,PAL.look):null
  if(palActor)palActor.scale.multiplyScalar(.948)
  for(const actor of [...npcs3D,...visitors,...parade,palActor])if(actor)clearSight(actor)
  petActor=bayFox.arrive(tailor)
  partner=crew.on?doll(0,crew.x,crew.z,festival.dress(crew.look(),1)):null
  hero=doll(0,S.x,S.z,festival.dress(style,0))
  hero.rotation.y=S.theta||0
  if(floorboards.inside(S.room))for(const actor of [hero,partner,palActor])if(actor)actor.tread=floorboards.foot
  if(S.n>=3){
   bird=makeGull()
   clearSight(bird)
   if(S.dotRest){
    // A post outside the path also supports Dot in rooms away from water.
    const {x,y,z}=dotRoost()
    start(x,0,z)
    const top=y-.414
    cir(cedar,0,(top-.19)/2,0,.362,top+.211,.36)
    for(const s of [-1,1]){
     wire(s*.091,.04,.152,s*.091,top-.118,.152,.022,wood)
     orb('#ffc651',s*.21,top-.154,.157,.093,.096,.075)
    }
    cir(indigo,0,top-.152,0,.441,.159,.439)
    cir(cream,0,top-.146,0,.459,.034,.457)
    cir('#88502f',0,top-.058,0,.703,.111,.641)
    cir('#edbc71',0,top-.017,0,.704,.036,.64)
    clearSight(finish(true))
   }
  }
  if(!S.room&&!pier&&S.n<12&&Math.floor(S.n/3)===S.d){
   const f=taskNPC()
   start(f.x+1.45,2.36,f.z)
   for(let i of [-1,1]){
    leaf('#62419c',i*.34,.21,0,.74,.98,.37,0,0,-i*.71);leaf('#a570c4',.33*i,-.21,0,.46,.56,.27,0,0,i*.57)
    orb('#fcbf31',i*.45,.28,.16,.16,.23,.075)
   }
   orb('#382548',0,0,0,.4,.89,.45);moth=finish(true);moth.scale.set(.724,.724,.724)
  }
  if(!S.room&&!pier&&S.festival&&harbourKite(S.d)){
   const [x,y,z,size]=harbourKite(S.d)
   const border=[gold,aqua,red,'#e491dc'][S.d%4]
   start(x,y,z)
   printRoom.kiteBody(kit,S.festival,border)
   const kite=finish(true,true)
   kite.scale.setScalar(size);skyKites.push(kite)
  }
  guards=patrol.active()?guardModels(kit,start,finish):null
  renderer.shadowMap.needsUpdate=true
  resize()
 }
 let W,H,A,B,camX,camZ
 function resize(){
  W=innerWidth;H=innerHeight;renderer.setPixelRatio(Math.min(S.detail?1.65:1,devicePixelRatio));renderer.setSize(W,H,false)
  const ratio=W/H
  A=S.room?Math.max(19.65,Math.min(36,ratio*17.81))*S.zoom:Math.max(21.86,Math.min(51,Math.max(43.5,ratio*27.85),ratio*34.2))*S.zoom
  // Short windows need the top shelf and the player's feet in view.
  if(S.room&&workingRooms.home()&&H<403)A*=1+Math.min(.119,(403-H)*.00148)
  if(currentField())A=Math.max(19.56,Math.min(51.5,Math.max(43.76,ratio*28.255),ratio*36.74))*S.zoom
  if(S.pier&&S.d===2&&!S.room)A=Math.max(A,27.14*S.zoom)
  if(S.stroll&&!patrol.active())A=Math.max(10.48,ratio*(S.room&&!currentField()?10.35:12.24))*Math.max(.825,S.zoom)
  B=A/ratio
  Object.assign(camera,{left:-A/2,right:A/2,top:B/2,bottom:-B/2});camera.updateProjectionMatrix()
  camX=camZ=null
 }
 const vec=new V,ray=new T.Raycaster,plane=new T.Plane(new V(0,1,0),0)
 function project(x,y,z){
  vec.set(x,y,z).project(camera)
  return [(1+vec.x)*W/2,(1-vec.y)*H/2]
 }
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(2*x/W-1,1-2*y/H),camera)
  ray.ray.intersectPlane(plane,vec);return [vec.x,vec.z]
 }
 // The world player is the passenger. Reparent the complete rig, garments
 // included, to the moving seat. No screen-space double or second renderer.
 const anchor=new V,face=new V,focus=new V,stepOn=new V,companionSeat=new V,platform=new V
 const days=[
  ['#fff2dc',2.22,'#fffaff','#d4bbdc',1.94,'#96e4fc'],
  ['#ffb56b',2.36,'#ffb3b2','#cd9fce',2.38,'#ffad8b'],
  ['#b8cbff',1.36,'#98baff','#c29be5',1.86,'#27346f']
 ]
 const skies=days.map(a=>new Color(a[5])),pierSea=new Color('#3999b1')
 function lightPark(n,on){
  const [sunTint,beam,top,bottom,ambient]=days[n]
  sun.color.set(sunTint);sun.intensity=beam
  sky.color.set(top);sky.groundColor.set(bottom);sky.intensity=ambient
  scene.background=on?skies[n]:null
 }
 let trip=null,wide=0
 function rideView(r,vehicle,dt){
  const wheel=r.id==='wheel',pony=r.id==='lantern',train=r.id==='coaster',ship=r.id==='ship'
  const board=r.board??1,zoom=gestureEase(board,0,1)
  const seat=zoom
  const targetWide=ridePanorama(r)
  wide=trip!==r||r.still?targetWide:wide+(targetWide-wide)*(1-Math.exp(-9*dt))
  trip=r
  lightPark(r.sky||0,true)
  if(train||ship)scene.background=pierSea
  const pair=partner&&r.pair&&vehicle.pairSeat
  if(hero.parent!==vehicle)vehicle.add(hero)
  // Positions of the feet on the queue side of the ride and of the hips
  // on the seat are resolved in the same frame, even on a rocking boat.
  vehicle.worldToLocal(stepOn.set(S.x,.05,S.z))
  const fit=rideFittings[r.id]
  const lift=Math.sin(Math.PI*seat)
  hero.position.set(stepOn.x*(1-seat)+(pair?.first||0)*seat,stepOn.y*(1-seat)+(fit.y-.594*hero.scale.y)*seat+
   lift*(ship?.906:train?.816:pony?.583:.742),stepOn.z*(1-seat)+fit.z*seat)
  const facing=(r.leaving?0:(r.fromYaw??S.theta??0))-vehicle.rotation.y
  hero.rotation.set(0,Math.atan2(Math.sin(facing),Math.cos(facing))*(1-gestureEase(seat,0,.912)),0)
  posePassenger(hero,r,seat)
  vehicle.getWorldPosition(anchor)
  hero.joints.head.localToWorld(face.set(0,.015,.68))
  r.vehicle={x:anchor.x,y:anchor.y,z:anchor.z}
  r.rider={x:face.x,y:face.y,z:face.z}
  hero.joints.head.getWorldPosition(stepOn)
  r.portraitCentre={x:stepOn.x,y:stepOn.y,z:stepOn.z}
  r.attached=hero.parent===vehicle
  if(pair){
   const carriage=pair.other,q=r.pair
   partner.visible=true
   if(partner.parent!==carriage)carriage.add(partner)
   carriage.worldToLocal(stepOn.set(q.x,.05,q.z))
   partner.position.set(stepOn.x*(1-seat)+(pair.second||0)*seat,stepOn.y*(1-seat)+(fit.y-.594*partner.scale.y)*seat+
    lift*(ship?.892:train?.933:pony?.624:.759),stepOn.z*(1-seat)+fit.z*seat)
   const bearing=(r.leaving?0:q.yaw)-carriage.rotation.y
   partner.rotation.set(0,Math.atan2(Math.sin(bearing),Math.cos(bearing))*(1-gestureEase(seat,0,.912)),0)
   posePassenger(partner,{id:r.id,p:r.p,time:r.time,still:r.still,wave:q.wave,waveClock:q.waveClock},seat)
   partner.joints.head.localToWorld(face.set(0,.015,.68))
   r.guest={x:face.x,y:face.y,z:face.z}
   partner.joints.head.getWorldPosition(stepOn)
   r.partnerCentre={x:stepOn.x,y:stepOn.y,z:stepOn.z}
   r.together=partner.parent===carriage
   carriage.getWorldPosition(companionSeat)
   r.nextSeat={x:companionSeat.x,y:companionSeat.y,z:companionSeat.z}
   anchor.lerp(companionSeat,.5)
   partner.joints.chest.getWorldPosition(walker2.value)
  }
  hero.joints.chest.getWorldPosition(walker.value)
  size.value=zoom>.72?0:1.23
  // Follow the outside of the turn. A constant three-quarter view keeps
  // the rider in front of other ponies and the duck's beak to the side.
  const bearing=train?(pair?1.017:.714):pony?(pair?1.433:1.126):(pair?.441:1.069)
  // With two coaches, look across the chord between both wheelsets.
  // The front tangent alone can hide the second car on a tight bend.
  const trainHeading=train&&pair?Math.atan2(anchor.x-companionSeat.x,anchor.z-companionSeat.z):vehicle.rotation.y
  let yaw=train?trainHeading-bearing:ship?.137+.074*Math.sin(r.time*.81):wheel?.16+.132*Math.sin(r.time*.43):vehicle.rotation.y-bearing
  // Avoid spinning a panoramic camera around a hairpin. At departure
  // follow the seat. Pulling back holds that bearing as a spectator.
  const short=a=>Math.atan2(Math.sin(a),Math.cos(a))
  if(!wheel&&!ship){
   if(r.dock){
    const start=r.dock.startYaw??=r.heading??yaw
    const a=train&&coasterTrack(0),b=pair&&train&&coasterTrack(0,1)
    const finish=(train?(b?Math.atan2(a.x-b.x,a.z-b.z):a.yaw):Math.PI*.5)-bearing
    yaw=start+short(finish-start)*r.dock.progress
   }else if(train&&r.wide&&r.heading!=null){
    r.rejoin=true
    yaw=r.heading
   }else if(train&&r.rejoin&&!r.still&&r.heading!=null){
    // The lens settles earlier than the car on a turn. Keep tracking
    // to the last fraction of a degree, independent of the zoom easing.
    const delta=short(yaw-r.heading)
    const rate=3.42*dt
    if(Math.abs(delta)>rate)yaw=r.heading+Math.sign(delta)*rate
    else r.rejoin=false
   }
   r.heading=yaw
  }
  const pitch=train?.398-.321*vehicle.rotation.x:ship?.227:wheel?.234:pony?.237:.469
  const w=train?22.36:ship?19.66:wheel?12.1:pony?7.02:7.52,h=train?18.31:ship?11.817:wheel?12.4:pony?8.01:5.28
  const avail=Math.max(80,H-r.top-r.bottom)
  const fitW=pair?(ship?5.851:pony?4.813:train?4.768:wheel?4.01:4.372):ship?4.886:3.74
  const fitH=pair?(ship?4.811:train?4.821:4.119):ship?3.881:3.556
  const close=Math.min(W/fitW,avail/fitH),far=Math.min(W/w,avail/h)
  // Blend the extent of the visible area, keeping a subject in frame
  // while the focal point moves from a seat to the middle of its circuit.
  const town=W/A,cabin=1/((1-wide)/close+wide/far)
  const unit=Math.exp(Math.log(town)*(1-zoom)+Math.log(cabin)*zoom)
  r.photoUnit=unit
  focus.copy(anchor)
  focus.y+=train?.667:ship?.573:wheel?.896:pony?.616:.698
  if(train)focus.lerp(stepOn.set(10,3.612,8.41),wide)
  else if(ship)focus.lerp(stepOn.set(30,5.167,12.25),wide)
  else if(wheel)focus.lerp(stepOn.set(29,5.815,8.83),wide)
  else if(pony)focus.lerp(stepOn.set(10,3.688,9),wide)
  else focus.lerp(stepOn.set(22,.921,21.89),wide)
  const north=Math.atan2(1.41,45),normal=Math.atan2(rise(),Math.hypot(45,1.41))
  const angle=north+short(yaw-north)*seat
  const targetTilt=train?(pair?.849:.612):ship?.318:pitch+(wheel?.035:pony?.104:.147)
  const tilt=normal+(pitch+(targetTilt-pitch)*wide-normal)*zoom
  if(zoom<1){
   // Interpolate the projected position on the child's screen. Orbiting
   // the centre of the plaza can sweep a traveller off a narrow phone.
   platform.set(S.x,.05,S.z)
   if(pair)platform.lerp(stepOn.set(r.pair.x,.05,r.pair.z),.5)
   const dx=platform.x-camX,dz=platform.z-camZ,cs=Math.cos(north),sn=Math.sin(north)
   const x0=(dx*cs-dz*sn)*town
   const deck=(.05*Math.cos(normal)-(dx*sn+dz*cs)*Math.sin(normal))*town
   const y0=Math.max(r.bottom-H/2+Math.min(17,avail*.092),Math.min(H/2-r.top-Math.min(48,avail*.27),deck))
   const s=Math.sin(angle),c=Math.cos(angle),h=Math.cos(tilt),v=Math.sin(tilt)
   const ex=anchor.x-focus.x,ey=anchor.y-focus.y,ez=anchor.z-focus.z
   const x1=(ex*c-ez*s)*cabin,y1=(ey*h-(ex*s+ez*c)*v)*cabin
   const x=(x0+(x1-x0)*zoom)/unit,y=(y0+(y1-y0)*zoom)/unit
   focus.copy(platform).lerp(anchor,zoom)
   focus.x-=x*c-y*s*v
   focus.y-=y*h
   focus.z+=x*s+y*c*v
  }
  const top=(H+(r.top-r.bottom)*zoom)/2/unit
  rideCut.value=zoom>.72?(train?-1:ship?0:wheel?25.5:pony?28.45-wide*2.31:26.35-wide*1.05):0
  const clip=train?3.65+wide*26.25:ship?28.7:wheel?14.27:pony?7.67+wide*2.47:8.1+wide*2.6
  Object.assign(camera,{near:.1+(29.9-clip)*zoom,left:-W/2/unit,right:W/2/unit,top,bottom:top-H/unit})
  camera.position.set(focus.x+30*Math.sin(angle)*Math.cos(tilt),focus.y+30*Math.sin(tilt),focus.z+30*Math.cos(angle)*Math.cos(tilt))
  camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 // The four home streets are seen from lower down, so faces, shop fronts
 // and the sky fill the picture. Islands and rooms keep their own angle.
 const lowView=()=>S.d<4&&!S.pier&&!S.room
 const streetRise=20.04 // atan(20.04 / 45) ~= 24 degrees
 const rise=()=>lowView()?S.stroll?18.6:streetRise:S.stroll?27.12:33.15
 let prev=0
 function draw(time,moving){
  const dt=Math.max(0,Math.min(.1,time-prev));prev=time
  const ride=midway&&typeof activeRide!=='undefined'&&activeRide||null
  if(!ride&&trip){
   if(hero.parent!==scene)scene.add(hero)
   if(partner){
    if(partner.parent!==scene)scene.add(partner)
    partner.shade.visible=true
   }
   hero.scale.setScalar(S.room?.88:.663)
   hero.shade.visible=true
   lightPark(0,false);trip=null;rideCut.value=0
   Object.assign(camera,{near:.1,left:-A/2,right:A/2,top:B/2,bottom:-B/2})
   camera.updateProjectionMatrix()
  }
  const calm=S.calm,pier=S.d===2&&S.pier&&!S.room
  const k=1-Math.exp(-dt*11),inside=!!S.room
  // Keep the same scale and a fixed plaza frame whenever the map fits.
  // On narrower screens pan only when the courier leaves the safe rectangle.
  const within=(mid,lo,hi)=>Math.max(lo,Math.min(mid,hi))
  let z=inside?14.58+(S.z-16)*Math.max(0,1-B/15):
   lowView()?within(10.27,S.z-B*(H<625?.56:.72),S.z+B*(H<625?.31:.48)):
   within(pier?12.32:14.48,S.z-B*(H<625?.417:.533),S.z+B*(H<625?.23:.356))
  let x=inside?20+(S.x-20)*Math.max(0,1-A/19):within(fairgroundCentre(A),S.x-A*.443,S.x+A*.443)
  if(currentField()){
   x=within(20,S.x-A*.417,S.x+A*.417)
   z=within(12.29,S.z-B*.46,S.z+B*.213)
  }
  if(pier)x=within(S.x,Math.min(20,A*.439),Math.max(20,40-A*.439))
  // Portrait players see all three initial labels in one view. The same
  // follow then releases when exploring east or moving to the next story.
  x=postCentre(x,A)
  const following=S.stroll&&!guards
  if(following){
   // Keep space above the head for the ears and the name of the next door.
   // Two friends stay in the same shot even on a portrait display.
   x=crew.on?(crew.x+S.x)*.5:S.x
   z=(crew.on?(crew.z+S.z)*.5:S.z)-Math.min(4.18,B*.277)
  }
  if(following&&!inside&&!crew.on&&(S.d===3||S.d===1)){
   const pull=millLook(S.d),hill=S.d===3
   const wide=A+(Math.max(A,W/H*(hill?(H<510?19.789:18.846):15.937))-A)*pull
   const high=wide*H/W,reach=S.z-z
   const aim=hill?6-(8.777-high*(H<510?.31:.366))/.382:4.61-(4.543-high*.348)/.382
   z-=pull*Math.max(0,Math.min(z-aim,high*.589-reach))
   if(Math.abs(camera.right*2-wide)>.001){
    Object.assign(camera,{left:-wide/2,right:wide/2,top:wide*H/W/2,bottom:-wide*H/W/2})
    camera.updateProjectionMatrix()
   }
  }
  if(guards){
   const width=Math.max(28.45,16.65*W/H)
   x=20;z=16.75
   Object.assign(camera,{left:-width/2,right:width/2,top:width*H/W/2,bottom:-width*H/W/2})
   camera.updateProjectionMatrix()
   guards(patrol.battle)
  }else if(crew.on&&!ride){
   const above=inside?(following?36.2:42):rise()
   const spacing=W/crew.fit(W,H,1,above/Math.hypot(45,above))
   const wide=following?Math.max(A,spacing,Math.abs(S.x-crew.x)*1.25+5.8,(Math.abs(S.z-crew.z)*1.134+9.1)*W/H):
    Math.max(A,spacing,Math.abs(S.x-crew.x)*1.21+5,(Math.abs(S.z-crew.z)*1.17+7)*W/H)
   const high=wide*H/W
   x=within(x,Math.max(S.x,crew.x)-wide*.414,Math.min(S.x,crew.x)+wide*.414)
   x=islandCentre(x,wide)
   z=within(z,Math.max(S.z,crew.z)-high*.397,Math.min(S.z,crew.z)+high*.406)
   ;[x,z]=crew.frame(x,z,W,H,W/wide,W*above/wide/Math.hypot(45,above))
   const span=camX==null||calm?wide:camera.right*2+(wide-camera.right*2)*k
   Object.assign(camera,{left:-span/2,right:span/2,top:span*H/W/2,bottom:-span*H/W/2})
   camera.updateProjectionMatrix()
  }
  camX=camX==null||calm?x:camX+(x-camX)*k;camZ=camZ==null||calm?z:camZ+(z-camZ)*k
  // A quick return on the same island can move the child a whole
  // screen without rebuilding the terrain. Keep the smooth walking
  // follow but cap its delay to one step on a narrow window.
  if(!inside&&!guards&&!ride&&S.d>=4&&camera.right<19.75){
   const slack=Math.min(.924,camera.right*.08)
   camX=within(camX,x-slack,x+slack)
  }
  camera.position.set(camX+(inside?.85:1.41),following?(inside?36.2:lowView()?18.6:27.12):inside?42:lowView()&&!guards?streetRise:33.15,camZ+45);camera.lookAt(camX,0,camZ);camera.updateMatrixWorld()
  size.value=inside?1.34:1
  walker.value.set(S.x,(style.avatar.costume?1.49:1.29)*size.value,S.z)
  walker2.value.set(crew.on&&!ride?crew.x:900,1.36*size.value,crew.z)
  const t=ride?ride.time:calm?0:time
  if(S.d===5&&!inside&&lightLevel&&flightSchool.get(5).mask){
   const p=tinyPilots.pose(5,flightSchool.get(5),t,calm)
   lamps.value[36]=p.x;lamps.value[37]=p.y;lamps.value[38]=p.z;lamps.value[39]=.178
  }
  if(propeller)propeller.rotation.z=calm?.46:t*(Math.hypot(S.x-20,S.z-29)<5?21:2.3)
  if(weather)weather(t)
  for(const a of automata)a.pose(a.g,t,calm)
  for(const {g,x,z,swing,reach} of doorLeaves){
   const opening=portSwing(x,z,swing,reach)
   g.rotation.y+=((calm?0:opening)-g.rotation.y)*(calm?1:k)
  }
  if(lifeMotion)lifeMotion(t,moving,dt)
  const surface=(x,z)=>{
   if(inside)return hero.tread?floorboards.level(x,z):.031
   const pad=S.d===0?.115*(1-gestureEase(Math.hypot(x-20,z-17),2.49,3.04)):0
   const jetty=(1-gestureEase(Math.abs(x-20),2.6,3))*gestureEase(z,edgeZ(S.d)-1.04,edgeZ(S.d)-.55)
   return .05+pad+.091*jetty
  }
  const ground=surface(S.x,S.z)
  drawPocket(t,ride,ground)
  const m=courierMotion
  if(!ride){
   hero.position.set(S.x,ground,S.z)
   hero.rotation.y=m.yaw??S.theta??0
   poseCharacter(hero,t,m.stride,m.wave,-.37,calm,m.walk,m)
  }
  if(palActor){
   palActor.visible=!ride&&!!PAL.look
   const m=PAL.m
   palActor.position.set(PAL.x,surface(PAL.x,PAL.z),PAL.z)
   palActor.rotation.y=PAL.yaw
   poseCharacter(palActor,t,m.stride||0,m.wave||0,-.379,calm,m.walk||0,m)
  }
  if(partner&&!ride){
   partner.visible=true
   const m=crew.motion
   partner.position.set(crew.x,surface(crew.x,crew.z),crew.z)
   partner.rotation.y=m.yaw??crew.theta
   poseCharacter(partner,t,m.stride,m.wave,-.37,calm,m.walk,m)
  }
  for(const [i,o] of visitors.entries()){
   const {x,z}=o.position,m=neighbourMotion(t,i+5,x,z)
   o.visible=true
   if(o.keeperSpirit){
    flyGuardian(o,homecoming(o.keeperSpirit,t,m,x,z))
    continue
   }
   o.rotation.y=.26*Math.sin(t+i*3)
   poseCharacter(o,t+i,0,m.wave,-.37,calm,0,m)
  }
  if(parade.length){
   const guests=ride?[]:parkGuests(t)
   for(const [i,o] of parade.entries()){
    const person=guests[i]
    o.visible=!!person?.visible
    if(!o.visible)continue
    const {x,z,yaw,motion:m}=person
    o.position.set(x,.068,z);o.rotation.y=yaw
    poseCharacter(o,t+i,m.stride,m.wave,-.31,calm,m.walk,m)
   }
  }
  drawKids(ride?[]:players.here(),t,calm,surface)
  for(let [i,o] of npcs3D.entries()){
   const phase=t*2.03+o.role*2.68
   const reply=neighbourMotion(t,o.role,o.position.x,o.position.z)
   o.visible=true
   const speaker=reply.guest?crew:S
   const dx=speaker.x-o.position.x,dz=speaker.z-o.position.z
   const idle=(i===3?.517:i===4?-.518:.077)+(calm?0:Math.sin(phase*.574)*.147)
   const turn=idle+(Math.atan2(dx,Math.max(1.08,dz))*.78-idle)*(reply.near||0)
   o.rotation.y+=(turn-o.rotation.y)*(calm?1:k*.75)
   poseCharacter(o,phase*.5,0,reply.wave,-.37,calm,0,reply)
  }
  if(bird){
   bird.visible=!ride
   const wave=dotWaveUntil>performance.now()
   if(S.dotRest){
    // Dot rests on a real post in each scene, with no extra companion.
    const {x,y,z}=dotRoost()
    bird.position.set(x,y,z)
    bird.rotation.set(0,-.53,0)
    bird.flap(gullMotion(t,{},calm,true))
   }else{
    const dot=m.dot||{x:S.x-1.323,z:S.z-.191,bank:0,rise:0}
    const greeting=wave?1:Math.max(m.wave||0,crew.on?crew.motion.wave||0:0)
    bird.position.set(dot.x,1.081+dot.rise+Math.sin(t*3.927)*.184,dot.z)
    bird.rotation.set(.14*m.drive,wave?.086:hero.rotation.y,.33*dot.bank)
    bird.flap(gullMotion(t,{drive:m.drive,wave:greeting,cheer:m.cheer,feel:m.feel},calm,false,true))
   }
  }
  bayFox.draw(petActor,m.fox)
  if(moth){moth.visible=!ride;moth.position.y=1.84+Math.sin(t*3)*.32;moth.rotation.y=Math.sin(t*5)*.56}
  for(let g of skyKites){
   g.visible=!ride
   const top=harbourKite(S.d)?.[1]||9.41
   g.position.y=top+Math.sin(t*1.91+g.position.x)*.378
   g.rotation.x=-.436;g.rotation.z=Math.sin(t+g.position.x)*.141
  }
  if(waterGlints){
   waterGlints.visible=S.detail
   waterGlints.position.x=Math.sin(t*.817)*.441
   waterGlints.position.z=Math.cos(t*1.116)*.2
   boats.forEach((g,i)=>{
    g.rotation.z=Math.sin(t*1.627+i)*.057
    g.position.y=Math.sin(t*2.354+i)*.068
   })
  }
  if(midway){
   if(parkDeck)parkDeck.visible=!ride
   const vehicle=midway(t,ride)
   if(vehicle)rideView(ride,vehicle,dt)
  }
  if(rotor)rotor.rotation.z=millWheelPhase(S.d,t,calm)
  paintTown(camera)
 }
 // Read-only local counters used by the optional offline performance walk.
 function stats(){
  const {calls,triangles}=renderer.info.render
  return {calls,triangles,objects:scene.children.length,...renderer.info.memory}
 }
 // Draw the current set without the two posing characters or HUD. Render
 // synchronously before the browser releases the WebGL drawing buffer.
 function backdrop(dest,focus){
  const subjects=[hero,partner,pocket,...kidModels.values(),...inkModels.values(),...npcs3D,...parade,...visitors,bird,moth,petActor?.actor,petActor?.shadow].filter(Boolean)
  const old=subjects.map(it=>it.visible)
  const audience=[walker.value.clone(),walker2.value.clone()]
  const room=!!S.room,span=focus?.stage?4.721:focus?2.611:currentField()?20.67:room?9.4:21.3,depth=span*dest.height/dest.width
  const cam=new T.OrthographicCamera(-span,span,depth,-depth,.1,150)
  const cz=currentField()?10.74:room?14.35:13.24
  if(focus){
   cam.position.set(focus.x-(focus.id==='roofwalk-2'?23.55:1.19),14.353,focus.z+45)
   cam.lookAt(focus.x,focus.stage?1.571:1.116,focus.z)
  }else{
   cam.position.set(19.38,room?38:29.5,cz+45);cam.lookAt(20,0,cz)
  }
  subjects.forEach(it=>it.visible=false)
  walker.value.set(-90,0,-90);walker2.value.set(-90,0,-90)
  try{
   paintTown(cam)
   dest.getContext('2d').drawImage(canvas,0,0,dest.width,dest.height)
  }finally{
   subjects.forEach((it,i)=>it.visible=old[i])
   walker.value.copy(audience[0]);walker2.value.copy(audience[1])
   paintTown(camera)
  }
 }
 // One shutter moment. Keep each crop tied to the same frozen seats.
 // Draw just the required region at print resolution. Reuse this context
 // and restore the screen's dimensions and camera before returning.
 function expose(panels){
  if(!trip||!activeRide||!S.detail)return
  const ratio=Math.min(1.65,devicePixelRatio),source=[canvas.width,canvas.height]
  const dx=camera.right-camera.left,dy=camera.top-camera.bottom
  try{
   for(const p of panels){
    const [x,y,w,h]=p.view
    if(w*source[0]>=p.w&&h*source[1]>=p.h)continue
    const left=camera.left+x*dx,top=camera.top-y*dy
    const lens=new T.OrthographicCamera(left,left+w*dx,top,top-h*dy,camera.near,camera.far)
    lens.position.copy(camera.position);lens.quaternion.copy(camera.quaternion)
    renderer.setSize((p.w+.01)/ratio,(p.h+.01)/ratio,false)
    paintTown(lens)
    if(gl.isContextLost())return
    const sheet=document.createElement('canvas')
    sheet.width=p.w;sheet.height=p.h
    sheet.getContext('2d').drawImage(canvas,0,0,p.w,p.h)
    p.image=sheet
   }
  }finally{
   renderer.setSize(W,H,false)
   paintTown(camera)
  }
 }
 return {is3d:true,build,draw,resize,project,pick,stats,kidReady,preview,buildProp,backdrop,teahouse,paperStage,guardLens,letterStudio,windowLens,expose}
}
