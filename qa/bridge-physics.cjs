// Treat the rails as measured from the model. Test one full traverse in
// each direction and the wrap from 24s to 0, including the dwell periods.
const assert=require('node:assert/strict'),fs=require('node:fs')
const S={stamps:['train']},parts=[],bridges=[]
const {mapleJourney,mapleViaduct}=Function('S','worldClear','fieldPaths','observed',
 fs.readFileSync('island-garden.js','utf8')+'\nreturn {mapleJourney,mapleViaduct}')(S,r=>r.id==='train',[0,0,0,0,{notes:[1,2,3]}],()=>true)
let list
const k={pivotAt:(x,y,z,paint,move)=>{
 const g={position:{x,y,z},rotation:{}}
 list=[]
 paint()
 parts.push({g,move,wheel:list[0],home:{x,y,z}})
},wire(){},part(){},orb(){},box(...args){bridges.push(args)},cir(...args){list.push(args)}}
mapleViaduct(k,{rooms:[{},{id:'train'}]})
const wheels=parts.filter(p=>p.wheel)
assert.equal(parts.length,9)
assert.equal(wheels.length,6)
const rail=bridges.find(([,x,y,z,w,h,b])=>h<.17&&w>4&&b<.2)
assert.ok(rail)
const top=rail[2]+rail[5]/2
let last=mapleJourney(0,false,true),speed=0,length=0,dwell=0,acc=0
for(let i=0;i<=24*120;i++){
 const t=i/120,car=mapleJourney(t,false,true)
 const u=car.x-last.x,s=120*u
 length+=Math.abs(u)
 acc=Math.max(acc,120*Math.abs(s-speed))
 if(t<=1||t>=11&&t<=13||t>=23)assert.ok(Math.abs(s)<.014,'moved at platform')
 if(Math.abs(s)<.0001)dwell++
 assert.ok(Math.abs(s)<=4.5)
 assert.ok(car.x>=5.74&&car.x<=34.26)
 const a=mapleJourney(t,true,true),b=mapleJourney(t,false,false)
 assert.deepEqual(a,b)
 assert.deepEqual(a,mapleJourney(0,false,true))
 for(const {g,move,home,wheel} of parts){
  move(g,t,false)
  assert.ok(Math.abs((g.position.x-car.x)-(home.x-5.741))<.001)
  if(!wheel)continue
  assert.ok(Math.abs(g.position.y-wheel[4]/2-top)<.006,'gap above rail')
  assert.ok(Math.abs((g.rotation.z)*.219+g.position.x-home.x)<.001)
 }
 last=car;speed=s
}
assert.ok(acc<1.42)
assert.ok(Math.abs(length-57.036)<.002)
assert.ok(dwell>=480)
console.log({samples:2881,wheels:wheels.length,distance:length,maxAcceleration:acc,dwell})
