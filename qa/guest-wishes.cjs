// Source-only checks of arithmetic, toy responses, routes and visitor keys.
const assert=require('node:assert/strict'),fs=require('node:fs')
const {S,terrain,path,valid,clearStep,guestTales,windowGuests,fieldPaths,farLands}=require('./plazas.cjs')()
const {start,advance,suggestion}=Function(fs.readFileSync('guest-play.js','utf8')+'\nreturn guestPlay')()
const guests=fieldPaths.flatMap(p=>p.notes),keys=Object.keys(guestTales)
assert.equal(keys.length,30)
assert.deepEqual(keys,guests.map(n=>n.id))
const tally=[0,0,0]
let cases=0,errors=0,hops=0
const int=(v,m)=>Number.isSafeInteger(v)&&v>=0&&v<=m
S.sightings=keys
S.guestbook={at:'',visits:[]}
for(const n of guests){
 const row=guestTales[n.id]
 assert.equal(row.length,5)
 assert.ok(row.slice(1).every((s,i)=>s.length>8&&(i%2===0||/[\u4e00-\u9fff]/.test(s))))
 tally[row[0]]++
 Object.assign(S,{room:'',d:n.d,x:20,z:26})
 terrain()
 const pos=windowGuests.tree(n)
 const leg=path(...pos.front)
 assert.ok(!valid(pos.x,pos.z),'tree placement')
 assert.deepEqual(leg.at(-1),pos.front,n.id)
 let prev=[S.x,S.z]
 for(const x of leg){assert.ok(clearStep(...prev,...x));prev=x;hops++}
 for(const toy of [0,1,2]){
  const g=start(n,toy)
  let j=0
  while(!g.done&&j++<14){
   const i=suggestion(g)
   assert.ok([0,1,2].includes(i))
   if(!toy)assert.ok(i+1<=g.total-g.amount)
   if(toy===1)assert.equal(g.cars[g.amount],i)
   if(toy===2)assert.equal((g.steps+i+1)%4,g.winds[g.amount])
   for(const a of [0,1,2]){
    const b={...g}
    const correct=toy?a===i:a+1<=b.total-b.amount
    assert.equal(advance(b,a),correct)
    assert.equal(b.amount,g.amount+(correct?(toy?1:a+1):0))
    assert.equal(b.miss,!correct)
    if(!correct){
     errors++
     assert.equal(b.seat,g.seat)
     assert.ok(advance(b,suggestion(b)))
    }
    cases++
   }
   assert.ok(advance(g,i))
  }
  assert.ok(g.done)
  assert.equal(g.amount,g.total)
  assert.ok(!advance(g,1))
  assert.equal(g.amount,g.total)
 }
 S.guestbook.visits.push({id:n.id,tone:0,plays:1<<row[0],toy:row[0]})
 S.guestbook.at=n.id
 assert.ok(windowGuests.valid(S.guestbook,keys,int))
 assert.ok(windowGuests.close(n))
}
assert.deepEqual(tally,[10,10,10])
assert.equal(windowGuests.bonds(),30)
for(let i=1;i<=4;i++)assert.equal(new Set(Object.values(guestTales).map(r=>r[i])).size,30)
console.log({tally,islands:farLands.length,situations:cases,correctable:errors,hops})
