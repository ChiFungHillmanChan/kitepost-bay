
// Routes, counter work and displays in the opening town. The first three
// changes in the street always come from the completed story prefix. Only
// optional designs from a later visit are stored on the player's profile.
const wharf=(()=>{
 const stops=[[32.454,3.587,13.827],[20,3.111,6.878],[19.257,1.788,26.041]]
 const base=[7.526,4.641,14.18]
 const inks=['#d54446','#187b9f','#aa4d81']
 const stamps=['I01','I02','I03']
 const valid=(s,int)=>{
  const c=s.sunny
  if(c===undefined)return true
  return !!c&&typeof c==='object'&&!Array.isArray(c)&&Object.entries(c).every(([k,v])=>
   k==='rolls'?typeof v==='string'&&/^[012]{2,6}$/.test(v):
   k==='light'?typeof v==='string'&&/^[012]{3}$/.test(v):
   k==='parcel'?int(v,2):k==='served'&&int(v,7))
 }
 const earned=i=>!!((S.sunny?.served||0)&(1<<i))
 const last=()=>S.sunny?.parcel??(S.n>0?0:-1)
 const labels=()=>t(['Fig’s bakery','Bo’s light','Plane dock'],['阿果的麵包店','阿寶的燈塔','水上飛機碼頭'])
 const requests=()=>t([
  'I need the red fruit label for a tray of pies. Which door has a bun above it?',
  'I’m painting sails on my flag. Can you find the striped tower that shines at night?',
  'I found a shell on the seaplane. Can you send a label to where it takes off?'
 ],[
  '我要用紅色水果做批，想拿一張標籤。哪一扇門上有個麵包？',
  '我要在旗上畫一艘帆船。哪座有條紋的塔會在夜裏發光？',
  '我在水上飛機上撿到一隻貝殼。把標籤送到飛機起飛的地方好嗎？'
 ])
 let flight=null,flap=null
 const reset=()=>{flight=flap=null}
 function launch(n){
  flight={owner:S,slot,n,clock:0}
  if(S.calm)flight=null
 }
 function lift(){flap={owner:S,slot,clock:0}}
 function tick(dt){
  if(S.d||S.room||S.calm)return reset()
  for(const o of [flight,flap])if(o&&(o.owner!==S||slot!==o.slot))return reset()
  if(modal.open||travelTimer||document.hidden||preferences.open)return
  if(flight&&(flight.clock+=dt)>5.04)flight=null
  if(flap&&(flap.clock+=dt)>2.35)flap=null
 }
 function state(){
  const raised=flap?Math.sin(Math.PI*flap.clock/2.36):0
  const n=last()
  const r=flight&&flight.owner===S&&flight.n===n?Math.min(1,flight.clock/4.39):1
  const q=.5-.5*Math.cos(r*Math.PI)
  const end=stops[Math.max(0,n)]
  const arch=Math.sin(Math.PI*q)
  const x=base[0]+(end[0]-base[0])*q
  const z=base[2]+(end[2]-base[2])*q+.61*arch*Math.sin(q*5.12)
  const y=base[1]+(end[1]-base[1])*q+3.298*arch
  const flapAngle=.252+.621*Math.sin(q*Math.PI*20)
  const turn=.231*arch*Math.cos(q*8.27)
  return {n,x,y,z,turn,flapAngle,q,airborne:q<1,scale:.692+arch*.505,raised}
 }
 function delivery(no){
  const i=no??[0,1,2].find(i=>!earned(i))??((last()+1)%3)
  const {show,b,note,quit}=shoreGames
  const title=t('Sort the post','郵件分揀')
  const event=town.ticket('sort:'+i)
  function draw(message=''){
   const place=labels()
   const keys=[1,2,0].map(j=>b('send'+j,(j===0?wordArt(45):j===1?lighthouseCard():floatplaneCard())+'<span>'+place[j]+'</span>')).join('')
   const rail=[0,1,2].map(j=>b('parcel'+j,art(stamps[j],49)+'<small>'+(earned(j)?'✓ ':'')+t(['Apple','Sailboat','Shell'][j],['蘋果','帆船','貝殼'][j])+'</small>',i===j)).join('')
   show(title,'<div class="parcelMenu">'+rail+'</div><div class="postIt">'+note(requests()[i])+'</div>'+
    '<div class="bayChoices">'+keys+'</div><p class="dispatchHint" role="status">'+message+'</p>',k=>{
     const dest=+k.slice(-1)
     if(k.startsWith('parcel'))return delivery(dest)
     if(dest!==i){
      const miss=t(['A baker works there.','Bo lights the way here.','Planes leave from that dock.'],
       ['那裏有麵包師傅。','阿寶在那裏為大家照路。','飛機從那邊的碼頭起飛。'])
      const more=t(['Look for the bun roof.','Look for a lamp beside the water.','Look for a propeller.'],
       ['找一找麵包屋頂。','找一找海邊的大燈。','找一找螺旋槳。'])
      $('body').querySelector('.dispatchHint').textContent=miss[dest]+' '+more[i]
      return
     }
     if(protectedSlot)return
     const first=!earned(i)
     if(!town.round(event,first,()=>{
      const state=S.sunny??={}
      state.parcel=i;state.served=(state.served||0)|(1<<i)
     }))return
     sfx('got')
     if(S.room==='post')exitRoom()
     else closePanel()
     launch(i)
     toast('⟨'+stamps[i]+'⟩ '+t('Delivered to ','已寄到')+place[i]+' ✓ · '+(first?'+10':'+3')+' XP')
    },[[t('Story book','故事書'),journal],...(S.n===12?[kitePicnic.opportunity()]:[]),quit()],()=>draw())
  }
  draw()
 }
 const shapes=['●','▲','■']
 const signalColor=['#ffbe36','#1dbee1','#f35978']
 const light=()=>S.sunny?.light||'012'
 function signal(code=light()){
  const labels=t(['Circle','Triangle','Square'],['圓形','三角形','正方形'])
  const marks=Array.from(code,(v,i)=>'<button data-bay="s'+i+'" style="--tint:'+signalColor[v]+'"><b>'+(i+1)+'</b><span aria-hidden="true">'+shapes[v]+'</span>'+labels[v]+'</button>')
  const {show,note,story,quit}=shoreGames
  show(t('Harbour signal','海港訊號'),note(t('Tap each lantern to change it. Bo will hang your design by the light for Dot.','輕點燈籠更換圖案。阿寶會把你設計的訊號掛在燈塔旁，讓點點看見。'))+
   '<div class="signalRack">'+marks.join('')+'</div>',k=>{
    const i=+k.slice(-1)
    signal(code.slice(0,i)+((+code[i]+1)%3)+code.slice(i+1))
    $('body').querySelector('[data-bay="'+k+'"]')?.focus({preventScroll:true})
   },[story(2),quit(),[t('Light the lanterns','亮燈'),()=>{
    if(protectedSlot)return
    ;(S.sunny??={}).light=code
    if(!save())return
    closePanel();sfx('got');toast(Array.from(code,d=>shapes[d]).join('　')+' ✓')
   },'primary']],()=>signal(code))
 }
 function pins(pin){
  if(S.d||S.room||S.club?.lens)return
  if(S.n>0){
   const f=finds[0],name=t('Sort and send a letter','分揀和寄信')
   pin({id:'sendLetter',x:f.x,z:f.z,front:[f.x+.82,f.z+1.51]},art('K01',29),name,'person plotPin',3.39,delivery)
  }
  if(S.n>=3)pin({id:'lightBell',x:15,z:8,front:[15,9.55]},art('I07',29),t('Send a signal to Dot','給點點發訊號'),'person plotPin',2.994,()=>signal())
 }
 return {valid,state,lift,launch,tick,delivery,labels,signal,shapes,light,signalColor,earned,last,inks,pins}
})()

