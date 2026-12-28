// The same local pivot describes a pinwheel spindle, compass needle,
// camera button, drumstick or bell clapper to either renderer.
function propJoint(x,y,z,axis,v){
 if(axis==='button')return [x,y-.096*v,z,0,0,0]
 return [x,y,z,axis==='x'?v:axis==='-x'?-v:0,axis==='y'?v:0,axis==='z'?v:0]
}
function movingProp(kit,root,bind,set){
 const pieces=[]
 root.souvenir=bind('handL',()=>handProp(set,kit,(x,y,z,axis,fn)=>pieces.push({x,y,z,axis,fn})))
 root.souvenir.scale.setScalar(.727)
 root.souvenir.position.set(-.117,.054,.187)
 root.hinges=pieces.map(({x,y,z,axis,fn})=>{
  const g=bind('handL',fn)
  root.souvenir.add(g);g.position.set(x,y,z)
  return {x,y,z,axis,g}
 })
 root.toolShine=Array.from({length:4},(_,n)=>{
  const g=bind('root',()=>propLight(kit,set,n))
  g.visible=false
  return g
 })
 root.heldNumber=set.i
}
function propLight(k,set,n){
 const {box,orb,part,wire,cir,at}=k,{form,dye}=propActs[set.i]
 const cream='#fff8dc',gold='#ffbf29',ink='#573345'
 const c=n===3&&['chip','splash','glow','spark','swirl','flag'].includes(form)?set.trim:dye
 const dot=(x,y,z,r,col=c)=>orb(col,x,y,z,r,r,r)
 const stick=(x,y,u,v,r=.19,col=c)=>wire(x,y,0,u,v,0,r,col)
 const gem=(x,y,z,w,h,col=c)=>part('o',col,x,y,z,w,h,.294)
 const tile=(col,x,y,z,w,h,r=0)=>box(col,x,y,z,w,h,.153,0,0,r)
 const disc=(col,x,y,z,r)=>cir(col,x,y,z,r,.131,r,1.571)
 const ring=(r,h,col,count=12,arc=6.2832)=>{for(let j=0;j<count;j++){
  const a=j*arc/count,b=(j+1)*arc/count
  stick(r*Math.cos(a),r*Math.sin(a),r*Math.cos(b),r*Math.sin(b),h,col)
 }}
 switch(form){
 case 'heart':
  for(const s of [-1,1])orb(c,s*.17,.056,0,.551,.829,.371,0,0,-s*.678)
  dot(-.193,.167,.157,.144,cream)
  break
 case 'plus':
  tile(c,0,0,0,.91,.28);tile(c,0,0,0,.28,.91);tile(cream,0,0,.1,.131,.131)
  break
 case 'eye':case 'bubble':
  ring(.398,.099,c);dot(-.2,.205,.023,.14,cream)
  if(form==='eye'){disc(ink,0,0,0,.441);dot(-.067,.063,.082,.157,cream)}
  break
 case 'key':case 'nut':
  ring(.31,.24,c,6)
  if(form==='key'){
   stick(0,-.18,0,-.77,.129);stick(0,-.66,.236,-.66,.141)
  }
  break
 case 'note':
  orb(c,-.16,-.202,0,.551,.381,.19,0,0,.334)
  stick(.051,-.18,.051,.484,.13)
  stick(.051,.452,.411,.253,.18)
  dot(-.239,-.185,.083,.102,cream)
  break
 case 'wave':
  for(let j=1;j<=2;j++)for(let s of [-1,1])for(let v of [-1,1])stick(s*.248*j,0,s*.172*j,v*.185*j,.091)
  dot(0,0,0,.198,cream)
  break
 case 'moon':
  ring(.357,.206,c,11,4.53)
  dot(-.05,.092,.123,.149,cream)
  break
 case 'swirl':
  for(let j=0;j<18;j++){
   const a=j*.564,b=a+.564
   stick(.026*j*Math.sin(a),.026*j*Math.cos(a),.026*(j+1)*Math.sin(b),.026*(j+1)*Math.cos(b),.138,j%2?c:cream)
  }
  break
 case 'fish':
  orb(c,-.046,0,0,.72,.443,.351)
  gem(.338,0,0,.34,.578,c);dot(-.219,.034,.16,.094,ink)
  break
 case 'leaf':case 'petal':
  for(const s of [-1,1])orb(s<0?c:set.trim,s*.099,.062,0,.324,.796,.192,0,0,-s*.293)
  stick(0,-.384,0,.151,.047,cream)
  break
 case 'kite':case 'needle':
  gem(0,0,0,.78,.992,c)
  tile(cream,0,0,.164,.09,.66)
  if(form==='kite')stick(0,-.43,.22,-.684,.068,gold)
  break
 case 'steam':
  for(let j=0;j<6;j++)stick(.129*Math.sin(1.1*j),.148*j-.41,.129*Math.sin(1.1*j+1.1),.148*j-.26,.106)
  break
 case 'flame':case 'drop':case 'splash':
  dot(0,-.113,0,.651)
  part('p',c,.051,.211,0,.571,.842,.429,0,0,-.193)
  dot(-.088,-.083,.29,.211,form==='flame'?gold:cream)
  break
 case 'bolt':
  stick(.183,.523,-.231,-.017,.233)
  stick(-.19,.026,.196,.037,.163)
  stick(.221,.033,-.068,-.494,.222)
  break
 case 'flag':case 'page':
  tile(c,0,0,0,.724,.864)
  for(let j=0;j<3;j++)tile(form==='flag'?set.base:ink,-.036,.25-j*.21,.093,j<2?.509:.317,.094)
  break
 case 'chip':
  box(c,0,0,0,.663,.38,.335,0,0,.55)
  break
 case 'glow':case 'pearl':
  dot(0,0,0,.742);dot(-.098,.161,.296,.164,cream)
  if(form==='glow')for(const s of [-1,1])orb(cream,.303*s,.278,0,.299,.501,.135,0,0,-s*.847)
  break
 default:
  for(let j=0;j<(form==='snow'?3:4);j++)at(0,0,0,()=>gem(0,0,0,.19,1.12,c),0,0,j*Math.PI/(form==='snow'?3:4))
  dot(0,0,.06,.339,cream)
 }
}

