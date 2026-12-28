// An independent 3 by 3 puzzle oracle, including paths which leave
// through an edge early. Check every rotation of every physical tile.
const assert=require('node:assert/strict'),fs=require('node:fs')
const A=Function(fs.readFileSync('junction.js','utf8')+'\nreturn portJunction')()
const names={workshop:['rr','sw',null,'es','nw',null,'ne','rr','rr'],
 train:['sw','es','sw','ne','nw','vv',null,null,'ne'],
 water:['rr','rr','sw','es','rr','nw','ne','rr','rr']}
const pairs={rr:'we',vv:'ns',nw:'nw',ne:'ne',sw:'sw',es:'es'}
const value=c=>1<<'nesw'.indexOf(c)
let boards=0,steps=0,maxGap=0,maxAngle=0
for(const [id,example] of Object.entries(names)){
 const wanted=example.map(key=>key?value(pairs[key][0])+value(pairs[key][1]):0)
 assert.deepEqual(A.required(id),wanted)
 const options=example.map(key=>!key?['']:key==='rr'||key==='vv'?['we','ns']:['nw','ne','sw','es'])
 const n=wanted.filter(Boolean).length
 const pieces=[],passes=[]
 const check=()=>{
  const mask=pieces.map(s=>s?value(s[0])+value(s[1]):0)
  const route=A.follow(mask)
  let x=0,y=0,from='w',visited=[]
  while(x>=0&&x<3&&y>=0&&y<3){
   const i=x+3*y
   if(!pieces[i].includes(from)||visited.includes(i))break
   const go=pieces[i].replace(from,'')
   from={n:'s',e:'w',s:'n',w:'e'}[go]
   if(go==='n')y--
   if(go==='s')y++
   if(go==='e')x++
   if(go==='w')x--
   visited.push(i)
  }
  boards++
  assert.deepEqual([...route.seen],visited)
  assert.equal(route.done,x===3&&y===2&&visited.length===n)
  if(route.done)passes.push(mask)
  if(!route.done)return
  const {position}=route
  assert.deepEqual(position(-40),[48,64,0])
  assert.ok(Math.abs(position(route.limit)[0]-518)<.0001)
  const inc=.5
  let last=position(-40)
  for(let d=-40+inc;d<=route.limit;d+=inc){
   const p=position(d)
   const gap=Math.abs(inc-Math.hypot(p[0]-last[0],p[1]-last[1]))
   const angle=Math.acos(Math.cos(p[2]-last[2]))
   maxGap=Math.max(maxGap,gap)
   maxAngle=Math.max(maxAngle,angle)
   assert.ok(gap<.0001&&angle<.008,id+' jump '+d)
   last=p;steps++
  }
 }
 function branch(i){
  if(i===9)return check()
  for(const o of options[i]){
   pieces.push(o)
   branch(i+1)
   pieces.pop()
  }
 }
 branch(0)
 assert.deepEqual(passes,[wanted])
}
console.log({boards,steps,maxGap,maxAngle})
