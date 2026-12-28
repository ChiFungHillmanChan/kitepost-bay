// Eight silent ways to talk. Stickers and poses belong to the visit, never to
// a save. Both players can choose together or cue their own gesture on a pad.
const greetings=(()=>{
 const tags=[
  ['wave','Hello','你好','#ffcc41','<path d="M20 49c-4-2-8-12-9-16q0-6 6-2l4 6-3-18q0-6 5-3l4 15-1-21q3-5 6 0l2 20 3-17q4-5 6 1l-2 17 6-10q5-2 5 4l-6 19q-6 14-26 5" fill="#ffca82"/><path d="M22 37q10-4 13 7M8 18q0-6 5-9m38 42q6-4 6-10" fill="none"/>'],
  ['cheer','Hooray','太好了','#ff9563','<path fill="#fff092" d="m32 5 8 17 19 2-14 13 3 19-16-9-17 9 3-19L5 24l19-2Z"/><path d="M24 31q2-5 5 0m6 0q2-5 5 0m-12 6q4 5 8 0" fill="none"/>'],
  ['thank','Thank you','謝謝','#c7ec7c','<path fill="#e99131" d="M12 34h40v22H12z"/><path fill="#ffcb40" d="M8 24h48v13H8z"/><path d="M28 24h9v32h-9Zm4 0C6 29 12-3 28 15l4 8c7-26 31-9 8 1Z" fill="#f76874"/>'],
  ['dance','Dance','跳舞','#ffada6','<g fill="#f4487a"><path d="M10 27q9-7 13-23 13 5 10 12L18 41Q2 53 6 38Zm34 17q-11-15-7-26 11-8 15 6l6 16q0 21-12 14Z"/></g><path d="m10 29 11 6m20 3 13-5" fill="none" stroke="white" stroke-width="4"/>'],
  ['wow','Wow','驚訝','#ffdc65','<path d="m8 31-3-13 11 6m31 8 9-10 1 14" fill="#fffcde"/><path fill="#ff6554" d="M27 36 21 9Q32 2 43 9l-6 27Z"/><circle cx="32" cy="48" r="7" fill="#fff7c6"/>'],
  ['hug','Big hug','抱抱','#ffb2ce','<path fill="#fa6084" d="M32 55 9 32C-5 10 20 1 32 17 42 3 68 9 55 32Z"/><path d="M7 30q-4 10 11 15l6-7q2-4-5-3Zm50 0q4 10-11 15l-6-7q-2-4 5-3Z" fill="#ffedcf"/>'],
  ['sing','Sing','唱歌','#9debdc','<path fill="#56bade" d="M21 41V15l29-8v34q-2 10-13 9c-10-3-3-15 7-13V20l-17 5v23c0 6-9 10-16 7s-2-15 10-14Z"/><path fill="#fff47e" d="m9 7 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" stroke-width="2"/>'],
  ['dream','Sleepy','想睡了','#ceb6ff','<path fill="#fff191" d="M48 47C23 71-9 29 22 9 10 31 29 48 48 47Z"/><path d="m39 6 3 9 10 1-8 6 2 9-7-6-8 6 3-9-8-6 10-1Z" fill="#fffde4"/>']
 ]
 const label=id=>{const v=tags.find(row=>row[0]===id);return t(v[1],v[2])}
 function sticker(id,size=48){
  const v=tags.find(a=>a[0]===id)
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="-6 -6 76 76"><circle cx="32" cy="32" r="37" fill="'+v[3]+'"/><g stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" stroke="#562e3b">'+v[4]+'</g></svg>'
 }
 const actions=[null,null]
 const scope=()=>[slot,S.d,S.room,S.pier,crew.on,S.calm].join('|')
 function dismiss(index){
  if(!actions[index])return
  actions[index].el.remove()
  actions[index]=null
 }
 function menu(which=0){
  if(!crew.on)which=0
  const players=crew.on?'<div class="sayWho">'+['P1','P2',t('Both','一起')].map((l,i)=>'<button data-voice="'+i+'" aria-pressed="'+(which===i)+'">'+l+'</button>').join('')+'</div>':''
  const press=tags.map(([id])=>'<button data-hello="'+id+'">'+sticker(id,51)+'<span>'+label(id)+'</span></button>').join('')
  const workers=(which===2?[0,1]:[which]).map(i=>[i,activeTool(i)]).filter(a=>a[1])
  const act=([i,v])=>'P'+(i+1)+' · '+who(propActs[v.i])
  const use=!workers.length?'':'<button id="propAct">'+workers.map(row=>'<span><img alt="" src="'+roleImage(row[1],'held')+'" width="45" height="45">'+act(row)+'　'+(row[0]?'Y':'T')+'</span>').join('')+'</button>'
  const tip=crew.on?t('Choose Both for a duet. P1 can press R and P2 can press I.','選「一起」合演。玩家一可按 R，玩家二可按 I。'):t('Try a gesture near a neighbour. Press R to come back here.','走近街坊做個動作吧。按 R 再打開這裏。')
  panel(t('Say hello','打招呼'),'<div id="sayHello">'+players+'<div class="sayGrid">'+press+'</div>'+use+'<p>'+tip+'</p></div>',
   [[t('Photo booth','合照館'),()=>postcardBooth()],[t('Play together','結伴同遊'),crew.menu],[t('Explore','探索'),closePanel,'primary']],()=>menu(which))
  if($('propAct'))$('propAct').onclick=()=>play(workers.length===2?2:workers[0][0],'use')
  for(const b of document.querySelectorAll('[data-voice]'))b.onclick=()=>{menu(+b.dataset.voice);document.querySelector('[data-voice="'+b.dataset.voice+'"]').focus()}
  for(const b of document.querySelectorAll('[data-hello]'))b.onclick=()=>play(which,b.dataset.hello)
 }
 function play(which,id,spoken=false){
  if(travelTimer||activeRide||patrol.active()||which&&!crew.on)return
  if(modal.open)closePanel()
  if(which!==1&&id!=='use'&&!spoken)players.send({type:'emote',tag:id})
  const now=performance.now()
  if(which!==1){stop(true);S.theta=0;waveStarted=cheerStarted=findStarted=-1e6}
  if(which!==0)crew.pose()
  for(const i of which===2?[0,1]:[which]){
   dismiss(i)
   const tool=id==='use'?activeTool(i):null
   if(id==='use'&&!tool)continue
   const el=document.createElement('div')
   el.className='stickerTalk player'+i
   el.setAttribute('aria-hidden','true')
   el.innerHTML=tool?'<img class="toolPip" width="52" height="52" alt="" src="'+roleImage(tool,'held')+'">':sticker(id)
   document.body.append(el)
   actions[i]={scope:scope(),el,now,id,tool,owner:S,line:spoken==='phrase'}
  }
  if(id==='use'){
   const utterance=actions.flatMap((a,i)=>a?.now===now&&a.tool?[(crew.on?'P'+(i+1)+' · ':'')+who(propActs[a.tool.i])]:[]).join(' · ')
   if($('helloNote'))$('helloNote').textContent=utterance
   return
  }
  if($('helloNote'))$('helloNote').textContent=(crew.on?(which===2?t('Together','一起'):'P'+(which+1))+' · ':'')+label(id)
 }
 function sample(i,now,m,moving){
  m.feel=null
  const a=actions[i]
  if(!a)return
  const age=(now-a.now)*.001
  if(moving||age>2.72||a.scope!==scope()||a.owner!==S||patrol.active()||activeRide||travelTimer)return dismiss(i)
  if(a.tool&&a.tool!==activeTool(i))return dismiss(i)
  if(S.calm)return
  if(a.tool){m.feel=propMotion(a.tool,age);return}
  if(a.id==='wave'||a.id==='cheer')Object.assign(m,handGesture(a.id==='wave'?age:-1,a.id==='cheer'?age:-1))
  else m.feel=feeling(a.id,age)
 }
 function partner(role,x,z){
  let who=-1,near=4.8
  for(let i=0;i<2;i++){
   const a=actions[i]
   if(!a)continue
   const o=i?crew:S,gap=Math.hypot(o.x-x,o.z-z)
   if(gap<near&&o.z>z-1.6){who=i;near=gap}
  }
  if(who<0)return
  const a=actions[who],age=.001*(performance.now()-a.now)-.22-.062*(role%3)
  if(age<0||age>2.4)return
  const id=a.tool?(['note','wave'].includes(propActs[a.tool.i].form)?'dance':['heart','plus'].includes(propActs[a.tool.i].form)?'hug':'wow'):({thank:'hug',wow:'cheer',dream:'dream',hug:'hug',dance:'dance',sing:'sing'})[a.id]||'wave'
  const m=handGesture(id==='wave'?age:-1,id==='cheer'?age:-1)
  return {...m,role,guest:who===1,near:1,gesture:0,feel:feeling(id,age)}
 }
 function render(){
  if(!actions[0]&&!actions[1])return
  const now=performance.now(),small=innerWidth<540||innerHeight<510
  const radius=small?18:25
  let prior
  for(let i=0;i<2;i++){
   const a=actions[i]
   if(!a)continue
   if(a.scope!==scope()||now-a.now>2720||a.owner!==S||travelTimer||activeRide||patrol.active()){dismiss(i);continue}
   const o=i?crew:S,age=(now-a.now)*.001
   const [x,y]=world.project(o.x,0,o.z),top=world.project(o.x,world.is3d?3.45:2.92,o.z)[1]
   const h=Math.max(small?27:36,y-top)
   let u=x+(i?1:-1)*(.35*h+radius*.65),v=y-h*.96-radius*.46
   if(u<radius+5||u>innerWidth-radius-5)u=x-(u-x)
   u=Math.max(radius+5,Math.min(innerWidth-radius-5,u))
   v=Math.max(radius+5,Math.min(innerHeight-radius-5,v))
   if(prior&&Math.hypot(u-prior[0],v-prior[1])<2.15*radius)v+=v>innerHeight*.5?-2.25*radius:2.25*radius
   const lift=S.calm?0:3*Math.sin(age*6)
   const k=S.calm?1:(gestureEase(age,0,.15)-gestureEase(age,2.25,2.71))*(1+.14*Math.sin(Math.min(1,age/.36)*Math.PI))
   a.el.style.transform='translate('+Math.round(u-27)+'px,'+Math.round(v-27+lift)+'px) scale('+k*radius/25+')'
   a.el.hidden=modal.open||preferences.open||a.line
   prior=[u,v]
  }
 }
 function cycle(i){
  const total=tags.length+(activeTool(i)?1:0)
  last[i]=(last[i]+1)%total
  play(i,tags[last[i]]?.[0]||'use')
 }
 const last=[-1,-1]
 return {menu,play,sample,partner,render,dismiss,cycle,sticker,known:id=>tags.some(row=>row[0]===id),poses:()=>tags.slice(2).map(([id])=>[id,label(id)])}
})()