// Four short trails. A bubble rises, sawdust falls, a pinwheel trails
// petals. Keep a margin beside the face even as the courier leans forward.
function propDrift(a,n){
 const {age,set}=a,{form}=propActs[set.i]
 const fast=['flash','chip','spark','flag','bolt'].includes(form)
 const spill=['chip','drop','splash','leaf','page','petal'].includes(form)
 const start=.465+n*(fast?.083:.153)
 const elapsed=age-start
 if(elapsed<=0)return
 const span=fast?.612:.974
 if(elapsed>=span*2||age>2.421)return
 const t=(elapsed/span)%1,phase=2.681*n+set.i*.881
 const h=Math.sin(Math.PI*t),k=1-gestureEase(age,2.01,2.421)
 const size=(.284+.059*Math.cos(phase))*Math.min(1,h*2.67)*k
 const x=-(1.183+.335*t+.297*h+Math.cos(phase)*.268*h)
 const z=.433+.198*Math.sin(phase)+.226*t
 const y=spill?1.314+.28*Math.cos(phase)+.54*h-.73*t:
  1.47+(1.44+Math.cos(phase)*.67)*t+.127*Math.cos(phase)+.23*h
 const spin=.36*Math.sin(t*6+phase)+(spill?t*2.45:0)
 return {x,y,z,size,spin}
}
function moveProp(root,a,hidden){
 const g=root.souvenir
 g.visible=!hidden
 g.position.y=.054+(a?.toss||0)
 g.rotation.set(0,a?.twist||0,a?.turn||0)
 for(const joint of root.hinges){
  const {x,y,z,axis,g}=joint,[u,v,w,rx,ry,rz]=propJoint(x,y,z,axis,a?.tilt||0)
  g.position.set(u,v,w);g.rotation.set(rx,ry,rz)
 }
 root.toolShine.forEach((light,n)=>{
  const point=a&&!hidden&&propDrift(a,n)
  light.visible=!!point
  if(!point)return
  light.position.set(point.x,point.y,point.z)
  light.rotation.set(.04,.131*Math.cos(2.49*n+a.age*6),point.spin)
  light.scale.setScalar(point.size)
 })
}
function propArm(a,side,shoulder,elbow){
 const left=side==='L',sign=left?-1:1,lift=left?a.work:a.other
 const hug=a.hold
 shoulder.position.z+=.173*hug+.114*lift
 shoulder.position.y+=.058*lift
 shoulder.position.x+=sign*(.253*lift-.09*hug)
 shoulder.rotation.x-=(left?.551:.853)*lift+.833*hug
 shoulder.rotation.y-=sign*(.24*lift+.211*hug)
 shoulder.rotation.z+=sign*((left?.878:1.181)*lift-.436*hug)
 elbow.x-=.346*lift+.836*hug
 elbow.z+=sign*((left?.11:.303)*lift-.823*hug)
}
function propPixels(c,set,x,y,a){
 const spin=[7,9,12,16,21,22,24,27,33,37,43,44,49].includes(set.i)
 const tile=rolePixel(set,'held',spin?Math.round((a.tilt%(2*Math.PI))*12):0)
 c.save()
 c.imageSmoothingEnabled=false
 c.translate(Math.max(-18,x-2),y-3-Math.round(12*a.toss))
 c.rotate(-a.turn)
 c.drawImage(tile,-9,-9)
 c.restore()
 const {form,dye}=propActs[set.i]
 for(let n=0;n<4;n++){
  const p=propDrift(a,n)
  if(!p||p.size<.057)continue
  const u=Math.max(-23,Math.round(12*p.x)),v=Math.round(-13*p.y)
  const r=Math.min(3,Math.max(1,Math.round(p.size*7)))
  c.fillStyle=dye
  c.fillRect(u-r,v-1,2*r+1,3);c.fillRect(u-1,v-r,3,2*r+1)
  c.fillStyle='#fffcdc';c.fillRect(u-1,v-1,2,2)
  if(form==='heart'){
   c.fillStyle=dye;c.fillRect(u-2,v-2,2,2);c.fillRect(u+1,v-2,2,2)
  }
  if(form==='note'){
   c.fillStyle=dye;c.fillRect(u+1,v-4,1,5);c.fillRect(u+1,v-4,3,1)
  }
 }
}
