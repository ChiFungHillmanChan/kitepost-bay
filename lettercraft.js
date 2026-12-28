// Paper theatres. All coordinates in a vignette are local to its foot.
// Joints are siblings with absolute roots, so both the town batches and
// the software rasteriser can move just the pieces the player operates.
function letterFrame(k,r,drive,ending=false){
 const {at,box,cir,orb,leaf,wire,part}=k
 const half=Math.PI/2,tau=Math.PI*2,sides=[-1,1]
 const colors={brass:'#c4742b',gold:'#ffb632',sun:'#ffe369',pale:'#fff4c7',milk:'#fffef3',rose:'#fb9399',red:'#e83447',wine:'#913748',maple:'#de6531',peach:'#ffad59',wood:'#b96634',nut:'#6a352e',sand:'#f0a558',mint:'#61d5ac',teal:'#198577',pine:'#12645b',lime:'#a4d853',green:'#58b344',ink:'#3a2941',navy:'#394b80',blue:'#438ee2',sky:'#8cdffb',ice:'#c1f9fc',sea:'#13b6ce',lilac:'#be8bea',berry:'#854bb1',pink:'#f26ca1'}
 const {milk,ink,rose,gold,nut,brass,pale,peach,red,wood}=colors
 const disk=(c,x,y,z,d,h=d,t=.083)=>cir(c,x,y,z,d,t,h,half)
 const bead=(c,x,y,z,d)=>orb(c,x,y,z,d,d,d)
 const gem=(c,x,y,z,d,h=d,t=d,...rot)=>part('o',c,x,y,z,d,h,t,...rot)
 const cone=(c,...args)=>part('p',c,...args)
 const paint=(c,...args)=>part('bu',c,...args)
 const curve=(c,pts,w=.046,round=false)=>{
  for(let i=1;i<pts.length;i++)wire(...pts[i-1],...pts[i],w,c)
  if(round)for(let pt of pts)bead(c,...pt,w*1.135)
 }
 function tuft(x,y,z,c,scale=1){
  at(x,y,z,()=>{
   for(let j=0;j<5;j++)orb(c,Math.sin(j*tau/5)*.139,Math.cos(j*tau/5)*.139,0,.185,.247,.12,0,0,-j*tau/5)
   bead(gold,0,0,.056,.193)
  },0,0,0,scale)
 }
 function star(x,y,z,c=gold,s=.31){
  for(let j=0;j<5;j++){
   const a=j*tau/5
   gem(c,x+.345*s*Math.sin(a),y+.345*s*Math.cos(a),z,.745*s,1.327*s,.525*s,0,0,-a)
  }
  disk(c,x,y,z,s,s,s*.41)
 }
 function eyes(x,y,z,s=1,sleep=false,cheeks=true){
  at(x,y,z,()=>{
   for(let j of sides){
    const u=.293*j
    if(sleep)curve(ink,[[u-.104,0,-.018],[u,-.054,0],[u+.111,-.012,-.018]],.046,true)
    else{
     orb(ink,u,0,0,.165,.215,.092)
     bead(milk,u-.029,.044,.039,.052)
    }
    if(cheeks)orb(rose,j*.479,-.112,-.051,.181,.096,.092)
   }
  },0,0,0,s)
 }
 function note(x,y,z,s=1,yaw=0,tilt=0){
  at(x,y,z,()=>{
   box(nut,0,0,0,1.424,.959,.092)
   box(milk,0,0,0,1.38,.914,.137)
   for(const i of sides){
    wire(i*.662,.437,.079,0,-.053,.079,.052,wood)
    wire(i*.664,-.413,.076,i*.212,.095,.076,.037,peach)
   }
   disk(red,0,-.067,.091,.323)
   star(0,-.067,.153,pale,.104)
  },tilt,yaw,0,s)
 }
 function feet(c,top,width=2.26,depth=1.87){
  for(const i of sides)for(const j of sides){
   const u=i*(width/2-.187),v=j*(depth/2-.178)
   box(nut,u,top*.5,v,.193,top,.193)
   box(brass,u,.107,v,.233,.131,.242)
  }
  box(nut,0,top-.153,0,width-.08,.219,depth-.07)
  box(c,0,top-.046,0,width,.115,depth)
  box(gold,0,top-.112,depth/2-.008,width-.116,.058,.082)
 }
 const c={...k,...colors,half,tau,sides,disk,bead,gem,cone,paint,curve,tuft,star,eyes,note,feet,drive,ending}
 if(r.d<9)woodlandLetters(c,r.id)
 else if(r.d<12)lagoonLetters(c,r.id)
 else springLetters(c,r.id)
}

