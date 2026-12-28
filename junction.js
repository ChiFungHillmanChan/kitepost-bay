// Shared geometry for the rails, bridge, bamboo flume, and their cargo.
// Directions run clockwise. All points are measured along the centre line.
const portJunction=(()=>{
 const side=[[0,-1],[1,0],[0,1],[-1,0]]
 const links={workshop:[0,1,4,3,6,7,8],train:[0,3,4,1,2,5,8],water:[0,1,2,5,4,3,6,7,8]}
 const radius=64,left=88,tile=radius*2,tau=Math.PI*2
 const cell=i=>[left+radius+i%3*tile,radius+(i/3|0)*tile]
 const dir=(i,j)=>({'-3':0,1:1,3:2,'-1':3})[j-i]
 const turn=n=>((n<<1)&15)|(n>>3)
 const ends=m=>[0,1,2,3].filter(i=>(1<<i)&m)
 const required=id=>{
  const p=links[id]
  return Array.from({length:9},(_,i)=>{
   const j=p.indexOf(i)
   if(j<0)return 0
   const back=j===0?3:dir(i,p[j-1]),next=j===p.length-1?1:dir(i,p[j+1])
   return (1<<back)|(1<<next)
  })
 }
 function link(i,m,enter=ends(m)[0]){
  const exit=ends(m).find(e=>e!==enter)
  const [x,y]=cell(i)
  const [dx,dy]=side[enter],[ux,uy]=side[exit]
  const sx=x+dx*radius,sy=y+dy*radius
  const straight=exit===(enter+2)%4,len=straight?tile:radius*tau/4
  const a=Math.atan2(-uy,-ux),sign=(exit+1)%4===enter?1:-1
  // One quarter-circle about the shared corner of the two edges.
  const cx=sx+ux*radius,cy=sy+uy*radius
  const point=(d,sideways=0)=>{
   if(straight)return [sx+ux*d-uy*sideways,sy+uy*d+ux*sideways,Math.atan2(uy,ux)]
   const b=a+sign*d/radius,r=radius-sign*sideways
   return [cx+r*Math.cos(b),cy+r*Math.sin(b),b+sign*tau/4]
  }
  const path=(from=0,to=len,shift=0)=>{
   const [x0,y0]=point(from,shift),[x1,y1]=point(to,shift)
   const size=radius-sign*shift
   const mid=straight?' L':' A'+size+' '+size+' 0 0 '+(sign>0?'1':'0')+' '
   return 'M'+x0+' '+y0+mid+x1+' '+y1
  }
  return {i,m,x,y,len,straight,enter,exit,point,path}
 }
 function follow(mask){
  const segments=[],seen=new Set()
  let i=0,enter=3,total=0,out=false
  while(mask[i]&(1<<enter)&&!seen.has(i)){
   seen.add(i)
   const s=link(i,mask[i],enter)
   s.start=total
   total+=s.len
   segments.push(s)
   const [u,v]=side[s.exit]
   if(i===8&&u===1){out=true;break}
   if(i%3+u<0||i%3+u>=3)break
   i+=u+3*v;enter=(s.exit+2)%4
  }
  const done=out&&seen.size===mask.filter(Boolean).length
  const position=distance=>{
   if(distance<0||!segments.length)return [left+distance,radius,0]
   if(distance>=total&&out)return [left+3*tile+distance-total,5*radius,0]
   const part=segments.find(p=>p.start+p.len>distance)||segments.at(-1)
   return part.point(Math.min(part.len,distance-part.start))
  }
  return {segments,seen,total,position,done,out,limit:total+(done?46:-40)}
 }
 function make(id){
  const goal=required(id)
  const mask=goal.map(n=>{
   let v=n
   for(let j=1+Math.floor(Math.random()*3);j>0;j--)v=turn(v)
   return n===v?turn(v):v
  })
  function rotate(j){
   if(!mask[j])return
   mask[j]=turn(mask[j])
  }
  return {goal,mask,rotate}
 }
 return {ends,turn,cell,link,links,required,follow,make}
})()