function breadStamp(kind,size=60){
 const toppings=[
  '<path d="M8 30L27 10M13 39L40 9M26 41L48 18M10 18L32 40M23 10L45 34M36 12L48 24" fill="none" stroke="#a76229" stroke-width="3"/>',
  '<path d="M8 27Q24 5 45 26Q52 32 46 35Q38 37 37 31Q32 37 25 32Q18 36 11 32Q5 32 8 27Z" fill="#fffbe0" stroke="#cc854f" stroke-width="2"/><circle cx="27" cy="15" r="7" fill="#f44b53"/><path d="M27 9Q31 0 40 4Q37 12 27 9" fill="#50a94a"/>',
  '<path d="M12 19Q20 11 25 10L19 27ZM30 12Q40 15 43 22L30 29ZM19 37L26 31L31 37Z" stroke="none" fill="#854237"/><path d="M10 28Q14 28 17 29M43 28L39 29" fill="none" stroke="#fff9ca" stroke-width="3"/>'
 ]
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 56 54" stroke="#713947" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="28" cy="47" rx="23" ry="4" fill="#8b442345" stroke="none"/><path d="M3 32Q5 45 11 46Q28 52 45 46Q52 43 53 31Z" fill="#c77327"/><path d="M3 32C3 -1 53 -1 53 32Q53 41 28 42Q3 41 3 32Z" fill="'+['#ffcd54','#ffb554','#e89a4d'][kind]+'"/>'+toppings[kind]+'</svg>'
}
function ovenNames(){return t(['Pineapple bun','Berry cream','Cocoa chips'],['菠蘿包','莓果忌廉','可可脆粒'])}
function bake(counter='',order=2+Math.floor(Math.random()*5),kind=0,edit=-1){
 const qty=counter.length,names=ovenNames(),name=names[kind]
 const event=town.ticket('oven'),first=!S.sunny?.rolls
 const answer=Array.from(counter,(v,i)=>'<button data-bun="piece'+i+'" aria-label="'+(i+1)+' · '+names[v]+'" aria-pressed="'+(i===edit)+'">'+breadStamp(+v,48)+'</button>').join('')
 const cust=Array.from({length:order},(_,i)=>'<span title="'+who(npcs[i])+'">'+npcs[i].face+'</span>').join('')
 const boxes=Array.from({length:Math.max(0,order-qty)},()=>'<span></span>').join('')
 const paint=names.map((n,i)=>'<button data-bun="top'+i+'" aria-pressed="'+(edit<0&&kind===i)+'">'+breadStamp(i,43)+n+'</button>').join('')
 const show=()=>bake(counter,order,kind,edit)
 const view='<div class="figOven"><p>'+t('One bun for each guest. Choose a topping, then tap + to bake. Tap a bun to change it.','每位客人一個麵包。先選款式，按 + 烤麵包。想換款式可以輕按麵包。')+'</p>'+
  '<div class="tray bakeryLine">'+cust+'</div><div class="tray bakingSheet">'+answer+boxes+'</div>'+
  '<p role="status" id="ovenTip">'+(edit<0?t('Next bun','下一個')+' · '+name:t('Change bun ','換款式 ')+(edit+1))+'</p><div class="doughTools">'+paint+'</div>'+
  '<div id="bake"><button data-bun="minus" aria-label="'+t('Take one back','拿回一個')+'"'+(qty?'':' disabled')+'>−</button><strong>'+qty+'</strong><button data-bun="plus" aria-label="'+t('Bake one','烤一個')+'"'+(qty>=7?' disabled':'')+'>+</button></div></div>'
 function serve(){
  if(qty!==order){$('ovenTip').textContent=qty<order?t('A guest is still waiting. Add a bun.','還有客人在等。加一個麵包吧。'):t('There are extra buns. Take one back.','麵包太多了，拿回一個吧。');return}
  if(!root.isConnected||!modal.open||preferences.open||S!==owner)return
  if(!town.round(event,first,()=>{(S.sunny??={}).rolls=counter}))return
  sfx('got');refresh()
  const result=()=>panel(t('Warm buns for everyone!','人人都有熱麵包！')+' · '+(first?'+10':'+3')+' XP','<div class="bakingSheet servedRolls">'+Array.from(counter,v=>breadStamp(+v,50)).join('')+'</div><p>'+t('All '+order+' guests have a bun. The bakery will show your batch in its window!','謝謝你！'+order+' 名客人都有麵包了。麵包店的櫥窗會展示你做的那一盤。')+'</p>',[[t('Another tray','再烤一盤'),()=>bake()],[t('Done','完成'),closePanel,'primary']],result)
  result()
 }
 panel(t('Fig’s oven','阿果的烤爐'),view,[[t('Serve','上菜'),serve,'primary']],show)
 const root=$('body').querySelector('.figOven'),owner=S
 for(const el of root.querySelectorAll('[data-bun]'))el.onclick=()=>{
  if(!root.isConnected||preferences.open||!modal.open||S!==owner||el.disabled)return
  const key=el.dataset.bun,j=+key.slice(-1)
  if(key==='plus')bake(counter+kind,order,kind)
  if(key==='minus')bake(counter.slice(0,-1),order,kind)
  if(key.startsWith('piece'))bake(counter,order,+counter[j],j===edit?-1:j)
  if(key.startsWith('top'))bake(edit<0?counter:counter.slice(0,edit)+j+counter.slice(edit+1),order,j)
  const button=$('body').querySelector('[data-bun="'+key+'"]')
  if(!button?.disabled)button?.focus({preventScroll:true})
 }
}
function loafModel(k,x,y,z,n,s=1){
 const {orb,cir,box,at}=k
 at(x,y,z,()=>{
  cir('#df812d',0,.087,0,.776,.186,.767)
  orb(['#ffc655','#f39c3e','#e49a55'][n],0,.201,0,.911,.512,.848)
  if(n===0)for(const d of [-1,1])for(let i=-1;i<=1;i++){
   box('#bc6128',.146*i,.438-.024*i*i,.007,.034,.041,.493,-.021,.784*d,-.255*i)
  }
  if(n===1){
   for(let j=0;j<6;j++)orb('#fffeed',Math.sin(j*1.047)*.148,.385,Math.cos(j*1.047)*.148,.223,.173,.229)
   orb('#fa4054',0,.515,0,.242,.216,.249)
   orb('#8db837',.079,.614,-.012,.144,.072,.077)
  }
  if(n===2)for(let i=-1;i<2;i++)box('#743b35',i*.181,.441-.031*i*i,.043-.14*(i%2),.112,.073,.121,.146,.613*i)
 },0,0,0,s)
}
function loafTray(k,code,x,y,z,s){
 const {at,box}=k
 at(x,y,z,()=>{
  const two=code.length>3,num=two?Math.ceil(code.length/2):code.length
  const width=num*1.133,depth=two?2.149:1.087
  box('#9c4f28',0,.054,0,width,.117,depth)
  box('#fff4cb',0,.122,0,width-.106,.061,depth-.086)
  Array.from(code,(d,i)=>{
   const row=+(two&&i>=num),N=row?code.length-num:num
   loafModel(k,(i%num-(N-1)/2)*1.087,.167,(row-(two?.5:0))*.956,+d)
  })
 },0,0,0,s)
}

