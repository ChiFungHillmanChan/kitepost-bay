// The shipped file never reads the framebuffer. Insert a diagnostic only in
// a new QA copy. Project each character's eye band and compare the same
// pixels in the same render with and without the two couriers.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
const marker='  paintTown(camera)\n }\n // Read-only local counters'
const probe=`
  if(window.faceTest&&!ride){
   const places=[hero,partner].filter(Boolean).map(o=>{
    const pos=(x,y)=>{
     const p=o.joints.head.localToWorld(new V(x,y,.759))
     const [u,v]=project(p.x,p.y,p.z)
     return [Math.round(u*canvas.width/W),Math.round((H-v)*canvas.height/H)]
    }
    const [x,y]=pos(0,0),w=Math.max(2,Math.abs(x-pos(.427,0)[0])),h=Math.max(2,Math.abs(y-pos(0,.136)[1]))
    const read=()=>{
     const data=new Uint8Array(w*h*16)
     gl.readPixels(x-w,y-h,2*w,2*h,gl.RGBA,gl.UNSIGNED_BYTE,data)
     return data
    }
    return {x,y,w,h,read,a:read()}
   })
   const visible=hero.visible,second=partner?.visible
   try{
    hero.visible=false
    if(partner)partner.visible=false
    paintTown(camera)
    window.faceTest=places.map(({read,a,w,h,x,y})=>{
     const b=read()
     let total=0,miss=0,left=0,right=0
     for(let i=0;i<a.length;i+=4){
      total++
      if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])<=3){
       miss++
       if((i/4)%(2*w)<w)left++;else right++
      }
     }
     return {x,y:canvas.height-y,w,h,occlusion:+(miss/total).toFixed(4),eye:+(2*Math.max(left,right)/total).toFixed(4)}
    })
   }finally{
    hero.visible=visible
    if(partner)partner.visible=second
   }
  }`
