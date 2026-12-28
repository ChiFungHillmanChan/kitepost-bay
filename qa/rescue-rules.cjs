// Exercise every deck repeatedly with a local seed. Practice can be
// replayed without time pressure. Each pilot must make a contribution.
const fs=require('node:fs'),assert=require('node:assert/strict')
const {flightWords,flightDrill,laneRoute,wingButtons,wingDone,wingMove,spellWing,nowWave}=Function(fs.readFileSync('rescue-rules.js','utf8')+';return {flightWords,flightDrill,laneRoute,wingButtons,wingDone,wingMove,spellWing,nowWave}')()
let seed=15262,moves=0,waves=0
const random=()=>((seed=seed*16807%2147483647)/2147483647)
const pool=flightWords.flat(1)
assert.equal(new Set(pool.map(([en])=>en)).size,100)
for(const [en,zh] of pool){
 assert.match(en,/^[A-Z]{3,8}$/)
 assert.ok(zh)
 assert.deepEqual(new Set(en.split('').map(spellWing)),new Set([0,1]),en)
}
for(let i=0;i<10;i++)for(const recall of [false,true])for(let n=0;n<128;n++){
 const g=flightDrill(i,recall,random)
 assert.equal(new Set(g.waves.map(w=>w.word)).size,recall?6:4)
 for(let j=0;j<g.waves.length;j++){
  assert.equal(j,g.index)
  if(recall){
   assert.equal(g.phase,'study')
   assert.equal(wingMove(g,1,'A'),undefined)
   assert.equal(wingMove(g,0,'start'),'start')
  }
  const {word,routes,sides}=nowWave(g)
  for(const p of [0,1])assert.ok(routes[p].every(n=>sides[n]===p)&&routes[p].length>0)
  assert.equal(routes[0].length+routes[1].length,word.length)
  for(const phase of ['spell','block','cast']){
   assert.equal(g.phase,phase)
   if(phase==='spell')assert.ok(!wingButtons(g,0).some(k=>wingButtons(g,1).includes(k)))
   assert.equal(wingMove(g,1,'?'),'hint')
   assert.deepEqual(g.progress,[0,0])
   let result
   while(phase===g.phase){
    const p=wingDone(g,0)?1:wingDone(g,1)?0:Math.round(random())
    const key=laneRoute(g,p)[g.progress[p]]
    assert.ok(wingButtons(g,p).includes(key))
    result=wingMove(g,p,key);moves++
    if(result==='ready')assert.equal(wingMove(g,p,key),undefined)
   }
   assert.equal(result,g.phase)
  }
  waves++
 }
 assert.equal(g.phase,'home')
 assert.equal(wingMove(g,1,'/'),undefined)
 assert.equal(g.tries,g.waves.length*3)
}
console.log({words:pool.length,decks:2560,waves,moves})
