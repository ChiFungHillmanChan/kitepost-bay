// Check the trees in isolation. Count the actual embossed pieces so that
// a miss on one of the elliptical crowns cannot silently drop a pear.
const fs=require('node:fs'),assert=require('node:assert/strict')
const A=Function(fs.readFileSync('arbor.js','utf8')+';return bayTrees')()
const orchard=[]
for(const x of [3.6,7.5,11.3,26,30,34,38])for(const z of [3.71,8.24,12.4])if(x!==26||z!==12.4)orchard.push([x,z])
for(const x of [3.7,6.7,32,35,37.9])orchard.push([x,22])
assert.equal(orchard.length,25)
const park=[]
for(let x of [2,5,8,12,15,24,27,31,36,39])park.push([x,3.2])
for(let x of [2,4,36,38])park.push([x,x<5?21.7:20.6])
for(let x of [13.8,26.8])park.push([x,5.96])
const hill=[]
for(const x of [2,6,10,14,26,30,34,38])hill.push([x,3],[x-1,6])
for(const x of [3,5,35,38])hill.push([x,12],[x,21.55])
let gold=0,green=0,flowers=0,parts=0
const count=(...args)=>assert.ok(args.every(Number.isFinite))
function prim(c,x,y,z,w,h,d,...rot){
 count(x,y,z,w,h,d,...rot)
 assert.match(c,/^#[a-f0-9]{6}$/i)
 assert.ok(w>0&&h>0&&d>0)
 if(c==='#ffab22')gold++
 if(c==='#9acf2e')green++
 if(c==='#ffad26')flowers++
 parts++
}
const kit={
 at(x,y,z,draw,...rot){count(x,y,z,...rot);draw()},
 shield(x,z,w,h,draw){count(x,z,w,h);draw()},
 wire(x,y,z,u,v,g,r,c){count(x,y,z,u,v,g);assert.ok(r>0);parts++},
 part(shape,...args){prim(...args)},orb:prim,box:prim,cir:prim,leaf:prim
}
function form(d,x,z,n){
 const m=A.form(d,x,z,n),pix=A.form(d,Math.round(x*14)/14,Math.round(z*10)/10,n)
 for(const name of ['id','pink','pine','fruit','season','amount','ripe'])assert.equal(m[name],pix[name],name+' '+[x,z,n])
 assert.deepEqual(m.tone,pix.tone)
 return m
}
let trees=0
for(const fine of [false,true]){
 let seen=[]
 for(const n of [0,3,4,5,6,12]){
  let total=0,fruit=0
  for(const [x,z] of orchard){
   const m=form(1,x,z,n)
   gold=green=flowers=0
   A.tree(kit,1,x,z,.83,n,fine)
   assert.equal(gold,m.ripe,'ripe '+[x,z,n])
   assert.equal(gold+green,m.amount,'all '+[x,z,n])
   assert.equal(flowers,Number(fine))
   assert.equal(gold,1+m.id%2+Math.max(0,Math.min(n-3,3)))
   total+=gold
   fruit+=green+gold
   trees++
  }
  seen.push(total)
  if(n>=6)assert.equal(total,fruit)
 }
 assert.deepEqual(seen,[0,0,25,50,75,75].map(v=>v+seen[0]))
 for(const [x,z] of park){
  const m=form(0,x,z,0)
  gold=green=flowers=0
  A.tree(kit,0,x,z,1,0,fine)
  assert.equal(gold+green,0)
  assert.equal(flowers,m.amount)
  trees++
 }
 for(const [x,z] of hill){
  const m=form(3,x,z,12)
  assert.ok(m.pine&&!m.pink&&!m.fruit)
  A.pine(kit,x,z,5.3,fine)
  trees++
 }
 console.log({fine,ripe:seen})
}
console.log({trees,parts})