// Controls and animated scenery use the same motion functions. The clock
// rests at both ends. The three stops also work with reduced motion.
function paperDrive(k,progress=1,time=0){
 return (x,y,z,draw,pose)=>{
  const [u=0,v=0,h=0,rx=0,ry=0,rz=0,s=1]=pose(progress,time)
  if(s>.002)k.at(x+u,y+v,z+h,draw,rx,ry,rz,s)
 }
}
function paperTheatre(k,r,progress=1,time=0,end=false){
 letterFrame(k,r,paperDrive(k,progress,time),end)
}
function placeLetter(k,r,x,y,z,scale,ending=false){
 const drift=(t,calm)=>calm?[1,0]:[(.5-.5*Math.cos(t*1.52)),t]
 const joint=(u,h,v,draw,pose)=>{
  const X=x+u*scale,Y=y+h*scale,Z=z+v*scale
  k.pivotAt(X,Y,Z,draw,(root,t,calm)=>{
   const [a=0,b=0,c=0,rx=0,ry=0,rz=0,s=1]=pose(...drift(t,calm))
   root.position.x=X+a*scale;root.position.y=Y+b*scale;root.position.z=Z+c*scale
   root.rotation.x=rx;root.rotation.y=ry;root.rotation.z=rz
   root.scale.setScalar(scale*Math.max(.001,s))
  })
 }
 const active=k.pivotAt&&S.detail&&!S.calm
 k.at(x,y,z,()=>letterFrame(k,r,active?joint:paperDrive(k),ending),0,0,0,scale)
}
function roomLetter(k,w,r,x,z){
 // The old two-cell post bay and its approach stay put. The worktop is
 // longer than the stage so that the vignette clears the aisle and exit.
 const {box,cir,at}=k,bed=r.id==='hospital',h=bed?.134:.632
 if(!bed)for(let i of [-1,1])for(let j of [-1,1]){
  box('#743934',i*.764+x,h*.45,z+j*1.42,.185,h*.9,.221)
  cir('#f5af36',i*.764+x,.083,z+j*1.42,.266,.14,.269)
 }
 box('#783d2e',x,h-.115,z,1.877,.129,3.563)
 box(w.bright,x,h-.037,z,1.974,.081,3.61)
 box('#fff4cd',x,h+.028,z,1.87,.055,3.415)
 if(!bed){
  for(const s of [-1,1])for(let j=-1;j<=1;j++)box(j?'#ef7752':w.deep,x+j*.477,h+.064,z+s*1.455,.254,.021,.253,0,Math.PI/4)
 }
 placeLetter(k,r,x,h+.058,z,bed?.913:.779,deliveryCount(w)===3)
}
function streetLetter(k,w,n,x,z){
 const r=w.rooms[n]
 k.cir('#724639',x,.12,z,3.033,.219,2.196)
 k.cir('#ffb634',x,.258,z,3.079,.125,2.218)
 k.cir(w.deep,x,.347,z,2.935,.088,2.114)
 if(k.dusk)for(let i=-2;i<=2;i++){
  const u=x+.56*i,v=z+1.083*Math.sqrt(1-(.379*i)**2)
  k.orb('#914635',u,.224,v,.238,.217,.233)
  k.part('su',i===0?'#fff1bc':'#ffcf5e',u,.259,v+.041,.175,.181,.193)
 }
 placeLetter(k,r,x,.393,z,.955,n===2)
}
// Lit stage in the window opposite the activity's trophy display.
function letterWindow(k,w,r){
 const {at,box}=k,s=r.j===1?.61:.478
 const dark='#3f3252',trim='#ffbe42'
 box(dark,0,1.005,.126,s*3.86,2.073,.23)
 box(w.deep,0,1.003,.238,s*3.576,1.882,.117)
 box('#fff4ce',0,.957,.311,s*3.252,1.621,.061)
 for(const i of [-1,1])box(trim,i*s*1.749,1,.38,.114,1.996,.145)
 box(trim,0,.034,.521,s*4.11,.171,.831)
 box(dark,0,-.092,.496,s*4.09,.125,.912)
 at(0,.123,.569,()=>paperTheatre(k,r,1,0,deliveryCount(w)===3),0,0,0,s)
}