function portPath(a){
 const id=a.r.id,train=id==='train',water=id==='water'
 const {make,follow,links,ends}=portJunction
 const {goal,mask,rotate}=make(id)
 const ordered=links[id],desk=counterStage()
 const heading=()=>train?t('Lay rails to the tents.','鋪路軌，駛去帳篷。'):water?t('Water all three terraces.','讓水流到三層梯田。'):t('Help Fern cross the river.','幫小蕨過河。')
 const intro=()=>heading()+t(' Turn every piece into one route.','轉動拼板，全部連成一條路。')
 const line=()=>train?t('Past the pines and the lake, on to camp!','穿過松林，駛過湖邊，到營地了！'):water?t('Three rice fields are drinking from one stream.','一道小溪，灌溉了三層梯田。'):t('Fern made it across. The lanterns are lit!','小蕨過河了！河邊的燈都亮起來了！')
 let route=follow(mask),clicked=-1,source=route.limit,distance=source,manual=0,replay=false
 const coords=n=>String.fromCharCode(65+n%3)+(1+Math.floor(n/3))
 const sides=m=>ends(m).map(i=>t(['north','east','south','west'][i],['上','右','下','左'][i])).join(' + ')
 // A rotated elbow may touch the train but point out of the board.
 // The tally counts correctly oriented tiles. Cargo follows real joins.
 const status=()=>ordered.filter(i=>goal[i]===mask[i]).length+'/'+ordered.length
 const panel=()=>desk.window(560,384,heading()+' '+t('Start at A1 on the left. Finish at C3 on the right. Correct turns ','由 A1 左面起步，走到 C3 右面。方向正確 ')+status(),'railway')
 const decorate=host=>desk.decorate(host,(k,j,w,h,t,age)=>{
  const span=route.limit-source
  const travel=counterPhase(age,.178,replay?2.571:Math.min(1.67,Math.abs(span)/389+.149))
  distance=S.calm&&manual?(manual===1?-40:route.total/2):source+span*travel
  showJunction(k,id,mask,route,clicked,distance,t,age)
 })
 return {
  choose(key){
   const i=+key
   if(!mask[i])return
   const n=route.seen.size
   rotate(i);clicked=i;route=follow(mask)
   // Never put a moving cart on a piece just rotated away.
   source=Math.min(route.limit,distance)
   desk.change()
   if(route.done)return a.finish()
   if(route.seen.size>n)sfx('got')
  },
  decorate,
  souvenir(host){
   host.innerHTML='<div class="runJunction">'+panel()+'</div><p class="twinDone">'+line()+'</p>'
   const caption=()=>S.calm?[t('Start','起點'),t('Halfway','中途'),t('Finish','終點')][manual]:train?t('Run the train','再開火車'):water?t('Open the sluice','再開水閘'):t('Cross again','再過橋')
   const go=btn(caption(),()=>{
    if(!host.isConnected||!modal.open||preferences.open)return
    if(S.calm)manual=(manual+1)%3
    else{
     replay=true;manual=0;clicked=-1;source=-40;desk.change()
    }
    go.textContent=caption()
    decorate(host)
   })
   go.id='sendCargo'
   host.append(go)
   decorate(host)
  },
  view(){
   const bad=ordered.find(i=>goal[i]!==mask[i])
   const buttons=mask.map((m,i)=>{
    if(!m)return '<i role="img" aria-label="'+coords(i)+' · '+t('Land','陸地')+'"></i>'
    const label=coords(i)+' · '+t('Turn','轉動')+' · '+sides(m)+(route.seen.has(i)?t(' · joined',' · 已連接'):'')+(goal[i]===m?t(' · facing the right way',' · 方向正確'):'')
    return a.btn(i,'',label,a.help&&i===bad?'suggest':'')
   }).join('')
   return {prompt:intro(),status:status(),board:'<div class="junctionMap">'+panel()+'<div class="railSwitch">'+buttons+'</div></div>',
    hint:coords(bad)+' · '+t('Turn until the ends point ','轉動至兩端朝向')+sides(goal[bad])}
  }
 }
}