async function walk(b,file,out,quick){
 const p=await b.newPage({offline:true,viewport:{width:1080,height:710}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('request',r=>{if(!/^(data|blob|file):/.test(r.url()))errors.push(r.url())})
 await p.goto(pathToFileURL(file).href);await p.waitForSelector('#gobag')
 await p.evaluate(()=>{
  stop();if(!world.is3d)throw Error('Needs WebGL 2')
  Object.assign(S,{audio:false,detail:true,transitions:false,lang:'zh',calm:true,dotRest:true})
  crew.join('k');S.n=12;S.found=finds.map(f=>f.i)
 })
 const scenes=await p.evaluate(quick=>quick?[['',1],['',0],['',3],['',2]]:[
  ...Array.from({length:16},(_,i)=>['',i]),['',2,true],
  ...Array.from({length:6},(_,i)=>['',i,false,0]),['',2,true,0],
  ...Array.from({length:10},(_,i)=>['',i+6,false,0]),['glasshouse',0,false,0],
  ...['post','bakery','cottage','jobs','glasshouse'].map(id=>[id,0]),
  ...Object.values(venues).map(r=>[r.id,r.d]),
  ...[1,2,3].map(d=>[shoreRooms.list(d).id,d]),
  ...flightSchool.buildings.flat().map(r=>[r.id,r.d])
 ],quick)
 const totals=[],failures=[]
 for(const [room,d,pier=false,n=12] of scenes){
  const data=await p.evaluate(({room,d,pier,quick,n})=>{
   const places=[],set=new Set()
   Object.assign(S,{room,d,pier,x:20,z:20.5,theta:0,stroll:false,n,
    found:n?finds.map(f=>f.i):[],excursions:n?[3,3]:[0,0]})
   if(n&&(room==='glasshouse'||!room&&d>=6)){
    S.sightings=Object.keys(lensNotes)
    S.guestbook={at:'starlake-1',visits:S.sightings.map((id,i)=>({id,toy:i%3,plays:7,tone:i%4}))}
   }else{delete S.sightings;delete S.guestbook}
   refresh()
   const take=(x,z)=>{
    const key=[x.toFixed(1),z.toFixed(1)].join()
    if(!set.has(key)&&valid(x,z)){places.push([x,z]);set.add(key)}
   }
   if(d===1&&!room){
    take(16.5,18.1);take(16.5,17.8);take(16,18)
   }
   // Straddle front and back edges, taking extra samples on long walls.
   for(const [x0,x1,z0,z1] of solids){
    const x=(x0+x1)/2,z=(z0+z1)/2
    for(const v of [z0-.064,z1+.064]){
     take(x,v)
     if(x1-x0>4&&!quick)for(const u of [x0+.61,x1-.61])take(u,v)
    }
    if(!quick)for(const u of [x0-.061,x1+.061])take(u,z)
   }
   for(const {o} of markers)if(o.front)take(...o.front)
   take(S.x,S.z)
   const points=[]
   function pair(one,other){
    S.x=one[0];S.z=one[1];crew.x=other[0];crew.z=other[1]
    courierMotion.yaw=crew.motion.yaw=0
    window.faceTest=true
    world.draw(8,false)
    if(window.faceTest.length!==2)throw Error('Actor count')
    for(let seat of [0,1]){
     const result=window.faceTest[seat]
     points.push({...result,seat,one,other})
    }
    window.faceTest=null
   }
   for(let i=0;i<places.length;i++){
    const one=places[i]
    // Choose a second legal test point nearby, safely outside P1's mask.
    let other=null
    if(i+1<places.length){
     let j=i+1
     for(;j<places.length;j++)if(Math.abs(one[0]-places[j][0])>2.12&&Math.hypot(one[0]-places[j][0],one[1]-places[j][1])<9)break
     if(j<places.length){[places[i+1],places[j]]=[places[j],places[i+1]];other=places[++i]}
    }
    if(!other)other=[2.77,-2.77,4.74,-4.74,7.31,-7.31].map(v=>[one[0]+v,one[1]]).find(a=>valid(...a))
    if(!other)other=places.find(a=>Math.abs(a[0]-one[0])>3)
    if(!other)throw Error('No partner space '+room)
    pair(one,other)
   }
   // Retain the original wall sweep above. Also swap seats at the
   // exact spots where the raised leaf and chimes used to hide one eye.
   if(n&&!pier&&!room&&(d===1||d===2)){
    const pairs=d===1?[[[19.471,9.7],[16.5,6.164]]]:[
     [[3.889,17],[10,12.32]],[[4.23,15.494],[10,11.829]],[[3.559,15],[7.845,11.829]]]
    for(const [a,b] of pairs){
     if(!valid(...a)||!valid(...b))throw Error('Street sightline became unreachable')
     pair(a,b);pair(b,a)
    }
   }
   world.draw(9,false)
   return points
  },{room,d,pier,quick,n})
  const key=(room||(pier?'pier':'d'+d))+(n?'':'-early'),sorted=data.sort((a,b)=>b.eye-a.eye),worst=sorted[0]
  const misses=data.filter(a=>a.eye>.185)
  failures.push(...misses.map(a=>({key,...a})))
  totals.push([key,data.length,misses.length,worst.eye])
  if(misses.length){
   console.log(key,misses.length,'/',data.length,worst.eye,(worst.seat?worst.other:worst.one))
   await p.evaluate(({one,other})=>{
    S.x=one[0];S.z=one[1];crew.x=other[0];crew.z=other[1]
    courierMotion.yaw=crew.motion.yaw=0;world.draw(11,false);updateMarkers(false)
   },worst)
   await p.screenshot({path:path.join(out,'hidden-'+key+'.png')})
  }
 }
 await p.close()
 fs.writeFileSync(path.join(out,'faces.json'),JSON.stringify({totals,failures}))
 assert.deepEqual(errors,[])
 console.log(totals.length,'scenes',totals.reduce((sum,x)=>sum+x[1],0),'positions',failures.length,'obscured')
 assert.deepEqual(failures.slice(0,2),[])
}
;require('./browser-check.cjs')(module,async b=>{
 const folder=process.env.KITEPOST_SEQUENCE||'output/playwright'
 fs.mkdirSync(folder,{recursive:true})
 const temp=fs.mkdtempSync(path.join(folder,'walk-check-')),file=path.join(temp,'probe.html')
 const html=fs.readFileSync(process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html','utf8')
 assert.equal(html.split(marker).length,2)
 fs.writeFileSync(file,html.replace(marker,()=>marker.replace('\n }',probe+'\n }')))
 await walk(b,file,folder,process.argv.includes('--quick'))
})