function sunwharfChanges(k,style){
 const {box,orb,part,wire,at,pivotAt,shield,cir,gold,milk,red,wood,cedar,indigo}=k
 const paper='#fffcda',teal='#169aaa',sides=[-1,1]
 const f=finds[0],open=present(0)
 // The flap hinges on the top edge of the slot. A correctly posted
 // letter leaves a small brass seal at the curb until the next visit.
 pivotAt(f.x,2.042,f.z+.511,()=>{
  box('#b32726',0,-.105,.012,1.06,.21,.084)
  box(red,0,-.047,.054,.938,.123,.06)
  box(gold,0,-.167,.054,.292,.059,.049)
 },g=>{g.rotation.x=-.106-(open?.449:0)-wharf.state().raised*.94})
 if(open)for(let i=0;i<3;i++){
  const u=f.x+(i-1)*.211
  part('bu',wharf.earned(i)?wharf.inks[i]:'#dbba80',u,1.394,f.z+.514,.147,.184,.047)
 }
 if(S.n>=1||wharf.last()>=0){
  for(let i=0;i<3;i++){
   const x=9.553+i*.523
   box(wharf.inks[i],x,1.225,13.965,.491,.538,.116)
   box(paper,x,1.256,14.056,.417,.298,.079)
   for(let j of sides)wire(x,1.238,14.111,x+.206*j,1.382,14.111,.038,cedar)
   orb(wharf.earned(i)?gold:red,x,1.256,14.164,.116,.127,.058)
  }
  // A striped paper sail points east from the post office to Fig.
  for(let j of sides)box(cedar,10.137+j*.37,.509,13.896,.134,1.012,.138)
  box(teal,10.102,1.585,13.954,1.684,.147,.168)
  box(wood,10.112,1.998,13.977,.097,.954,.092)
  part('p',gold,10.492,2.137,13.988,.712,.643,.169,0,0,-Math.PI/2)
  const ink=wharf.inks[wharf.last()]
  for(let i=-1;i<=1;i++)pivotAt(0,0,0,()=>{
   if(i===0){
    box(ink,0,0,0,1.737,1.114,.176)
    box(paper,0,0,.078,1.61,.98,.136)
    for(const j of sides)wire(0,-.102,.167,j*.794,.471,.167,.078,ink)
    orb(ink,0,-.101,.185,.327,.338,.091)
    box(gold,.589,.27,.169,.221,.261,.091)
   }else for(let j=0;j<3;j++){
    orb(j===0?'#f7bc4c':'#7fadcc',i*(.427-.095*j),.235-.19*j,-.041,1.268-j*.237,.327,.154,0,0,i*.376)
    orb(j===0?paper:milk,i*(.432-.096*j),.245-.19*j,.041,1.202-j*.237,.239,.128,0,0,i*.376)
   }
  },g=>{
   const {x,y,z,turn,flapAngle,scale,airborne}=wharf.state()
   g.position.set(x+i*.742*scale,y+i*.742*scale*Math.sin(turn),z)
   g.visible=!i||airborne
   g.rotation.z=turn+i*flapAngle
   g.scale.setScalar(scale)
  })
 }
 if(S.n>=2&&!S.club?.donated){
  const sold=!!style.displays?.[1],x=sold?26.849:26.029
  for(let j of [0,1]){
   const n=j?3:2,v=20.603+j*.826
   for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*(sold?.438:.721)
    cir('#fcfff1',u,.151,v,sold?.468:.712,.049,.632)
    loafModel(k,u,.177,v,+(S.sunny?.rolls?.[j*2+i]??j),sold?.425:.658)
   }
  }
 }
 if(S.sunny?.rolls){
  shield(34.961,13.655,1.312,2.381,()=>{
   box(cedar,34.961,.878,14.202,2.446,.166,1.277)
   for(const s of sides)box(wood,34.961+.937*s,.439,14.253,.114,.873,.139)
   loafTray(k,S.sunny.rolls,34.961,.961,14.344,.677)
  })
 }
 if(S.n>=3){
  // The lamp's glass stays lit in quiet mode. The signal lanterns read
  // from left to right, matching the chime controls and flag lesson.
  const code=wharf.light()
  shield(20,6.651,2.112,5.54,()=>{
   for(const s of sides)wire(20+s*1.563,4.768,5.995,20+s*1.169,4.034,6.505,.044,cedar)
   wire(18.816,4.033,6.501,21.184,4.033,6.501,.062,indigo)
   for(let j=0;j<3;j++){
    const n=+code[j],x=20+(j-1)*.812
    box(cedar,x,3.891,6.526,.045,.367,.072)
    const ink=wharf.signalColor[n]
    orb(paper,x,3.668,6.55,.764,.813,.227)
    if(n===0)orb(ink,x,3.67,6.667,.561,.561,.169)
    else if(n===1)part('p',ink,x,3.67,6.667,.567,.551,.158)
    else box(ink,x,3.657,6.667,.435,.435,.118)
   }
  })
  pivotAt(20,5.58,4.91,()=>{
   part('cu','#fffcd0',0,0,1.005,.772,.569,.156,Math.PI/2)
   for(let j=0;j<4;j++)part('bu',j<1?'#fff1ac':'#ffe288',0,.07,1.509+j*.569,.518-j*.102,.051,.394)
   orb(paper,0,.06,3.935,.224,.222,.296)
  },(g,time,calm)=>g.rotation.y=calm?1.11:time*.591)
 }
}

