// The landmark at the far end of a trail has an opening between the
// pennants. Its steps line up with the return point on both maps.
function paradeGate(k,p,t){
 const {at,cir,box,orb,part,wire}=k
 const yard=yardAt(p.d),{w,wood,gold,ink,milk,signLight,move}=t
 const x=yard.gate,finished=floatReady(yard)
 for(let j=0;j<4;j++)cir(j%2?milk:w.floor,x,.047+j*.007,7.263+.38*j,2.967-j*.216,.061,.341)
 for(const s of [-1,1]){
  const u=x+s*1.463
  cir(wood,u,1.501,7.017,.147,3.297,.15)
  for(const h of [.492,2.407,3.115])cir(gold,u,h,7.017,.231,.149,.228)
  orb(gold,u,3.293,7.022,.273,.279,.279)
  move(u,2.993,7.052,()=>{
   box(w.deep,.297*s,-.413,0,.595,.812,.081)
   box(finished?gold:w.bright,s*.303,-.39,.071,.287,.284,.058,0,0,.7854)
   part('p',w.deep,s*.304,-.999,0,.62,.389,.082,0,0,Math.PI)
  },(g,time,still)=>{g.rotation.y=still?0:.255*Math.cos(time*3+u)})
  if(finished)signLight(u,1.892,7.176,w.bright)
 }
 wire(x-1.486,3.099,7.021,x+1.486,3.099,7.021,.15,ink)
 for(let j=-2;j<=2;j++)orb(floatParts(yard)[j+2]==='0'?w.deep:gold,x+j*.449,3.125,7.083,.268,.288,.264)
}
// The two enamel floor switches use both colours and shapes. Each job can
// be done at either switch. A workshop stays an open north-up play space.
function festivalYard(k,p,t){
 const {box,cir,orb,part,wire,leaf,at}=k
 const {idx,w,deep,light,edge,wood,milk,gold,honey,red,sea,jade,ink,
        half,tau,sides,dot,jewel,cone,plate,flat,glow,move,span,petals,spray,
        mushroom,pine,grove,icicles,trimCloud,coral,signLight,rand}=t
 const [sky,land,shade,inlay,glass,tint]=[
  ['23878a','a8dc60','9ad251','ebf1a6','fff4b7','447662'],
  ['457bc1','b2e5fd','a2dcfd','defcff','f2feff','809edd'],
  ['de6741','ffc673','f4b467','ffe2a0','ffec97','eb5944'],
  ['22b8c1','ffe599','ffd884','fff2c8','efffe5','ffa275'],
  ['d16a3c','eebb76','e8b06b','ffdc8f','fff8cb','9f4d32'],
  ['6adbe5','ffcee5','ffbddb','fff1aa','fff9d6','d6859b'],
  ['248b83','b1e37b','a6dd76','daf094','f9efae','429b69'],
  ['242358','615aa0','55569a','8d8dcb','abfbfb','403571'],
  ['544495','d7d1ff','ccc6fd','eae6ff','fff5c1','947ed9'],
  ['95344a','c58063','bb775d','e9a167','fbd396','8d4b4c']
 ][idx].map(s=>'#'+s)
 const frame=floatParts(p)
 const fair=festivalStations(p)
 const night=idx>=7
 // Curved aprons and a dark shadow shelf run past the solid play area.
 box(sky,20,-3.03,13,182,.173,165)
 box(sky,20,-2.78,13,58,.15,58)
 for(let j=0;j<55;j++){
  const x=rand()*62-10,z=rand()*44-5
  if(x>2&&x<38&&z>5&&z<28)continue
  flat(j%4?t.rock:glass,x,-2.678+.002*j,z,.89+rand()*1.82,.178)
 }
 box(deep,20,-1.32,16.09,32.37,2.543,20.39)
 box(tint,20,-.714,16.093,32.73,1.238,20.713)
 box(land,20,-.147,16.087,32.756,.269,20.829)
 for(let j=0;j<18;j++){
  const x=4.722+j*1.795
  cir(deep,x,-1.248,25.994,2.169,2.371,1.883)
  cir(tint,x,-.677,26.012,2.212,1.17,1.947)
  cir(land,x,-.237,26.107,2.113,.443,1.852)
  if(j%2===0)dot(gold,x,-.682,26.918,.231)
 }
 for(let i=0;i<15;i++)for(const s of sides){
  const x=20+s*16.302,z=6.012+1.423*i
  const r=2.35+1.1*Math.sin(i*.745+idx)
  cir(tint,x,-1.195,z,r,2.526,r)
  cir(land,x,-.124,z,r+.149,.242,r+.149)
 }
 // Different floor construction by island, including a round ice rink,
 // rooftop bricks, a pair of light circuits and a railway turntable.
 if(idx===1||idx===8||idx===3||idx===5){
  for(let j=0;j<5;j++){
   const x=20+(j<3?0:4.63*(j%2?1:-1)),z=16.019+(j<3?0:4.35)
   flat([shade,glass,inlay,shade,shade][j],x,.001+j*.003,z,[26.47,25.78,25.16,6.33,6.33][j],[16.89,16.21,15.67,1.821,1.821][j])
  }
  if(idx===1||idx===8)for(let a=0;a<8;a++){
   const b=a*tau/8
   for(let n=0;n<3;n++)span(20+Math.cos(b)*1.2,16.71+Math.sin(b)*1.2,
    20+Math.cos(b-.098+n*.095)*(n===1?5.87:4.178),16.71+Math.sin(b-.098+n*.095)*(n===1?5.87:4.178),.018,.154,glass,.005)
  }
  if(idx===3||idx===5)for(let j=0;j<18;j++){
   const a=j*tau/18
   const x=20+Math.cos(a)*12.21,z=16.3+Math.sin(a)*7.472
   flat(j%2?milk:tint,x,.018,z,.416,.326)
  }
 }else if(idx===4){
  for(let i=0;i<38;i++){
   const a=i*tau/38,b=(i+1)*tau/38
   span(20+12.407*Math.cos(a),16.42+7.792*Math.sin(a),20+9.948*Math.cos(a),16.42+5.441*Math.sin(a),.021,.47,wood,.051)
   for(let j=0;j<2;j++){
    const r=10.52+j*1.285,h=5.94+j*1.194
    span(20+r*Math.cos(a),16.42+h*Math.sin(a),20+r*Math.cos(b),16.42+h*Math.sin(b),.061,.136,'#765047',.071)
   }
  }
  flat(tint,20,.013,16.42,12.255)
  flat(inlay,20,.019,16.42,11.814)
  for(let j=0;j<16;j++)flat(wood,20+5.612*Math.sin(.393*j),.031,16.42+5.612*Math.cos(.393*j),.201)
 }else if(idx===2||idx===7||idx===9){
  for(let i=0;i<13;i++)for(let j=0;j<10;j++){
   const x=5.258+i*2.46,z=6.834+j*2.026
   box((i+j)%2?shade:land,x,.008,z,2.414,.021,1.977)
   if(j%2&&i%3===2)box(inlay,x-1.218,.023,z+.975,.381,.021,.375,0,Math.PI*.25)
  }
  if(idx===7)for(const o of fair){
   const z=o.z+1.312,u=o.x<20?14.168:25.832
   for(let s of sides){
    span(o.x,z+s*.24,u,z+s*.24,.039,.092,s<0?sea:'#f28ed7',.022)
    span(u,z+s*.24,20,18.64+s*.24,.041,.092,s<0?sea:'#f28ed7',.027)
   }
   flat(ink,o.x,.047,z,.629);flat(rose(o.task),o.x,.056,z,.405)
  }
  if(idx===2||idx===9){
   box(tint,20,.034,18.732,4.827,.019,14.48)
   for(let s of sides)box(gold,20+s*2.282,.045,18.733,.103,.018,14.457)
   for(let i=0;i<7;i++)box(land,20,.049,12.946+i*1.85,1.062,.018,1.073,0,Math.PI*.25)
  }
 }else{
  for(let j=0;j<5;j++){
   const o=fair[j],inward=o.x<20?3:-3
   let x=o.x,z=o.z+.528
   for(let i=1;i<=9;i++){
    const u=i/9,xx=o.x+(20-o.x)*u+inward*Math.sin(u*Math.PI)*.547,zz=o.z+.528+(18.74-o.z)*u
    const col=j%2?inlay:glass
    span(x,z,xx,zz,.011+j*.003,1.629,col,.007);flat(col,xx,.013+j*.003,zz,1.627)
    x=xx;z=zz
   }
  }
  flat(shade,20,.036,18.742,8.912)
  flat(inlay,20,.039,18.742,8.375)
  for(let j=0;j<7;j++){
   const a=tau*j/7
   flat(glass,20+1.529*Math.sin(a),.05,18.731+1.525*Math.cos(a),2.316)
  }
  flat(gold,20,.057,18.731,1.431)
 }
 function rose(i){return [red,'#154f9a',jade,'#bb408d','#813d74'][i]}
 if(S.detail)for(let j=0;j<74;j++){
  const x=5+rand()*30,z=7.217+rand()*17.183
  if(Math.abs(x-20)<6.5)continue
  if([1,7,8].includes(idx)){
   if(j%4)flat(glass,x,.048,z,.146)
   else{span(x-.174,z,x+.174,z,.05,.063,glass,.01);span(x,z-.173,x,z+.173,.05,.052,glass,.01)}
  }else if(idx===0||idx===6){
   if(j%4===0)petals(x,.053,z,.311,j%8?milk:honey)
   else{flat(shade,x,.057,z,.393,.192);flat(inlay,x+.216,.057,z+.094,.179)}
  }else if(idx===3||idx===5)box(j%3===1?tint:glass,x,.079,z,.342,.047,.102,0,rand()*3.14)
  else if(idx===4)leaf(j%3?red:tint,x,.074,z,.189,.056,.347,0,3.14*rand())
 }
 festivalEdge(k,p,{...t,sky,tint,shade,inlay,glass,land})
 // Tools use the very same 3D models a child can hold. Every plinth has a
 // narrow front edge, so a child can walk right up to it with either pad.
 for(const o of fair){
  const j=o.task,role=roleOutfits(p.d)[j],done=frame[j]!=='0'
  const {x,z}=o,c=role.dark
  flat(tint,x,.067,z,3.244,2.419)
  box(wood,x,.226,z,2.346,.321,1.387)
  box(c,x,.756,z,2.201,1.063,1.266)
  box(role.base,x,.729,z+.079,2.057,.787,1.352)
  box(gold,x,1.249,z,2.433,.151,1.494)
  box(milk,x,1.353,z,2.362,.111,1.444)
  for(const s of sides)dot(gold,x+s*.87,.809,z+.755,.168)
  plate(c,x,.769,z+.773,.724)
  if(done){
   wire(x-.221,.787,z+.86,x-.05,.613,z+.86,.093,milk)
   wire(x-.05,.613,z+.86,x+.272,.95,z+.86,.102,milk)
  }else jewel(honey,x,.78,z+.875,.454,.53,.22)
  move(x,2.452,z,()=>at(0,0,0,()=>handProp(role,k),0,0,0,1.576),(g,time,still)=>{
   g.rotation.y=still?0:.384*Math.sin(time*1.294+j*2)
   g.position.y=2.543+(still?0:.095*Math.sin(2.26*time+j*1.72))
  })
 }
 // Both choices stay visible while either traveller is carrying a tool.
 for(const {x,z,choice} of festivalChoices()){
  const c=choice?'#1555ad':'#bd3c22'
  for(const [i,d] of [3.291,3.048,2.816].entries())flat([ink,milk,c][i],x,.082+i*.011,z,d,2.701-i*.21)
  if(choice)box('#fff5c2',x,.116,z,1.015,.028,1.032,0,.7854)
  else flat('#fff5c2',x,.119,z,1.172)
 }
 const station=20,cz=9.48
 flat(tint,station,.049,cz,10.272,5.452)
 flat(inlay,station,.062,cz,9.666,5.27)
 flat(deep,station,.088,cz+.36,8.637,4.592)
 const parts=floatParts(p)
 // A single assembly has its own coordinate system when the show runs.
 const post=(x,y,z,draw,fn)=>move(station+x,.131+y,cz+z,draw,(g,time,still)=>{
  const [rx=0,ry=0,rz=0,size=1]=fn(still?0:time,0)
  g.rotation.x=rx;g.rotation.y=ry;g.rotation.z=rz
  if(size!==1)g.scale.setScalar(size)
 })
 at(station,.131,cz,()=>festivalFloat(k,p,parts,post))
 for(let j=-1;j<=1;j++)box(j%2?wood:gold,20,.045,25.271+j*.558,3.427,.145,.513)
}
