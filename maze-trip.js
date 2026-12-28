// Each helper can move independently with one key or one contact. Solo
// visitors collect both stars, a crew splits them and rendezvous at home.
const mazeTrips={
 sled:{start:20,end:4,stars:[0,14],walls:[3,6,8,11,13,18,21],
  home:['Ski lodge','雪屋'],rock:['Ice','冰山'],win:['Pebble is back at the lodge with two sky lights.','小石帶着兩顆星光回到雪屋了。']},
 dive:{start:4,end:24,stars:[5,21],walls:[1,9,12,14,16,18],
  home:['Reef','珊瑚礁'],rock:['Rock','礁石'],win:['Both stars glow beneath the baby turtles.','兩顆星星在小海龜身旁發光。']},
 air:{start:24,end:0,stars:[4,20],walls:[6,8,11,12,17,19,22],
  home:['Sky post','空中郵局'],rock:['Storm','雷雲'],win:['Two wishes made it through the clouds.','兩個心願穿過雲層，送到了空中郵局。']}
}
function portMaze(a){
 const id=a.r.id,s=mazeTrips[id],team=crew.on,desk=counterStage()
 const {start,end,stars,walls}=s,here=team?[start,start]:[start]
 const names=team?['P1','P2']:['P1']
 const held=[false,false],trails=here.map(()=>[start]),moves=here.map(()=>({last:start,time:-1}))
 const dirs=[-1,-5,5,1],arrows=['←','↑','↓','→']
 const coord=i=>String.fromCharCode(65+i%5)+(1+(i/5|0))
 const can=(x,y)=>y>=0&&y<25&&!walls.includes(y)&&Math.abs(x%5-y%5)+Math.abs(Math.floor(x/5)-Math.floor(y/5))===1
 const carrying=p=>team?held[p]:held.every(Boolean)
 const home=p=>here[p]===end&&carrying(p)
 const done=()=>here.every((_,i)=>home(i))
 const count=()=>held.filter(Boolean).length
 const instructions=()=>team?t('Get your star. Meet at ','各自拿到自己的星星，再到')+t(...s.home)+t('.','會合。'):t('Collect two stars. Go to ','拿齊兩顆星，再去')+t(...s.home)+t('.','。')
 const state=()=>names.map((n,i)=>n+' '+coord(here[i])+(home(i)?' ✓':carrying(i)?' ★':'')).join(' · ')
 const board=()=>desk.window(500,500,instructions()+' '+state(),'trailMap')
 const decorate=host=>{
  host.dataset.crew=String(here.length)
  desk.decorate(host,(pen,j,w,h,t)=>paintSkyTrail(pen,id,s,here,held,moves,trails,current,t,done()))
 }
 let current=0
 function next(){
  const from=here[current]
  const goal=carrying(current)?end:team?stars[current]:stars[held.indexOf(false)]
  const seen=new Set([from]),q=[[from]]
  for(const route of q){
   const at=route.at(-1)
   if(at===goal)return route[1]
   for(const dx of dirs){
    const n=at+dx
    if(!seen.has(n)&&can(at,n)){q.push(route.concat(n));seen.add(n)}
   }
  }
 }
 function choose(key){
  if(key[0]==='h'){
   if(!home(+key[1]))current=+key[1]
   return
  }
  const hand=key[0]==='p',p=hand?+key[1]:current
  const n=hand?here[p]+dirs[+key[2]]:+key
  if(p>=here.length)return
  if(!can(here[p],n))return a.say('Move one square.','每次走一格。')
  moves[p]={last:here[p],time:desk.time()}
  here[p]=n
  const walk=trails[p]
  if(walk.at(-2)===n)walk.pop()
  else walk.push(n)
  if(walk.length>10)walk.shift()
  const star=stars.indexOf(n)
  if(star>=0&&!held[star]){
   if(!team||star===p){
    held[star]=true;sfx('got')
   }else a.say('Save this one for '+names[star]+'.','這粒星留給 '+names[star]+'。')
  }
  if(n===end&&!carrying(p)){
   if(team)a.say(names[p]+', find your star first.',names[p]+' 要先拿到自己的星星。')
   else a.say('Both stars first.','先拿兩顆星星。')
  }
  if(done())return a.finish()
  if(home(current))current=1-current
 }
 function view(){
  const hint=next()
  const cells=Array.from({length:25},(_,i)=>{
   if(walls.includes(i))return '<i role="img" aria-label="'+coord(i)+' · '+t(...s.rock)+'"></i>'
   const j=stars.indexOf(i)
   const desc=i===end?t(...s.home):j>=0&&!held[j]?(team?names[j]+' ':'')+t('Star','星星'):t('Path','路')
   const occupants=names.filter((n,p)=>here[p]===i)
   const label=[coord(i),desc,...occupants].join(' · ')
   return a.btn(i,'',label,a.help&&hint===i?'suggest':'')
  }).join('')
  const hands=names.map((name,p)=>{
   const label=name+t(' · Tap a square for ',' · 點選方格移動')+name
   const control=name+' '+(home(p)?'✓':team&&held[p]?'★':coord(here[p]))
   const caption=team?a.btn('h'+p,control,label,current===p?'choice':''):'<b>'+coord(here[p])+'</b>'
   const dirsName=[['Left','左'],['Up','上'],['Down','下'],['Right','右']]
   const buttons=arrows.map((arrow,i)=>a.btn('p'+p+i,arrow,name+' · '+t(...dirsName[i]))).join('')
   return '<div class="trailKeys k'+p+'" data-at="'+coord(here[p])+'">'+caption+buttons+'</div>'
  }).join('')
  const step=arrows[dirs.indexOf(hint-here[current])]
  const reply=a.help?'':team?(home(0)||home(1)?names[current]+t(', your turn!',' 到你了！'):'P1 WASD · P2 ← ↑ ↓ →'):t('Tap a step or use arrows.','點鄰格或按方向鍵。')
  return {prompt:instructions(),status:'★ '+count()+'/2',
   board:'<div class="trailPlot">'+board()+'<div class="trailButtons">'+cells+'</div></div><div class="trailHands">'+hands+'</div>',
   reply,hint:names[current]+' '+step+' '+coord(hint)}
 }
 return {
  key(k){
   const j=['a','w','s','d','arrowleft','arrowup','arrowdown','arrowright'].indexOf(k)
   if(j!==-1)return 'p'+(team&&j>=4?1:0)+j%4
  },
  round:()=>0,choose,view,decorate,
  souvenir(host){
   host.innerHTML='<div class="trailHome">'+board()+'</div><p class="twinDone">'+t(...s.win)+'</p>'
   decorate(host)
  }
 }
}
