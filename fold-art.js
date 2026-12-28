// A stitched cloth spine, gilded edges and card scenery. The same little
// models can also be set on the bedside lectern after an ending is read.
const foldArt=(()=>{
 const ink='#3e2741',tan='#c78148',brass='#ffb831',lemon='#ffed78',ivory='#fff9d9',milk='#fffdf5',pink='#f25568'
 const tau=2*Math.PI,half=Math.PI/2,pair=[-1,1]
 function star(k,x,y,z,r,c=brass){
  k.cir(c,x,y,z,.963*r,.306*r,.963*r,half)
  for(let j=0;j<5;j++){
   const p=j*tau/5
   k.part('p',c,x+.475*r*Math.sin(p),y+.475*r*Math.cos(p),z,r*.866,1.155*r,.258*r,0,0,-p)
  }
 }
 function eyes(k,x,y,z,r=1,c=ink){
  for(const s of pair){
   k.orb(c,x+s*.19*r,y,z,.147*r,.212*r,.103*r)
   k.orb(milk,x+(.188*s-.017)*r,y+.043*r,z+.042*r,.063*r,.063*r,.052*r)
   k.orb('#ff947d',x+.312*s*r,y-.094*r,z-.021*r,.148*r,.081*r,.054*r)
   k.wire(x,y-.093*r,z+.029*r,x+s*.071*r,y-.058*r,z+.029*r,.036*r,c)
  }
 }
 function cloud(k,c=milk,face=true){
  const {orb}=k
  orb(c,0,0,0,1.61,.868,.566)
  orb(c,-.5,-.115,.062,.811,.632,.575)
  orb(c,.491,-.067,.031,.982,.694,.61)
  orb(c,-.152,.148,.038,.843,.916,.683)
  if(face)eyes(k,.008,0,.361)
 }
 function bloom(k,x,y,z,r,c=pink){
  for(let i=0;i<5;i++)k.orb(c,x+.587*r*Math.sin(i*tau/5),y+.587*r*Math.cos(i*tau/5),z,r*.905,r*.905,r*.449)
  k.orb(lemon,x,y,z+r*.212,r*.831,r*.802,r*.487)
 }
 function flag(k,w,x,y,z,s){
  const {box,at,wire,cir,orb}=k
  at(x,y,z,()=>{
   for(let i=0;i<2;i++)cir(i?brass:w.deep,0,.078+i*.073,0,.694-i*.206,.139,.658-i*.193)
   cir(tan,0,1.247,0,.084,2.415,.084)
   for(let i=0;i<4;i++){
    const h=1.867+.14*i
    box(i===3?brass:w.bright,.453*s,h,.001,.947,.167,.092)
    box(w.bright,(1.036-i*.132)*s,h,.008,.247,.172,.088)
   }
   orb(brass,0,2.469,0,.206,.219,.201)
   star(k,.381*s,2.076,.071,.215)
   for(let u of pair){
    wire(0,.057,0,.421*u,.642,.056,.042,w.deep)
    k.leaf(w.roof,.304*u,.483,.064,.597,.264,.213,0,0,u*.751)
   }
  })
 }
 function pin(k,x,y,z,color,w=1){
  k.at(x,y,z,()=>{
   k.cir(ink,0,.015,0,1.69,.046,1.42)
   k.cir(brass,0,.052,0,1.72,.05,1.45)
   k.cir(ivory,0,.091,0,1.563,.043,1.328)
   k.cir(color,0,.129,0,1.408,.044,1.185)
  },0,0,0,w)
 }
 function volume({add,joint},{i,page,end}){
  const w=farLands[i]
  add(k=>{
   const {box,orb,cir,at}=k
   for(const u of pair){
    const x=2.922*u
    box(ink,x,-.371,0,5.97,.119,7.601)
    box(w.deep,x,-.285,0,5.919,.125,7.576)
    for(let j=0;j<3;j++)box(j===2?ivory:j===1?'#fbc878':'#e59245',x-u*.07,-.198+.075*j,0,5.725,.081,7.237-.054*j)
    box('#fffcdd',x-u*.072,-.024,0,5.7,.049,7.023)
    for(let s of pair){
     box('#dca059',x,.007,3.29*s,5.151,.012,.026)
     box('#dca059',x-2.569*u,.009,1.659*s,.028,.015,3.273)
     box(brass,u*5.621,-.235,3.414*s,.574,.238,.741)
     box(w.deep,u*5.537,-.044,3.256*s,.317,.152,.445)
     at(5.261*u,.031,3.057*s,()=>{
      box('#e89954',0,0,0,.513,.039,.513,0,.785)
      box(w.deep,0,.024,0,.354,.036,.354,0,.785)
      orb(lemon,0,.046,0,.193,.049,.204)
     })
    }
    box('#dca059',u*5.483,.008,0,.036,.014,6.518)
    for(let j=0;j<11;j++)box('#dd904e',u*5.374,.012,(j-5)*.512,.037,.017,.312)
    for(let j=0;j<18;j++)box('#f3bf63',u*(.42+j*.276),.014,3.159,.12,.017,.043)
   }
   box('#ffc167',0,-.117,0,.301,.198,7.213)
   box('#e5a659',0,.01,0,.072,.05,7.101)
   cir(w.deep,0,-.236,0,.548,7.49,.513,half)
   for(let s of pair)cir(brass,0,-.238,3.659*s,.592,.203,.551,half)
   // Three rounded brass-edged tabs. The coloured tab marks this spread.
   for(let j=0;j<3;j++){
    const z=(j-1)*1.33
    box(brass,5.794,-.136,z,.519,.054,1.018)
    box(page===j?pink:w.deep,5.813,-.096,z,.431,.051,.903)
    for(let v=0;v<=j;v++)orb(milk,5.851,-.047,z+(v-j*.5)*.226,.141,.079,.149)
   }
   for(const s of pair)flag(k,w,5.051*s,.014,-2.838,-s)
   for(let j=-1;j<=1;j++){
    const z=2.727
    cir(j+1<=page?w.deep:tan,.353*j,.078,z,.269,.059,.264)
    cir(j+1===page?lemon:j+1<page?w.roof:ivory,.353*j,.122,z,.17,.037,.167)
   }
  })
  add(k=>{
   for(let s of pair){
    k.box(pink,.084*s,.038,.027,.2,.039,1.052)
    k.box(pink,.129*s,-.253,.501,.278,.733,.048,0,0,s*.087)
    k.box(lemon,.142*s,-.417,.526,.238,.081,.041)
   }
  },f=>[-3.65,.006,3.002,-.018-.055*f.waft,0,.018*f.waft])
  if(page>0||end){
   const leaf=joint(f=>f.turn>=1?false:[0,.045,.002,0,0,Math.PI*f.turn])
   add(k=>{
    k.box('#fff9c6',2.799,0,0,5.614,.057,6.954)
    for(let u of pair){
     k.box('#efa83f',2.797,.038*u,3.041*u,5.219,.022,.049)
     k.box(w.deep,5.383,.038*u,0,.044,.022,6.038)
     k.cir(w.deep,2.786,.037*u,0,2.327,.023,2.332)
     k.cir(brass,2.786,.061*u,0,2.241,.038,2.23)
     k.at(2.786,.106*u,0,()=>star(k,0,0,0,.923,ivory),-u*half)
    }
   },null,leaf)
  }
 }
 function sky({i,page,end,sky:palette}){
  const canvas=document.createElement('canvas')
  canvas.width=1280;canvas.height=720
  const c=canvas.getContext('2d')
  const w=farLands[i],tint=palette||['#2f396e',w.roof,w.floor]
  const glow=c.createLinearGradient(0,0,0,502)
  for(let j=0;j<3;j++)glow.addColorStop(j*.5,tint[j])
  c.fillStyle=glow;c.fillRect(0,0,1280,720)
  const spot=(x,y,h,v,co)=>{
   c.beginPath();c.ellipse(x,y,h,v,0,0,tau);c.fillStyle=co;c.fill()
  }
  for(let i=0;i<76;i++){
   const x=38+(i*243.91)%1234,y=(i*173.43)%362
   spot(x,y,2+i%3,2+i%3,'#ffedb888')
   if(i%4===1){
    spot(x,y,2,11,'#fff5ae')
    spot(x,y,8,2,'#fff6cf')
   }
  }
  for(const s of pair)for(let j=0;j<6;j++){
   spot(640+s*(620-j*91),278-42*Math.sin(2.529*j+s*.933),121,83,tint[2]+'99')
  }
  spot(640,771,888,452,'#604051')
  spot(640,784,908,437,'#ce7a50')
  for(let j=0;j<15;j++){
   c.strokeStyle='#8c5048';c.lineWidth=6
   c.beginPath();c.moveTo(0,401+j*33);c.lineTo(1280,401+j*33);c.stroke()
   spot((147.357*j)%1280,386+33*j,107,3,'#f5a054')
  }
  spot(640,538,655,180,'#6e324795')
  // Paper bunting hangs above both outer edges, away from the action.
  for(let u of pair){
   c.save();c.translate(u<0?0:1280,0);c.scale(-u,1)
   c.beginPath()
   c.moveTo(-30,38);c.quadraticCurveTo(157,96,327,-19)
   c.lineWidth=6;c.strokeStyle='#542c4c';c.stroke()
   c.lineWidth=3;c.strokeStyle='#f9d080';c.stroke()
   for(let j=0;j<5;j++){
    const t=.159+j*.157
    c.save()
    c.translate(-30*(1-t)**2+314*(1-t)*t+327*t*t,38*(1-t)**2+192*(1-t)*t-19*t*t)
    c.rotate(.298-.909*t)
    c.beginPath();c.moveTo(-20,0);c.lineTo(0,42);c.lineTo(20,0)
    c.fillStyle=['#f78475','#ffdb72','#6addbb','#fde7ac','#f891a7'][j];c.fill()
    spot(0,13,5,5,'#fffceb')
    c.restore()
   }
   c.restore()
  }
  return canvas
 }
 return {star,eyes,cloud,bloom,pin,sky,volume}
})()
