// The four original buildings occupy a fixed, editable 8 × 6 grid. Keep
// all navigation and saved furniture on those cells. Each counter has a
// taller silhouette than its footprint, especially the upper mail slots.
const workingRooms=(()=>{
 const home=()=>Object.hasOwn(fixtures,S.room)
 const staff={
  post:{i:0,x:22.216,en:'Jade',zh:'翠翠',job:'Mail clerk',role:'郵務員',kind:'kingfisher',animal:'翠鳥',spot:'mail',
   coat:'#167dbc',dark:'#184782',fur:'#18afa9',light:'#66e8dd',skin:'#ffefc4',mark:'#108da3',nose:'#eb7b28'},
  bakery:{i:1,x:19.086,en:'Floss',zh:'綿糖',job:'Baker',role:'麵包師傅',kind:'lamb',animal:'小綿羊',spot:'oven',
   coat:'#ed4b57',dark:'#9a3431',fur:'#fff5dc',light:'#fffdf5',skin:'#f9ca9c',mark:'#efb087',nose:'#7e3530'},
  jobs:{i:2,x:17.003,en:'Rivet',zh:'螺絲',job:'Clockmaker',role:'鐘錶師傅',kind:'raccoon',animal:'浣熊',spot:'awards',
   coat:'#328f92',dark:'#204969',fur:'#ae7458',light:'#e7a06d',skin:'#ffebc6',mark:'#5d3c40',nose:'#39263d'}
 }
 const local=()=>staff[S.room]
 const border=block=>{
  const v=local()
  if(v)block(v.x,10.386,3.936,2.682)
 }
 const place=v=>({id:'clerk',kind:'exhibit',x:v.x,z:9.881,front:[v.x,12.813],local:true})
 function pin(mark){
  const v=local()
  if(!v)return
  mark(place(v),who(v),who(v)+' · '+t(v.job,v.role),'person counter',4.438,()=>meet(v))
 }
 function meet(v){
  if(v!==local())return
  const name=who(v)+' · '+t(v.job,v.role)
  const lines=[['I stamp the post. The three letters are on my left.','我正在蓋郵戳。三封信放在我左邊的信架上。'],['Take a look at our oven. What shall we put on top?','來看看我們的焗爐。麵包上面想加甚麼？'],['I look after the clock. Each hand leads to a different desk.','我是這裏的時計師傅。每根指針都指向一張工作檯。']]
  const desks=stations(),places=[['mail','gifts','counter','album'],['oven','stall','shop','picnic'],['awards','police','paint','doctor','clubdesk']][v.i]
  const options=places.map(id=>[desks[id][0],()=>{if(v===local())walkTo(id)},v.spot===id?'primary':''])
  panel(name,'<p>'+t(...lines[v.i])+'</p>',options,()=>meet(v))
 }
 // Shared pose for the customer window, close-up and pixel silhouette.
 // The press travels vertically. The rolling pin rotates as it travels.
 function gesture(v,t,still=false,a=S,b=crew.on&&crew){
  const dist=p=>Math.hypot(p.x-v.x,p.z-10.21)
  // Let the eyes travel through the middle when two friends swap places.
  // Snapping to the nearer child can flip a rigid beak in one frame.
  const d1=dist(a),d2=b?dist(b):Infinity
  const mix=b?Math.max(0,Math.min(1,.5+(d1-d2)*.386)):0
  const h=mix*mix*(3-2*mix)
  const visitor=!h?a:{x:a.x+h*(b.x-a.x),z:a.z+h*(b.z-a.z)}
  const close=Math.max(0,Math.min(1,(5.188-Math.min(d1,d2))*.39))
  const f=still?0:close*close*(3-2*close)
  const wave=x=>still?0:Math.sin(x)
  const turn=wave(t*1.047+v.i)*.103*(1-f)+f*Math.atan2(visitor.x-v.x,Math.max(.98,visitor.z-9.88))*.426
  const timer=(t+v.i*.94)%4.356
  const eye=still?1:Math.max(.041,Math.min(1,Math.abs(timer-3.42)/.092))
  const beat=wave(t*2.482+v.i*.78)
  const stamp=still?.346:Math.max(0,Math.sin(t*2.986-1.12))**3
  const wheel=still?.516:t*.756+.123*wave(t*4.14)
  return {f,eye,turn,beat,stamp,wheel,bend:-.138+.059*beat-.157*f+(v.i?0:.177*stamp),
   tilt:.053*wave(t*1.553)-.158*f,
   lift:.053*wave(t*2.232+v.i)+.12*f-(v.i===0?.097*stamp:0),
   roll:.223*wave(t*3.67),quick:.048*wave(t*2.86)}
 }
 const heights={
  mail:[2.58,2.92],album:[2.06,2.56],counter:[1.924,1.991],gifts:[2.143,2.131],
  oven:[2.821,2.713],shop:[2.13,2.869],picnic:[1.757,1.774],stall:[2.16,2.28],
  police:[2.541,2.314],paint:[2.71,2.472],doctor:[2.42,2.343],awards:[2.56,2.431],
  clubdesk:[2.112,2.301],wardrobe:[3.033,3.17],desk:[1.898,2.17]
 }
 function hit(px,py){
  if(!home())return
  // Test the near edges first. When an actor is visible in front of a
  // counter it must remain possible to tap their face.
  let selected,best=-1
  for(const m of markers){
   const o=m.o,row=heights[o.kind]
   if(!row||o.z<best)continue
   const tall=o.kind==='oven'&&S.sunny?.rolls?3.878:o.kind==='mail'&&S.n===12?3.531:row[world.is3d?0:1]
   const half=o.w*.488
   const [left,y]=world.project(o.x-half,tall,o.z-.226)
   const [right,bottom]=world.project(o.x+half,0,o.z+.989)
   if(px<left||px>right||py<y||py>bottom)continue
   best=o.z;selected=m
  }
  const v=local()
  if(!selected&&v){
   const [l,b]=world.project(v.x-1.606,1.217,10.698)
   const [r,t]=world.project(v.x+1.606,4.523,9.69)
   if(px>l&&px<r&&py>t&&py<b){
    selected=markers.find(m=>m.o.id==='clerk')
    best=9.881
   }
  }
  if(!selected)return
  for(const f of [S,crew.on&&crew,PAL.look&&PAL]){
   if(!f||f.z<best)continue
   const [l,b]=world.project(f.x-.673,.146,f.z)
   const [r,t]=world.project(f.x+.673,2.68,f.z)
   if(px>=l&&px<=r&&py>=t&&py<=b)return
  }
  return selected
 }
 return {home,border,hit,heights,staff,local,pin,place,gesture}
})()
