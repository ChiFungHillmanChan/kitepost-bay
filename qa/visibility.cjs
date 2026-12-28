// From the source folder, run node qa/visibility.cjs after building.
// Only the temporary local copy reads the framebuffer. The game and saves
// stay untouched. Each viewport uses a fresh, offline Chrome context.
const assert=require('node:assert/strict')
const fs=require('node:fs'), path=require('node:path'), {pathToFileURL}=require('node:url')

const marker='  paintTown(camera)\n }\n // Read-only local counters'
const probe=`
  if(ride?.probeFace){
   const [xx,yy]=project(face.x,face.y,face.z)
   const x=Math.round(xx*canvas.width/W)-2,y=Math.round((H-yy)*canvas.height/H)-2
   const a=new Uint8Array(100),b=new Uint8Array(100)
   gl.readPixels(x,y,5,5,gl.RGBA,gl.UNSIGNED_BYTE,a)
   hero.visible=false
   try{
    paintTown(camera)
    gl.readPixels(x,y,5,5,gl.RGBA,gl.UNSIGNED_BYTE,b)
   }finally{hero.visible=true}
   // Compare the same 25 pixels with and without the seated hero.
   // Ignore one-level rounding differences in each colour channel.
   const hits=a.reduce((n,v,i)=>n+(Math.abs(v-b[i])>1?1:0),0)
   ride.sample={hits,xx,yy,angle:Math.atan2(camera.position.x-focus.x,camera.position.z-focus.z),inFrame:xx>=0&&xx<=W&&yy>=ride.top&&yy<=H-ride.bottom}
  }`

async function check(browser,url,width,height,dynamic){
 const p=await browser.newPage({viewport:{width,height},offline:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push('Unexpected request '+r.url())})
 await p.goto(url)
 await p.waitForSelector('#gobag',{timeout:10000})
 const result=await p.evaluate(dynamic=>{
  stop()
  if(!world.is3d)throw Error('WebGL 2 is required for rider visibility')
  S.life={...S.life,closet:{...S.life.closet,worn:'66666'}}
  const counts={},misses=[],peaks={}
  let frame=0
  try{
   for(const pier of [false,true]){
    Object.assign(S,{d:2,pier,x:pier?20:29,z:pier?22.5:13,room:'',detail:true,calm:false})
    refresh()
    const periods=pier?{coaster:14,ship:6.4}:{wheel:2*Math.PI/.406,lantern:2*Math.PI/.478,boat:2*Math.PI/.626}
    for(const wide of (dynamic?[false]:[false,true]))for(const [id,period] of Object.entries(periods)){
     const ride=activeRide={id,p:{stage:0},time:0,paused:false,still:false,seat:0,sky:0,wave:0,matches:[],cell:12,top:70,bottom:135,wide,board:1,level:0,probeFace:true}
     if(dynamic){
      // Pull back partway through the lap, then ask the tracking camera
      // to catch up around several bends. Repeat while heading home.
      let previous=0,seen=0
      const dt=.037
      const sample=(part,i)=>{
       ride.sample=null
       world.draw(1+frame++*dt,false)
       const a=ride.sample
       const diff=a.angle-previous
       const speed=seen?Math.abs(Math.atan2(Math.sin(diff),Math.cos(diff)))/dt:0
       if(!ride.attached||!a?.inFrame||a.hits<9||speed>4.1){
        misses.push([id,part,i,+ride.time.toFixed(2),a.hits,Math.round(a.xx),Math.round(a.yy),+speed.toFixed(2)])
       }
       peaks[id]=Math.max(peaks[id]||0,+speed.toFixed(2))
       previous=a.angle;seen++
      }
      for(let i=0;i<Math.ceil(period*1.251/dt);i++){
       const t=ride.time=i*dt
       ride.wide=t%6.061>1.575&&t%6.061<4.935
       ride.wave=Math.max(0,Math.sin(t*3.63))
       if(id==='boat')ride.cell=[12,13,9,10][Math.floor(t*.947)%4]
       sample('lap',i)
      }
      for(let n=1;n<=4;n++){
       ride.dock=null;ride.wide=n===2
       ride.time=period*[0,.22,.53,.814,.337][n]
       ride.heading=undefined
       for(let i=0;i<19;i++)world.draw(1+frame++*dt,false)
       ride.dock=stationReturn(ride);ride.leaving=true
       previous=ride.sample.angle
       const frames=Math.ceil(ride.dock.duration/dt)
       for(let i=0;i<=frames;i++){
        ride.dock.progress=gestureEase(i,0,frames)
        sample('dock'+n,i)
       }
       ride.leaving=false
      }
      counts[id]=seen
      continue
     }
     const steps=pier?84:50
     for(let i=0;i<steps;i++){
      // Explicit regression for a palm frond across the carousel rider.
      ride.time=id==='lantern'&&i===27?7.098159133633843:period*i/steps
      ride.cell=[12,13,9,10][i%4]
      ride.wave=+(i%3===1)
      ride.seat=i%3
      ride.sky=pier?0:i%3
      ride.sample=null
      world.draw(1+frame++/50,false)
      const sample=ride.sample
      if(!ride.attached||!sample?.inFrame||sample.hits<9)misses.push({id,wide,time:ride.time,sample})
      counts[id]=(counts[id]||0)+1
     }
    }
    activeRide=null
    world.draw(1+frame++/50,false)
   }
  }finally{activeRide=null}
  return {counts,misses,peaks}
 },dynamic)
 await p.context().close()
 assert.deepEqual(errors,[])
 if(dynamic)console.log(JSON.stringify({width,peaks:result.peaks,counts:result.counts,misses:result.misses.length,first:result.misses.slice(0,22)}))
 if(!dynamic)assert.deepEqual(result.counts,{wheel:100,lantern:100,boat:100,coaster:168,ship:168})
 assert.deepEqual(result.misses.slice(0,6),[])
 console.log(width+'×'+height,result.counts)
 return Object.values(result.counts).reduce((a,b)=>a+b,0)
}

;require('./browser-check.cjs')(module,async (browser,dynamic=process.argv.includes('--sweep'))=>{
 const html=fs.readFileSync(process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html','utf8')
 assert.equal(html.split(marker).length,2,'Expected a unique world render call')
 fs.mkdirSync('output/playwright',{recursive:true})
 const temp=fs.mkdtempSync('output/playwright/visibility-')
 const file=path.join(temp,'visibility.html')
 try{
  fs.writeFileSync(file,html.replace(marker,()=>marker.replace('\n }',probe+'\n }')))
  let total=0
  for(const [w,h] of (dynamic?[[844,390],[390,766]]:[[390,766],[1120,690]]))total+=await check(browser,pathToFileURL(file).href,w,h,dynamic)
  console.log('Passed',total,'rider visibility samples across five rides, close and wide')
 }finally{
  fs.rmSync(file,{force:true})
  fs.rmdirSync(temp)
 }
})
