// The atlas uses miniature landmarks in each district's own 40 metre coordinate
// system. The close-up uses the same models and geometry as the full bay.
const bayAtlas=(()=>{
 let engine
 const rise=.637,forward=Math.sqrt(1-rise*rise),tau=Math.PI*2
 const milk='#fff9db',red='#ed5141',blue='#168fc8',green='#179669',yellow='#ffb82f',pink='#fc8da8',plum='#7255bc',wood='#b46936',dark='#473448'
 const grass=['#a1de58','#89cd53','#ffe08a','#b6dd54','#bee465','#9993e2']
 const paint=['#519e44','#499244','#eaae57','#86b539','#80c85d','#6257b8']
 const party=[red,yellow,'#1acaa5',pink]
 const dock=()=>[20,30.5]
 const atPier=()=>S.d===2&&!!S.pier
 const pierName=()=>t('Star Pier','星光碼頭')
 const pierRides=()=>[['coaster',t('Cloud Coaster','雲朵過山車')],['ship',t('Pirate Ship','海盜船')]]
 const pierBadge=id=>window.pierArt?.badge(id)||icon('star',28)
 function visit(d,id){
  if(d===2&&S.d===2&&!S.room)return walkTo(id)
  travel(d,()=>walkTo(id))
 }
 function workshop(){
  if(engine)return engine
  const canvas=document.createElement('canvas')
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!gl)return null
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  const shapes={
   tile:new T.BoxGeometry(1,1,1),
   round:new T.CylinderGeometry(.5,.5,1,18),
   cone:new T.CylinderGeometry(.03,.5,1,18),
   taper:new T.CylinderGeometry(.35,.5,1,16),
   ball:new T.SphereGeometry(.5,14,10),
   gem:new T.OctahedronGeometry(.5),
   palm:new T.DodecahedronGeometry(.5)
  }
  for(let d=0;d<6;d++)shapes['land'+d]=coastGeometry(d)
  const material=new T.MeshLambertMaterial()
  const temp=new T.Object3D(),color=new T.Color()
  function batch(parent,draw){
   const pieces={}
   function put(kind,col,x,y,z,w,h,l,rx=0,ry=0,rz=0){
    temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz)
    temp.scale.set(w,h,l);temp.updateMatrix()
    ;(pieces[kind]??=[]).push([temp.matrix.clone(),col])
   }
   draw(put)
   for(const [kind,all] of Object.entries(pieces)){
    const mesh=new T.InstancedMesh(shapes[kind],material,all.length)
    all.forEach(([matrix,col],i)=>{
     mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.set(col))
    })
    mesh.frustumCulled=false
    parent.add(mesh)
   }
  }
  engine={renderer,batch}
  return engine
 }
 function mini(d,batch,animate){
  const group=new T.Group(),isle=new T.Group(),edge=edgeZ(d)
  isle.position.set(-20,0,-edge/2);group.add(isle)
  function revolving(x,y,z,speed,draw){
   const rotor=new T.Group()
   rotor.position.set(x,y,z);isle.add(rotor)
   batch(rotor,draw)
   animate.push(t=>rotor.rotation.z=t*speed)
  }
  batch(isle,put=>{
   const box=(...a)=>put('tile',...a),orb=(...a)=>put('ball',...a),disc=(...a)=>put('round',...a)
   const pool=(color,x,z,w,l,y=.05)=>disc(color,x,y,z,w,.16,l)
   // Layers around every shoreline form a beach, cliff face and tidal shelf.
   for(const [c,y,h,w] of [['#2ab2ba',-2.7,.34,1.12],['#a1fff5',-2.38,.44,1.093],['#e19b4f',-1.72,1.5,1.039],['#ffde91',-.86,.87,1.036],[grass[d],-.2,.45,1]]){
    put('land'+d,c,20,y,edge/2,40*w,h,edge*w)
   }
   box('#c07039',20,-.35,(31+edge)/2,5,.55,32-edge)
   for(let z=edge;z<=31;z+=1.2){
    box('#ffc579',20,.01,z,5,.26,1.06)
    for(const x of [17.58,22.42])if(z===edge||z>29.8)disc(wood,x,-.56,z,.68,2.82,.68)
   }
   const [lo,hi]=coastRoad(d)
   const path=d===5?'#d6c1ff':d===2?'#ffedbb':'#ffe09e'
   box(path,(hi+lo)/2,.065,16.7,hi-lo,.086,3)
   box(path,20,.095,(edge+10)/2,3,.095,edge-9.5)
   pool(path,20,16.7,12,10,.12)
   pool(milk,20,16.7,5.12,4.5,.14)
   put('gem',d===5?yellow:'#fe8e35',20,.24,16.7,3.36,.29,3.3,0,.07)
   // The same flower beds, wayposts, banners and pier lamps face the
   // walking routes in both the six-island and the magnified chart.
   const accent=[red,yellow,'#fa6083','#ec7d38',pink,'#6ce5ff'][d]
   for(let sign of [-1,1]){
    const x=20+sign*6.7
    box(wood,x,1.54,14.02,.46,3.14,.47)
    orb(yellow,x,3.29,14.02,.86,.86,.86)
    box(accent,x+.82,2.58,14.02,1.67,.94,.22,0,0,-.09)
    for(let i=0;i<4;i++){
     const c=i%2?milk:accent
     orb(c,x+.82*i*sign,.49,19.86+.34*Math.sin(i),.96,.85,.89)
    }
    disc(wood,20+sign*2.39,.79,edge+1.3,.64,2.84,.65)
    orb(milk,20+sign*2.39,2.16,edge+1.3,1.03,1.16,1.08)
    put('cone',red,20+sign*2.39,2.89,edge+1.3,1.41,.87,1.42)
   }
   function tree(x,z,k=1,c=d===4?pink:'#48bf62'){
    pool(paint[d],x+.5,z+.18,4*k,3*k)
    if(d===5){
     for(let i=-1;i<=1;i++)put('gem',i?'#6364c9':'#68e9ff',x+i*k,2.25*k,z,2.57*k,(i?5:8)*k,2.36*k,0,0,-i*.29)
     return
    }
    disc(wood,x,1.88*k,z,1.17*k,3.75*k,1.17*k)
    orb(c,x,4.16*k,z,5.67*k,5.68*k,4.83*k)
    orb(c,x+1.95*k,3.54*k,z+.37*k,2.94*k,3.41*k,3.21*k)
    orb(c,x-1.69*k,3.6*k,z+.56*k,3.32*k,3.52*k,3.6*k)
    if(d===1)for(let s of [-1,1]){
     orb('#ffd62f',x+1.28*s*k,(3.7+s*.75)*k,z+1.96*k,1.75*k,1.95*k,1.6*k)
     orb(green,x+1.28*s*k,(4.65+s*.75)*k,z+1.98*k,1.04*k,.44*k,.69*k,0,0,.53)
    }
   }
   function house(x,z,k,c,clock=false){
    pool(paint[d],x+.68*k,z+.52*k,8*k,5.1*k)
    box(milk,x,2.43*k,z,6.8*k,4.85*k,5*k)
    box(wood,x,1.46*k,z+2.57*k,1.78*k,2.91*k,.35*k)
    for(let s of [-1,1]){
     box('#3d9cae',x+2.26*s*k,2.34*k,z+2.56*k,1.49*k,1.74*k,.28*k)
     box(c,x+2.26*s*k,1.44*k,z+2.56*k,1.64*k,.45*k,.65*k)
     box(c,x,5.28*k,z+s*1.48*k,8.23*k,.92*k,4.17*k,.645*s)
    }
    box(c,x,6.34*k,z,7.96*k,.76*k,.9*k)
    box(wood,x-2.24*k,6.37*k,z-.62*k,1.2*k,2.03*k,1.24*k)
    if(d===0&&z<17){
     for(let j=-3;j<=3;j++)box(j%2?c:milk,x+j*k,3.86*k,z+2.95*k,1.01*k,.56*k,2.11*k,.29)
     if(c===blue){
      for(let s of [-1,1])for(let i=0;i<3;i++)orb(milk,x+s*(2.26-.23*i)*k,(6.7-.62*i)*k,z+2.05*k,2.56*k,.63*k,.7*k,0,0,s*.47)
      box('#ffe4ab',x,6.68*k,z+2.63*k,3.82*k,2.46*k,.67*k,-.18)
      for(let s of [-1,1])box(wood,x+s*.9*k,7.02*k,z+3.01*k,2.29*k,.24*k,.24*k,0,0,s*.56)
      put('gem',red,x,6.37*k,z+3.21*k,.98*k,1.3*k,.66*k)
     }else{
      for(let j=-2;j<=2;j++)orb(milk,x+j*1.43*k,6.38*k,z-.28*k,1.65*k,2.03*k,1.8*k)
      for(let j of [-1,1])orb(red,x+j*1.51*k,7.41*k,z-.28*k,1.21*k,1.33*k,1.21*k)
      orb('#fd9933',x,6.06*k,z+2.77*k,4.55*k,3.07*k,2.59*k)
      for(let j=-1;j<=1;j++)for(let i=0;i<2;i++)orb(yellow,x+j*1.03*k,(5.97+.88*i)*k,z+3.79*k,1.01*k,.9*k,1.04*k)
     }
    }else{
     disc(clock?milk:yellow,x,5.76*k,z+3.06*k,3.14*k,.83*k,3.14*k,Math.PI/2)
     if(clock){
      box(dark,x,6.24*k,z+3.51*k,.24*k,1.19*k,.23*k)
      box(dark,x+.35*k,5.77*k,z+3.51*k,1.14*k,.25*k,.21*k,0,0,-.33)
     }else if(!d){
      for(let sign of [-1,1])orb(red,x+.44*k*sign,5.85*k,z+3.49*k,1.1*k,1.75*k,.47*k,0,0,-.71*sign)
     }
    }
   }
   function dome(x,z,k,c){
    pool(paint[d],x+.84*k,z+.67*k,10*k,7*k)
    disc(milk,x,2.2*k,z,8.6*k,4.4*k,8.6*k)
    disc(yellow,x,4.46*k,z,10.7*k,.95*k,10.7*k)
    orb(c,x,4.98*k,z,10*k,9.31*k,10*k)
    box(wood,x,1.69*k,z+4.15*k,2.6*k,3.42*k,.42*k)
    for(let s of [-1,1])box('#4ab3e4',x+2.94*s*k,2.63*k,z+3.16*k,1.28*k,1.57*k,.48*k,0,.81*s)
   }
   for(const [j,x] of [5,10,14,26,31,35].entries())tree(x,4.46+(j%2)*.41,.82+(j%3)*.14,d===4?['#ffb2ca','#ff7daa','#ffc4d0'][j%3]:['#1fbb71','#78cf38','#3caf55'][j%3])
   if(d===0){
    house(7.5,10.2,1.17,blue);house(32.5,10.2,1.17,red)
    house(doors.cottage[0],20,.94,[green,pink,plum][S.life?.workshop?.theme||0])
    house(doors.jobs[0],20,.94,plum,true)
    pool(paint[d],20.72,7.35,7.56,5.1)
    for(let i=0;i<5;i++)disc(i%2?red:milk,20,1.25+2.5*i,6.12,6.9-i*.67,2.55,6.9-i*.67)
    disc(blue,20,12.67,6.12,6.52,1.01,6.52)
    disc(yellow,20,14.6,6.12,4.37,3.45,4.37)
    for(let s of [-1,1])box(wood,20+1.34*s,14.65,7.67,.36,3.47,.34)
    put('cone',red,20,17.36,6.12,7.03,3.09,7.03)
    orb(yellow,20,19.03,6.12,1.04,1.23,1.04)
    for(let i=0;i<7;i++)box(i%2?milk:blue,17.5+i*.82,12.1,8.23,.5,1.2,.64)
    box(wood,20,2.02,9.37,2.39,4.1,.92)
    disc(red,12.2,1.25,13.21,1.69,2.41,1.76)
    orb(red,12.2,2.49,13.21,1.9,.86,1.87)
    box(milk,12.2,1.87,14.04,1.28,.42,.21)
    for(let i=0;i<3;i++)box(wood,16.1,1.4,19.91+i*.53,3.2,.34,.46)
   }
   if(d===1){
    for(let x of [4,34])for(let z of [11,20.3])tree(x,z,1.03)
    house(11,19.4,1.07,red)
    tree(27,20.1,.96)
    box('#53cde5',16.76,.17,15,3.51,.21,20)
    box(wood,16.76,.37,16.61,4.35,.54,3.15)
    for(let i of [-1,1])box('#ffb268',16.76,1.31,16.61+i*1.49,4.44,.68,.62)
    tree(17.2,8.16,2.5,'#69c936')
    // Mill wheel and falling water.
    revolving(16.76,3.63,16.41,-.39,p=>{
     p('round',wood,0,0,0,6.5,.88,6.5,Math.PI/2)
     p('round','#78d9ed',0,0,.55,4.92,.54,4.92,Math.PI/2)
     for(let i=0;i<8;i++){
      const a=i*tau/8
      p('tile','#944b29',0,0,1,5.4,.42,.31,0,0,a)
      p('tile','#ffba51',3.38*Math.cos(a),3.38*Math.sin(a),.26,1.1,1.36,1.31,0,0,a)
     }
     p('round',yellow,0,0,1.17,1.52,.51,1.52,Math.PI/2)
    })
    for(let i=0;i<3;i++){
     box(wood,30+i*2.8,1.4,16.4,.52,3,.52)
     box('#ffc968',30+i*2.8,2.8,16.4,.68,.45,.68)
    }
    box(wood,32.8,1.7,16.4,5.88,.45,.45)
    for(let i=0;i<3;i++)box('#ee8849',23+1.69*i,1.18,12.15,1.49,2.36,1.94)
   }
   if(d===2){
    const fair=['#fb5481','#ffbd39','#1db6bb','#7866d7']
    // Toy carousel with a striped tent and four ponies.
    for(const [c,y,w] of [[fair[0],.38,10.9],[milk,.78,10.5],[yellow,5.9,11.4],[fair[0],6.41,11.1]]){
     disc(c,9.89,y,9.21,w,.55,w)
    }
    disc(yellow,9.89,4.7,9.21,1.46,9,1.47)
    put('cone',fair[0],9.89,8.42,9.21,10.84,4.13,10.89)
    for(let i=0;i<12;i++){
     const a=i*tau/12,x=Math.sin(a),z=Math.cos(a)
     orb(i%2?milk:fair[0],9.89+5.15*x,6,9.21+5.15*z,2.91,1.49,1.33,0,a)
     if(i%2)box(milk,9.89+2.72*x,8.37,9.21+2.72*z,.97,.4,6.48,.644,a)
     if(i%3===0){
      disc(wood,9.89+3.81*x,3,9.21+3.81*z,.29,5.5,.29)
      orb(milk,9.89+3.81*x,3,9.21+3.81*z,2.37,1.41,1.27)
      orb(milk,10.91+3.81*x,3.72,9.21+3.81*z,1.33,1.65,1.21)
     }
    }
    orb(yellow,9.89,10.36,9.21,1.5,1.54,1.54)
    for(let s of [-1,1])box(fair[3],26+s*2.33,5.9,8.38,1.02,13.32,1,-.1,0,s*.39)
    revolving(26,11.4,10.24,.29,p=>{
     for(let i=0;i<24;i++){
      const a=i*tau/24,x=Math.cos(a),y=Math.sin(a)
      p('tile',fair[0],7.57*x,7.57*y,0,.57,2.15,.53,0,0,a)
      p('tile',yellow,6.8*x,6.8*y,0,.41,1.89,.45,0,0,a)
      if(i%2)p('ball',milk,7.57*x,7.57*y,.32,.56,.56,.56)
      else p('tile',milk,3.75*x,3.75*y,0,7.7,.34,.44,0,0,a)
     }
    })
    // The wheel turns under the cars. Their roofs stay above their seats.
    for(let i=0;i<12;i++){
     const car=new T.Group(),c=fair[i%4]
     isle.add(car)
     batch(car,p=>{
      p('ball',c,0,.98,0,2.92,1.53,2.91)
      p('ball',milk,0,0,0,2.53,2.41,2.48)
      p('ball','#2483ac',0,.05,.26,2.23,2.2,2.36)
      p('ball',c,0,-.52,.12,2.71,1.56,2.79)
      p('ball',yellow,0,.77,.11,2.97,.41,2.97)
     })
     const move=t=>car.position.set(26+7.65*Math.cos(i*tau/12+.29*t),10.99+7.65*Math.sin(i*tau/12+.29*t),11.13)
     move(0);animate.push(move)
    }
    for(let i=-2;i<=2;i++)orb(fair[0],26+i,12.13-.31*i*i,11.62,1.91,4.14,1.8,0,0,-i*.47)
    orb(milk,26,11.54,13,3.42,3.46,2.96)
    for(let s of [-1,1])orb(dark,26+s*.61,11.89,14.32,.36,.55,.35)
    for(let i=-2;i<=2;i++)box(i%2?milk:fair[0],26+i*1.12,2.98,13.44,1.14,1.31,3,.22)
    box('#ffba60',26,1.24,13.44,4.96,2.5,2.46)
    for(const x of [7,34]){
     disc(wood,x,3.6,21,1.05,7.2,1.04)
     for(let i=0;i<5;i++){
      const a=i*tau/5
      orb(i%2?green:'#68bf35',x+1.8*Math.sin(a),6.36,21+1.8*Math.cos(a),2.13,1.15,5.28,.48,a)
     }
     orb('#e08437',x-.67,6.08,22.4,1.75,1.75,1.55)
    }
    pool('#29b9ce',21,21.35,12,6,.23)
    for(const x of [18.3,23.5]){
     orb(x<20?yellow:milk,x,1.13,21.35,4.42,1.69,2.62)
     orb(yellow,x+1.56,2.32,21.35,2.06,2.24,2.16)
     orb(dark,x+1.81,2.39,22.35,.35,.43,.34)
     orb('#ed6330',x+2.56,2.19,21.35,1.06,.47,.86)
    }
   }
   if(d===3){
    for(const x of [6,34])tree(x,20,.99)
    house(29,17,1,red)
    put('taper',milk,20,5.52,6.81,10,11.1,10)
    put('cone',red,20,13.42,6.81,11.83,7.34,11.83)
    box(wood,20,1.85,11.5,2.59,3.83,1.22)
    revolving(20,10.47,11.88,-.52,p=>{
     for(let i=0;i<4;i++){
      const a=i*Math.PI/2,x=Math.cos(a),y=Math.sin(a)
      p('tile',wood,4.2*x,4.2*y,0,8.43,.67,.68,0,0,a)
      p('tile',yellow,5.14*x,5.14*y,.5,6.46,2.08,.37,0,0,a)
      for(let j of [4,6,8])p('tile',milk,j*x,j*y,.76,.36,2.08,.26,0,0,a)
     }
     p('ball',red,0,0,1,3.15,3.15,3.15)
    })
    for(let i=0;i<3;i++){
     const x=5.8+i*3.45,z=11+i%2*2
     disc(wood,x,3.1,z,.34,6.15,.35)
     for(let j=0;j<4;j++)box(party[(i+j)%4],x,6.1,z,3.13,.85,.61,0,0,j*.785)
     orb(yellow,x,6.1,z+.37,1.08,1.08,1.08)
    }
    for(const x of [10,26])for(let i=0;i<3;i++)box('#f3b44a',x-2.44+i*2.1,.95,21,1.76,1.95,4.18)
   }
   if(d===4){
    dome(7,10.6,.85,green)
    dome(33,10.6,.85,yellow)
    for(let i=0;i<3;i++)disc(i%2?'#d66d34':yellow,33,6.8+.9*i,10.6,7.55-1.32*i,.89,7.55-1.32*i)
    orb(wood,33,9.28,10.6,2.19,1.36,1.24)
    for(let j of [-1,1])orb(milk,33+j*.61,9.92,10.6,1.36,.76,.77,0,0,.43*j)
    for(let i=0;i<8;i++){
     const a=i*tau/8
     orb(milk,7+2.69*Math.sin(a),5.75,10.6+2.69*Math.cos(a),.68,1.17,2.82,.88,a)
    }
    tree(20,8.2,2.56,pink)
    for(let s of [-1,1]){
     orb(dark,20+s*.74,3.29,9.63,.64,1.11,.74)
     orb('#ff8b6d',20+s*1.67,3.31,9.11,.68,.58,.45)
    }
    for(let i=0;i<5;i++)orb(milk,20+1.82*Math.sin(i*tau/5),11.64+1.82*Math.cos(i*tau/5),13.72,2.98,2.75,2.24)
    orb(yellow,20,11.64,14.61,2.33,2.33,1.94)
    for(let i=-1;i<=1;i+=2){
     orb(yellow,20+i*6.12,9.77,11.58,3.06,2.45,2.39)
     disc(dark,20+i*6.2,9.77,11.58,2.48,.79,2.48,0,0,1.57)
     for(let k of [-1,1])orb(milk,20+i*6.12+k*.5,11.12,11.18,1.63,1.32,1.35,0,0,k*.33)
    }
   }
   if(d===5){
    dome(7,11,.82,'#2a6393')
    dome(33,11,.82,'#3c50b8')
    dome(20,7.78,1.29,plum)
    disc(wood,20,12.8,7.78,1.62,3.53,1.62)
    for(const [u,c,r,h] of [[0,plum,3.15,10],[4.54,yellow,4.29,1.32],[5.17,'#68dbfa',3.57,.38],[-4.41,yellow,3.29,.96]]){
     const a=-1.09
     disc(c,20-Math.sin(a)*u,14.41+Math.cos(a)*u,7.73,r,h,r,0,0,a)
    }
    orb(yellow,7,10,11,4.63,4.63,4.63)
    disc('#fff4be',7,10,11,7.32,.67,7.32,0,0,.39)
    for(let s of [-1,1])for(let j of [0,1,2,3]){
     put('gem',yellow,20+s*(.8+j*1.5),6.86,14.44-j*.45,.92,1.75,.73)
    }
    for(let s of [-1,1])for(let k=0;k<7;k++){
     const q=k*tau/7
     orb(k%2?yellow:milk,20+s*10.92+3.18*Math.cos(q),.64,21.4+2.34*Math.sin(q),.72,.74,.73)
    }
    for(let i of [0,1,2])put('gem',milk,33+i*1.61,8.22-i*.28,13.15,1.1,2.12,1.12)
   }
   if(d>=4)for(let x of [9,31]){
    pool(paint[d],x,21.4,7.93,4.8,.15)
    if(d===5)tree(x,21.4,.85)
    else for(let i=0;i<6;i++)orb(party[i%4],x+2.25*Math.sin(i*tau/6),.79,21.4+1.48*Math.cos(i*tau/6),1.6,1.62,1.51)
   }
   for(let side of [-1,1]){
    const x=20+3.18*side
    disc(wood,x,1.69,edge-.69,.51,3.37,.52)
    box(d===5?yellow:blue,x+.89,2.91,edge-.69,1.7,1.31,.16)
    orb(milk,x,3.67,edge-.69,.6,.65,.6)
   }
   for(let i=0;i<8;i++){
    const x=12+(i%4)*5.33,z=19.72+(i>>2)*1.5
    orb(i%2?milk:yellow,x,.44,z,1.07,.9,.95)
   }
  })
  return group
 }
 // In the projection one metre south is "rise" metres down the chart. The
 // same transform is used by the WebGL models, fallback and touch targets.
 function toyPlane(batch){
  const group=new T.Group()
  batch(group,p=>{
   p('ball',milk,0,0,0,9.5,2.75,2.59)
   p('ball',red,3.24,-.06,0,3.18,2.69,2.72)
   p('ball',blue,1.34,.72,0,2.45,1.73,2.28)
   p('ball',yellow,0,-.2,0,2.97,.89,13.7)
   p('ball',red,-3.85,.52,0,2.29,3.91,.66,0,0,.5)
   p('ball',red,-3.13,.2,0,1.86,.67,5.42)
   for(let sign of [-1,1]){
    p('tile',dark,.28,-1.32,sign*.94,.71,2,.55)
    p('ball',blue,.52,-2.24,sign*1.25,7.11,.88,.93)
    p('ball',red,0,-.22,sign*5.52,2.24,.86,2.52)
   }
   for(let i=0;i<2;i++)p('ball',blue,-.46-i*1.34,.4,1.17,.75,.75,.46)
  })
  const prop=new T.Group()
  batch(prop,p=>{
   p('ball',yellow,0,0,0,.9,.76,.76)
   p('ball',dark,0,0,0,.33,5,.81)
  })
  prop.position.set(4.92,0,0)
  group.add(prop)
  return {group,prop}
 }
 const position=(el,x,y)=>{el.style.left=x+'px';el.style.top=y+'px'}
 function paintSea(w,h,layout){
  const {centers,scale,wide}=layout
  const line=(d,color,width,stroke='')=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+width+'" stroke-dasharray="'+stroke+'" fill="none"/>'
  let trails='',ripples=''
  const v=Math.max(1.65,w/360),s=Math.min(scale,5)
  for(let i=0;i<103;i++){
   const x=w*((i*31)%103)/103,y=h*((i*47)%107)/107
   const l=(1.2+i%7)*v
   ripples+=i%6?line('M'+x+' '+y+'h'+l,i%3?'#fffcd7':'#118dbd',v):'<path d="M'+x+' '+y+'l1 -5 1 5 4 1-4 1-1 5-1-5-4-1z" fill="#fffce2"/>'
  }
  // Wooden footbridges join the two districts on each shore.
  for(let d=0;d<6;d+=2){
   const [x,y]=centers[d],[X,Y]=centers[d+1]
   const route='M'+x+' '+y+'L'+X+' '+Y
   trails+=line(route,'#ad5935',s*3.13)+line(route,'#ffd080',s*2.36)+'<g stroke-linecap="butt">'+line(route,'#ba6438',s*2.68,s*.31+' '+s*1.65)+'</g>'
  }
  for(const pair of wide?[[0,2],[1,4],[3,5]]:[[0,2],[3,5],[1,3],[2,4]]){
   const [x,y]=centers[pair[0]],[X,Y]=centers[pair[1]]
   const a='M'+x+' '+y+'Q'+((x+X)/2+(x<w*.45?1:-1)*w*.21)+' '+((y+Y)/2-h*.08)+' '+X+' '+Y
   trails+=line(a,'#f9ffee',v*1.65,v*1.75+' '+v*3.85)
  }
  // The red junk and its escort sit between routes, never over the labels.
  const boat='<g class="atlasJunk" stroke="#89402b" stroke-width="1.6" stroke-linejoin="round">'+
   '<ellipse rx="31" ry="3.6" fill="#359db8" stroke="none"/><path d="M-29-11Q0-6 27-10L17 0H-23Z" fill="#c87133"/>'+
   '<path d="M-24-6H20M2-9V-42M-17-11V-31" fill="none"/>'+
   '<path d="M3-41Q24-32 19-15H-8Q1-24 3-41ZM-16-30Q-7-26-8-14H-24Z" fill="#fa6352"/>'+
   '<path d="M4-34L13-32M1-28H16M-2-22H17M-17-23H-12M-19-18H-11" fill="none" stroke="#ffbe75"/>'+
   '<path d="M-39 2h18M19 3h17M-19 7H4" stroke="#e7fff6" stroke-linecap="round"/></g>'
  ripples+='<g transform="translate('+w*(wide?.638:.518)+' '+h*(wide?.533:.681)+') scale('+s*.235+')">'+boat+'</g>'
  for(const [x,y] of (wide?[[.36,.11],[.65,.19],[.923,.478],[.08,.56]]:[[.51,.265],[.075,.636]])){
   ripples+='<path d="M-11 0Q-6-4 0 2Q4-5 11-3M6-10Q9-12 12-9Q16-13 19-12" transform="translate('+x*w+' '+y*h+')" fill="none" stroke="#fffbe9" stroke-width="3"/>'
  }
  return '<svg class="atlasHorizon" aria-hidden="true" viewBox="0 0 '+w+' '+h+'"><g stroke-linecap="round" opacity=".77">'+ripples+'</g><g stroke-linecap="round">'+trails+'</g></svg>'
 }
 function fallback(d){
  const edge=edgeZ(d),land=coastline(d).map(([x,z])=>[x-20,(z-edge/2)*rise].join(',')).join(' ')
  const layers=['#42afc4','#9df9e7','#ca8041','#ffd886',grass[d]].map((fill,i)=>'<polygon points="'+land+'" fill="'+fill+'" transform="translate(0 '+(.68*(4-i))+') scale('+(1+.029*(4-i))+')"/>').join('')
  const tree=(x,y,c)=>'<path d="M'+x+' '+y+'v-4" stroke="#90492e" stroke-width="1.43"/><circle cx="'+x+'" cy="'+(y-4.25)+'" r="3" fill="'+c+'"/>'
  const model=(x,y,c)=>'<g transform="translate('+x+' '+y+')"><path fill="#fff7e1" d="M-3-5h6v5h-6z"/><path fill="'+c+'" d="M-4-3l1-4h6l1 4Z"/><path fill="#8e4b37" d="M-1-2h2v2h-2z"/></g>'
  let scene=''
  for(const [x,y] of [[-13,-3],[13,-3],[-16,2],[16,3]])scene+=tree(x,y,[green,green,green,green,pink,plum][d])
  if(!d){
   scene+=model(-12,-1,blue)+model(12,-1,red)+model(doors.cottage[0]-20,6.2,green)+model(doors.jobs[0]-20,6.2,plum)
  }else if(d>=4)scene+=model(-13,0,d===4?green:blue)+model(13,0,d===4?yellow:plum)
  else if(d===1)scene+=model(-9,5,red)
  else if(d===2)scene+=model(-10,-.75,red)
  else scene+=model(9,4,red)
  // Illustrated landmarks use the same coordinates as the chart buttons.
  const put=(x,y,v)=>'<g transform="translate('+x+' '+y+')">'+v+'</g>'
  const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
  if(d===1){
   scene+=put(-4,2,circle(0,0,3.6,wood)+circle(0,0,2.65,'#8ceaf4')+'<path d="M-3 0H3M0-3V3M-2-2L2 2M-2 2L2-2" stroke="#b2663a" stroke-width=".58"/>')
  }else if(d===2){
   scene+=put(-10,-2,'<path fill="#ffecb2" stroke="#96435b" stroke-width=".5" d="M-4-1H4V3H-4Z"/><path d="M-6-1L0-7 6-1Z" fill="#f85880"/><path d="M-3-1L0-7 3-1Z" fill="#fff9d4"/>'+circle(0,-7,1,yellow)+circle(0,1,1.25,pink))
   scene+='<ellipse cy="5.6" rx="5" ry="2.3" fill="#29badb"/>'+circle(0,5,1.6,yellow)+circle(1.35,4.24,1,yellow)+circle(2.35,4.48,.42,red)
  }else if(d===5)scene+=circle(-13,-7,2.1,yellow)+'<path d="M-16-8L-10-6" stroke="#fff6ca"/>'
  for(const sign of [-1,1])for(let i=0;i<5;i++){
   scene+=circle(sign*(6+i),4+(i%2)*.75,.67,[milk,yellow,pink][i%3])
  }
  return '<svg viewBox="-25 -23 50 40" aria-hidden="true">'+layers+'<path fill="#f3af67" d="M-2.1 7H2v5H-2Z"/><path fill="#fff2af" d="M-18 1h36v2h-36zM-1 0h2v8h-2z"/>'+scene+'<g transform="translate('+(d===2?5:0)+' 0) scale(.31)">'+landmark(d)+'</g></svg>'
 }
 function layoutWorld(w,h){
  const wide=w>=615
  const points=wide?
   [[.179,.268],[.507,.226],[.171,.717],[.501,.684],[.824,.273],[.823,.712]]:
   [[.246,.18],[.754,.165],[.246,.506],[.754,.495],[.246,.798],[.754,.793]]
  const scale=Math.min(w/(wide?159:101),h/(wide?103:155))
  return {wide,centers:points.map(([x,y])=>[w*x,h*y+scale*1.85]),scale}
 }
 // A small boardwalk plan for both renderers. The two rides are their own
 // tap targets. The promenade stays clear for the live location marker.
 // x → 20 + 14x, z → 25 + 12.5z, using the pier's own dimensions.
 function pierPlan(){
  const copies=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const star=(x,y,k,c)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="'+c+'" d="M0-16 5-6 16-5 8 3 10 15 0 9-10 15-8 3-16-5-5-6Z"/>'
  const palm='<path stroke="#ad6036" stroke-width="7" d="M0 0Q9-15 2-27" fill="none"/>'+
   '<path fill="#078278" d="M3-26Q-15-37-23-13L-6-21-11-7 4-21 19-8 14-21 28-16Q22-36 3-26Z"/>'+
   '<path fill="#65d373" d="M3-26Q-6-46-24-34L-4-27-16-18 4-24 24-32Q15-43 3-26Z"/><circle cx="3" cy="-24" r="4" fill="#ffa331"/>'
  const berth=(x,plank,seat)=>'<g transform="translate('+x+' 0)">'+
   '<rect x="-122" y="54" width="244" height="161" rx="16" fill="#16798d"/>'+
   '<rect x="-121" y="46" width="242" height="158" rx="16" fill="'+plank+'" stroke="#fff7d6" stroke-width="5"/>'+
   '<path d="M-46 215H46" stroke="'+seat+'" stroke-width="18"/><path d="M-46 215H46" stroke="#fffde2" stroke-width="16" stroke-linecap="butt" stroke-dasharray="7 7"/>'+
   '<ellipse cy="261" rx="21" ry="18" fill="#fff7d6" stroke="'+seat+'" stroke-width="3"/>'+star(0,260,.79,seat)+
   '<path d="M-10 295 0 288 10 295M-10 307 0 300 10 307" stroke="'+seat+'" stroke-width="5" fill="none"/></g>'
  const rail='M61 142C82 135 78 63 122 63S156 142 207 142Q231 142 246 105'
  const car=(x,y,rot,color)=>'<g transform="translate('+x+' '+y+') rotate('+rot+')">'+
   '<path d="M-14-25Q-18-34-8-35C-6-45 6-44 9-35Q18-35 13-25" fill="#fff9dc" stroke="#804455" stroke-width="3"/>'+
   '<path d="M-19-28Q-4-20 16-28L18-17Q17-6 6-6H-13Z" fill="'+color+'" stroke="#753957" stroke-width="3"/>'+
   '<path d="M-15-16H14" stroke="#fff8bc" stroke-width="4"/><circle cx="-10" cy="-4" r="5" fill="#583956"/><circle cx="10" cy="-4" r="5" fill="#583956"/></g>'
  const coaster='<g stroke-linejoin="round"><path d="M60 164 102 90 132 164 153 87 189 164 214 115 248 164M123 164V65" fill="none" stroke="#1697ac" stroke-width="8"/>'+
   '<path d="'+rail+'" stroke="#9d3156" stroke-width="15" fill="none"/><path d="'+rail+'" stroke="#fa5272" stroke-width="10" fill="none"/>'+
   '<path d="'+rail+'" stroke="#fff8ab" stroke-width="5" stroke-dasharray="2 10" fill="none"/>'+
   car(105,67,-26,'#fc5d7e')+car(146,76,36,'#f7b83b')+car(174,119,48,'#fc5d7e')+
   '<path fill="#78c1db" d="M79 183Q65 169 85 162Q97 139 120 155Q140 132 167 148Q191 139 202 162Q247 161 230 183Z"/>'+
   '<path fill="#fffef0" d="M75 177Q61 158 86 156Q98 135 118 150Q140 125 167 143Q192 135 202 156Q244 154 229 177Z"/>'+
   '<path d="M127 158v3M158 158v3M138 163Q143 170 148 163" stroke="#4b3757" stroke-width="5" stroke-linecap="round" fill="none"/>'+
   '<path d="M119 165h3M164 165h3" stroke="#ff9895" stroke-width="5"/>'+star(237,69,.87,yellow)+'</g>'
  const ship='<g transform="translate(440 115)" stroke-linejoin="round">'+
   '<path d="M-69 64 0-79 69 64" fill="none" stroke="#21528d" stroke-width="12"/>'+
   '<path d="M-69 64 0-79 69 64" fill="none" stroke="#6a9de1" stroke-width="4"/>'+
   '<g transform="rotate(-13)"><path d="M-62 13 18-76 60 12M18-74V20" stroke="#844937" stroke-width="6" fill="none"/>'+
   '<path d="M-5-49H48Q33-24 49-7H-12Q1-23-5-49Z" fill="#ee5472" stroke="#963954" stroke-width="3"/>'+star(19,-29,.94,milk)+
   '<path d="M-92 1Q-8 33 83 2L52 47H-55Z" fill="#bf583a" stroke="#733d38" stroke-width="4"/>'+
   '<path d="M-97 0Q-10 32 87 0" stroke="#ffbc38" stroke-width="10" fill="none"/>'+
   copies(5,i=>'<circle cx="'+(i*24-50)+'" cy="'+(32-Math.pow(i-2,2))+'" r="6" stroke="#ffdc82" stroke-width="3" fill="#244f7b"/>')+
   '<path d="M-85 0V-38L-56-25-85-15" stroke="#614569" stroke-width="4" fill="#56418a"/></g>'+
   '<circle cy="-79" r="16" fill="#ffbb35" stroke="#804532" stroke-width="3"/>'+star(0,-79,.74,milk)+
   '<path d="M-95 61q12-13 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none" stroke="#fffdf0" stroke-width="7"/></g>'
  return '<svg class="pierPlan" viewBox="0 0 600 400" aria-hidden="true" stroke-linecap="round">'+
   copies(46,i=>'<path d="M'+((i*89)%587)+' '+((i*53)%399)+'h'+(6+i%5*4)+'" stroke="#fffde6" opacity=".7" stroke-width="3"/>')+
   '<path d="M274 21q8-7 15 0q7-7 15 0M318 35q7-7 14 0q7-7 14 0" stroke="#fffde6" stroke-width="4" fill="none"/>'+
   '<rect x="271" y="181" width="58" height="218" rx="4" fill="#c7733c"/><path d="M300 181V400" stroke="#ffca70" stroke-width="53" stroke-dasharray="7 4" stroke-linecap="butt"/>'+
   '<rect x="20" y="216" width="560" height="150" rx="8" fill="#ffca70" stroke="#13758e" stroke-width="6"/>'+
   '<rect x="32" y="235" width="536" height="106" rx="4" fill="#fff4d6" stroke="#e4a655" stroke-width="4"/>'+
   '<path d="M160 253V280H440V253M300 280V337" stroke="#77b6b9" stroke-width="4" stroke-dasharray="4 11" fill="none"/>'+
   berth(160,'#bef3eb','#ec5c88')+berth(440,'#4ed7db','#199e9b')+coaster+ship+
   '<ellipse cx="300" cy="280" rx="39" ry="34" stroke="#4eb2ba" stroke-width="4" fill="#b0eceb"/>'+
   star(300,278,1.75,'#ffbd39')+star(300,278,1.05,milk)+
   copies(4,i=>'<g transform="translate('+(i%2?565:35)+' '+(i<2?242:345)+')">'+palm+'</g>')+
   copies(12,i=>'<circle cx="'+(32+i*44+(i>5?52:0))+'" cy="355" r="6" fill="#fff4d6" stroke="#166f85" stroke-width="3"/>')+'</svg>'
 }
 function charts(sheet,local,spots){
  const atlas=$('atlas'),sea=$('atlasSea'),inset=$('atlasInset')
  const print=world.is3d&&workshop(),spins=[]
  let scene,models,planeModel
  if(print){
   scene=new T.Scene()
   const sun=new T.DirectionalLight('#ffefd9',2.42)
   sun.position.set(-5,12,6)
   scene.add(sun,new T.HemisphereLight('#fffdf8','#ffdde8',1.78))
   models=Array.from({length:6},(_,d)=>mini(d,print.batch,spins))
   planeModel=toyPlane(print.batch)
   scene.add(...models,planeModel.group)
  }
  atlas.dataset.render=print?'3d':'pixel'
  let paintWorld,viewTime=0,closed=false,cycle,hover=-1
  const magnify=Math.max(1.5,Math.min(devicePixelRatio,2))
  function draw(holder,w,h,positions,tilt=false){
   const {centers,scale}=positions
   holder.replaceChildren()
   if(!print){
    centers.forEach(([x,y],i)=>{
     const d=tilt?i:S.d
     const sprite=document.createElement('div')
     sprite.className='atlasSprite';sprite.innerHTML=fallback(d)
     sprite.style.width=scale*50+'px';position(sprite,x-25*scale,y-23*scale)
     holder.append(sprite)
    })
    return null
   }
   const camera=new T.OrthographicCamera(0,w,0,-h,.1,14000)
   camera.position.set(0,rise*5000,forward*5000);camera.lookAt(0,0,0)
   const {renderer}=print
   const canvas=renderer.domElement
   renderer.setSize(Math.round(w*magnify),Math.round(h*magnify),false)
   models.forEach((m,i)=>{
    m.visible=tilt||i===S.d
    if(!m.visible)return
    const [x,y]=centers[tilt?i:0]
    m.scale.setScalar(scale)
    m.rotation.y=tilt?[-.16,.19,.143,-.18,-.124,.142][i]:0
    m.position.set(x,0,y/rise)
   })
   planeModel.group.visible=tilt
   const paint=()=>{
    if(tilt){
     const phase=viewTime*.001
     const fly=planeModel.group,wide=positions.wide
     fly.scale.setScalar(scale*1.23)
     fly.rotation.set(Math.sin(phase)*.125,.38+.19*Math.sin(phase*.57),.05*Math.cos(phase))
     fly.position.set(w*(wide?.383:.5)+scale*3*Math.sin(phase*.67),0,(h*(wide?.511:.37)+scale*Math.cos(phase))/rise)
     planeModel.prop.rotation.x=phase*18
    }
    renderer.render(scene,camera)
   }
   paint()
   if(tilt){
    holder.append(canvas)
    return paint
   }
   // This still frame is also the local navigation surface. The single
   // WebGL context goes back to animating the islands after the snapshot.
   const snapshot=document.createElement('canvas')
   snapshot.width=canvas.width;snapshot.height=canvas.height
   snapshot.getContext('2d').drawImage(canvas,0,0)
   holder.append(snapshot)
  }
  function resize(){
   if(closed||!atlas.isConnected||!modal.open)return
   const w=sheet.clientWidth,h=sheet.clientHeight
   const a=local.clientWidth,b=local.clientHeight
   if(Math.min(a,b)<1)return
   const layout=layoutWorld(w,h),{centers,scale}=layout
   if(w&&h)$('atlasWake').innerHTML=paintSea(w,h,layout)
   const zoom=Math.min(a/49,b/38),mx=a/2,my=b/2+3.25*zoom
   local.style.setProperty('--marker',Math.max(24,Math.min(48,zoom*4.02))+'px')
   local.style.setProperty('--buddy',Math.max(22,Math.min(41,zoom*3.49))+'px')
   const pier=atPier(),unit=Math.min(a/600,b/400)
   if(pier){
    if(!inset.firstChild)inset.innerHTML=pierPlan()
    local.style.setProperty('--plan',unit+'px')
   }else draw(inset,a,b,{centers:[[mx,my]],scale:zoom})
   paintWorld=w&&h?draw(sea,w,h,layout,true):null
   for(const [el,x,z] of spots){
    if(pier)position(el,a/2+(x-20)*14*unit,b/2+(z-14)*12.5*unit)
    else{
     const left=mx+(x-20)*zoom,top=my+(z-edgeZ(S.d)/2)*rise*zoom
     position(el,left,top)
     if(el.tagName==='BUTTON'){
      // Enlarge isolated markers, while keeping each neighbour's icon centred
      // on the miniature. The labelled destination list is always full size.
      const gap=Math.min(...spots.slice(1).map(([other,X,Z])=>other===el?Infinity:zoom*Math.hypot(X-x,rise*(Z-z))))
      const size=Math.floor(Math.min(Math.max(37,zoom*(el.hasAttribute('data-friend')?3.49:4.02)),
       48,gap-1,2*Math.min(left,a-left,top,b-top)-2))
      if(size>0)el.style.width=el.style.height=size+'px'
     }
    }
   }
   for(const b of sheet.querySelectorAll('[data-zone]')){
    const [x,y]=centers[+b.dataset.zone]
    position(b,x,y+scale*10.14)
    b.style.setProperty('--island',scale+'px')
   }
   sheet.dataset.wide=layout.wide
  }
  for(const button of sheet.querySelectorAll('[data-zone]')){
   button.onfocus=button.onpointerenter=()=>{hover=+button.dataset.zone}
   button.onblur=button.onpointerleave=()=>{hover=-1}
  }
  const watch=new ResizeObserver(resize)
  watch.observe(sheet);watch.observe(local)
  resize()
  function end(){
   if(closed)return
   closed=true;watch.disconnect();cancelAnimationFrame(cycle)
   scene?.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
   if(dispose===end)dispose=null
  }
  function frame(now){
   if(!atlas.isConnected||!modal.open)return end()
   if(paintWorld&&!S.calm&&now-viewTime>41&&!document.hidden){
    viewTime=now
    spins.forEach(fn=>fn(now*.001))
    models.forEach((m,i)=>{m.position.y+=((hover===i?6:0)-m.position.y)*.38})
    paintWorld()
   }
   cycle=requestAnimationFrame(frame)
  }
  cycle=requestAnimationFrame(frame)
  return end
 }
 const plane=n=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 36 36" fill="#fff5dd" stroke="#473448" stroke-width="1.8" stroke-linejoin="round"><g transform="rotate(-23 18 18)"><path d="M15 14 9 3h6l10 11Z" fill="#ff824d"/><path d="M4 15 1 7h5l5 7h17q7 1 6 7H10l-7-4Z"/><path d="M13 18h13L15 31H8Z" fill="#ffc448"/><path d="M31 15h-5v3h7" fill="#4acbfa"/></g></svg>'
 const feet=n=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 36 36" stroke="#513342" stroke-width="1.9" stroke-linejoin="round" fill="#ed8b36"><path d="M7 19C3 10 7 4 12 6q6 4 3 13Zm.4 3h7v2q-4 7-7-1ZM22 24C18 15 21 8 26 9q7 1 4 13Zm1 3 7-2q3 8-5 6Z"/></svg>'
 const compass='<svg class="atlasCompass" aria-hidden="true" viewBox="0 0 64 64" stroke="#215579" stroke-width="2"><circle cx="32" cy="32" r="22" fill="#ffffde"/><circle cx="32" cy="32" r="18" fill="#ffda89"/><g transform="rotate(20,32,32)"><path d="M32 4 24 32h16Z" fill="#fc5749"/><path d="M32 60 24 32h16Z" fill="#fffce9"/><circle r="4" cx="32" cy="32" fill="#ffe37d"/></g></svg>'
 function localChart(){
  const d=S.d,map=$('chart'),near=$('near')
  const [x,z]=shoreRooms.here()?shoreRooms.view(shoreRooms.here()):S.room?doors[S.room==='glasshouse'?'cottage':S.room]:[S.x,S.z]
  const spots=[[$('atlasMe'),x,z]]
  function link(id,label,pic,where){
   const walkHere=()=>visit(d,id)
   const b=btn(pic+'<span>'+label+'</span>',walkHere)
   b.setAttribute('aria-label',label);b.dataset.walk=id
   near.append(b)
   if(!where)return
   const point=btn(pic,walkHere)
   point.title=id==='backBeach'?label:t('Go to ','前往 ')+label
   point.setAttribute('aria-label',point.title)
   point.dataset.walk=id
   if(npcs.some(n=>n.en===id)||id==="friend")point.dataset.friend=""
   for(const el of [b,point]){
    for(const event of ['pointerenter','focus'])el.addEventListener(event,()=>{b.classList.add('lit');point.classList.add('lit')})
    for(const event of ['pointerleave','blur'])el.addEventListener(event,()=>{b.classList.remove('lit');point.classList.remove('lit')})
   }
   map.append(point);spots.push([point,...where])
  }
  if(d===0)for(const [id,[x,z]] of Object.entries(doors)){
   link(id,roomName(id),({post:art('K01',26),bakery:art('K02',26),cottage:icon('home',26),jobs:icon('jobs',26)})[id],[x,z<15?z-6:z-1])
  }
  if(atPier()){
   pierRides().forEach(([id,name],i)=>link(id,name,pierBadge(id),[10+i*20,7]))
   link('backBeach',t('Back to Glass Beach','返回玻璃灘'),icon('park',26),[20,27])
   return spots
  }
  const workplace=shoreRooms.list(d)
  if(workplace&&!S.club?.lens)link(workplace.id,who(workplace),art(workplace.pic,27),[workplace.x,workplace.z-3])
  if(d===2){
   link('wheel',t('Shell Wheel','貝殼摩天輪'),icon('park',26),[26,5])
   link('lantern',t('Carousel','旋轉木馬'),art('K09',26),[10,6])
   link('boat',t('Boats','小船'),art('I02',26),[21,23.8])
   link('pier',pierName(),icon('star',26),[3.25,16.35])
   if(!S.club?.lens){
    link('ticketClaw',glassPier.names()[0],art('I25',26),[31.35,13.28])
    if(glassPier.openBench())link('littlePier',glassPier.names()[1],chimeMark(0,26),[18,10.96])
   }
  }
  if(d>=4){
   for(const [x,z,id,label] of islandStops(d))link(id,label,d===4?islandBloom(0,26):icon('star',26),[x,z-3])
   link('friend',islandGuideName(),islandGuideFace(d,26),[13,17])
   if(!S.club?.lens)for(const r of flightSchool.buildings[d-4]){
    link(r.id,who(r),icon('home',26))
   }
   if(kitePicnic.visible(d)&&!S.club?.lens){
    const p=kitePicnic.area
    link(p.id,kitePicnic.name(),icon('kite',26),[p.x,p.z])
   }
  }
  for(const n of npcs.filter(n=>n.d===d)){
   link(n.en,who(n),portrait(n.en,28),[n.x,n.z-(n.suit?1:0)])
  }
  link('gate',t('Boarding gate','登機閘口'),plane(25),dock())
  link('trail',t('Coastal trail','海岸小徑'),feet(25),[d%2?1:39,17])
  return spots
 }
 function tally(d){
  return d<4?t('Finds','物品')+' '+S.found.filter(i=>Math.floor(i/9)===d).length+'/9':
   (d===4?t('Flowers','花圃遊戲'):t('Stars','星星遊戲'))+' · '+t('Wins ','勝出 ')+(S.excursions?.[d-4]||0)
 }
 const outings=()=>[
  [t('Buns, jobs & home','麵包、職業與小屋'),[
   ['bakery',roomName('bakery'),art('K02',31)],['jobs',roomName('jobs'),icon('jobs',31)],['cottage',roomName('cottage'),icon('home',31)]]],
  [t('Pears & water wheels','梨子和水車'),[
   ['Nori',t('Meet Nori','找糯米'),portrait('Nori',31)]]],
  [t('Rides & prizes','機動遊戲與獎品'),[
   ['wheel',t('Shell Wheel','貝殼摩天輪'),clothesIcon(6,0)],['lantern',t('Carousel','旋轉木馬'),clothesIcon(6,3)],['boat',t('Boats','小船'),clothesIcon(6,4)],
   ...pierRides().map(([id,name])=>[id,name,pierBadge(id)])]],
  [t('Windmills & kites','風車與風箏'),[
   ['Kit',t('Meet Kit','找栗子'),portrait('Kit',31)]]],
  [t('Flower puzzles','花圃謎題'),islandStops(4).map(([,,id,name],i)=>[id,name,islandBloom(i,29)])],
  [t('Star puzzles','星空謎題'),islandStops(5).map(([,,id,name])=>[id,name,icon('star',27)])]
 ]
 // A second route to each attraction. Choose a guide or a ride before
 // travelling and the courier walks to the correct entrance on arrival.
 function directory(){
  const stops=outings()
  const h='<div id="outingList">'+stops.map(([label],d)=>
   '<section><div class="outingStamp">'+routeStamp(d)+'</div><div><h3>'+districtName(d)+'</h3><p>'+label+' · '+tally(d)+'</p><div id="outing'+d+'" class="row"></div></div></section>').join('')+'</div>'
  panel(t('Things to do','好去處'),h,[[t('Bay map','海灣地圖'),()=>open()],[t('My story','故事'),journal,'primary']],directory)
  stops.forEach(([,places],d)=>{
   const group=$('outing'+d)
   for(const [id,name,art] of places){
    const pier=d===2&&isPierRide(id)
    if(pier&&!$('pierOutings'))group.insertAdjacentHTML('beforeend','<div id="pierOutings" class="row"><h4>'+pierName()+'</h4></div>')
    const button=btn(art+'<span>'+name+'</span>',()=>visit(d,id))
    button.dataset.outing=id;button.dataset.shore=d
    button.setAttribute('aria-label',name+' · '+(pier?pierName()+' · ':'')+districtName(d))
    const parent=pier?$('pierOutings'):group
    parent.append(button)
   }
  })
 }
 let dispose
 function open(zoom=false){
  dispose?.()
  const pier=atPier(),here=pier?pierName():districtName(S.d)
  const zoomLabel=zoom?t('Whole bay','整個海灣'):t('Zoom in','放大')
  const areaLabel=t('Walk around ','漫遊')+here
  const body='<div id="atlas" class="'+(zoom?'atlasZoom':'')+(pier?' atlasPier':'')+'">'+
   '<section id="atlasWaves"><div id="atlasWorld"><div id="atlasWake"></div><div id="atlasSea"></div>'+compass+
   '<div class="atlasPlane" aria-hidden="true">'+plane(39)+'</div></div>'+
   '<div id="atlasKey">'+
   '<span>'+feet(25)+t('Walk','步行')+'</span><span>'+plane(25)+t('Free flight','免費航班')+'</span><span>'+icon('book',22)+t('Story','故事')+'</span></div></section>'+
   '<section id="atlasLocal"><div class="atlasHere">'+portrait('Player',38)+'<strong>'+here+'<small>'+(pier?districtName(2):tally(S.d))+'</small></strong>'+
   '<button id="atlasZoom">'+zoomLabel+'</button></div>'+
   '<div id="chart"><div id="atlasInset"></div><i id="atlasMe" role="img" aria-label="'+t('You are here','你的位置')+'"></i></div>'+
   '<div id="atlasWalk"><h3>'+feet(23)+areaLabel+'</h3><div id="near"></div></div></section></div>'
  panel(t('Bay map','海灣地圖'),body,[
   [t('Things to do','好去處'),directory,'outingGuide'],[t('10 worlds','十個世界'),()=>worldChart(),'farAtlas'],[t('Travel album','旅行相簿'),travelAlbum],[t('My story','故事'),journal],
   ...(S.room?[[t('Outside','出門'),()=>exitRoom(true)]]:[]),
   ...(S.d>=2?[[t('Take me home','帶我回家'),()=>gateDesk(0),'primary']]:[])
  ],()=>open(zoom))
  $('atlasZoom').onclick=()=>{open(!zoom);$('atlasZoom').focus({preventScroll:true})}
  const sheet=$('atlasWorld'),stops=outings()
  for(let d=0;d<6;d++){
   const current=d===S.d,fly=(d>>1)!==(S.d>>1)
   const story=d===zone()&&S.n<12
   const route=current?t('You are here','身處此地'):fly?t('Free flight','免費航班'):t('Walk','步行')
   const jump=()=>{open(true);$('atlasZoom').focus({preventScroll:true})}
   const b=btn((current?portrait('Player',27):fly?plane(23):feet(23))+'<span>'+districtName(d)+'<small>'+stops[d][0]+'</small></span>'+
    (story?'<i>'+icon('book',21)+'</i>':''),current?jump:()=>fly?gateDesk(d):travel(d),'atlasStop')
   b.dataset.zone=d
   b.title=districtName(d)+' · '+stops[d][0]+' · '+route+' · '+tally(d)+(story?' · '+t('Your story','你的故事'):'')
   b.setAttribute('aria-label',b.title)
   if(current)b.setAttribute('aria-current','location')
   sheet.append(b)
  }
  dispose=charts(sheet,$('chart'),localChart())
 }
 return ()=>open()
})()