function lighthouseCard(){
 return '<svg aria-hidden="true" viewBox="0 0 70 70" width="70" height="70" stroke="#643749" stroke-width="2.6" stroke-linejoin="round"><path d="M9 58Q18 54 26 58T45 58T62 58V65H9Z" fill="#50c4dd" stroke="#316895"/><path d="M19 59L25 23H45L51 59Z" fill="#fff8cd"/><path d="M22 40L47 31L49 41L20 51Z" fill="#dc493e"/><rect x="24" y="12" width="22" height="13" fill="#ffce43"/><path d="M20 13L35 3L50 13ZM31 59V52Q35 45 39 52V59Z" fill="#fa6450"/><path d="M32 17H37V21H32Z" fill="#fffed8" stroke="none"/><path d="M35 1V5M19 25H51" stroke-width="4"/><path d="M17 18L6 14V23ZM53 18L64 14V23Z" fill="#ffab38" stroke="none"/></svg>'
}
function floatplaneCard(){
 return '<svg aria-hidden="true" viewBox="0 0 70 70" width="70" height="70" stroke="#534361" stroke-width="2.6" stroke-linejoin="round"><path d="M15 58Q25 56 31 58T53 58V64H15Z" fill="#59b9e4" stroke="none"/><path d="M14 45L47 49Q45 55 38 55H18Z" fill="#fff8d9"/><path d="M22 49V39M37 48V41M51 30V44" fill="none"/><path d="M10 25H6V14H15L21 24H42Q53 24 53 35V41H38Q21 42 10 25Z" fill="#ffca34"/><path d="M30 22L19 8L30 5L42 22ZM26 33L13 48L24 52L39 33Z" fill="#ff6249"/><path d="M29 25H44L47 31H29Z" fill="#3c9dda"/><rect x="55" y="20" width="5" height="30" rx="3" fill="#7ac8d6"/><circle cx="56" cy="35" r="4" fill="#fb713d"/></svg>'
}
