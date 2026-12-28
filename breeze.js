// Seasonal details stay on the perimeter so no one has to walk through
// a curtain of particles to find a door. A single instance batch in 3D.
function littleWeather(w,room){
 const {d}=w
 const [type,count,colors]=[
  ['firefly',27,['#fff1a2','#ffff72','#fffef1']],
  ['snow',48,['#fffeef','#d3f6ff','#ffffff']],
  ['silk',21,['#ffdb69','#ff676a','#ffbc22']],
  ['bubble',25,['#ffffff','#80f8f9','#aaffff']],
  ['maple',23,['#e13d27','#ffbd28','#f97e2f']],
  ['sprinkle',29,['#ff53a2','#26c9cd','#ffdc51']],
  ['leaf',25,['#9dda51','#4d944e','#62c87a']],
  ['pulse',20,['#6ff3ff','#fff091','#ff72bd']],
  ['star',32,['#fffeef','#fff091','#81f6ff']],
  ['ember',34,['#ffae38','#ffda55','#ff7440']]
 ][d-6]
 const rise=d===6||d===9||d>=13
 const seeds=Array.from({length:room?Math.floor(count*.68):count},(_,i)=>{
  const reach=(i*.7549)%1
  const side=i%2?1:-1
  const x=20+side*(room?9.227+4.281*reach:6.271+11.856*reach)
  const z=(room?9.641:5.623)+(i*.32817%1)*(room?11.932:16.131)
  return {x,z,offset:(i*.4549)%1,frequency:.094+.068*(i*.5117%1),size:.141+.156*(i*.6387%1),color:colors[i%3]}
 })
 const drift=(t,draw)=>{
  for(let i=0;i<seeds.length;i++){
   const s=seeds[i],phase=(s.offset+s.frequency*t)%1
   const u=t*(1.179+.381*s.offset)+i*9.3
   const x=s.x+Math.cos(u)*.728
   const z=s.z+.52*Math.sin(u*1.296)
   const y=d===6?1.73+Math.sin(u):d===14?1.933+1.184*Math.cos(u*.48):.428+6.377*(rise?phase:1-phase)
   const size=s.size*Math.min(1,Math.sin(Math.PI*phase)*2.16)
   draw(i,x,y,z,u,size,s.color)
  }
 }
 return {seeds,type,drift}
}
function islandAir(kit,start,finish){
 const {type,seeds,drift}=littleWeather(dayTrip(),currentField()?false:S.room)
 const star=type==='star'||type==='pulse',round=['bubble','snow','firefly'].includes(type)
 const key=star?'ou':round?'su':type==='sprinkle'||type==='silk'?'bu':'lu'
 const g=start()
 for(const p of seeds){
  kit.part(key,p.color,0,0,0,1,1,1)
  if(star)kit.part(key,'#fffdf0',0,0,0,1,1,1)
 }
 finish(true)
 const mesh=g.batches[key],obj=new T.Object3D
 function place(i,x,y,z,angle,r){
  obj.position.set(x,y,z)
  obj.rotation.set(angle*.43,angle,angle*.917)
  if(star){
   obj.scale.set(r*.537,r*1.78,r*.49)
   obj.updateMatrix();mesh.setMatrixAt(2*i,obj.matrix)
   obj.scale.set(r*1.38,r*.422,r*.431)
   obj.updateMatrix();mesh.setMatrixAt(2*i+1,obj.matrix)
  }else{
   if(round)obj.scale.setScalar(r*(type==='snow'?.67:1))
   else obj.scale.set(.636*r,1.392*r,.341*r)
   obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix)
  }
 }
 return t=>{
  drift(t,place)
  mesh.instanceMatrix.needsUpdate=true
 }
}
